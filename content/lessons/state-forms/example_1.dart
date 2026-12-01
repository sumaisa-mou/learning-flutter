import 'package:material_ui/material_ui.dart';

class RememberMeForm extends StatefulWidget {
  const RememberMeForm({super.key});

  @override
  State<RememberMeForm> createState() => _RememberMeFormState();
}

class _RememberMeFormState extends State<RememberMeForm> {
  final _emailController = TextEditingController();
  bool _remember = false;

  @override
  void dispose() {
    _emailController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        TextField(
          controller: _emailController,
          decoration: const InputDecoration(labelText: 'Email'),
        ),
        CheckboxListTile(
          value: _remember,
          title: const Text('Remember me'),
          onChanged: (value) {
            setState(() {
              _remember = value ?? false;
            });
          },
        ),
      ],
    );
  }
}

void main() {
  runApp(
    const MaterialApp(
      home: Scaffold(
        body: Padding(padding: EdgeInsets.all(16), child: RememberMeForm()),
      ),
    ),
  );
}
