import 'package:cached_network_image/cached_network_image.dart';
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';
import 'package:intl/intl.dart';

import '../../core/theme/app_theme.dart';
import '../../core/widgets/premium_scaffold.dart';
import '../cart/cart_controller.dart';
import 'product_providers.dart';

class ProductDetailScreen extends ConsumerWidget {
  const ProductDetailScreen({super.key, required this.slug});

  final String slug;

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final product = ref.watch(productDetailProvider(slug));
    final money = NumberFormat.currency(locale: 'es_MX', symbol: r'$');

    return PremiumScaffold(
      title: 'Producto',
      child: product.when(
        loading: () => const Center(child: CircularProgressIndicator()),
        error: (error, _) => Center(child: Text(error.toString())),
        data: (item) => ListView(
          padding: const EdgeInsets.all(16),
          children: [
            ClipRRect(
              borderRadius: BorderRadius.circular(8),
              child: CachedNetworkImage(
                imageUrl: item.images.isNotEmpty ? item.images.first : '',
                height: 380,
                fit: BoxFit.cover,
              ),
            ),
            const SizedBox(height: 18),
            Row(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Expanded(child: Text(item.name, style: const TextStyle(fontSize: 30, fontWeight: FontWeight.w800, height: 1.05))),
                IconButton(onPressed: () {}, icon: const Icon(Icons.favorite_border_rounded)),
              ],
            ),
            const SizedBox(height: 8),
            Text(money.format(item.price), style: const TextStyle(fontSize: 22, color: AppColors.neon, fontWeight: FontWeight.w800)),
            const SizedBox(height: 12),
            Wrap(spacing: 8, runSpacing: 8, children: [for (final tag in item.tags) Chip(label: Text(tag))]),
            const SizedBox(height: 18),
            Text(item.description, style: TextStyle(color: Colors.white.withValues(alpha: .72), height: 1.6)),
            const SizedBox(height: 18),
            Card(
              child: ListTile(
                leading: const Icon(Icons.privacy_tip_rounded, color: AppColors.neon),
                title: const Text('Entrega discreta'),
                subtitle: Text('Empaque neutro, factura privada y tracking con nombre de remitente genérico.', style: TextStyle(color: Colors.white.withValues(alpha: .55))),
              ),
            ),
            const SizedBox(height: 18),
            ElevatedButton(
              onPressed: () {
                ref.read(cartControllerProvider.notifier).add(item);
                context.go('/cart');
              },
              child: const Text('Agregar al carrito'),
            ),
          ],
        ),
      ),
    );
  }
}
