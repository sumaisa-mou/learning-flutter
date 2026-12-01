export default {
  id: "collections-enums",
  no: 2,
  title: "List, Map আর enum",
  minutes: 20,
  dartpad: true,
  summary: "API-র ডেটা সামলানোর মূল হাতিয়ার: collection, `map/where`, আর অচেনা মান এলে crash না করা enum।",
  projectRefs: [
    {
      file: "lib/features/dashboard/presentation/widgets/stat_card.dart",
      note: "`if (subtitleText != null) Text(...)` হলো collection-if, `children: [...]`-এর ভেতরে শর্ত বসানো।",
    },
    {
      file: "lib/core/session/property_type.dart",
      note: "enum-এর বাস্তব উদাহরণ। (এই ফাইল আমি পড়িনি, নিজে খুলে দেখো এখানে unknown মান সামলানো হয়েছে কিনা।)",
    },
  ],
  sections: [
    {
      title: "List আর Map",
      paras: [
        "`List<int>` হলো JS-এর array। `Map<String, Object?>` হলো JS-এর object/PHP-র associative array। JSON-এর `{ }` আসলে Dart-এ `Map<String, dynamic>` হয়ে আসে।",
        "`.where(...)` filter করে, `.map(...)` রূপান্তর করে। দুটোই `Iterable` ফেরত দেয়, তাই তালিকা চাইলে শেষে `.toList()` লাগবে (এটা ভুলে গেলে প্রথম দিকে সবাই আটকায়)।",
        "`[...a, 999]` হলো spread, JS-এর মতোই।",
      ],
      analogy: "`list.map(...)` ≈ Laravel Collection-এর `->map()` আর JS-এর `array.map()`। `.toList()` ≈ Collection-এর `->all()`।",
      code: { file: "example_2.dart", caption: "List, Map, where, map, spread, nullable value।" },
    },
    {
      title: "enum আর switch expression",
      paras: [
        "API পাঠায় `'checked_in'` এর মতো string। অ্যাপের ভেতরে এটাকে `enum` বানাও যাতে টাইপো ধরা পড়ে।",
        "**নিয়ম ১:** backend নতুন কোনো মান পাঠালে অ্যাপ যেন crash না করে। তাই প্রতিটা enum-এ একটা `unknown` রাখো, আর `switch`-এর শেষে `_ => unknown` দাও।",
        "`switch (value) { 'a' => ..., _ => ... }` হলো switch **expression**: এটা সরাসরি মান ফেরত দেয়, `break` লাগে না।",
        "নিচের status-গুলো তোমার backend enum অনুযায়ী (`confirmed`, `checked_in`, `checked_out`, `cancelled`, `no_show`)। snake_case থেকে camelCase-এ রূপান্তর `fromApi`-তেই হয়।",
      ],
      analogy: "PHP-র backed enum `ReservationStatus::tryFrom($value) ?? ReservationStatus::Unknown` যা করে, `fromApi` ঠিক তাই করে।",
      code: { file: "example_1.dart", caption: "অচেনা মান (`vip_hold`) এলেও crash নেই, `unknown` হয়।" },
    },
  ],
  quiz: [
    {
      q: "`rooms.where((r) => r < 200)` লিখলে ফলাফল কী ধরনের?",
      options: ["List", "Iterable, তালিকা চাইলে `.toList()` লাগবে", "Map", "bool"],
      answer: 1,
      why: "`where` আর `map` lazy `Iterable` দেয়। List দরকার হলে `.toList()`।",
    },
    {
      q: "enum-এ `unknown` মান রাখা হয় কেন?",
      options: [
        "Dart-এর নিয়ম, না রাখলে compile হয় না",
        "backend ভবিষ্যতে নতুন মান পাঠালেও অ্যাপ যেন crash না করে",
        "দ্রুত চালানোর জন্য",
        "unknown দিয়ে সব মান বোঝানো যায়",
      ],
      answer: 1,
      why: "backend এবং অ্যাপের release আলাদা সময়ে হয়। নতুন status এলে `unknown` fallback অ্যাপ বাঁচায়।",
    },
    {
      q: "`switch (value) { 'a' => 1, _ => 0 }`-এ `_` কী করে?",
      options: [
        "কোনো কিছুর সাথে না মিললে এই শাখা চলে (default)",
        "value-কে ignore করে সবসময় 0 দেয়",
        "private variable বোঝায়",
        "syntax error",
      ],
      answer: 0,
      why: "`_` হলো catch-all pattern, অন্য কোনো case না মিললে এটা মেলে। PHP-র `default =>` এর মতো।",
    },
  ],
  challenge: {
    title: "PaymentStatus enum লেখো",
    task: "backend-এর payment status: `succeeded`, `pending`, `failed`, `cancelled`। এগুলো আর একটা `unknown` নিয়ে `PaymentStatus` enum লেখো। এতে `static PaymentStatus fromApi(String? value)` থাকবে, যা `switch` expression দিয়ে string থেকে enum দেবে এবং অচেনা মানে `unknown` ফেরত দেবে।",
    starter: "starter.dart",
    solution: "solution.dart",
    checks: [
      { desc: "`enum PaymentStatus` আছে", re: "enum\\s+PaymentStatus\\b", hint: "`enum PaymentStatus { ... }` দিয়ে শুরু করো।" },
      {
        desc: "পাঁচটা মানই আছে: succeeded, pending, failed, cancelled, unknown",
        re: "enum\\s+PaymentStatus\\s*\\{(?=[^}]*\\bsucceeded\\b)(?=[^}]*\\bpending\\b)(?=[^}]*\\bfailed\\b)(?=[^}]*\\bcancelled\\b)(?=[^}]*\\bunknown\\b)",
        hint: "enum-এর ভেতরে পাঁচটা নামই কমা দিয়ে লেখো। enum-এ method রাখতে চাইলে শেষ মানের পর `;` দাও।",
      },
      {
        desc: "`static PaymentStatus fromApi(String? ...)` আছে",
        re: "static\\s+PaymentStatus\\s+fromApi\\s*\\(\\s*String\\?\\s+\\w+\\s*\\)",
        hint: "enum-এর ভেতরেই `static PaymentStatus fromApi(String? value) { ... }` লেখো।",
      },
      { desc: "`switch` ব্যবহার করেছ", re: "switch\\s*\\(", hint: "`return switch (value) { ... };` লেখো।" },
      {
        desc: "`'succeeded' =>` এর মতো string-থেকে-enum case আছে",
        re: "'succeeded'\\s*=>",
        hint: "প্রতিটা case এমন: `'pending' => PaymentStatus.pending,`",
      },
      {
        desc: "অচেনা মানের জন্য `_ => ...unknown` আছে",
        re: "_\\s*=>\\s*(PaymentStatus\\.)?unknown",
        hint: "switch-এর একদম শেষ case হবে `_ => PaymentStatus.unknown,`",
      },
    ],
  },
};
