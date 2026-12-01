// lib/features/notifications/push/push_controller.dart (সংক্ষেপিত)
enum PushStatus { unavailable, denied, enabled }

class PushController extends Notifier<PushStatus> {
  String? _token;

  @override
  PushStatus build() {
    if (!PushService.isReady) {
      return PushStatus.unavailable;
    }

    final messaging = FirebaseMessaging.instance;

    final subscriptions = <StreamSubscription<Object?>>[
      messaging.onTokenRefresh.listen((token) {
        _token = token;
        unawaited(_register());
      }),
      FirebaseMessaging.onMessage.listen(_onForeground),
      FirebaseMessaging.onMessageOpenedApp.listen(
        (message) => _open(message.data),
      ),
    ];

    ref.onDispose(() {
      for (final subscription in subscriptions) {
        subscription.cancel();
      }
    });

    // sign-in হলে বা organisation বদলালে token আবার register করো।
    ref.listen(
      sessionProvider.select((me) => me?.workspace?.organization.id),
      (_, organizationId) {
        if (organizationId != null) {
          unawaited(_register());
          unawaited(_flush());
        }
      },
      fireImmediately: true,
    );

    // অ্যাপ বন্ধ ছিল, notification চেপে খোলা হলো।
    unawaited(
      messaging.getInitialMessage().then((message) {
        if (message != null) {
          _open(message.data);
        }
      }),
    );

    return PushStatus.enabled;
  }

  Future<void> _register() async {
    if (!PushService.isReady || ref.read(sessionProvider) == null) {
      return;
    }

    try {
      final messaging = FirebaseMessaging.instance;
      final settings = await messaging.requestPermission();

      if (settings.authorizationStatus == AuthorizationStatus.denied) {
        state = PushStatus.denied;

        return;
      }

      final token = await _fetchToken(messaging);

      if (token == null) {
        return;
      }

      _token = token;
      await ref
          .read(deviceRepositoryProvider)
          .register(
            token: token,
            platform: Platform.isIOS ? 'ios' : 'android',
          );
      state = PushStatus.enabled;
    } catch (_) {}
  }

  Future<String?> _fetchToken(FirebaseMessaging messaging) async {
    if (Platform.isIOS) {
      // iOS-এ APNs token আসার আগে getToken() ব্যর্থ হয়।
      for (var attempt = 0; attempt < 5; attempt++) {
        if (await messaging.getAPNSToken() != null) {
          break;
        }

        await Future<void>.delayed(const Duration(seconds: 1));
      }
    }

    return messaging.getToken();
  }

  void _onForeground(RemoteMessage message) {
    // অ্যাপ খোলা অবস্থায় OS নিজে কিছু দেখায় না, তাই ডেটা তাজা করি...
    ref.invalidate(unreadCountProvider);
    ref.invalidate(notificationsControllerProvider(true));
    ref.invalidate(notificationsControllerProvider(false));

    // ...আর নিজেরাই একটা SnackBar দেখাই (rootMessengerKey দিয়ে)।
  }
}

final pushControllerProvider = NotifierProvider<PushController, PushStatus>(
  PushController.new,
);
