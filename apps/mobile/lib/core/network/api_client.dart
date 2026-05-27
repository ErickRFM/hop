import 'package:dio/dio.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:shared_preferences/shared_preferences.dart';

final apiClientProvider = Provider<ApiClient>((ref) => ApiClient());

class ApiClient {
  static const configuredApiUrl = String.fromEnvironment('API_URL');
  static const fallbackApiUrl = bool.fromEnvironment('dart.vm.product') ? 'https://api.example.invalid/api' : 'http://10.0.2.2:4000/api';

  ApiClient()
      : dio = Dio(
          BaseOptions(
            baseUrl: configuredApiUrl == '' ? fallbackApiUrl : configuredApiUrl,
            connectTimeout: const Duration(seconds: 12),
            receiveTimeout: const Duration(seconds: 12),
          ),
        ) {
    dio.interceptors.add(InterceptorsWrapper(onRequest: (options, handler) async {
      final prefs = await SharedPreferences.getInstance();
      final token = prefs.getString('accessToken');
      if (token != null) options.headers['Authorization'] = 'Bearer $token';
      handler.next(options);
    }, onError: (error, handler) async {
      if (error.response?.statusCode == 401) {
        final refreshed = await _refresh();
        if (refreshed) {
          final request = error.requestOptions;
          final response = await dio.fetch(request);
          return handler.resolve(response);
        }
      }
      handler.next(error);
    }));
  }

  final Dio dio;

  Future<bool> _refresh() async {
    final prefs = await SharedPreferences.getInstance();
    final refreshToken = prefs.getString('refreshToken');
    if (refreshToken == null) return false;
    try {
      final response = await dio.post('/auth/refresh', data: {'refreshToken': refreshToken});
      await prefs.setString('accessToken', response.data['tokens']['accessToken']);
      await prefs.setString('refreshToken', response.data['tokens']['refreshToken']);
      return true;
    } catch (_) {
      await prefs.remove('accessToken');
      await prefs.remove('refreshToken');
      return false;
    }
  }
}
