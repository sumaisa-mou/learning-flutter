class MockDashboardRepository implements DashboardRepository {
  static const _delay = Duration(milliseconds: 700);

  @override
  Future<Dashboard> load() async {
    await Future<void>.delayed(_delay);
    final text = await rootBundle.loadString(
      'assets/mock/dashboard/dashboard.json',
    );

    return Dashboard.fromJson(jsonDecode(text) as Map<String, dynamic>);
  }
}
