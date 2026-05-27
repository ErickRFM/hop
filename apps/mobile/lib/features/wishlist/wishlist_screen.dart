import 'package:flutter/material.dart';

import '../../core/widgets/premium_scaffold.dart';

class WishlistScreen extends StatelessWidget {
  const WishlistScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return PremiumScaffold(
      title: 'Favoritos',
      child: ListView(
        padding: const EdgeInsets.all(16),
        children: const [
          SizedBox(height: 80),
          Center(
            child: Text('Tus favoritos aparecerán aquí. El backend ya expone /products/:id/wishlist para sincronizarlos.'),
          ),
        ],
      ),
    );
  }
}
