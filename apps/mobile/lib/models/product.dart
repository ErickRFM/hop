class Product {
  const Product({
    required this.id,
    required this.name,
    required this.slug,
    required this.description,
    required this.price,
    required this.stock,
    required this.images,
    required this.tags,
    this.subtitle,
    this.ratingAverage = 0,
    this.isFeatured = false,
    this.isRecommended = false,
  });

  final String id;
  final String name;
  final String slug;
  final String description;
  final String? subtitle;
  final double price;
  final int stock;
  final List<String> images;
  final List<String> tags;
  final double ratingAverage;
  final bool isFeatured;
  final bool isRecommended;

  factory Product.fromJson(Map<String, dynamic> json) {
    return Product(
      id: json['_id'] ?? json['id'],
      name: json['name'] ?? '',
      slug: json['slug'] ?? '',
      subtitle: json['subtitle'],
      description: json['description'] ?? '',
      price: (json['price'] as num? ?? 0).toDouble(),
      stock: (json['stock'] as num? ?? 0).toInt(),
      images: ((json['images'] as List?) ?? []).map((item) => item['url'].toString()).toList(),
      tags: ((json['tags'] as List?) ?? []).map((item) => item.toString()).toList(),
      ratingAverage: (json['ratingAverage'] as num? ?? 0).toDouble(),
      isFeatured: json['isFeatured'] ?? false,
      isRecommended: json['isRecommended'] ?? false,
    );
  }
}
