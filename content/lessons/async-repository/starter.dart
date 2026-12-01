Future<void> main() async {
  final RoomRepository repository = MockRoomRepository();
  final names = await repository.loadNames();
  print(names);
}
