export default {
  id: "dart-basics",
  no: 1,
  title: "Dart-এর মৌলিক বিষয়",
  minutes: 15,
  dartpad: true,
  summary: "variable, final/const, null safety আর string interpolation: প্রতিটা Flutter ফাইলে এগুলো থাকে।",
  projectRefs: [
    {
      file: "lib/features/dashboard/data/models/front_desk_summary.dart",
      note: "`final` field আর `const` constructor। এই ফাইলের প্রতিটা লাইন এই পাঠের পর বুঝতে পারবে।",
    },
    {
      file: "lib/core/money/money_format.dart",
      note: "`final`, ternary (`hasFraction ? decimals : 0`) আর `'$symbol '` (interpolation)।",
    },
  ],
  sections: [
    {
      title: "Dart দেখতে কেমন",
      paras: [
        "Dart হলো Flutter-এর ভাষা। দেখতে JavaScript/TypeScript আর PHP-র মাঝামাঝি: `;` দিয়ে statement শেষ হয়, `{ }` দিয়ে block হয়, আর প্রতিটা variable-এর একটা type আছে।",
        "প্রতিটা Dart প্রোগ্রাম `main()` ফাংশন থেকে শুরু হয়। Flutter অ্যাপে `main()`-এ শুধু `runApp(...)` থাকে (তোমার `lib/main.dart`-এর মতো)।",
      ],
      analogy: "TypeScript-এর মতো type আছে, কিন্তু Dart-এ type runtime-এও থাকে। Laravel-এ `string $name` যেমন type hint, Dart-এ সেটাই সাধারণ নিয়ম।",
      code: { file: "example_1.dart", caption: "সব মৌলিক জিনিস একসাথে। নিচের ব্যাখ্যা পড়ে কোডটা আবার পড়ো।" },
    },
    {
      title: "var, final আর const",
      paras: [
        "`var` মানে type নিজে বুঝে নেয়, আর মান পরে বদলানো যায়।",
        "`final` মানে একবার মান দিলে আর বদলানো যাবে না, তবে মান runtime-এ জানলেও চলে। এটা JavaScript-এর `const`-এর মতো।",
        "`const` মানে মান **compile করার সময়ই** জানা থাকতে হবে। তোমার প্রজেক্টে widget-এর আগে `const` লেখা হয় কারণ Flutter তখন ওই widget বারবার নতুন করে বানায় না।",
        "সহজ নিয়ম: সবসময় `final` দিয়ে শুরু করো। literal হলে `const`। সত্যিই বদলাতে হলে তবেই `var`।",
      ],
      analogy: "JS-এর `let` ≈ Dart-এর `var`, JS-এর `const` ≈ Dart-এর `final`। Dart-এর `const` আরও কড়া: মান কোড লেখার সময়ই জানা চাই, যেমন `const x = DateTime.now();` ভুল।",
    },
    {
      title: "Null safety",
      paras: [
        "`String` মানে কখনো null হবে না। `String?` মানে String অথবা null হতে পারে।",
        "`a ?? b` মানে a null হলে b নাও। `a?.length` মানে a null হলে পুরো expression null, crash করে না। `a!` মানে 'আমি নিশ্চিত এটা null না', ভুল হলে app crash করে, তাই যতটা পারো এড়াও।",
        "তোমার API model-এ nullable field এভাবে লেখা হয়: `json['email'] as String?`।",
      ],
      analogy: "PHP-র `?string`, `??` আর `?->` (nullsafe) হুবহু একই ধারণা। Laravel-এ যা করো, Dart-এ সেটাই।",
    },
    {
      title: "String interpolation",
      paras: [
        "string-এর ভেতরে variable বসাতে `$name` লেখো। কোনো expression হলে `${a + b}` লেখো।",
        "single quote `'...'` ব্যবহার করো। তোমার প্রজেক্টে এটাই নিয়ম।",
      ],
      analogy: "JS-এর `${name}` template literal, PHP-র `\"$name\"`। Dart-এ backtick লাগে না, সাধারণ quote-এই কাজ হয়।",
    },
  ],
  quiz: [
    {
      q: "`String? phone;` লেখার মানে কী?",
      options: [
        "phone কখনো খালি হতে পারে না",
        "phone একটা String অথবা null হতে পারে",
        "phone একটা constant",
        "phone শুধু ফাইলের ভেতরে দেখা যায়",
      ],
      answer: 1,
      why: "`?` চিহ্ন মানে nullable: মান String হতে পারে, আবার null-ও হতে পারে।",
    },
    {
      q: "`final contact = phone ?? 'No phone';` চালালে phone null হলে contact কী হবে?",
      options: ["null", "'phone'", "'No phone'", "compile error"],
      answer: 2,
      why: "`??` বাঁ দিকটা null হলে ডান দিকের মান দেয়। Laravel-এর `$phone ?? 'No phone'` একই।",
    },
    {
      q: "`const now = DateTime.now();` কেন ভুল?",
      options: [
        "const শুধু int-এর জন্য",
        "DateTime.now() runtime-এ জানা যায়, const-এর জন্য compile-time মান লাগে। `final` ব্যবহার করতে হবে",
        "now নামটা Dart-এ reserved",
        "main-এর ভেতরে const লেখা যায় না",
      ],
      answer: 1,
      why: "`const` মানে compile-এর সময়ই মান জানা। বর্তমান সময় চালানোর আগে জানা যায় না, তাই `final`।",
    },
  ],
  challenge: {
    title: "describeRoom ফাংশন লেখো",
    task: "`describeRoom` নামে একটা ফাংশন লেখো। সে `String? number` আর `int floor` নেবে এবং `String` ফেরত দেবে। number null হলে `'Unknown'` ব্যবহার করবে (`??` দিয়ে)। ফলাফল হবে `Room 101, floor 1` ধরনের লেখা (string interpolation দিয়ে)। ফাংশনটা `main`-এর আগে লিখবে।",
    starter: "starter.dart",
    solution: "solution.dart",
    checks: [
      {
        desc: "`String describeRoom(String? ..., int ...)` signature আছে",
        re: "String\\s+describeRoom\\s*\\(\\s*String\\?\\s+\\w+\\s*,\\s*int\\s+\\w+\\s*\\)",
        hint: "ফাংশনের মাথা এমন হবে: `String describeRoom(String? number, int floor)`। প্রথম parameter-এর type-এ `?` ভুলো না।",
      },
      {
        desc: "null হলে বিকল্প মান দিতে `??` ব্যবহার করেছ",
        re: "\\?\\?",
        hint: "`number ?? 'Unknown'` লেখো। এটাই null-এর বিকল্প মান দেওয়ার উপায়।",
      },
      {
        desc: "string interpolation (`$...`) ব্যবহার করেছ",
        re: "\\$\\{?\\w+",
        hint: "`'Room $shown, floor $floor'` এর মতো করে `$` দিয়ে variable বসাও।",
      },
      {
        desc: "`return` দিয়ে মান ফেরত দিয়েছ",
        re: "\\breturn\\b|=>",
        hint: "ফাংশনের শেষে `return '...';` লেখো।",
      },
    ],
  },
};
