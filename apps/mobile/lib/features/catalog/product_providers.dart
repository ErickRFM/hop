import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../core/network/api_client.dart';
import '../../models/product.dart';

final productQueryProvider = StateProvider<String>((ref) => '');
final selectedTagProvider = StateProvider<String?>((ref) => null);

final productsProvider = FutureProvider<List<Product>>((ref) async {
  final api = ref.read(apiClientProvider);
  final query = ref.watch(productQueryProvider);
  final tag = ref.watch(selectedTagProvider);
  final response = await api.dio.get('/products', queryParameters: {
    if (query.isNotEmpty) 'q': query,
    if (tag != null) 'tags': tag,
    'limit': 30,
  });
  return (response.data['items'] as List).map((item) => Product.fromJson(item)).toList();
});

final featuredProductsProvider = FutureProvider<List<Product>>((ref) async {
  final api = ref.read(apiClientProvider);
  final response = await api.dio.get('/products', queryParameters: {'featured': true, 'limit': 8});
  return (response.data['items'] as List).map((item) => Product.fromJson(item)).toList();
});

final productDetailProvider = FutureProvider.family<Product, String>((ref, slug) async {
  final api = ref.read(apiClientProvider);
  final response = await api.dio.get('/products/$slug');
  return Product.fromJson(response.data['product']);
});
