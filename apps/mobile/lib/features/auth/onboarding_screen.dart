import 'package:flutter/material.dart';
import 'package:flutter_animate/flutter_animate.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../core/theme/app_theme.dart';
import 'auth_controller.dart';

class OnboardingScreen extends ConsumerWidget {
  const OnboardingScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    return Scaffold(
      body: Stack(
        fit: StackFit.expand,
        children: [
          Image.network(
            'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1400&q=88',
            fit: BoxFit.cover,
            color: Colors.black.withValues(alpha: .42),
            colorBlendMode: BlendMode.darken,
            errorBuilder: (_, __, ___) => const DecoratedBox(
              decoration: BoxDecoration(
                gradient: LinearGradient(
                  begin: Alignment.topLeft,
                  end: Alignment.bottomRight,
                  colors: [AppColors.ink, AppColors.obsidian],
                ),
              ),
            ),
          ),
          SafeArea(
            child: Padding(
              padding: const EdgeInsets.all(24),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  const Spacer(),
                  Container(
                    padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 8),
                    decoration: BoxDecoration(color: AppColors.neon.withValues(alpha: .12), borderRadius: BorderRadius.circular(50)),
                    child: const Text('Discreto +18 - Premium - Gamificado', style: TextStyle(color: AppColors.neon)),
                  ).animate().fadeIn().slideY(begin: .2),
                  const SizedBox(height: 20),
                  const Text('Hush Haven', style: TextStyle(fontSize: 48, fontWeight: FontWeight.w800, height: 1.02)),
                  const SizedBox(height: 16),
                  Text(
                    'Bienestar intimo para mayores de 18 anos con entrega neutra, recompensas VIP, streaks diarios y una experiencia discreta desde el primer toque.',
                    style: TextStyle(color: Colors.white.withValues(alpha: .72), height: 1.6),
                  ),
                  const SizedBox(height: 28),
                  ElevatedButton(
                    onPressed: () async {
                      await ref.read(authControllerProvider.notifier).completeOnboarding();
                      if (context.mounted) context.go('/login');
                    },
                    child: const Text('Soy mayor de 18 y quiero entrar'),
                  ),
                ],
              ).animate().fadeIn(duration: 500.ms),
            ),
          ),
        ],
      ),
    );
  }
}
