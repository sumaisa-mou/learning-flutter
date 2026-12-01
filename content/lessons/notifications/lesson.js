export default {
  id: "notifications",
  no: 11,
  title: "Notifications: in-app তালিকা আর push",
  minutes: 40,
  dartpad: false,
  summary:
    "unread ব্যাজ, `all`/`unread` তালিকা, pagination আর mark-read; তারপর Firebase push: token register, foreground বার্তা আর notification চাপলে ঠিক screen-এ যাওয়া।",
  projectRefs: [
    {
      file: "lib/features/notifications/data/notification_repository.dart",
      note: "চুক্তি: `list`, `unreadCount`, `markRead`, `markAllRead`, `preferences`, `savePreferences`। mark-read গুলো নতুন unread সংখ্যা ফেরত দেয়।",
    },
    {
      file: "lib/features/notifications/data/models/app_notification.dart",
      note: "`isUnread => readAt == null`, আর `DateTime.parse(...).toLocal()`।",
    },
    {
      file: "lib/features/notifications/presentation/notifications_controller.dart",
      note: "`AsyncNotifier` + `.family<..., bool>`: `true` = unread tab, `false` = all tab। `loadMore`, `markRead`, `markAllRead`।",
    },
    {
      file: "lib/features/notifications/presentation/unread_count_provider.dart",
      note: "top bar-এর ব্যাজের সংখ্যা। organisation বদলালে নিজে আবার আনে।",
    },
    {
      file: "lib/app/shell/top_bar.dart",
      note: "`_NotificationBell`: `Badge`, `99+`, screen থেকে ফিরে `ref.invalidate(unreadCountProvider)`।",
    },
    {
      file: "lib/features/notifications/push/push_controller.dart",
      note: "push-এর সব কাজ: permission, token, device register, foreground SnackBar, notification চেপে খোলা।",
    },
    {
      file: "lib/features/notifications/push/notification_route.dart",
      note: "backend-এর `route` (`reservation/42`) → অ্যাপের ঠিকানা। এই পাঠের challenge।",
    },
    {
      file: "lib/features/notifications/presentation/notification_preferences_screen.dart",
      note: "প্রতি ধরনের notification-এ In-app/Email/Push চেকবক্স, `_draft` কপিতে বদল, Save-এ একবারে পাঠানো।",
    },
  ],
  sections: [
    {
      title: "দুই রকম notification",
      paras: [
        "**In-app notification**: সার্ভারের database-এ জমা থাকে। অ্যাপ `GET notifications` দিয়ে তালিকা আনে, top bar-এর ঘণ্টায় unread সংখ্যা দেখায়, চাপলে read হয়। ইন্টারনেট থাকলেই কাজ করে, Firebase লাগে না।",
        "**Push notification**: অ্যাপ বন্ধ থাকলেও ফোনের notification tray-তে আসে। এটা Firebase Cloud Messaging (FCM) দিয়ে আসে, আর তার জন্য অ্যাপকে নিজের **device token** সার্ভারে জানিয়ে রাখতে হয় (`POST devices`)।",
        "তোমার প্রজেক্টে দুটো একই feature folder-এ: `data/` (repository আর model), `presentation/` (controller আর screen), `push/` (Firebase-এর কাজ)। push আসলে in-app তালিকাকেই তাজা করে, আলাদা কোনো ডেটা রাখে না।",
      ],
      analogy:
        "Laravel-এ `$user->notify(new BookingCreated)` করলে `via()`-তে `['database', 'fcm']` থাকে। `database` channel = in-app তালিকা (`notifications` টেবিল, `read_at` কলাম), `fcm` channel = push। মোবাইল অ্যাপ এই দুটোরই 'গ্রাহক'।",
    },
    {
      title: "Model: `read_at` থেকে unread",
      paras: [
        "backend-এ আলাদা `is_read` নেই। Laravel-এর notification টেবিলের মতোই `read_at` null হলে unread। তাই model-এ একটা getter: `bool get isUnread => readAt == null;`।",
        "তারিখ আসে UTC/offset সহ string হিসেবে। `DateTime.parse(...).toLocal()` করলে 'Today'/'Earlier' ভাগ আর সময় দেখানো ফোনের সময় অনুযায়ী হয়।",
        "list-এর response দুই স্তরের: `{ notifications: {data, current_page, last_page...}, unread: 3 }`। `NotificationPage.fromJson` ভেতরের অংশ তোমার generic `Paginated.fromJson(json, AppNotification.fromJson)`-এ দেয়। একই `Paginated<T>` অন্য তালিকাতেও চলে।",
        "`icon` আর `tone` string হিসেবে আসে (`'check-in'`, `'warning'`)। UI-তে `iconForKey(...)` আর `toneColors(...)` সেগুলোকে আইকন ও রঙে বদলায়, অচেনা key-তে bell আইকন।",
      ],
    },
    {
      title: "Controller: family, pagination, mark-read",
      paras: [
        "screen-এ দুটো tab: All আর Unread। প্রতিটার নিজের তালিকা আর নিজের page নম্বর। তাই একটা controller-কে `.family<..., bool>` বানানো হয়েছে: `notificationsControllerProvider(false)` আর `notificationsControllerProvider(true)` দুটো আলাদা instance। Riverpod 3-এ family-র argument controller-এর constructor-এ আসে: `NotificationsController(this.unreadOnly)`।",
        "**`loadMore`**: শুরুতেই পাহারা: `hasMore` না থাকলে বা আগেরটা চলতে থাকলে (`isLoadingMore`) কিছু করো না। না হলে দ্রুত দুবার চাপলে একই page দুবার জুড়ে যায়। নতুন item পুরোনো list-এর শেষে: `[...current.items, ...page.items]`।",
        "**`markRead`**: সার্ভার নতুন unread সংখ্যা ফেরত দেয়। তারপর পুরো তালিকা আবার না এনে শুধু ওই item-টা বদলানো হয়, আর `ref.invalidate(unreadCountProvider)` দিয়ে ঘণ্টার ব্যাজ আপডেট হয়। read-only workspace (402) হলে `readOnlyProvider` দেখে কিছুই পাঠানো হয় না।",
        "**`markAllRead`**: এখানে হাতে বদলানোর চেয়ে সহজ `ref.invalidateSelf()`, মানে নিজের `build()` আবার চালানো। screen অন্য tab-টাকেও `invalidate` করে, যাতে দুটোই মিলে থাকে।",
        "`build()`-এ `ref.watch(sessionProvider.select(... organization.id))` আছে: organisation বদলালে তালিকা আর ব্যাজ নিজে নতুন করে আসে।",
      ],
      analogy:
        "family ≈ React Query-র `useQuery(['notifications', unreadOnly])`: key আলাদা হলে cache আলাদা। `loadMore` ≈ `useInfiniteQuery`-র `fetchNextPage`, আর `isLoadingMore` ≈ `isFetchingNextPage`।",
      code: {
        file: "example_1.dart",
        caption: "mock repository → family controller → ঘণ্টার ব্যাজ → All/Unread screen, load more আর mark-read সহ। scratch প্রজেক্টে চালাও।",
      },
    },
    {
      title: "Screen-এর খুঁটিনাটি",
      paras: [
        "`value.when(skipLoadingOnReload: true, ...)`: pull-to-refresh বা `invalidate`-এর সময় পুরো screen spinner হয়ে যায় না, পুরোনো তালিকা থাকে।",
        "`RefreshIndicator(onRefresh: () => ref.refresh(provider.future))`: `refresh` নতুন Future ফেরত দেয়, ডেটা না আসা পর্যন্ত ঘোরার চিহ্ন থাকে।",
        "তালিকা খালি হলেও `ListView`-এর ভেতরে `EmptyState` রাখা হয়েছে। কারণ `RefreshIndicator` শুধু scroll করা যায় এমন child-এ কাজ করে, খালি `Center` টেনে refresh করা যায় না।",
        "item চাপলে: আগে `controller.markRead(item)` (অপেক্ষা ছাড়া), তারপর `route` থাকলে `context.push(notificationLocation(item.route))`। ঘণ্টা থেকে screen-এ যাওয়ার পর ফিরে এলে `ref.invalidate(unreadCountProvider)`, কারণ `context.push` একটা Future দেয় যা screen বন্ধ হলে শেষ হয়।",
      ],
    },
    {
      title: "Push ১: Firebase চালু করা",
      paras: [
        "`main()`-এ `runApp`-এর আগে `PushService.initialise()`। পুরোটা `try/catch`-এ মোড়ানো: Firebase config না থাকলে (যেমন নতুন developer-এর মেশিনে) অ্যাপ crash করে না, শুধু `isReady = false` হয় আর push বন্ধ থাকে।",
        "config দুইভাবে আসে: সাধারণত `google-services.json`/`GoogleService-Info.plist` থেকে, নয়তো `--dart-define=FIREBASE_API_KEY=...` দিয়ে। `String.fromEnvironment` build-এর সময় মান বসায়, তাই `const` লেখা যায়।",
      ],
      code: { file: "fragment_1.dart", caption: "তোমার প্রজেক্ট থেকে। Firebase package লাগে, শুধু অ্যাপের ভেতরে চলে।", fragment: true },
    },
    {
      title: "Push ২: PushController",
      paras: [
        "push-এর সব কাজ একটা `Notifier<PushStatus>`-এ, যার state তিনটার একটা: `unavailable` (Firebase নেই), `denied` (user অনুমতি দেয়নি), `enabled`। preferences screen `denied` দেখলে সতর্কবার্তা দেখায়।",
        "`App` widget-এ `ref.watch(pushControllerProvider)` লেখা আছে, যদিও মানটা ব্যবহার হয় না। এটা controller-কে অ্যাপ চালু থাকা পর্যন্ত জীবিত রাখে, তাই listener গুলো সবসময় শুনতে থাকে।",
        "`build()`-এ তিনটা stream শোনা হয়: `onTokenRefresh` (token বদলালে আবার register), `onMessage` (অ্যাপ খোলা অবস্থায় বার্তা), `onMessageOpenedApp` (background থেকে notification চেপে খোলা)। সব subscription `ref.onDispose`-এ cancel হয়।",
        "`ref.listen(sessionProvider.select(...organization.id), ..., fireImmediately: true)`: sign-in হলে বা organisation বদলালে token আবার `POST devices`-এ যায়, কারণ সার্ভার token-কে user/organisation-এর সাথে বাঁধে।",
        "`_register`: `requestPermission()` (iOS আর Android 13+-এ dialog দেখায়) → `getToken()` → `deviceRepository.register(token, platform)`। iOS-এ APNs token আসতে একটু দেরি হয়, তাই `_fetchToken` ৫ বার পর্যন্ত ১ সেকেন্ড করে অপেক্ষা করে।",
        "অ্যাপ background বা বন্ধ থাকলে notification tray-তে দেখানোর কাজ OS নিজে করে। কিন্তু অ্যাপ **খোলা** থাকলে OS কিছু দেখায় না, তাই `_onForeground` তালিকা আর ব্যাজ `invalidate` করে আর নিজে একটা SnackBar দেখায়। SnackBar-এর জন্য `context` নেই (এটা controller), তাই `rootMessengerKey` (MaterialApp-এর `scaffoldMessengerKey`) ব্যবহার হয়।",
      ],
      code: { file: "fragment_2.dart", caption: "তোমার প্রজেক্ট থেকে, SnackBar অংশ বাদ দিয়ে সংক্ষেপিত।", fragment: true },
    },
    {
      title: "Push ৩: notification চেপে ঠিক screen-এ যাওয়া",
      paras: [
        "অ্যাপ বন্ধ ছিল, user notification চাপলো: অ্যাপ splash থেকে শুরু হয়, session তখনও ফেরেনি। এখনই `router.push` করলে redirect সেটা মুছে sign-in বা splash-এ পাঠাবে। তাই বার্তাটা `_pending`-এ রেখে `_flush` অপেক্ষা করে: session আছে, access block নেই, আর splash/sign-in/2FA-তে নেই।",
        "`_flushing` flag দিয়ে একসাথে দুটো `_flush` চলা আটকানো হয় (session listener আর `getInitialMessage` প্রায় একই সময়ে ডাকতে পারে)।",
        "data-তে `organization_id` থাকে। user এখন অন্য organisation-এ থাকলে reservation-এর id এখানে অর্থহীন, তাই সরাসরি notifications তালিকায় পাঠানো হয়, mark-read-ও হয় না।",
        "**sign-out**: account screen আগে `pushController.unregister()` ডাকে (`DELETE devices/{token}` আর `deleteToken()`), তারপর `authRepository.signOut()`। ক্রম জরুরি: sign-out-এর পর Sanctum login token আর থাকে না, তখন device মোছার request 401 পাবে, আর এই ফোনে আগের user-এর notification আসতেই থাকবে।",
      ],
      code: { file: "fragment_3.dart", caption: "তোমার প্রজেক্ট থেকে, সংক্ষেপিত।", fragment: true },
    },
    {
      title: "Preferences: draft কপি আর একবারে save",
      paras: [
        "প্রতিটা notification ধরনের তিনটা চ্যানেল: In-app, Email, Push। প্রতিটা checkbox বদলালে সাথে সাথে সার্ভারে না পাঠিয়ে screen-এর `_draft` list-এ `copyWith(push: value)` দিয়ে নতুন কপি বসানো হয়। Save চাপলে পুরো list একবারে `PUT notifications/preferences`।",
        "request body বানাতে collection-for দিয়ে map: `{ for (final p in preferences) p.key: {'in_app': p.inApp, 'email': p.email, 'push': p.push} }`। পাঠ ২-এর collection-for এখানে কাজে লাগে।",
      ],
    },
  ],
  quiz: [
    {
      q: "`notificationsControllerProvider` কেন `.family<..., bool>`?",
      options: [
        "bool ছাড়া Riverpod চলে না",
        "All আর Unread tab-এর আলাদা তালিকা ও page নম্বর রাখতে, প্রতিটা argument-এ আলাদা instance",
        "notification দ্রুত লোড হয়",
        "push-এর জন্য বাধ্যতামূলক",
      ],
      answer: 1,
      why: "family-তে প্রতিটা argument আলাদা provider। tab বদলালে অন্য tab-এর state হারায় না।",
    },
    {
      q: "`loadMore`-এর শুরুতে `if (current.isLoadingMore) return;` না থাকলে কী হতে পারে?",
      options: [
        "কিছুই না",
        "অ্যাপ crash করবে",
        "দ্রুত দুবার চাপলে একই page দুবার এসে তালিকায় duplicate item জুড়বে",
        "unread সংখ্যা শূন্য হবে",
      ],
      answer: 2,
      why: "দুটো request একই `currentPage + 1` নিয়ে যায়। পাহারা দিলে দ্বিতীয়টা চলেই না।",
    },
    {
      q: "অ্যাপ খোলা অবস্থায় push এলে `PushController` নিজে SnackBar দেখায় কেন?",
      options: [
        "Firebase বাধ্য করে",
        "foreground-এ OS notification tray-তে কিছু দেখায় না, তাই অ্যাপকে নিজে জানাতে হয়",
        "SnackBar দ্রুত",
        "background-এ SnackBar কাজ করে না বলে",
      ],
      answer: 1,
      why: "background/বন্ধ অবস্থায় OS দেখায়। খোলা অবস্থায় `onMessage` stream-এ বার্তা আসে, দেখানো অ্যাপের দায়িত্ব।",
    },
    {
      q: "sign-out-এ `pushController.unregister()` কেন `authRepository.signOut()`-এর **আগে**?",
      options: [
        "ক্রম কোনো ব্যাপার না",
        "`DELETE devices/{token}` request-এর জন্য এখনও বৈধ login token লাগে; পরে করলে 401 হবে আর ফোনটা নোটিফিকেশন পেতে থাকবে",
        "Firebase আগে বন্ধ করতে হয়",
        "UI দ্রুত হয়",
      ],
      answer: 1,
      why: "device মোছা একটা authenticated API call। sign-out-এর পর সেটা আর সম্ভব না।",
    },
    {
      q: "notification চেপে বন্ধ অ্যাপ খুললে `_flush` সাথে সাথে `router.push` না করে অপেক্ষা করে কেন?",
      options: [
        "animation সুন্দর দেখাতে",
        "তখনও session ফেরেনি; router-এর redirect push-টা মুছে splash/sign-in-এ পাঠাত",
        "Firebase ধীর",
        "battery বাঁচাতে",
      ],
      answer: 1,
      why: "session আর router তৈরি না হওয়া পর্যন্ত ঠিকানা টিকবে না। তাই `_pending`-এ রেখে প্রস্তুত হলে যাওয়া।",
    },
  ],
  challenge: {
    title: "notification route থেকে screen-এর ঠিকানা",
    task: "backend notification-এর সাথে `route` পাঠায়, যেমন `'reservation/42'` বা `'maintenance/7'`। `String notificationLocation(String? route)` লেখো: ১) `route` null বা খালি হলে `notificationsPath`। ২) `split('/')` করে ঠিক ২ ভাগ হলে দ্বিতীয়টা `int.tryParse` করো; সংখ্যা না হলে `notificationsPath`। ৩) `switch` expression: `'reservation'` → `reservationPath(id)`, `'maintenance'` → `workOrderPath(id)`, বাকি সব (`_`) → `notificationsPath`। `main()`-এর comment-গুলো খুলে ফল মিলিয়ে দেখো।",
    starter: "starter.dart",
    solution: "solution.dart",
    checks: [
      {
        desc: "`String notificationLocation(String? route)` আছে",
        re: "String\\s+notificationLocation\\s*\\(\\s*String\\?\\s+\\w+\\s*\\)",
        hint: "parameter nullable: `String?`, কারণ সব notification-এ route থাকে না।",
      },
      {
        desc: "null বা খালি route-এ তাড়াতাড়ি ফেরত",
        re: "==\\s*null\\s*\\|\\|\\s*\\w+\\.isEmpty",
        hint: "`if (route == null || route.isEmpty) { return notificationsPath; }`",
      },
      { desc: "`split('/')` ব্যবহার করেছ", re: "\\.split\\s*\\(\\s*'/'\\s*\\)", hint: "`final parts = route.split('/');`" },
      {
        desc: "id `int.tryParse` দিয়ে পড়েছ",
        re: "int\\.tryParse\\s*\\(",
        hint: "`int.parse` ভুল string-এ exception ছোড়ে, `int.tryParse` null দেয়।",
      },
      {
        desc: "`switch` expression-এ `'reservation'` আর `'maintenance'`",
        re: "switch\\s*\\([^)]*\\)\\s*\\{(?=[\\s\\S]*'reservation'\\s*=>)(?=[\\s\\S]*'maintenance'\\s*=>)",
        hint: "`return switch (parts[0]) { 'reservation' => ..., 'maintenance' => ..., _ => ... };`",
      },
      {
        desc: "অচেনা ধরনের জন্য `_ => notificationsPath`",
        re: "_\\s*=>\\s*notificationsPath",
        hint: "switch expression-এ সব ক্ষেত্র ঢাকতে হয়, শেষে `_ => notificationsPath,`।",
      },
    ],
  },
};
