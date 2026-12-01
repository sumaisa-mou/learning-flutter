// lib/features/notifications/push/push_controller.dart (সংক্ষেপিত)
void _open(Map<String, dynamic> data) {
  _pending = data;
  unawaited(_flush());
}

Future<void> _flush() async {
  if (_flushing || _pending == null) {
    return;
  }

  _flushing = true;

  try {
    final router = ref.read(appRouterProvider);

    // সর্বোচ্চ ~10 সেকেন্ড অপেক্ষা: session ফিরে আসুক, splash/sign-in পার হোক।
    for (var attempt = 0; attempt < 50; attempt++) {
      final location = router.routerDelegate.currentConfiguration.uri.path;
      final ready =
          ref.read(sessionProvider) != null &&
          ref.read(accessBlockProvider) == null &&
          location != Routes.splash &&
          location != Routes.signIn &&
          location != Routes.twoFactor;

      if (ready) {
        break;
      }

      if (attempt == 49) {
        return;
      }

      await Future<void>.delayed(const Duration(milliseconds: 200));
    }

    final data = _pending;
    _pending = null;

    if (data == null) {
      return;
    }

    final organizationId = ref.read(sessionProvider)?.workspace?.organization.id;
    final sameOrganisation =
        data['organization_id'] == null ||
        data['organization_id'].toString() == organizationId.toString();
    final notificationId = data['notification_id'] as String?;

    if (notificationId != null && sameOrganisation) {
      unawaited(_markRead(notificationId));
    }

    router.push(
      sameOrganisation
          ? notificationLocation(data['route'] as String?)
          : Routes.notifications,
    );
  } finally {
    _flushing = false;
  }
}
