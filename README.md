# Flutter শিখি

বাংলায় Flutter শেখা ও প্র্যাকটিসের অ্যাপ, RoomAnchor (`pms-mobile`) প্রজেক্টের কোড ও পরিকল্পনা অনুযায়ী।
Build step নেই: সাধারণ HTML + ES modules, তাই Vercel-এ static সাইট হিসেবে সরাসরি deploy হয়।

## চালানো

```
npm run dev          # http://localhost:3000 (npx serve)
```

`index.html` সরাসরি `file://`-এ খুললে কনটেন্ট লোড হবে না, সার্ভার লাগবে।

## Vercel-এ deploy

1. রিপোজিটরি GitHub-এ push করো, Vercel-এ import করো।
2. Framework preset: **Other**। Build command ও output directory ফাঁকা রাখো (root-ই output)।
3. অথবা CLI: `npx vercel --prod`।

## যাচাই (verification)

```
npm run verify        # কনটেন্টের নিজস্ব পরীক্ষা (দ্রুত, নেটওয়ার্ক লাগে না)
npm run verify:dart   # প্রতিটা Dart উদাহরণ ও সমাধান আসল Flutter-এ analyze + test
```

- `verify` দেখে: সব ফাইল আছে কিনা, কুইজের উত্তরের index ঠিক কিনা, প্রতিটা রেফারেন্স সমাধান নিজের checks পাস করে কিনা,
  আর কোনো starter আগে থেকেই পাস করে যায় কিনা।
- `verify:dart` প্রথমবার `.verify/dart-check` নামে একটা scratch Flutter প্রজেক্ট বানায় (`material_ui`, `flutter_riverpod`,
  `go_router` সহ), সব `example_*.dart` আর `solution*.dart` কপি করে `flutter analyze` ও `flutter test` চালায়।
  `starter*` ও `fragment*` ফাইল কম্পাইল করা হয় না।
- অ্যাপের "যাচাই করো" বোতাম কোড **চালায় না**, গঠন (regex) মেলায়। আসল চালানো DartPad বা নিজের প্রজেক্টে।

## নিজের মেশিনে scratch প্রজেক্ট (Riverpod/go_router-এর পাঠের জন্য)

```
flutter create --empty --platforms=android scratch && cd scratch
flutter pub add material_ui flutter_riverpod go_router
```

তারপর কোড `lib/main.dart`-এ বসিয়ে `flutter run`।

## নতুন পাঠ যোগ করা

1. `content/lessons/<id>/` ফোল্ডারে `lesson.js`, `example_1.dart`, `starter.dart`, `solution.dart` রাখো (টেস্ট হলে `*_test.dart`)।
2. `js/lessons.js`-এ import করে তালিকায় যোগ করো।
3. `npm run verify && npm run verify:dart`।

## যা যাচাই করা নেই

পাঠের `projectRefs`-এ "পড়িনি" লেখা `pms-mobile` ফাইলগুলো লেখার সময় খুলে দেখা হয়নি।
