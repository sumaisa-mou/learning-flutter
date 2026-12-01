import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';

class Greeting extends StatelessWidget {
  const Greeting({super.key, required this.name});

  final String name;

  @override
  Widget build(BuildContext context) {
    return Text('Hello, $name');
  }
}

void main() {
  testWidgets('shows the guest name', (tester) async {
    await tester.pumpWidget(
      const MaterialApp(home: Scaffold(body: Greeting(name: 'Rahim'))),
    );

    expect(find.text('Hello, Rahim'), findsOneWidget);
  });
}
