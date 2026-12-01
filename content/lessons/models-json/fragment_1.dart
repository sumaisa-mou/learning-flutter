class FrontDeskSummary {
  const FrontDeskSummary({
    required this.arrivals,
    required this.arrived,
    required this.inHouse,
  });

  final int arrivals;
  final int arrived;
  final int inHouse;

  factory FrontDeskSummary.fromJson(Map<String, dynamic> json) {
    return FrontDeskSummary(
      arrivals: json['arrivals'] as int,
      arrived: json['arrived'] as int,
      inHouse: json['in_house'] as int,
    );
  }
}
