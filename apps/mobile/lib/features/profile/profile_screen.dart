import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../core/theme/app_theme.dart';
import '../../core/widgets/premium_scaffold.dart';
import '../auth/auth_controller.dart';

class ProfileScreen extends ConsumerWidget {
  const ProfileScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final auth = ref.watch(authControllerProvider);
    final user = auth.user;

    return PremiumScaffold(
      title: 'Perfil',
      child: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          Card(
            child: Padding(
              padding: const EdgeInsets.all(18),
              child: Row(
                children: [
                  CircleAvatar(
                    radius: 34,
                    backgroundColor: AppColors.neon,
                    child: Text(user?.name.substring(0, 1).toUpperCase() ?? 'H', style: const TextStyle(color: AppColors.obsidian, fontSize: 28, fontWeight: FontWeight.w800)),
                  ),
                  const SizedBox(width: 16),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(user?.name ?? '', style: const TextStyle(fontSize: 20, fontWeight: FontWeight.w800)),
                        Text(user?.email ?? '', style: TextStyle(color: Colors.white.withValues(alpha: .55))),
                        Text('Codigo referido: ${user?.referralCode ?? ''}', style: const TextStyle(color: AppColors.neon)),
                      ],
                    ),
                  ),
                ],
              ),
            ),
          ),
          const SizedBox(height: 12),
          _Tile(icon: Icons.favorite_rounded, title: 'Favoritos', onTap: () => context.go('/wishlist')),
          _Tile(icon: Icons.local_shipping_rounded, title: 'Tracking de pedidos', onTap: () => context.go('/orders')),
          _Tile(icon: Icons.workspace_premium_rounded, title: 'Membresia VIP', onTap: () => context.go('/rewards')),
          _Tile(icon: Icons.notifications_rounded, title: 'Notificaciones push', onTap: () {}),
          _Tile(icon: Icons.privacy_tip_rounded, title: 'Aviso de privacidad', onTap: () => context.go('/legal/privacidad')),
          _Tile(icon: Icons.description_rounded, title: 'Terminos y condiciones', onTap: () => context.go('/legal/terminos')),
          _Tile(icon: Icons.local_shipping_rounded, title: 'Politica de envios', onTap: () => context.go('/legal/envios')),
          _Tile(icon: Icons.assignment_return_rounded, title: 'Politica de devoluciones', onTap: () => context.go('/legal/devoluciones')),
          const SizedBox(height: 24),
          OutlinedButton(
            onPressed: () async {
              await ref.read(authControllerProvider.notifier).logout();
              if (context.mounted) context.go('/login');
            },
            child: const Text('Cerrar sesion'),
          ),
        ],
      ),
    );
  }
}

class _Tile extends StatelessWidget {
  const _Tile({required this.icon, required this.title, required this.onTap});
  final IconData icon;
  final String title;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    return Card(
      child: ListTile(
        leading: Icon(icon, color: AppColors.neon),
        title: Text(title),
        trailing: const Icon(Icons.chevron_right_rounded),
        onTap: onTap,
      ),
    );
  }
}
