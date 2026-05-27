import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../models/cart_item.dart';
import '../../models/product.dart';

final cartControllerProvider = StateNotifierProvider<CartController, List<CartItem>>((ref) => CartController());

class CartController extends StateNotifier<List<CartItem>> {
  CartController() : super(const []);

  double get subtotal => state.fold(0, (sum, item) => sum + item.total);
  int get count => state.fold(0, (sum, item) => sum + item.quantity);

  void add(Product product) {
    final index = state.indexWhere((item) => item.product.id == product.id);
    if (index == -1) {
      state = [...state, CartItem(product: product)];
      return;
    }
    state = [
      for (var i = 0; i < state.length; i++)
        if (i == index) state[i].copyWith(quantity: state[i].quantity + 1) else state[i],
    ];
  }

  void decrement(Product product) {
    state = [
      for (final item in state)
        if (item.product.id == product.id && item.quantity > 1) item.copyWith(quantity: item.quantity - 1) else item,
    ];
  }

  void remove(Product product) {
    state = state.where((item) => item.product.id != product.id).toList();
  }

  void clear() => state = const [];
}
