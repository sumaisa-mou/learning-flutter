import 'package:material_ui/material_ui.dart';

class GuestSearchField extends StatefulWidget {
  const GuestSearchField({super.key});

  @override
  State<GuestSearchField> createState() => _GuestSearchFieldState();
}

class _GuestSearchFieldState extends State<GuestSearchField> {
  final _controller = TextEditingController();

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return TextField(
      controller: _controller,
      decoration: InputDecoration(
        hintText: 'Search guests',
        suffixIcon: IconButton(
          icon: const Icon(Icons.clear),
          onPressed: _controller.clear,
        ),
      ),
    );
  }
}

void main() {
  runApp(
    const MaterialApp(
      home: Scaffold(
        body: Padding(
          padding: EdgeInsets.all(16),
          child: GuestSearchField(),
        ),
      ),
    ),
  );
}
