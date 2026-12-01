import 'package:go_router/go_router.dart';
import 'package:material_ui/material_ui.dart';

class PagePlaceholder extends StatelessWidget {
  const PagePlaceholder({super.key, required this.title});

  final String title;

  @override
  Widget build(BuildContext context) {
    return Scaffold(body: Center(child: Text(title)));
  }
}

void main() {
  runApp(MaterialApp.router(routerConfig: buildRouter(signedIn: false)));
}
