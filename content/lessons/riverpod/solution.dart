import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:material_ui/material_ui.dart';

enum NotificationFilter { all, unread }

class NotificationFilterController extends Notifier<NotificationFilter> {
  @override
  NotificationFilter build() => NotificationFilter.all;

  void select(NotificationFilter filter) {
    state = filter;
  }
}

final notificationFilterProvider =
    NotifierProvider<NotificationFilterController, NotificationFilter>(
      NotificationFilterController.new,
    );

void main() {
  runApp(const ProviderScope(child: MaterialApp(home: FilterBar())));
}

class FilterBar extends ConsumerWidget {
  const FilterBar({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final filter = ref.watch(notificationFilterProvider);

    return Scaffold(
      body: Center(
        child: SegmentedButton<NotificationFilter>(
          segments: const [
            ButtonSegment(value: NotificationFilter.all, label: Text('All')),
            ButtonSegment(
              value: NotificationFilter.unread,
              label: Text('Unread'),
            ),
          ],
          selected: {filter},
          onSelectionChanged: (values) {
            ref.read(notificationFilterProvider.notifier).select(values.first);
          },
        ),
      ),
    );
  }
}
