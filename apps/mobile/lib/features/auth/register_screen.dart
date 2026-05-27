import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../core/widgets/premium_scaffold.dart';
import 'auth_controller.dart';

class RegisterScreen extends ConsumerStatefulWidget {
  const RegisterScreen({super.key});

  @override
  ConsumerState<RegisterScreen> createState() => _RegisterScreenState();
}

class _RegisterScreenState extends ConsumerState<RegisterScreen> {
  final name = TextEditingController();
  final email = TextEditingController();
  final password = TextEditingController();
  final referral = TextEditingController();
  final formKey = GlobalKey<FormState>();

  @override
  Widget build(BuildContext context) {
    return PremiumScaffold(
      title: 'Registro',
      showNav: false,
      child: ListView(
        padding: const EdgeInsets.all(24),
        children: [
          const Text('Crea tu cuenta Velvet', style: TextStyle(fontSize: 32, fontWeight: FontWeight.w800)),
          const SizedBox(height: 8),
          Text('Recibe puntos de bienvenida y desbloquea recompensas.', style: TextStyle(color: Colors.white.withValues(alpha: .55))),
          const SizedBox(height: 24),
          Form(
            key: formKey,
            child: Column(
              children: [
                TextFormField(controller: name, decoration: const InputDecoration(labelText: 'Nombre'), validator: (v) => v!.length > 1 ? null : 'Requerido'),
                const SizedBox(height: 14),
                TextFormField(controller: email, decoration: const InputDecoration(labelText: 'Email'), validator: (v) => v!.contains('@') ? null : 'Email inválido'),
                const SizedBox(height: 14),
                TextFormField(controller: password, obscureText: true, decoration: const InputDecoration(labelText: 'Password'), validator: (v) => v!.length >= 8 ? null : 'Mínimo 8 caracteres'),
                const SizedBox(height: 14),
                TextFormField(controller: referral, decoration: const InputDecoration(labelText: 'Código referido opcional')),
                const SizedBox(height: 20),
                ElevatedButton(
                  onPressed: () async {
                    if (!formKey.currentState!.validate()) return;
                    await ref.read(authControllerProvider.notifier).register(name.text, email.text, password.text, referralCode: referral.text);
                    if (context.mounted) context.go('/home');
                  },
                  child: const Text('Crear cuenta'),
                ),
              ],
            ),
          ),
          TextButton(onPressed: () => context.go('/login'), child: const Text('Ya tengo cuenta')),
        ],
      ),
    );
  }
}
