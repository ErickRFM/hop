class Order {
  const Order({required this.id, required this.orderNumber, required this.status, required this.total, required this.createdAt});

  final String id;
  final String orderNumber;
  final String status;
  final double total;
  final DateTime createdAt;

  factory Order.fromJson(Map<String, dynamic> json) {
    return Order(
      id: json['_id'] ?? json['id'],
      orderNumber: json['orderNumber'] ?? '',
      status: json['status'] ?? 'created',
      total: (json['total'] as num? ?? 0).toDouble(),
      createdAt: DateTime.tryParse(json['createdAt'] ?? '') ?? DateTime.now(),
    );
  }
}
