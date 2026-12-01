import 'package:go_router/go_router.dart';
import 'package:material_ui/material_ui.dart';

abstract final class Routes {
  static const signIn = '/sign-in';
  static const home = '/home';
  static const reservation = '/reservations/:id';
}

class PagePlaceholder extends StatelessWidget {
  const PagePlaceholder({super.key, required this.title, this.action});

  final String title;
  final VoidCallback? action;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Center(
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            Text(title),
            if (action != null)
              FilledButton(onPressed: action, child: const Text('Open')),
          ],
        ),
      ),
    );
  }
}

GoRouter buildRouter({required bool signedIn}) {
  return GoRouter(
    initialLocation: Routes.home,
    redirect: (context, state) {
      final atSignIn = state.matchedLocation == Routes.signIn;

      if (!signedIn && !atSignIn) {
        return Routes.signIn;
      }

      if (signedIn && atSignIn) {
        return Routes.home;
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
        builder: (context, state) {
          return PagePlaceholder(
            title: 'Home',
            action: () => context.push('/reservations/42'),
          );
        },
      ),
      GoRoute(
        path: Routes.reservation,
        builder: (context, state) {
          final id = state.pathParameters['id']!;

          return PagePlaceholder(title: 'Reservation $id');
        },
      ),
    ],
  );
}

void main() {
  runApp(MaterialApp.router(routerConfig: buildRouter(signedIn: true)));
}
