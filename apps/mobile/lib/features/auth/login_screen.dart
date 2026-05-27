import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../core/widgets/premium_scaffold.dart';
import 'auth_controller.dart';

class LoginScreen extends ConsumerStatefulWidget {
  const LoginScreen({super.key});

  @override
  ConsumerState<LoginScreen> createState() => _LoginScreenState();
}

class _LoginScreenState extends ConsumerState<LoginScreen> {
  final email = TextEditingController(text: 'cliente@hushhaven.local');
  final password = TextEditingController(text: 'Cliente12345!');
  final formKey = GlobalKey<FormState>();

  @override
  Widget build(BuildContext context) {
    final auth = ref.watch(authControllerProvider);
    return PremiumScaffold(
      title: 'Acceso',
      showNav: false,
      child: ListView(
        padding: const EdgeInsets.all(24),
        children: [
          const SizedBox(height: 28),
          const Text('Tu ritual empieza aquí', style: TextStyle(fontSize: 32, fontWeight: FontWeight.w800)),
          const SizedBox(height: 8),
          Text('Login seguro con JWT y refresh tokens.', style: TextStyle(color: Colors.white.withValues(alpha: .55))),
          const SizedBox(height: 28),
          Form(
            key: formKey,
            child: Column(
              children: [
                TextFormField(controller: email, decoration: const InputDecoration(labelText: 'Email'), validator: _email),
                const SizedBox(height: 14),
                TextFormField(controller: password, obscureText: true, decoration: const InputDecoration(labelText: 'Password'), validator: _password),
                const SizedBox(height: 20),
                ElevatedButton(
                  onPressed: auth.loading ? null : () async {
                    if (!formKey.currentState!.validate()) return;
                    await ref.read(authControllerProvider.notifier).login(email.text.trim(), password.text);
                    if (context.mounted) context.go('/home');
                  },
                  child: Text(auth.loading ? 'Entrando...' : 'Entrar'),
                ),
              ],
            ),
          ),
          TextButton(onPressed: () => context.go('/register'), child: const Text('Crear cuenta')),
        ],
      ),
    );
  }

  String? _email(String? value) => value != null && value.contains('@') ? null : 'Email inválido';
  String? _password(String? value) => value != null && value.length >= 8 ? null : 'Mínimo 8 caracteres';
}
