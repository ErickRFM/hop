import 'package:cached_network_image/cached_network_image.dart';
import 'package:carousel_slider/carousel_slider.dart';
import 'package:flutter/material.dart';
import 'package:flutter_animate/flutter_animate.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';
import 'package:intl/intl.dart';

import '../../core/theme/app_theme.dart';
import '../../core/widgets/premium_scaffold.dart';
import '../../core/widgets/skeletons.dart';
import '../auth/auth_controller.dart';
import '../cart/cart_controller.dart';
import '../catalog/product_providers.dart';

class HomeScreen extends ConsumerWidget {
  const HomeScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final products = ref.watch(featuredProductsProvider);
    final auth = ref.watch(authControllerProvider);
    final money = NumberFormat.currency(locale: 'es_MX', symbol: r'$');

    return PremiumScaffold(
      title: 'Hush Haven',
      actions: [
        IconButton(onPressed: () => context.go('/wishlist'), icon: const Icon(Icons.favorite_border_rounded)),
        IconButton(onPressed: () => context.go('/cart'), icon: const Icon(Icons.shopping_bag_outlined)),
      ],
      child: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          Container(
            padding: const EdgeInsets.all(18),
            decoration: BoxDecoration(
              borderRadius: BorderRadius.circular(8),
              color: Colors.white.withValues(alpha: .07),
              border: Border.all(color: Colors.white.withValues(alpha: .09)),
            ),
            child: Row(
              children: [
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text('Hola, ${auth.user?.name ?? 'Velvet'}', style: const TextStyle(fontSize: 22, fontWeight: FontWeight.w800)),
                      const SizedBox(height: 8),
                      Text('${auth.user?.level ?? 'Velvet'} · ${auth.user?.points ?? 0} pts · streak ${auth.user?.streak ?? 0} días',
                          style: TextStyle(color: Colors.white.withValues(alpha: .6))),
                    ],
                  ),
                ),
                const Icon(Icons.local_fire_department_rounded, color: AppColors.neon),
              ],
            ),
          ).animate().fadeIn().slideY(begin: .08),
          const SizedBox(height: 18),
          products.when(
            loading: () => const ProductSkeletonGrid(),
            error: (error, _) => _ErrorBox(message: error.toString()),
            data: (items) => Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                CarouselSlider(
                  options: CarouselOptions(height: 280, viewportFraction: .86, enlargeCenterPage: true, autoPlay: true),
                  items: items.map((product) {
                    return GestureDetector(
                      onTap: () => context.go('/product/${product.slug}'),
                      child: ClipRRect(
                        borderRadius: BorderRadius.circular(8),
                        child: Stack(
                          fit: StackFit.expand,
                          children: [
                            CachedNetworkImage(imageUrl: product.images.isNotEmpty ? product.images.first : '', fit: BoxFit.cover),
                            DecoratedBox(decoration: BoxDecoration(gradient: LinearGradient(begin: Alignment.topCenter, end: Alignment.bottomCenter, colors: [Colors.transparent, Colors.black.withValues(alpha: .82)]))),
                            Positioned(
                              left: 18,
                              right: 18,
                              bottom: 18,
                              child: Column(
                                crossAxisAlignment: CrossAxisAlignment.start,
                                children: [
                                  Text(product.name, style: const TextStyle(fontSize: 22, fontWeight: FontWeight.w800)),
                                  Text(money.format(product.price), style: const TextStyle(color: AppColors.neon, fontWeight: FontWeight.w700)),
                                ],
                              ),
                            ),
                          ],
                        ),
                      ),
                    );
                  }).toList(),
                ),
                const SizedBox(height: 20),
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    const Text('Recomendados', style: TextStyle(fontSize: 20, fontWeight: FontWeight.w800)),
                    TextButton(onPressed: () => context.go('/catalog'), child: const Text('Ver todo')),
                  ],
                ),
                const SizedBox(height: 10),
                for (final product in items.take(4))
                  Card(
                    child: ListTile(
                      onTap: () => context.go('/product/${product.slug}'),
                      leading: ClipRRect(
                        borderRadius: BorderRadius.circular(8),
                        child: CachedNetworkImage(imageUrl: product.images.isNotEmpty ? product.images.first : '', width: 58, height: 58, fit: BoxFit.cover),
                      ),
                      title: Text(product.name),
                      subtitle: Text(product.subtitle ?? product.tags.join(' · ')),
                      trailing: IconButton(
                        icon: const Icon(Icons.add_shopping_cart_rounded),
                        onPressed: () => ref.read(cartControllerProvider.notifier).add(product),
                      ),
                    ),
                  ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

class _ErrorBox extends StatelessWidget {
  const _ErrorBox({required this.message});
  final String message;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(color: Colors.red.withValues(alpha: .12), borderRadius: BorderRadius.circular(8)),
      child: Text(message),
    );
  }
}
