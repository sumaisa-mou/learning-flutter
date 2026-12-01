export const done = [
  "Splash আর লোগো",
  "সাইন-ইন screen (mock repository সহ)",
  "Two-factor screen",
  "Token সংরক্ষণ আর অ্যাপ খুললে session ফিরিয়ে আনা",
  "Home shell: top bar, floating nav, workspace/property বদল",
  "Dashboard",
  "Calendar (room chart আর তারিখ lock)",
];

export const next = [
  {
    title: "Front desk (arrivals, in house, departures)",
    why: "তালিকা-screen: loading, empty, error আর `ConsumerWidget`।",
    lessons: ["riverpod", "widgets", "collections-enums"],
  },
  {
    title: "Check-in আর check-out flow",
    why: "ধাপে ধাপে ফর্ম, একবারই submit, async কাজের পর `mounted` দেখা।",
    lessons: ["state-forms", "async-repository"],
  },
  {
    title: "Reservations তালিকা আর বিস্তারিত",
    why: "বড় model (`ReservationResource`), enum status, per-record `can` flag।",
    lessons: ["models-json", "collections-enums", "riverpod"],
  },
  {
    title: "New booking আর edit booking",
    why: "বহু-ধাপ ফর্ম, validation error দেখানো, request body বানানো।",
    lessons: ["state-forms", "models-json"],
  },
  {
    title: "Guests (তালিকা, profile, ফর্ম)",
    why: "ফর্ম, masked email/phone দেখানো, search field।",
    lessons: ["state-forms", "models-json"],
  },
  {
    title: "Folio, payment আর invoice",
    why: "minor unit থেকে টাকা, Due/Paid, payment method enum।",
    lessons: ["models-json", "collections-enums", "testing"],
  },
  {
    title: "Notifications আর preferences",
    why: "`all`/`unread` filter (সরাসরি পাঠ ৮-এর অনুশীলন), আইকন key থেকে আইকন।",
    lessons: ["notifications", "riverpod", "collections-enums"],
  },
  {
    title: "Account আর security",
    why: "ফর্ম আর সুইচ, সাইন-আউট, থিম।",
    lessons: ["state-forms", "theme-tokens"],
  },
  {
    title: "Router-এ permission অনুযায়ী menu",
    why: "`redirect`, `ShellRoute`, session থেকে tab লুকানো।",
    lessons: ["go-router", "riverpod"],
  },
];

export const later = ["Release 2: housekeeping, maintenance, houseboat desk", "API phase: repository-র `Api...` বাস্তবায়ন আর base URL"];

export const freeIdeas = [
  {
    title: "`Paginated<T>` class",
    body: "backend-এর pagination envelope (`data`, `current_page`, `last_page`, `per_page`, `total`...) পড়ে একটা generic `Paginated<T>` লেখো। শুরু করার আগে backend-এর `PaginatedResource.php` পড়ো।",
  },
  {
    title: "`GuestCard` widget",
    body: "নাম থেকে আদ্যক্ষরের গোল avatar (`initials`), নাম আর masked phone দেখাবে। রং থিম থেকে নাও।",
  },
  {
    title: "আইকন key থেকে আইকন",
    body: "backend আইকনের নাম পাঠায় (`bell`, `calendar`, `check-in`...)। একটা ফাংশন লেখো যা key থেকে `IconData` দেয়, অচেনা key-তে bell।",
  },
  {
    title: "`formatMoney`-এর test",
    body: "তোমার `lib/core/money/money_format.dart`-এর জন্য ৪টা test লেখো: পূর্ণ টাকা, ভগ্নাংশসহ, বড় সংখ্যা (ভারতীয় গ্রুপিং), অন্য মুদ্রা।",
  },
  {
    title: "নতুন enum + fallback",
    body: "backend-এর যেকোনো enum নাও (`modules/*/Enums/*.php`)। Dart-এ `fromApi` সহ enum লেখো আর `unknown` রাখো।",
  },
];
