import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../core/network/api_client.dart';
import '../../core/theme/app_theme.dart';
import '../../core/widgets/premium_scaffold.dart';
import '../../models/reward.dart';
import '../auth/auth_controller.dart';

final rewardsProvider = FutureProvider<List<Reward>>((ref) async {
  final api = ref.read(apiClientProvider);
  final response = await api.dio.get('/rewards');
  return (response.data['items'] as List).map((item) => Reward.fromJson(item)).toList();
});

class RewardsScreen extends ConsumerWidget {
  const RewardsScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final rewards = ref.watch(rewardsProvider);
    final user = ref.watch(authControllerProvider).user;

    return PremiumScaffold(
      title: 'Rewards',
      child: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          Container(
            padding: const EdgeInsets.all(18),
            decoration: BoxDecoration(color: AppColors.neon.withValues(alpha: .11), borderRadius: BorderRadius.circular(8)),
            child: Row(
              children: [
                const Icon(Icons.workspace_premium_rounded, color: AppColors.neon, size: 34),
                const SizedBox(width: 14),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text('${user?.points ?? 0} puntos', style: const TextStyle(fontSize: 24, fontWeight: FontWeight.w800)),
                      Text('Nivel ${user?.level ?? 'Velvet'} · streak ${user?.streak ?? 0}', style: TextStyle(color: Colors.white.withValues(alpha: .6))),
                    ],
                  ),
                ),
              ],
            ),
          ),
          const SizedBox(height: 18),
          rewards.when(
            loading: () => const Center(child: CircularProgressIndicator()),
            error: (error, _) => Text(error.toString()),
            data: (items) => Column(
              children: [
                for (final reward in items)
                  Card(
                    child: ListTile(
                      leading: Icon(reward.locked ? Icons.lock_rounded : Icons.card_giftcard_rounded, color: reward.locked ? Colors.white38 : AppColors.neon),
                      title: Text(reward.name),
                      subtitle: Text(reward.description),
                      trailing: Text('${reward.pointsCost} pts'),
                    ),
                  ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}
