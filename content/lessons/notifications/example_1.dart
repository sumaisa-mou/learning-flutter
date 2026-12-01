import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:material_ui/material_ui.dart';

// ---------- model ----------

class AppNotification {
  const AppNotification({
    required this.id,
    required this.title,
    required this.createdAt,
    this.readAt,
  });

  final String id;
  final String title;
  final DateTime createdAt;
  final DateTime? readAt;

  // backend-এ আলাদা "is_read" নেই: read_at null হলেই unread।
  bool get isUnread => readAt == null;

  AppNotification markedRead() {
    return AppNotification(
      id: id,
      title: title,
      createdAt: createdAt,
      readAt: DateTime.now(),
    );
  }
}

class NotificationPage {
  const NotificationPage({
    required this.items,
    required this.currentPage,
    required this.lastPage,
    required this.unread,
  });

  final List<AppNotification> items;
  final int currentPage;
  final int lastPage;
  final int unread;
}

// ---------- repository ----------

abstract interface class NotificationRepository {
  Future<NotificationPage> list({bool unreadOnly = false, int page = 1});

  Future<int> unreadCount();

  // সার্ভার নতুন unread সংখ্যা ফেরত দেয়, তাই আবার গুনতে হয় না।
  Future<int> markRead(String id);
}

class MockNotificationRepository implements NotificationRepository {
  static const _perPage = 5;

  final List<AppNotification> _all = [
    for (var i = 1; i <= 12; i++)
      AppNotification(
        id: '$i',
        title: 'Notification #$i',
        createdAt: DateTime.now().subtract(Duration(hours: i * 5)),
        readAt: i.isEven ? DateTime.now() : null,
      ),
  ];

  int get _unread => _all.where((item) => item.isUnread).length;

  @override
  Future<NotificationPage> list({bool unreadOnly = false, int page = 1}) async {
    await Future<void>.delayed(const Duration(milliseconds: 400));

    final filtered = unreadOnly
        ? _all.where((item) => item.isUnread).toList()
        : _all;
    final lastPage = (filtered.length / _perPage).ceil().clamp(1, 999);
    final start = (page - 1) * _perPage;

    return NotificationPage(
      items: filtered.skip(start).take(_perPage).toList(),
      currentPage: page,
      lastPage: lastPage,
      unread: _unread,
    );
  }

  @override
  Future<int> unreadCount() async => _unread;

  @override
  Future<int> markRead(String id) async {
    final index = _all.indexWhere((item) => item.id == id);

    if (index != -1) {
      _all[index] = _all[index].markedRead();
    }

    return _unread;
  }
}

final notificationRepositoryProvider = Provider<NotificationRepository>((ref) {
  return MockNotificationRepository();
});

// ---------- state + controller ----------

class NotificationListState {
  const NotificationListState({
    required this.items,
    required this.currentPage,
    required this.lastPage,
    required this.unread,
    this.isLoadingMore = false,
  });

  final List<AppNotification> items;
  final int currentPage;
  final int lastPage;
  final int unread;
  final bool isLoadingMore;

  bool get hasMore => currentPage < lastPage;

  NotificationListState copyWith({
    List<AppNotification>? items,
    int? currentPage,
    int? lastPage,
    int? unread,
    bool? isLoadingMore,
  }) {
    return NotificationListState(
      items: items ?? this.items,
      currentPage: currentPage ?? this.currentPage,
      lastPage: lastPage ?? this.lastPage,
      unread: unread ?? this.unread,
      isLoadingMore: isLoadingMore ?? this.isLoadingMore,
    );
  }
}

class NotificationsController extends AsyncNotifier<NotificationListState> {
  // family-র argument constructor দিয়ে আসে (Riverpod 3)।
  NotificationsController(this.unreadOnly);

  final bool unreadOnly;

  @override
  Future<NotificationListState> build() async {
    final page = await ref
        .read(notificationRepositoryProvider)
        .list(unreadOnly: unreadOnly);

    return NotificationListState(
      items: page.items,
      currentPage: page.currentPage,
      lastPage: page.lastPage,
      unread: page.unread,
    );
  }

  Future<void> loadMore() async {
    final current = state.value;

    // দুবার চাপলে একই page দুবার না আসে।
    if (current == null || !current.hasMore || current.isLoadingMore) {
      return;
    }

    state = AsyncData(current.copyWith(isLoadingMore: true));

    try {
      final page = await ref
          .read(notificationRepositoryProvider)
          .list(unreadOnly: unreadOnly, page: current.currentPage + 1);

      if (ref.mounted) {
        state = AsyncData(
          current.copyWith(
            items: [...current.items, ...page.items],
            currentPage: page.currentPage,
            lastPage: page.lastPage,
            unread: page.unread,
            isLoadingMore: false,
          ),
        );
      }
    } catch (_) {
      if (ref.mounted) {
        state = AsyncData(current.copyWith(isLoadingMore: false));
      }
    }
  }

  Future<void> markRead(AppNotification notification) async {
    final current = state.value;

    if (current == null || !notification.isUnread) {
      return;
    }

    final unread = await ref
        .read(notificationRepositoryProvider)
        .markRead(notification.id);

    if (!ref.mounted) {
      return;
    }

    // top bar-এর ব্যাজও যেন নতুন সংখ্যা দেখায়।
    ref.invalidate(unreadCountProvider);

    // পুরো list আবার না এনে শুধু ওই একটা item বদলাই।
    state = AsyncData(
      current.copyWith(
        unread: unread,
        items: [
          for (final item in current.items)
            item.id == notification.id ? item.markedRead() : item,
        ],
      ),
    );
  }
}

final notificationsControllerProvider = AsyncNotifierProvider.autoDispose
    .family<NotificationsController, NotificationListState, bool>(
      NotificationsController.new,
    );

final unreadCountProvider = FutureProvider.autoDispose<int>((ref) {
  return ref.read(notificationRepositoryProvider).unreadCount();
});

// ---------- UI ----------

class NotificationBell extends ConsumerWidget {
  const NotificationBell({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final unread = ref.watch(unreadCountProvider).value ?? 0;

    return IconButton(
      tooltip: 'Notifications',
      onPressed: () async {
        await Navigator.of(context).push(
          MaterialPageRoute<void>(builder: (_) => const NotificationsScreen()),
        );
        // screen থেকে ফিরে এলে সংখ্যা আবার আনো।
        ref.invalidate(unreadCountProvider);
      },
      icon: Badge(
        isLabelVisible: unread > 0,
        label: Text(unread > 99 ? '99+' : '$unread'),
        child: const Icon(Icons.notifications_none),
      ),
    );
  }
}

class NotificationsScreen extends ConsumerStatefulWidget {
  const NotificationsScreen({super.key});

  @override
  ConsumerState<NotificationsScreen> createState() =>
      _NotificationsScreenState();
}

class _NotificationsScreenState extends ConsumerState<NotificationsScreen> {
  bool _unreadOnly = false;

  @override
  Widget build(BuildContext context) {
    final provider = notificationsControllerProvider(_unreadOnly);
    final value = ref.watch(provider);
    final unread = value.value?.unread ?? 0;

    return Scaffold(
      appBar: AppBar(title: const Text('Notifications')),
      body: Column(
        children: [
          Padding(
            padding: const EdgeInsets.all(16),
            child: SegmentedButton<bool>(
              segments: [
                const ButtonSegment(value: false, label: Text('All')),
                ButtonSegment(
                  value: true,
                  label: Text(unread > 0 ? 'Unread ($unread)' : 'Unread'),
                ),
              ],
              selected: {_unreadOnly},
              onSelectionChanged: (value) =>
                  setState(() => _unreadOnly = value.first),
            ),
          ),
          Expanded(
            child: value.when(
              skipLoadingOnReload: true,
              loading: () => const Center(child: CircularProgressIndicator()),
              error: (error, stackTrace) => Center(
                child: FilledButton(
                  onPressed: () => ref.invalidate(provider),
                  child: const Text('Try again'),
                ),
              ),
              data: (data) => RefreshIndicator(
                onRefresh: () => ref.refresh(provider.future),
                child: data.items.isEmpty
                    ? ListView(
                        children: const [
                          Padding(
                            padding: EdgeInsets.all(32),
                            child: Center(child: Text('All caught up')),
                          ),
                        ],
                      )
                    : _list(data),
              ),
            ),
          ),
        ],
      ),
    );
  }

  Widget _list(NotificationListState data) {
    final controller = ref.read(
      notificationsControllerProvider(_unreadOnly).notifier,
    );

    return ListView(
      children: [
        for (final item in data.items)
          ListTile(
            title: Text(
              item.title,
              style: TextStyle(
                fontWeight: item.isUnread ? FontWeight.w600 : FontWeight.w400,
              ),
            ),
            trailing: item.isUnread
                ? const Icon(Icons.circle, size: 10, color: Colors.orange)
                : null,
            onTap: () => controller.markRead(item),
          ),
        if (data.hasMore)
          Center(
            child: data.isLoadingMore
                ? const Padding(
                    padding: EdgeInsets.all(12),
                    child: CircularProgressIndicator(),
                  )
                : TextButton(
                    onPressed: controller.loadMore,
                    child: const Text('Load more'),
                  ),
          ),
      ],
    );
  }
}

class HomeScreen extends StatelessWidget {
  const HomeScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('RoomAnchor'),
        actions: const [NotificationBell()],
      ),
      body: const Center(child: Text('Home')),
    );
  }
}

void main() {
  runApp(const ProviderScope(child: MaterialApp(home: HomeScreen())));
}
