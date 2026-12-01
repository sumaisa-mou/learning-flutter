String contactLine(String hotel, String? phone) {
  final contact = phone ?? 'No phone';
  final length = phone?.length;

  return '$hotel: $contact (length ${length ?? 0})';
}

void main() {
  const hotel = 'RoomAnchor';
  final int rooms = 24;

  print('$hotel has $rooms rooms');
  print(contactLine(hotel, null));
  print(contactLine(hotel, '01700000000'));
}
