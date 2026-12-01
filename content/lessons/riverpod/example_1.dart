import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:material_ui/material_ui.dart';

abstract class RoomRepository {
  Future<List<String>> loadNames();
}

class MockRoomRepository implements RoomRepository {
  @override
  Future<List<String>> loadNames() async {
    await Future<void>.delayed(const Duration(milliseconds: 500));

    return ['101', '102', '205'];
  }
}

final roomRepositoryProvider = Provider<RoomRepository>((ref) {
  return MockRoomRepository();
});

class RoomsController extends AsyncNotifier<List<String>> {
  @override
  Future<List<String>> build() {
    return ref.read(roomRepositoryProvider).loadNames();
  }
}

final roomsControllerProvider =
    AsyncNotifierProvider.autoDispose<RoomsController, List<String>>(
      RoomsController.new,
    );

class RoomsScreen extends ConsumerWidget {
  const RoomsScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final rooms = ref.watch(roomsControllerProvider);

    return Scaffold(
      body: rooms.when(
        data: (names) {
          if (names.isEmpty) {
            return const Center(child: Text('No rooms yet'));
          }

          return ListView(
            children: [for (final name in names) ListTile(title: Text(name))],
          );
        },
        loading: () => const Center(child: CircularProgressIndicator()),
        error: (error, stackTrace) {
          return Center(
            child: FilledButton(
              onPressed: () => ref.invalidate(roomsControllerProvider),
              child: const Text('Try again'),
            ),
          );
        },
      ),
    );
  }
}

void main() {
  runApp(const ProviderScope(child: MaterialApp(home: RoomsScreen())));
}
