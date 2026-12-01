class RoomType {
  const RoomType({
    required this.id,
    required this.name,
    required this.baseRateMinor,
    required this.currency,
    this.description,
  });

  final int id;
  final String name;
  final int baseRateMinor;
  final String currency;
  final String? description;

  factory RoomType.fromJson(Map<String, dynamic> json) {
    return RoomType(
      id: json['id'] as int,
      name: json['name'] as String,
      baseRateMinor: json['base_rate_minor'] as int,
      currency: json['currency'] as String,
      description: json['description'] as String?,
    );
  }
}

void main() {
  final room = RoomType.fromJson({
    'id': 1,
    'name': 'Deluxe',
    'base_rate_minor': 1250000,
    'currency': 'BDT',
    'description': null,
  });

  print('${room.name}: ${room.baseRateMinor / 100} ${room.currency}');
}
