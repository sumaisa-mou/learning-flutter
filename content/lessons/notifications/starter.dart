// backend notification-এর সাথে `route` পাঠায়, যেমন 'reservation/42'।
// এটাকে অ্যাপের go_router ঠিকানায় বদলাতে হবে।

const notificationsPath = '/notifications';

String reservationPath(int id) => '/reservations/$id';

String workOrderPath(int id) => '/maintenance/$id';

// TODO: String notificationLocation(String? route) লেখো।

void main() {
  // প্রত্যাশিত ফল ডান পাশের comment-এ।
  // print(notificationLocation('reservation/42')); // /reservations/42
  // print(notificationLocation('maintenance/7')); // /maintenance/7
  // print(notificationLocation('reservation/abc')); // /notifications
  // print(notificationLocation('invoice/3')); // /notifications
  // print(notificationLocation(null)); // /notifications
}
