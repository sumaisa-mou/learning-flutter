import 'dart:convert';

class Guest {
  const Guest({required this.id, required this.fullName});

  final int id;
  final String fullName;

  factory Guest.fromJson(Map<String, dynamic> json) {
    return Guest(id: json['id'] as int, fullName: json['full_name'] as String);
  }
}

abstract class GuestRepository {
  Future<Guest> find(int id);
}

class MockGuestRepository implements GuestRepository {
  @override
  Future<Guest> find(int id) async {
    await Future<void>.delayed(const Duration(milliseconds: 300));
    const text = '{"id": 7, "full_name": "Rahim Uddin"}';

    return Guest.fromJson(jsonDecode(text) as Map<String, dynamic>);
  }
}

Future<void> main() async {
  final GuestRepository repository = MockGuestRepository();

  try {
    final guest = await repository.find(7);
    print(guest.fullName);
  } catch (error) {
    print('Failed: $error');
  }
}
