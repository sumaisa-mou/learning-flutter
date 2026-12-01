String describeRoom(String? number, int floor) {
  final shown = number ?? 'Unknown';
  return 'Room $shown, floor $floor';
}

void main() {
  print(describeRoom(null, 2));
  print(describeRoom('101', 1));
}
