import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import '../theme/app_theme.dart';

class PremiumScaffold extends StatelessWidget {
  const PremiumScaffold({
    super.key,
    required this.title,
    required this.child,
    this.actions = const [],
    this.showNav = true,
  });

  final String title;
  final Widget child;
  final List<Widget> actions;
  final bool showNav;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        backgroundColor: AppColors.obsidian.withValues(alpha: .86),
        title: Text(title, style: const TextStyle(fontWeight: FontWeight.w700)),
        actions: actions,
      ),
      body: DecoratedBox(
        decoration: BoxDecoration(
          gradient: RadialGradient(
            center: Alignment.topLeft,
            radius: 1.25,
            colors: [AppColors.neon.withValues(alpha: .12), AppColors.obsidian],
          ),
        ),
        child: SafeArea(child: child),
      ),
      bottomNavigationBar: showNav ? const PremiumBottomNav() : null,
    );
  }
}

class PremiumBottomNav extends StatelessWidget {
  const PremiumBottomNav({super.key});

  @override
  Widget build(BuildContext context) {
    final location = GoRouterState.of(context).uri.path;
    final items = [
      ('/home', Icons.home_rounded, 'Home'),
      ('/catalog', Icons.grid_view_rounded, 'Catálogo'),
      ('/rewards', Icons.workspace_premium_rounded, 'Rewards'),
      ('/cart', Icons.shopping_bag_rounded, 'Carrito'),
      ('/profile', Icons.person_rounded, 'Perfil'),
    ];

    return NavigationBar(
      backgroundColor: AppColors.ink,
      indicatorColor: AppColors.neon.withValues(alpha: .14),
      selectedIndex: items.indexWhere((item) => location.startsWith(item.$1)).clamp(0, items.length - 1),
      onDestinationSelected: (index) => context.go(items[index].$1),
      destinations: [
        for (final item in items) NavigationDestination(icon: Icon(item.$2), label: item.$3),
      ],
    );
  }
}
