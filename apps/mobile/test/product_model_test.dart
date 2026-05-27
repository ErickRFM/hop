import 'package:flutter_test/flutter_test.dart';
import 'package:hush_haven/models/product.dart';

void main() {
  test('parses product json from API', () {
    final product = Product.fromJson({
      '_id': 'p1',
      'name': 'Aura Silk Massager',
      'slug': 'aura-silk-massager',
      'description': 'Premium care',
      'price': 1890,
      'stock': 4,
      'images': [
        {'url': 'https://example.com/aura.webp'}
      ],
      'tags': ['premium', 'recargable'],
      'ratingAverage': 4.8,
      'isFeatured': true,
    });

    expect(product.id, 'p1');
    expect(product.price, 1890);
    expect(product.images.single, 'https://example.com/aura.webp');
    expect(product.isFeatured, isTrue);
  });
}
