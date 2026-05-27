# Hush Haven Mobile

La carpeta contiene la app Flutter completa con `android/`, `ios/`, navegación, providers, servicios, pantallas, tema y modelos.

Si necesitas regenerar carpetas nativas Android/iOS:

```powershell
cd apps/mobile
flutter create . --platforms android,ios --project-name hush_haven
flutter pub get
flutter run --dart-define=API_URL=http://10.0.2.2:4000/api
```

Para emulador Android usa `10.0.2.2`; para dispositivo físico usa la IP local de tu máquina.
