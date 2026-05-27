import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:shared_preferences/shared_preferences.dart';

import '../../core/network/api_client.dart';
import '../../models/app_user.dart';

final authControllerProvider = StateNotifierProvider<AuthController, AuthState>((ref) {
  return AuthController(ref.read(apiClientProvider))..restore();
});

class AuthState {
  const AuthState({
    this.user,
    this.loading = false,
    this.error,
    this.hasSeenOnboarding = false,
  });

  final AppUser? user;
  final bool loading;
  final String? error;
  final bool hasSeenOnboarding;

  bool get isAuthenticated => user != null;

  AuthState copyWith({AppUser? user, bool? loading, String? error, bool? hasSeenOnboarding, bool clearUser = false}) {
    return AuthState(
      user: clearUser ? null : user ?? this.user,
      loading: loading ?? this.loading,
      error: error,
      hasSeenOnboarding: hasSeenOnboarding ?? this.hasSeenOnboarding,
    );
  }
}

class AuthController extends StateNotifier<AuthState> {
  AuthController(this._api) : super(const AuthState());

  final ApiClient _api;

  Future<void> restore() async {
    final prefs = await SharedPreferences.getInstance();
    state = state.copyWith(hasSeenOnboarding: prefs.getBool('hasSeenOnboarding') ?? false);
    final token = prefs.getString('accessToken');
    if (token == null) return;
    try {
      final response = await _api.dio.get('/auth/me');
      state = state.copyWith(user: AppUser.fromJson(response.data['user']));
    } catch (_) {
      await prefs.remove('accessToken');
      await prefs.remove('refreshToken');
    }
  }

  Future<void> completeOnboarding() async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.setBool('hasSeenOnboarding', true);
    state = state.copyWith(hasSeenOnboarding: true);
  }

  Future<void> login(String email, String password) async {
    await _authenticate('/auth/login', {'email': email, 'password': password});
  }

  Future<void> register(String name, String email, String password, {String? referralCode}) async {
    await _authenticate('/auth/register', {
      'name': name,
      'email': email,
      'password': password,
      if (referralCode?.isNotEmpty == true) 'referralCode': referralCode,
    });
  }

  Future<void> _authenticate(String path, Map<String, dynamic> data) async {
    state = state.copyWith(loading: true);
    try {
      final response = await _api.dio.post(path, data: data);
      final prefs = await SharedPreferences.getInstance();
      await prefs.setString('accessToken', response.data['tokens']['accessToken']);
      await prefs.setString('refreshToken', response.data['tokens']['refreshToken']);
      state = state.copyWith(user: AppUser.fromJson(response.data['user']), loading: false);
    } catch (error) {
      state = state.copyWith(loading: false, error: error.toString());
      rethrow;
    }
  }

  Future<void> logout() async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.remove('accessToken');
    await prefs.remove('refreshToken');
    state = state.copyWith(clearUser: true);
  }
}
