export default {
  id: "riverpod",
  no: 8,
  title: "Riverpod: state আর loading/empty/error",
  minutes: 35,
  dartpad: false,
  summary: "`Provider`, `Notifier`, `AsyncNotifier`, `ref.watch/read` আর `.when(...)`: তোমার প্রজেক্টের সব controller এভাবে লেখা।",
  projectRefs: [
    {
      file: "lib/features/auth/auth_providers.dart",
      note: "`Provider<AuthRepository>`: mock কোনটা চলবে সেই এক লাইনের জায়গা।",
    },
    {
      file: "lib/features/auth/presentation/sign_in_controller.dart",
      note: "`Notifier<SignInState>`, `state = ...`, `ref.read(...)`, `ref.mounted`, `NotifierProvider.autoDispose`।",
    },
    {
      file: "lib/features/dashboard/presentation/dashboard_controller.dart",
      note: "`AsyncNotifier<Dashboard>`: `build()` repository থেকে ডেটা আনে। `ref.watch(sessionProvider...)` দিয়ে property বদলালে নিজে আবার লোড হয়।",
    },
    {
      file: "lib/features/dashboard/presentation/dashboard_screen.dart",
      note: "`ConsumerWidget`-এ `dashboard.when(...)`: loading, error, data তিন অবস্থার UI।",
    },
  ],
  sections: [
    {
      title: "Riverpod কী সমস্যা মেটায়",
      paras: [
        "অ্যাপের অনেক জায়গায় একই ডেটা লাগে (বর্তমান session, property, repository)। প্রতিটা widget-এ হাতে হাতে পাঠানো অসম্ভব। Riverpod এগুলো এক জায়গায় রাখে, আর যার দরকার সে চেয়ে নেয়।",
        "`main()`-এ `ProviderScope(child: App())` দিয়ে পুরো অ্যাপ মুড়তে হয় (তোমার `lib/main.dart`-এ আছে)।",
        "`ref.watch(provider)` মানে 'এর মান দাও, আর বদলালে আমাকে আবার আঁকো'। `ref.read(provider)` মানে 'এখন একবার মান দাও, শুনতে থাকবো না'। **নিয়ম:** `build()`-এর ভেতরে `watch`, বোতাম চাপার মতো কাজে `read`।",
      ],
      analogy: "Provider ≈ Laravel service container-এর binding। Notifier ≈ Pinia store বা Redux slice। `ref.watch` ≈ Vue `computed` / React `useSelector`: ডেটা বদলালে UI নিজে বদলায়।",
    },
    {
      title: "Provider, Notifier, AsyncNotifier",
      paras: [
        "`Provider<T>`: একটা মান বানিয়ে দেয়, বদলায় না। সাধারণত repository জোগান দিতে: `Provider<RoomRepository>((ref) => MockRoomRepository())`।",
        "`Notifier<State>`: বদলানো যায় এমন state ও তার কাজ (method)। `build()` শুরুর মান দেয়, method-এর ভেতরে `state = newValue;` লিখলে ওই state ধরে রাখা সব widget নিজে আবার আঁকে। Riverpod 3-এ এটাই আধুনিক পথ।",
        "`AsyncNotifier<T>`: যার `build()` `Future<T>` ফেরত দেয়, মানে নেটওয়ার্ক/ফাইল থেকে ডেটা আনা। ফলাফল `AsyncValue<T>` হয়ে আসে, যার তিন অবস্থা: loading, error, data।",
        "`.autoDispose` মানে কেউ আর না শুনলে provider নিজেকে মুছে ফেলে। তাই screen থেকে বের হলে state পরিষ্কার হয়, আর আবার ঢুকলে নতুন করে লোড হয়।",
      ],
    },
    {
      title: "screen-এ তিন অবস্থা: loading, empty, error",
      paras: [
        "`ConsumerWidget`: সাধারণ `StatelessWidget`-এর মতো, কিন্তু `build(BuildContext context, WidgetRef ref)` — `ref` পাওয়া যায়।",
        "`rooms.when(data:, loading:, error:)` দিয়ে তিন অবস্থার UI এক জায়গায় লেখো। তোমার design-এর নিয়ম: **প্রতিটা list screen-এ loading, empty, error তিনটাই থাকবে।** empty-র জন্য `data:`-র ভেতরে `if (names.isEmpty)` দেখো।",
        "error-এ 'Try again' বোতাম রাখো: `ref.invalidate(roomsControllerProvider)` প্রভাইডারকে মুছে আবার লোড করায়।",
      ],
      code: { file: "example_1.dart", caption: "repository → provider → controller → screen, পুরো শিকল এক ফাইলে।" },
    },
    {
      title: "বাস্তব সতর্কতা",
      paras: [
        "async কাজের পর `state = ...` লেখার আগে `if (ref.mounted)` দেখো (তোমার `SignInController` ঠিক এটাই করে)। user পেছনে গেলে provider ইতিমধ্যে মুছে গিয়ে থাকতে পারে।",
        "এই পাঠের কোড DartPad-এ চলবে না, কারণ DartPad সব package দেয় না। প্রজেক্টে চালাও, বা `README.md`-র 'নিজের মেশিনে scratch প্রজেক্ট' অংশ দেখো।",
      ],
    },
  ],
  quiz: [
    {
      q: "বোতামের `onPressed`-এর ভেতরে Notifier-এর method ডাকতে কোনটা ঠিক?",
      options: [
        "`ref.watch(xProvider.notifier).select(...)`",
        "`ref.read(xProvider.notifier).select(...)`",
        "`xProvider.select(...)`",
        "`ref.listen(...)`",
      ],
      answer: 1,
      why: "ঘটনার ভেতরে (বোতাম চাপা) `read`, কারণ তখন শুধু একবার কাজ চালানো দরকার, মান শুনতে থাকার নয়। `watch` শুধু `build()`-এ।",
    },
    {
      q: "`AsyncValue`-এর `.when(...)`-এ কোন তিনটা অবস্থা সামলাতে হয়?",
      options: ["start, stop, pause", "data, loading, error", "get, post, put", "ready, empty, full"],
      answer: 1,
      why: "ডেটা এলে `data`, আনার মধ্যে `loading`, ব্যর্থ হলে `error`। 'empty' হলো data-র ভেতরের একটা শর্ত।",
    },
    {
      q: "`NotifierProvider.autoDispose` লিখলে কী হয়?",
      options: [
        "কেউ না শুনলে provider মুছে যায়, আবার ঢুকলে নতুন করে শুরু হয়",
        "provider কখনো মুছে না",
        "ডেটা দ্রুত আসে",
        "শুধু error হলে মুছে যায়",
      ],
      answer: 0,
      why: "screen ছেড়ে গেলে পুরোনো state থেকে যায় না। filter, ফর্মের ভুল-বার্তা ইত্যাদির জন্য সুবিধাজনক।",
    },
    {
      q: "`DashboardController.build()`-এ `ref.watch(sessionProvider.select(...property.id))` কেন আছে?",
      options: [
        "কোড সুন্দর করতে",
        "property বদলালে (workspace switch) dashboard নিজে আবার লোড হবে বলে",
        "session মুছতে",
        "error ঢাকতে",
      ],
      answer: 1,
      why: "`build()`-এ `watch` করা কিছু বদলালে `build()` আবার চলে, তাই নতুন property-র ডেটা আসে। এটা তোমার আসল ফাইলের উদ্দেশ্য।",
    },
  ],
  challenge: {
    title: "NotificationFilter provider লেখো",
    task: "backend-এর notification filter মাত্র দুটো: `all` আর `unread`। ১) `enum NotificationFilter { all, unread }` লেখো। ২) `NotificationFilterController extends Notifier<NotificationFilter>` লেখো: `build()` শুরুতে `NotificationFilter.all` ফেরত দেবে, আর `void select(NotificationFilter filter)` মেথডে `state = filter;`। ৩) `notificationFilterProvider` বানাও: `NotifierProvider<NotificationFilterController, NotificationFilter>(NotificationFilterController.new)`।",
    starter: "starter.dart",
    solution: "solution.dart",
    checks: [
      {
        desc: "`enum NotificationFilter` আছে, মান `all` আর `unread`",
        re: "enum\\s+NotificationFilter\\s*\\{(?=[^}]*\\ball\\b)(?=[^}]*\\bunread\\b)",
        hint: "`enum NotificationFilter { all, unread }`",
      },
      {
        desc: "`class NotificationFilterController extends Notifier<NotificationFilter>` আছে",
        re: "class\\s+NotificationFilterController\\s+extends\\s+Notifier\\s*<\\s*NotificationFilter\\s*>",
        hint: "`extends Notifier<NotificationFilter>`: angle bracket-এ state-এর type।",
      },
      {
        desc: "`build()` শুরুর মান `NotificationFilter.all` দেয়",
        re: "NotificationFilter\\s+build\\s*\\(\\s*\\)\\s*(=>|\\{\\s*return)\\s*NotificationFilter\\.all",
        hint: "`@override NotificationFilter build() => NotificationFilter.all;`",
      },
      {
        desc: "`select` মেথডে `state = ...` আছে",
        re: "void\\s+select\\s*\\(\\s*NotificationFilter\\s+\\w+\\s*\\)\\s*\\{[\\s\\S]*\\bstate\\s*=\\s*\\w+",
        hint: "`void select(NotificationFilter filter) { state = filter; }`",
      },
      {
        desc: "`NotifierProvider<NotificationFilterController, NotificationFilter>` আছে",
        re: "NotifierProvider\\s*<\\s*NotificationFilterController\\s*,\\s*NotificationFilter\\s*>",
        hint: "`final notificationFilterProvider = NotifierProvider<NotificationFilterController, NotificationFilter>(...)`",
      },
      {
        desc: "`NotificationFilterController.new` দিয়ে provider তৈরি হয়েছে",
        re: "NotificationFilterController\\.new",
        hint: "শেষে `(NotificationFilterController.new)`। `.new` মানে constructor-কে ফাংশন হিসেবে দেওয়া।",
      },
    ],
  },
};
