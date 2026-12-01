void main() {
  final rooms = [101, 102, 205, 301];
  final firstFloor = rooms.where((room) => room < 200).toList();
  final labels = rooms.map((room) => 'Room $room').toList();
  final all = [...firstFloor, 999];

  final guest = <String, Object?>{
    'id': 7,
    'full_name': 'Rahim Uddin',
    'email': null,
  };
  final name = guest['full_name'] as String;
  final email = guest['email'] as String?;

  print('$firstFloor $labels $all $name ${email ?? '-'}');
}
