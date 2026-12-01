export default {
  id: "models-json",
  no: 3,
  title: "Model আর JSON",
  minutes: 25,
  dartpad: true,
  summary: "class, constructor, `fromJson`, nullable field, minor-unit টাকা আর `sealed class`: API থেকে আসা ডেটা Dart object-এ আনার পথ।",
  projectRefs: [
    {
      file: "lib/features/dashboard/data/models/front_desk_summary.dart",
      note: "`fromJson` factory, snake_case key (`in_house`) থেকে camelCase field (`inHouse`)।",
    },
    {
      file: "lib/features/auth/data/models/login_result.dart",
      note: "`sealed class` আর `switch` দিয়ে `status` অনুযায়ী `Authenticated`/`TwoFactorRequired` বানানো।",
    },
    {
      file: "lib/features/auth/presentation/sign_in_screen.dart",
      note: "`case Authenticated(:final me, :final token):` হলো pattern matching, নিচে ব্যাখ্যা আছে।",
    },
  ],
  sections: [
    {
      title: "Model হলো একটা class",
      paras: [
        "তোমার প্রজেক্টের প্রথম নিয়ম: **model backend-এর Resource-এর হুবহু প্রতিচ্ছবি।** একই key, টাকা integer minor unit, enum string। তাই model লেখার আগে সবসময় backend-এর `Http/Resources/*.php` পড়ো। নিচের `RoomType` শুধু শেখার উদাহরণ, আসল API-র key নয়।",
        "`const RoomType({required this.id, ...})` হলো constructor। `this.id` মানে parameter সরাসরি field-এ বসে যায়। `required` মানে নাম দিয়ে পাঠানো বাধ্যতামূলক। `this.description` (required ছাড়া) মানে ঐচ্ছিক, আর তার type `String?` হতে হবে।",
        "`final` field মানে object বানানোর পর কেউ বদলাতে পারবে না (immutable)। state ভুলবশত বদলে যাওয়ার সমস্যা কমে।",
        "`factory RoomType.fromJson(Map<String, dynamic> json)` হলো JSON থেকে object বানানোর বিশেষ constructor। `json['name'] as String` মানে 'এটা String ধরে নাও, না হলে error দাও'। null হতে পারলে `as String?`।",
      ],
      analogy: "model ≈ Laravel-এর API Resource-এর উল্টো দিক। Laravel `toArray()` দিয়ে JSON বানায়, Dart `fromJson` দিয়ে JSON থেকে object বানায়। TypeScript-এর `interface` + parse function একসাথে।",
      code: { file: "example_1.dart", caption: "`RoomType` model। (আসল API-র key নয়, শেখার জন্য।)" },
    },
    {
      title: "তোমার প্রজেক্টের আসল model",
      paras: [
        "এটা `FrontDeskSummary`-র সংক্ষিপ্ত রূপ (আসল ফাইল পড়ে নেওয়া)। লক্ষ করো `in_house` key হয়েছে `inHouse` field। এই নামবদল শুধু `fromJson`-এ হয়।",
      ],
      code: { file: "fragment_1.dart", caption: "আসল `front_desk_summary.dart` থেকে সংক্ষিপ্ত। এটা আলাদাভাবে চালানোর জন্য নয়।", fragment: true },
    },
    {
      title: "টাকা: minor unit",
      paras: [
        "backend টাকা পাঠায় **integer minor unit**-এ: `1250000` মানে ১২,৫০০.০০ টাকা। অ্যাপ নিজে ভাগ করে দেখায়। কিন্তু backend-এ টাকা **পাঠাতে** হয় major decimal-এ (`12500.00`)। দুটো গুলিয়ো না।",
        "টাকাকে কখনো `double`-এ রেখে হিসাব কোরো না। int-এ রাখো, শুধু দেখানোর সময় ভাগ করো (তোমার `formatMoney` ঠিক এটাই করে)।",
      ],
    },
    {
      title: "sealed class আর pattern matching",
      paras: [
        "একটা API-র উত্তর কয়েকটা আলাদা আকারের হতে পারে। তোমার login: হয় `authenticated` (token + me), নয়তো `two_factor_required` (challenge token)। এটাকে `sealed class` দিয়ে প্রকাশ করা হয়।",
        "`sealed` মানে সম্ভাব্য সব subclass একই ফাইলে জানা। তাই `switch` করলে Dart নিজেই দেখে তুমি সব case সামলেছ কিনা। একটা case বাদ পড়লে compile error। runtime-এ ভুল হওয়ার আগেই ধরা পড়ে।",
        "`Authenticated(:final token) => ...` মানে 'এটা Authenticated হলে ভেতর থেকে token বের করে `token` নামে দাও'।",
      ],
      analogy: "TypeScript-এর discriminated union (`type Result = {status:'ok'} | {status:'2fa'}`) আর exhaustive `switch`-এর সমতুল্য।",
      code: { file: "example_2.dart", caption: "তোমার `LoginResult`-এর সরল রূপ।" },
    },
  ],
  quiz: [
    {
      q: "`json['email'] as String?` আর `json['email'] as String`-এর মূল পার্থক্য কী?",
      options: [
        "কোনো পার্থক্য নেই",
        "প্রথমটা null গ্রহণ করে, দ্বিতীয়টায় email null এলে runtime error হয়",
        "দ্বিতীয়টা দ্রুত",
        "প্রথমটা কেবল compile-time-এ চলে",
      ],
      answer: 1,
      why: "backend-এ email null হতে পারলে model-এর field `String?` রাখতে হবে, না হলে null এলে অ্যাপ crash করবে।",
    },
    {
      q: "API-র `balance` এসেছে `150000` (minor unit, BDT, 2 decimals)। টাকায় কত?",
      options: ["১৫০০০০ টাকা", "১৫০০ টাকা", "১৫ টাকা", "১,৫০,০০০.০০ টাকা"],
      answer: 1,
      why: "২ decimal মানে ১০০ দিয়ে ভাগ: 150000 / 100 = 1500। সঠিক বাংলা গ্রুপিংয়ে ৳ 1,500।",
    },
    {
      q: "`sealed class`-এর সবচেয়ে বড় সুবিধা কী?",
      options: [
        "কোড ছোট হয়",
        "switch-এ কোনো case বাদ পড়লে compile-এর সময়ই error আসে",
        "JSON দ্রুত parse হয়",
        "inheritance বন্ধ হয়ে যায়, তাই memory কমে",
      ],
      answer: 1,
      why: "সব সম্ভাব্য subclass জানা থাকায় Dart exhaustive check করতে পারে, যা `LoginResult`-এ তোমার কাজে লাগছে।",
    },
  ],
  challenge: {
    title: "Guest model লেখো",
    task: "`Guest` model লেখো। field: `int id`, `String fullName`, `String? email`, `String? phone`। JSON key: `id`, `full_name`, `email`, `phone`। `const` constructor (id আর fullName `required`, বাকি দুটো ঐচ্ছিক) এবং `factory Guest.fromJson(Map<String, dynamic> json)` লেখো। (এটা শেখার জন্য বানানো model। আসল guest API-র shape আগে backend থেকে পড়ে নিতে হবে।)",
    starter: "starter.dart",
    solution: "solution.dart",
    checks: [
      { desc: "`class Guest` আছে", re: "class\\s+Guest\\b", hint: "`class Guest { ... }` দিয়ে শুরু করো।" },
      {
        desc: "চারটা `final` field আছে (id, fullName, email, phone)",
        re: "final\\s+int\\s+id\\s*;[\\s\\S]*final\\s+String\\s+fullName\\s*;[\\s\\S]*final\\s+String\\?\\s+email\\s*;[\\s\\S]*final\\s+String\\?\\s+phone\\s*;",
        hint: "`final int id;`, `final String fullName;`, `final String? email;`, `final String? phone;`। এই ক্রমে।",
      },
      {
        desc: "`const Guest({ ... required this.id, required this.fullName ... })` constructor আছে",
        re: "const\\s+Guest\\s*\\(\\s*\\{[\\s\\S]*required\\s+this\\.id[\\s\\S]*required\\s+this\\.fullName[\\s\\S]*\\}\\s*\\)",
        hint: "named parameter-এর জন্য `{ }` লাগবে। `required this.id`, `required this.fullName`, আর `this.email`, `this.phone`।",
      },
      {
        desc: "`factory Guest.fromJson(Map<String, dynamic> json)` আছে",
        re: "factory\\s+Guest\\.fromJson\\s*\\(\\s*Map<String\\s*,\\s*dynamic>\\s+\\w+\\s*\\)",
        hint: "`factory Guest.fromJson(Map<String, dynamic> json) { return Guest(...); }`",
      },
      {
        desc: "`full_name` key থেকে `String` হিসেবে পড়েছ",
        re: "\\[\\s*'full_name'\\s*\\]\\s+as\\s+String\\b(?!\\?)",
        hint: "`fullName: json['full_name'] as String,`",
      },
      {
        desc: "`email` আর `phone` পড়েছ nullable (`as String?`) হিসেবে",
        re: "\\[\\s*'email'\\s*\\]\\s+as\\s+String\\?[\\s\\S]*\\[\\s*'phone'\\s*\\]\\s+as\\s+String\\?",
        hint: "`email: json['email'] as String?,` আর `phone: json['phone'] as String?,` কারণ দুটোই null হতে পারে।",
      },
    ],
  },
};
