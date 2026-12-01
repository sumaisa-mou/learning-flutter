enum ReservationStatus {
  confirmed,
  checkedIn,
  checkedOut,
  cancelled,
  noShow,
  unknown;

  static ReservationStatus fromApi(String? value) {
    return switch (value) {
      'confirmed' => ReservationStatus.confirmed,
      'checked_in' => ReservationStatus.checkedIn,
      'checked_out' => ReservationStatus.checkedOut,
      'cancelled' => ReservationStatus.cancelled,
      'no_show' => ReservationStatus.noShow,
      _ => ReservationStatus.unknown,
    };
  }
}

void main() {
  final raw = ['confirmed', 'checked_in', 'vip_hold'];
  final statuses = raw.map(ReservationStatus.fromApi).toList();

  final counts = <ReservationStatus, int>{};
  for (final status in statuses) {
    counts[status] = (counts[status] ?? 0) + 1;
  }

  print(counts);
}
