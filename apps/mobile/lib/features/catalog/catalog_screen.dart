import 'package:cached_network_image/cached_network_image.dart';
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';
import 'package:intl/intl.dart';

import '../../core/theme/app_theme.dart';
import '../../core/widgets/premium_scaffold.dart';
import '../../core/widgets/skeletons.dart';
import '../cart/cart_controller.dart';
import 'product_providers.dart';

class CatalogScreen extends ConsumerWidget {
  const CatalogScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final products = ref.watch(productsProvider);
    final query = ref.watch(productQueryProvider);
    final selectedTag = ref.watch(selectedTagProvider);
    final money = NumberFormat.currency(locale: 'es_MX', symbol: r'$');
    const tags = ['premium', 'recargable', 'parejas', 'vip', 'cuidado'];

    return PremiumScaffold(
      title: 'Catálogo',
      child: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          TextField(
            decoration: const InputDecoration(prefixIcon: Icon(Icons.search_rounded), hintText: 'Buscar por nombre, tag o intención'),
            onChanged: (value) => ref.read(productQueryProvider.notifier).state = value,
          ),
          const SizedBox(height: 12),
          SizedBox(
            height: 42,
            child: ListView.separated(
              scrollDirection: Axis.horizontal,
              itemCount: tags.length,
              separatorBuilder: (_, __) => const SizedBox(width: 8),
              itemBuilder: (_, index) {
                final tag = tags[index];
                final selected = selectedTag == tag;
                return ChoiceChip(
                  label: Text(tag),
                  selected: selected,
                  onSelected: (_) => ref.read(selectedTagProvider.notifier).state = selected ? null : tag,
                );
              },
            ),
          ),
          if (query.isNotEmpty) Padding(padding: const EdgeInsets.only(top: 12), child: Text('Resultados para "$query"', style: TextStyle(color: Colors.white.withValues(alpha: .55)))),
          const SizedBox(height: 16),
          products.when(
            loading: () => const ProductSkeletonGrid(),
            error: (error, _) => Text(error.toString()),
            data: (items) => GridView.builder(
              shrinkWrap: true,
              physics: const NeverScrollableScrollPhysics(),
              itemCount: items.length,
              gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(crossAxisCount: 2, childAspectRatio: .63, crossAxisSpacing: 12, mainAxisSpacing: 12),
              itemBuilder: (_, index) {
                final product = items[index];
                return GestureDetector(
                  onTap: () => context.go('/product/${product.slug}'),
                  child: Card(
                    clipBehavior: Clip.antiAlias,
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Expanded(
                          child: CachedNetworkImage(
                            imageUrl: product.images.isNotEmpty ? product.images.first : '',
                            fit: BoxFit.cover,
                            width: double.infinity,
                          ),
                        ),
                        Padding(
                          padding: const EdgeInsets.all(10),
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text(product.name, maxLines: 1, overflow: TextOverflow.ellipsis, style: const TextStyle(fontWeight: FontWeight.w700)),
                              const SizedBox(height: 4),
                              Text(money.format(product.price), style: const TextStyle(color: AppColors.neon)),
                              IconButton(
                                onPressed: () => ref.read(cartControllerProvider.notifier).add(product),
                                icon: const Icon(Icons.add_shopping_cart_rounded),
                              ),
                            ],
                          ),
                        ),
                      ],
                    ),
                  ),
                );
              },
            ),
          ),
        ],
      ),
    );
  }
}
