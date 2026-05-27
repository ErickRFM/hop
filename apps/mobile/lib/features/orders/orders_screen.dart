import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:intl/intl.dart';

import '../../core/network/api_client.dart';
import '../../core/widgets/premium_scaffold.dart';
import '../../models/order.dart';

final ordersProvider = FutureProvider<List<Order>>((ref) async {
  final api = ref.read(apiClientProvider);
  final response = await api.dio.get('/orders/mine');
  return (response.data['items'] as List).map((item) => Order.fromJson(item)).toList();
});

class OrdersScreen extends ConsumerWidget {
  const OrdersScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final orders = ref.watch(ordersProvider);
    final money = NumberFormat.currency(locale: 'es_MX', symbol: r'$');

    return PremiumScaffold(
      title: 'Pedidos',
      child: orders.when(
        loading: () => const Center(child: CircularProgressIndicator()),
        error: (error, _) => Center(child: Text(error.toString())),
        data: (items) => ListView(
          padding: const EdgeInsets.all(16),
          children: [
            if (items.isEmpty) const Padding(padding: EdgeInsets.only(top: 80), child: Center(child: Text('Aún no tienes pedidos.'))),
            for (final order in items)
              Card(
                child: ListTile(
                  leading: const Icon(Icons.local_shipping_rounded),
                  title: Text(order.orderNumber),
                  subtitle: Text('${DateFormat.yMMMd('es_MX').format(order.createdAt)} · ${order.status}'),
                  trailing: Text(money.format(order.total)),
                ),
              ),
          ],
        ),
      ),
    );
  }
}
