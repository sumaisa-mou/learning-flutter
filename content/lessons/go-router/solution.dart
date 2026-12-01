import 'package:go_router/go_router.dart';
import 'package:material_ui/material_ui.dart';

abstract final class Routes {
  static const signIn = '/sign-in';
  static const home = '/home';
  static const guestProfile = '/guests/:id';
}

class PagePlaceholder extends StatelessWidget {
  const PagePlaceholder({super.key, required this.title});

  final String title;

  @override
  Widget build(BuildContext context) {
    return Scaffold(body: Center(child: Text(title)));
  }
}

GoRouter buildRouter({required bool signedIn}) {
  return GoRouter(
    initialLocation: Routes.home,
    redirect: (context, state) {
      if (!signedIn && state.matchedLocation != Routes.signIn) {
        return Routes.signIn;
      }

      return null;
    },
    routes: [
      GoRoute(
        path: Routes.signIn,
        builder: (context, state) => const PagePlaceholder(title: 'Sign in'),
      ),
      GoRoute(
        path: Routes.home,
        builder: (context, state) => const PagePlaceholder(title: 'Home'),
      ),
      GoRoute(
        path: Routes.guestProfile,
        builder: (context, state) {
          final id = state.pathParameters['id']!;

          return PagePlaceholder(title: 'Guest $id');
        },
      ),
    ],
  );
}

void main() {
  runApp(MaterialApp.router(routerConfig: buildRouter(signedIn: false)));
}
