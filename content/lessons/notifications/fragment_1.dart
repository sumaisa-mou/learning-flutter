// lib/features/notifications/push/push_service.dart (হুবহু)
abstract final class PushService {
  static bool _ready = false;

  static bool get isReady => _ready;

  static Future<void> initialise() async {
    const apiKey = String.fromEnvironment('FIREBASE_API_KEY');

    try {
      if (apiKey.isEmpty) {
        await Firebase.initializeApp();
      } else {
        await Firebase.initializeApp(
          options: const FirebaseOptions(
            apiKey: apiKey,
            appId: String.fromEnvironment('FIREBASE_APP_ID'),
            messagingSenderId: String.fromEnvironment(
              'FIREBASE_MESSAGING_SENDER_ID',
            ),
            projectId: String.fromEnvironment('FIREBASE_PROJECT_ID'),
          ),
        );
      }

      _ready = true;
    } catch (_) {
      _ready = false;
    }
  }
}

// lib/main.dart
Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();
  await PushService.initialise();
  runApp(const ProviderScope(child: App()));
}
