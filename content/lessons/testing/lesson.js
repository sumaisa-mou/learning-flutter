export default {
  id: "testing",
  no: 10,
  title: "Test লেখা",
  minutes: 20,
  dartpad: false,
  summary: "`test`, `group`, `expect`, `testWidgets`: model আর logic ঠিক আছে কিনা নিজে নিজে যাচাই।",
  projectRefs: [
    {
      file: "CLAUDE.md",
      note: "প্রজেক্টের নিয়ম: `test/` ফোল্ডার `lib/`-এর কাঠামো অনুসরণ করবে। (`test/` এ এখন কী আছে আমি যাচাই করিনি।)",
    },
    {
      file: "lib/core/money/money_format.dart",
      note: "পরীক্ষা লেখার জন্য আদর্শ: ইনপুট-আউটপুট পরিষ্কার একটা ফাংশন (`formatMoney(1250000, 'BDT')` কী দেয়?)।",
    },
  ],
  sections: [
    {
      title: "কোথা থেকে শুরু করবে",
      paras: [
        "সবচেয়ে সহজ আর কাজের test হলো **ছোট ফাংশন আর model**: ইনপুট দিলে ঠিক আউটপুট আসে কিনা। যেমন `FrontDeskSummary.fromJson` ঠিক মান পড়ে কিনা, `formatMoney` ঠিক টাকা দেখায় কিনা, `ReservationStatus.fromApi('vip_hold')` `unknown` দেয় কিনা।",
        "`test('বর্ণনা', () { expect(আসল, প্রত্যাশিত); })`। `group('নাম', () { ... })` দিয়ে সম্পর্কিত test জড়ো করো।",
        "`flutter test` দিয়ে সব test চলে। test ফাইলের নাম `_test.dart` দিয়ে শেষ হতে হবে।",
      ],
      analogy: "PHPUnit/Pest-এর `it('...', fn() => expect($x)->toBe(...))` আর JS-এর Vitest/Jest-এর `test` + `expect` হুবহু একই ছাঁচ।",
      code: { file: "example_1_test.dart", caption: "টাকার balance অনুযায়ী 'Due'/'Paid' ঠিক হচ্ছে কিনা। (তোমার নিয়ম: balance > 0 হলে Due, 0 হলে Paid।)" },
    },
    {
      title: "Widget test",
      paras: [
        "`testWidgets` দিয়ে একটা widget আসলে আঁকিয়ে দেখা যায়। `tester.pumpWidget(...)` widget দেখায়, `find.text('...')` দিয়ে খুঁজে `expect(..., findsOneWidget)`।",
        "widget `MaterialApp`-এর ভেতরে না থাকলে `Theme.of(context)` ইত্যাদি কাজ করে না, তাই test-এও `MaterialApp(home: ...)` দিয়ে মুড়ে দাও।",
        "Riverpod-ওয়ালা screen টেস্টে `ProviderScope(overrides: [...])`-এ mock repository বসানো যায়। এই কারণেই repository pattern এত কাজের।",
      ],
      code: { file: "example_2_test.dart", caption: "একটা widget-এ নির্দিষ্ট লেখা দেখা যাচ্ছে কিনা।" },
    },
  ],
  quiz: [
    {
      q: "test ফাইলের নাম কী দিয়ে শেষ হতে হবে?",
      options: [".test.dart", "_test.dart", "Test.dart", "_spec.dart"],
      answer: 1,
      why: "`flutter test` শুধু `_test.dart` শেষ হওয়া ফাইল খুঁজে চালায়।",
    },
    {
      q: "`expect(balanceLabel(0), 'Paid');`-এ প্রথম আর দ্বিতীয় আর্গুমেন্ট কী?",
      options: [
        "প্রথম: প্রত্যাশিত, দ্বিতীয়: আসল",
        "প্রথম: আসল ফলাফল, দ্বিতীয়: যা প্রত্যাশা করছ (matcher বা মান)",
        "দুটোই বর্ণনা",
        "প্রথম: test-এর নাম",
      ],
      answer: 1,
      why: "`expect(actual, matcher)`। মনে রাখার উপায়: 'আমি এটা দেখছি, আর এটা আশা করছি'।",
    },
    {
      q: "কোন ধরনের কোড test করা সবচেয়ে সহজ?",
      options: [
        "পুরো অ্যাপ screen যেখানে অনেক কিছু একসাথে",
        "ইনপুট থেকে আউটপুট দেয় এমন ছোট ফাংশন বা model",
        "যা শুধু নেটওয়ার্কে কাজ করে",
        "UI animation",
      ],
      answer: 1,
      why: "ছোট, স্বনির্ভর অংশ আগে test করো। তাতে কম সময়ে বেশি ভুল ধরা পড়ে।",
    },
  ],
  challenge: {
    title: "paidLabel-এর test লেখো",
    task: "ফাইলে `paidLabel(int paidMinor, int totalMinor)` ফাংশন দেওয়া আছে: পুরো টাকা দেওয়া হলে `'Paid in full'`, না হলে `'Part paid'`। `main()`-এ একটা `group('paidLabel', ...)` লেখো, যার ভেতরে দুটো `test(...)`: একটায় `paidLabel(5000, 5000)` কে `'Paid in full'`-এর সাথে, আরেকটায় `paidLabel(2000, 5000)` কে `'Part paid'`-এর সাথে `expect` দিয়ে মেলাও।",
    starter: "starter.dart",
    solution: "solution_test.dart",
    checks: [
      {
        desc: "`flutter_test` import আছে",
        re: "import\\s+'package:flutter_test/flutter_test\\.dart'",
        hint: "`import 'package:flutter_test/flutter_test.dart';` (তোমার starter-এ আগে থেকেই আছে, মুছো না)।",
      },
      { desc: "`group('paidLabel', ...)` আছে", re: "group\\s*\\(\\s*'paidLabel'", hint: "`group('paidLabel', () { ... });`" },
      { desc: "অন্তত দুটো `test(` আছে", re: "\\btest\\s*\\([\\s\\S]*\\btest\\s*\\(", hint: "`group`-এর ভেতরে দুটো আলাদা `test('...', () { ... });`" },
      { desc: "অন্তত দুটো `expect(` আছে", re: "\\bexpect\\s*\\([\\s\\S]*\\bexpect\\s*\\(", hint: "প্রতিটা test-এ একটা `expect(paidLabel(...), '...');`" },
      { desc: "`'Paid in full'` প্রত্যাশা করেছ", re: "expect\\s*\\(\\s*paidLabel\\s*\\([^)]*\\)\\s*,\\s*'Paid in full'", hint: "`expect(paidLabel(5000, 5000), 'Paid in full');`" },
      { desc: "`'Part paid'` প্রত্যাশা করেছ", re: "expect\\s*\\(\\s*paidLabel\\s*\\([^)]*\\)\\s*,\\s*'Part paid'", hint: "`expect(paidLabel(2000, 5000), 'Part paid');`" },
    ],
  },
};
