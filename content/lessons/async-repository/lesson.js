export default {
  id: "async-repository",
  no: 4,
  title: "async, Future আর Repository",
  minutes: 25,
  dartpad: true,
  summary: "`Future`/`await`, `abstract class` আর mock-থেকে-API বদলানোর repository pattern: তোমার প্রজেক্টের মেরুদণ্ড।",
  projectRefs: [
    {
      file: "lib/features/dashboard/data/mock_dashboard_repository.dart",
      note: "`await Future.delayed`, `rootBundle.loadString`, `jsonDecode` ঠিক এই পাঠের উদাহরণের মতো।",
    },
    {
      file: "lib/features/auth/data/auth_repository.dart",
      note: "abstract contract। (আমি এই ফাইলের ভেতরটা পড়িনি, নিজে খুলে `abstract class` খুঁজে দেখো।)",
    },
    {
      file: "lib/features/auth/auth_providers.dart",
      note: "একটা লাইনে `MockAuthRepository` বসানো, যেদিন API আসবে সেদিন শুধু এই লাইন বদলাবে।",
    },
  ],
  sections: [
    {
      title: "Future আর await",
      paras: [
        "নেটওয়ার্ক, ফাইল পড়া এসব সময় নেয়। Dart-এ এমন কাজ `Future<T>` ফেরত দেয়, মানে 'পরে একটা T পাবে'।",
        "`async` ফাংশনের ভেতরে `await` দিলে ফলাফল না আসা পর্যন্ত ওই লাইনে অপেক্ষা হয়, কিন্তু অ্যাপের UI আটকায় না। error ধরতে `try/catch` ব্যবহার করো।",
        "`main` ফাংশনেও `await` লাগলে `Future<void> main() async` লিখতে হয়।",
      ],
      analogy: "JavaScript-এর `Promise` ≈ `Future`, আর `async/await` হুবহু একই। Laravel-এ এর কাছাকাছি কিছু নেই, কারণ PHP request শেষ না হওয়া পর্যন্ত অপেক্ষা করে। Dart-এ অপেক্ষার সময়ও অ্যাপ চলতে থাকে।",
    },
    {
      title: "Repository pattern",
      paras: [
        "screen কখনো সরাসরি mock বা API-র সাথে কথা বলে না। সে একটা **abstract class** (চুক্তি) চেনে, যেমন `GuestRepository`, যাতে লেখা আছে 'আমি `find(id)` করতে পারি'।",
        "তারপর দুটো বাস্তবায়ন থাকে: `MockGuestRepository` (এখন, JSON ফাইল থেকে) আর `ApiGuestRepository` (পরে, আসল সার্ভার থেকে)। দুটোই `implements GuestRepository`। কোনটা চলবে তা একটা provider-এ এক লাইনে ঠিক হয়।",
        "এর ফল: API তৈরি হলে screen বা model একটাও বদলাতে হবে না।",
      ],
      analogy: "Laravel-এ `interface GuestRepository` বানিয়ে service container-এ `bind(GuestRepository::class, EloquentGuestRepository::class)` করা। এখানে provider-ই সেই container।",
      code: { file: "example_1.dart", caption: "interface, mock বাস্তবায়ন আর `try/catch` সহ ব্যবহার।" },
    },
    {
      title: "তোমার প্রজেক্টের আসল mock",
      paras: [
        "আসল `MockDashboardRepository`-তে `Future.delayed` দিয়ে ৭০০ms কৃত্রিম অপেক্ষা আছে, যাতে loading state দেখা যায়। তারপর `assets/mock/...json` পড়ে `fromJson`-এ দেয়। এখানে `rootBundle` Flutter-এর asset পড়ার উপায়।",
      ],
      code: { file: "fragment_1.dart", caption: "তোমার প্রজেক্ট থেকে হুবহু। শুধু অ্যাপের ভেতরে চলে।", fragment: true },
    },
  ],
  quiz: [
    {
      q: "`Future<Guest> find(int id)` ফাংশন কী ফেরত দেয়?",
      options: [
        "সরাসরি একটা Guest",
        "'পরে একটা Guest পাবে' এই প্রতিশ্রুতি, `await` করলে Guest মেলে",
        "Guest-এর একটা List",
        "null",
      ],
      answer: 1,
      why: "`Future<T>` হলো ভবিষ্যতের মান। `await` দিলে মানটা পাওয়া যায়, আর ফাংশনটা `async` হতে হয়।",
    },
    {
      q: "screen-কে abstract repository-র উপর নির্ভর করানোর মূল উদ্দেশ্য কী?",
      options: [
        "কোড বড় করা",
        "mock থেকে আসল API-তে যেতে screen/model না বদলে শুধু একটা provider লাইন বদলানো",
        "Dart-এ এটা বাধ্যতামূলক",
        "app ছোট হয়",
      ],
      answer: 1,
      why: "তোমার CLAUDE.md-র নিয়ম: 'Screens talk only to repository interfaces'। বদলের জায়গা এক লাইনে সীমাবদ্ধ।",
    },
    {
      q: "`await Future<void>.delayed(const Duration(milliseconds: 700));` কেন লেখা হয়?",
      options: [
        "সার্ভারকে ধীর করতে",
        "mock-এও আসল নেটওয়ার্কের মতো অপেক্ষা দেখাতে, যাতে loading UI পরীক্ষা করা যায়",
        "Dart বাধ্য করে",
        "memory খালি করতে",
      ],
      answer: 1,
      why: "mock তাৎক্ষণিক হলে loading skeleton কখনো দেখা যেত না। আসল নেটওয়ার্ক ধীর, তাই UI আগে থেকেই পরীক্ষা করা চাই।",
    },
  ],
  challenge: {
    title: "RoomRepository আর তার mock লেখো",
    task: "১) `abstract class RoomRepository` লেখো, যাতে একটা মাত্র method: `Future<List<String>> loadNames();`। ২) `MockRoomRepository implements RoomRepository` লেখো। তার `loadNames()` `async` হবে, `await Future<void>.delayed(...)` দিয়ে একটু অপেক্ষা করবে, তারপর একটা JSON string (যেমন `'[\"101\", \"102\"]'`) `jsonDecode` করে `List<String>` ফেরত দেবে। ফাইলের মাথায় `import 'dart:convert';` লাগবে।",
    starter: "starter.dart",
    solution: "solution.dart",
    checks: [
      { desc: "`dart:convert` import করেছ", re: "import\\s+'dart:convert'", hint: "ফাইলের একদম উপরে `import 'dart:convert';` লেখো। এটা `jsonDecode` দেয়।" },
      {
        desc: "`abstract class RoomRepository` আছে",
        re: "abstract\\s+class\\s+RoomRepository\\b",
        hint: "`abstract class RoomRepository { ... }`",
      },
      {
        desc: "চুক্তিতে `Future<List<String>> loadNames();` আছে",
        re: "Future<List<String>>\\s+loadNames\\s*\\(\\s*\\)\\s*;",
        hint: "abstract class-এ method-এর শুধু মাথা লেখা হয়, শেষে `;` দিয়ে।",
      },
      {
        desc: "`class MockRoomRepository implements RoomRepository` আছে",
        re: "class\\s+MockRoomRepository\\s+implements\\s+RoomRepository\\b",
        hint: "`extends` না, `implements` ব্যবহার করো। এটা interface বাস্তবায়নের শব্দ।",
      },
      { desc: "`@override` আর `async` আছে", re: "@override[\\s\\S]*\\basync\\b", hint: "method-এর আগে `@override`, আর মাথায় `async` লেখো।" },
      {
        desc: "`await Future<void>.delayed(...)` দিয়ে কৃত্রিম অপেক্ষা আছে",
        re: "await\\s+Future(<void>)?\\.delayed\\s*\\(",
        hint: "`await Future<void>.delayed(const Duration(milliseconds: 300));`",
      },
      { desc: "`jsonDecode(...)` ব্যবহার করেছ", re: "jsonDecode\\s*\\(", hint: "`final list = jsonDecode(text) as List<dynamic>;`" },
    ],
  },
};
