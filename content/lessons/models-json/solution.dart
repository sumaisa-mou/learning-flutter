class Guest {
  const Guest({
    required this.id,
    required this.fullName,
    this.email,
    this.phone,
  });

  final int id;
  final String fullName;
  final String? email;
  final String? phone;

  factory Guest.fromJson(Map<String, dynamic> json) {
    return Guest(
      id: json['id'] as int,
      fullName: json['full_name'] as String,
      email: json['email'] as String?,
      phone: json['phone'] as String?,
    );
  }
}

void main() {
  final guest = Guest.fromJson({
    'id': 7,
    'full_name': 'Rahim Uddin',
    'email': null,
    'phone': '01700000000',
  });

  print('${guest.fullName} ${guest.email} ${guest.phone}');
}
