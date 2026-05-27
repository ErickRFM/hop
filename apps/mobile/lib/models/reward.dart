class Reward {
  const Reward({
    required this.id,
    required this.name,
    required this.description,
    required this.pointsCost,
    required this.type,
    this.locked = false,
  });

  final String id;
  final String name;
  final String description;
  final int pointsCost;
  final String type;
  final bool locked;

  factory Reward.fromJson(Map<String, dynamic> json) {
    return Reward(
      id: json['_id'] ?? json['id'],
      name: json['name'] ?? '',
      description: json['description'] ?? '',
      pointsCost: (json['pointsCost'] as num? ?? 0).toInt(),
      type: json['type'] ?? 'coupon',
      locked: json['locked'] ?? false,
    );
  }
}
