import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';
import 'package:intl/intl.dart';

import '../../core/widgets/premium_scaffold.dart';
import 'cart_controller.dart';

class CartScreen extends ConsumerWidget {
  const CartScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final cart = ref.watch(cartControllerProvider);
    final controller = ref.read(cartControllerProvider.notifier);
    final money = NumberFormat.currency(locale: 'es_MX', symbol: r'$');
    final subtotal = cart.fold<double>(0, (sum, item) => sum + item.total);

    return PremiumScaffold(
      title: 'Carrito',
      child: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          if (cart.isEmpty)
            const Padding(
              padding: EdgeInsets.only(top: 80),
              child: Center(child: Text('Tu carrito está vacío.')),
            )
          else ...[
            for (final item in cart)
              Card(
                child: ListTile(
                  title: Text(item.product.name),
                  subtitle: Text('${item.quantity} x ${money.format(item.product.price)}'),
                  trailing: Wrap(
                    children: [
                      IconButton(onPressed: () => controller.decrement(item.product), icon: const Icon(Icons.remove_circle_outline)),
                      IconButton(onPressed: () => controller.add(item.product), icon: const Icon(Icons.add_circle_outline)),
                      IconButton(onPressed: () => controller.remove(item.product), icon: const Icon(Icons.delete_outline)),
                    ],
                  ),
                ),
              ),
            const SizedBox(height: 18),
            Card(
              child: Padding(
                padding: const EdgeInsets.all(16),
                child: Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    const Text('Subtotal', style: TextStyle(fontWeight: FontWeight.w700)),
                    Text(money.format(subtotal), style: const TextStyle(fontWeight: FontWeight.w800)),
                  ],
                ),
              ),
            ),
            const SizedBox(height: 18),
            ElevatedButton(onPressed: () => context.go('/checkout'), child: const Text('Checkout seguro')),
          ],
        ],
      ),
    );
  }
}
