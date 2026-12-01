void main() {
  final guest = Guest.fromJson({
    'id': 7,
    'full_name': 'Rahim Uddin',
    'email': null,
    'phone': '01700000000',
  });

  print('${guest.fullName} ${guest.email} ${guest.phone}');
}
