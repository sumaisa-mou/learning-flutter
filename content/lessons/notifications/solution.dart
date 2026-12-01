// backend notification-এর সাথে `route` পাঠায়, যেমন 'reservation/42'।
// এটাকে অ্যাপের go_router ঠিকানায় বদলাতে হবে।

const notificationsPath = '/notifications';

String reservationPath(int id) => '/reservations/$id';

String workOrderPath(int id) => '/maintenance/$id';

String notificationLocation(String? route) {
  if (route == null || route.isEmpty) {
    return notificationsPath;
  }

  final parts = route.split('/');
  final id = parts.length == 2 ? int.tryParse(parts[1]) : null;

  if (id == null) {
    return notificationsPath;
  }

  return switch (parts[0]) {
    'reservation' => reservationPath(id),
    'maintenance' => workOrderPath(id),
    _ => notificationsPath,
  };
}

void main() {
  print(notificationLocation('reservation/42')); // /reservations/42
  print(notificationLocation('maintenance/7')); // /maintenance/7
  print(notificationLocation('reservation/abc')); // /notifications
  print(notificationLocation('invoice/3')); // /notifications
  print(notificationLocation(null)); // /notifications
}
