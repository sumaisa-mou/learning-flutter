import 'dart:convert';

abstract class RoomRepository {
  Future<List<String>> loadNames();
}

class MockRoomRepository implements RoomRepository {
  @override
  Future<List<String>> loadNames() async {
    await Future<void>.delayed(const Duration(milliseconds: 300));
    const text = '["101", "102", "205"]';
    final list = jsonDecode(text) as List<dynamic>;

    return list.map((item) => item as String).toList();
  }
}

Future<void> main() async {
  final RoomRepository repository = MockRoomRepository();
  final names = await repository.loadNames();
  print(names);
}
