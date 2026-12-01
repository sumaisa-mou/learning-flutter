export default {
  id: "widgets",
  no: 5,
  title: "Widget: UI-র ইটের গাঁথুনি",
  minutes: 25,
  dartpad: true,
  summary: "`StatelessWidget`, `build()`, `Column/Row/Padding/Card/ListView/Scaffold` আর `const`: Flutter-এর সব screen এই দিয়ে গড়া।",
  projectRefs: [
    {
      file: "lib/features/dashboard/presentation/widgets/stat_card.dart",
      note: "পুরো ফাইলটা একটা `StatelessWidget`। এই পাঠের পর লাইন ধরে ধরে বুঝতে পারবে।",
    },
    {
      file: "lib/features/dashboard/presentation/widgets/front_desk_stats.dart",
      note: "কয়েকটা `StatCard` পাশাপাশি সাজানো। (আমি এই ফাইল পড়িনি, নিজে দেখো `Row`/`Expanded`/`GridView` কোনটা আছে।)",
    },
  ],
  sections: [
    {
      title: "সবকিছুই widget",
      paras: [
        "Flutter-এ বোতাম, লেখা, padding, এমনকি পুরো screen সবই widget। ছোট widget মিলিয়ে বড় widget বানাও। ঠিক যেভাবে React-এ component দিয়ে পেজ বানাও।",
        "`StatelessWidget` মানে নিজের কোনো পরিবর্তনশীল অবস্থা নেই। শুধু যা পেল (field/props) তা দিয়ে UI আঁকে। `build(BuildContext context)` সেই UI **return** করে।",
        "widget-এর `final` field হলো props। `const StatCard({super.key, required this.label, required this.value})` মানে label আর value না দিলে চলবে না। `super.key` Flutter-এর ভেতরের কাজে লাগে, সবসময় লিখে দাও।",
      ],
      analogy: "widget = React component, `build()` = render/return JSX, `final` field = props, `children: [...]` = JSX children। Vue-তে `<template>`-এর কাজ `build()` করে, শুধু Dart কোড দিয়ে।",
      code: { file: "example_1.dart", caption: "`StatCard` + একটা preview screen। DartPad-এ চালালে ফলাফল দেখবে।" },
    },
    {
      title: "layout-এর মূল widget",
      paras: [
        "`Column` উপর-নিচে, `Row` পাশাপাশি সাজায়। `Expanded` কোনো child-কে বাকি জায়গা ভরে নিতে বলে (দুটো `Expanded` মানে সমান ভাগ)।",
        "`Padding` চারপাশে ফাঁকা দেয়। `SizedBox(height: 4)` দুই widget-এর মাঝে ফাঁক রাখে। `Container` আকার, রং, border, radius সব দিতে পারে (`BoxDecoration` দিয়ে)।",
        "`Scaffold` একটা screen-এর কাঠামো: `appBar` আর `body`। `ListView` স্ক্রল করা যায় এমন তালিকা। `Card` উঁচু করা বাক্স।",
        "যে widget কখনো বদলায় না তার আগে `const` দাও, `const SizedBox(height: 4)`। এতে Flutter সেটা আবার বানায় না। `flutter analyze` তোমাকে মনে করিয়ে দেবে।",
      ],
      analogy: "`Column` ≈ CSS `display:flex; flex-direction:column`, `Row` ≈ `flex-direction:row`, `Expanded` ≈ `flex:1`, `Padding` ≈ `padding`। CSS-এর বদলে widget tree।",
    },
    {
      title: "Theme থেকে স্টাইল নেওয়া",
      paras: [
        "`Theme.of(context).textTheme.titleLarge` অ্যাপের থিম থেকে বড় শিরোনামের স্টাইল আনে। হাতে font size বা রং লেখার বদলে থিম থেকে নাও। তোমার নিয়ম: screen-এ hard-coded রং, সাইজ বা string নয়।",
        "`context` হলো widget tree-তে 'আমি কোথায় আছি' তার ঠিকানা। এর মাধ্যমে উপরের থিম বা অন্য কিছু খুঁজে পাওয়া যায়।",
      ],
    },
  ],
  quiz: [
    {
      q: "`StatelessWidget`-এর `final String label;` React-এর কোন ধারণার মতো?",
      options: ["state", "props", "context", "hook"],
      answer: 1,
      why: "বাইরে থেকে দেওয়া, ভেতরে বদলায় না: এটাই props। বদলানো অবস্থা রাখতে `StatefulWidget` লাগে (পরের পাঠ)।",
    },
    {
      q: "দুটো widget পাশাপাশি সমান জায়গা নিতে চাইলে কী করবে?",
      options: [
        "`Column`-এর ভেতরে দুটো রাখবে",
        "`Row`-এর ভেতরে প্রতিটাকে `Expanded` দিয়ে মুড়বে",
        "দুটোকে `Container` দিয়ে মুড়বে",
        "`ListView` ব্যবহার করবে",
      ],
      answer: 1,
      why: "`Row` পাশাপাশি সাজায়, `Expanded` প্রতিটাকে সমান ভাগ দেয়, CSS-এ `flex: 1`-এর মতো।",
    },
    {
      q: "`const SizedBox(height: 4)` লেখার সুবিধা কী?",
      options: [
        "রং বদলায়",
        "Flutter widget-টা বারবার নতুন করে বানায় না, ফলে অ্যাপ দ্রুত থাকে",
        "বড় দেখায়",
        "compile error এড়ায়",
      ],
      answer: 1,
      why: "`const` widget একবারই বানানো হয়ে মেমোরিতে ভাগ হয়। rebuild-এর খরচ কমে।",
    },
  ],
  challenge: {
    title: "StatusBadge widget লেখো",
    task: "`StatusBadge` নামে একটা `StatelessWidget` লেখো। তার দুটো `final` field থাকবে: `String label` আর `Color color` (দুটোই `required`)। `build`-এ একটা `Container` return করবে: ভেতরে `padding`, আর `decoration: BoxDecoration(...)` যার `color` হবে `color.withValues(alpha: 0.12)` (হালকা পটভূমি) আর `borderRadius: BorderRadius.circular(999)` (গোল pill)। `child` হবে `Text(label, ...)` যার রং `color`।",
    starter: "starter.dart",
    solution: "solution.dart",
    checks: [
      {
        desc: "`class StatusBadge extends StatelessWidget` আছে",
        re: "class\\s+StatusBadge\\s+extends\\s+StatelessWidget\\b",
        hint: "`class StatusBadge extends StatelessWidget { ... }`",
      },
      {
        desc: "`final String label;` আর `final Color color;` আছে",
        re: "final\\s+String\\s+label\\s*;[\\s\\S]*final\\s+Color\\s+color\\s*;",
        hint: "দুটো field এই ক্রমে: `final String label;` তারপর `final Color color;`",
      },
      {
        desc: "`const StatusBadge({super.key, required this.label, required this.color})` constructor আছে",
        re: "const\\s+StatusBadge\\s*\\(\\s*\\{\\s*super\\.key\\s*,[\\s\\S]*required\\s+this\\.label[\\s\\S]*required\\s+this\\.color",
        hint: "`const StatusBadge({super.key, required this.label, required this.color});`",
      },
      {
        desc: "`Widget build(BuildContext context)` আছে",
        re: "Widget\\s+build\\s*\\(\\s*BuildContext\\s+context\\s*\\)",
        hint: "`@override Widget build(BuildContext context) { ... }`",
      },
      {
        desc: "`BoxDecoration`-এ `color.withValues(alpha: ...)` ব্যবহার করেছ",
        re: "BoxDecoration\\s*\\([\\s\\S]*color\\.withValues\\s*\\(\\s*alpha\\s*:",
        hint: "নতুন Flutter-এ `withOpacity` পুরোনো, `color.withValues(alpha: 0.12)` লেখো।",
      },
      { desc: "`BorderRadius.circular(...)` আছে", re: "BorderRadius\\.circular\\s*\\(", hint: "`borderRadius: BorderRadius.circular(999),`" },
      { desc: "`Text(label` দিয়ে লেখা দেখিয়েছ", re: "Text\\s*\\(\\s*label\\b", hint: "`child: Text(label, style: TextStyle(color: color)),`" },
    ],
  },
};
