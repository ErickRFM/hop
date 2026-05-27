class AppUser {
  const AppUser({
    required this.id,
    required this.name,
    required this.email,
    required this.role,
    required this.points,
    required this.level,
    required this.streak,
    required this.referralCode,
  });

  final String id;
  final String name;
  final String email;
  final String role;
  final int points;
  final String level;
  final int streak;
  final String referralCode;

  factory AppUser.fromJson(Map<String, dynamic> json) {
    final gamification = json['gamification'] ?? {};
    return AppUser(
      id: json['id'] ?? json['_id'] ?? '',
      name: json['name'] ?? '',
      email: json['email'] ?? '',
      role: json['role'] ?? 'user',
      points: (gamification['points'] as num? ?? 0).toInt(),
      level: gamification['level'] ?? 'Velvet',
      streak: (gamification['streak'] as num? ?? 0).toInt(),
      referralCode: json['referralCode'] ?? '',
    );
  }
}
