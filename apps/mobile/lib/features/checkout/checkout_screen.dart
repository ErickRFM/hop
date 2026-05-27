import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../core/network/api_client.dart';
import '../../core/widgets/premium_scaffold.dart';
import '../cart/cart_controller.dart';

class CheckoutScreen extends ConsumerStatefulWidget {
  const CheckoutScreen({super.key});

  @override
  ConsumerState<CheckoutScreen> createState() => _CheckoutScreenState();
}

class _CheckoutScreenState extends ConsumerState<CheckoutScreen> {
  final recipient = TextEditingController(text: 'Cliente Velvet');
  final phone = TextEditingController(text: '5555555555');
  final line1 = TextEditingController(text: 'Dirección privada 123');
  final city = TextEditingController(text: 'Ciudad de México');
  final state = TextEditingController(text: 'CDMX');
  final postalCode = TextEditingController(text: '01000');
  final coupon = TextEditingController();
  bool loading = false;

  @override
  Widget build(BuildContext context) {
    final cart = ref.watch(cartControllerProvider);
    return PremiumScaffold(
      title: 'Checkout',
      child: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          const Text('Entrega discreta', style: TextStyle(fontSize: 24, fontWeight: FontWeight.w800)),
          const SizedBox(height: 14),
          TextField(controller: recipient, decoration: const InputDecoration(labelText: 'Recibe')),
          const SizedBox(height: 12),
          TextField(controller: phone, decoration: const InputDecoration(labelText: 'Teléfono')),
          const SizedBox(height: 12),
          TextField(controller: line1, decoration: const InputDecoration(labelText: 'Dirección')),
          const SizedBox(height: 12),
          Row(children: [
            Expanded(child: TextField(controller: city, decoration: const InputDecoration(labelText: 'Ciudad'))),
            const SizedBox(width: 12),
            Expanded(child: TextField(controller: state, decoration: const InputDecoration(labelText: 'Estado'))),
          ]),
          const SizedBox(height: 12),
          TextField(controller: postalCode, decoration: const InputDecoration(labelText: 'Código postal')),
          const SizedBox(height: 12),
          TextField(controller: coupon, decoration: const InputDecoration(labelText: 'Cupón opcional')),
          const SizedBox(height: 20),
          ElevatedButton(
            onPressed: loading || cart.isEmpty ? null : _checkout,
            child: Text(loading ? 'Procesando...' : 'Confirmar pedido'),
          ),
        ],
      ),
    );
  }

  Future<void> _checkout() async {
    setState(() => loading = true);
    final api = ref.read(apiClientProvider);
    final cart = ref.read(cartControllerProvider);
    await api.dio.post('/orders/checkout', data: {
      'items': cart.map((item) => {'product': item.product.id, 'quantity': item.quantity}).toList(),
      if (coupon.text.isNotEmpty) 'couponCode': coupon.text,
      'shippingAddress': {
        'recipient': recipient.text,
        'phone': phone.text,
        'line1': line1.text,
        'city': city.text,
        'state': state.text,
        'postalCode': postalCode.text,
      },
      'paymentProvider': 'manual',
    });
    ref.read(cartControllerProvider.notifier).clear();
    if (mounted) {
      ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text('Pedido creado.')));
      context.go('/orders');
    }
    setState(() => loading = false);
  }
}
