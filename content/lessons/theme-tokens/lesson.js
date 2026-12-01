export default {
  id: "theme-tokens",
  no: 7,
  title: "Theme আর design token",
  minutes: 20,
  dartpad: true,
  summary: "`AppColors`, `ThemeData`, `ColorScheme`: রং আর স্টাইল এক জায়গায়, screen-এ কোনো hard-coded মান নয়।",
  projectRefs: [
    {
      file: "lib/core/theme/app_colors.dart",
      note: "সব রঙের নাম এক জায়গায় (`AppColors.green`, `.card`, `.border`...)। (আমি পুরোটা পড়িনি, `app_theme.dart` যে নামগুলো ব্যবহার করে সেগুলো এখানে আছে।)",
    },
    {
      file: "lib/core/theme/app_theme.dart",
      note: "`AppTheme.light`: `ThemeData`, `ColorScheme.light(...)`, `inputDecorationTheme`। এই পাঠের উদাহরণ এর সরল রূপ।",
    },
  ],
  sections: [
    {
      title: "কেন token",
      paras: [
        "design-এ একটা রং (`#006B4A`, তোমার brand green) ৫০ জায়গায় লাগে। প্রতিটা জায়গায় `Color(0xFF006B4A)` লিখলে রং বদলাতে ৫০ জায়গা খুঁজতে হবে। তাই নাম দিয়ে একবারই লেখো: `AppColors.green`।",
        "তোমার নিয়ম: screen-এ কোনো hard-coded রং, সাইজ বা string নয়। সবকিছু থিম/token থেকে আসবে। (এই কারণেই `Colors.blue` শুধু শেখার উদাহরণে চলে, আসল screen-এ নয়।)",
        "`Color(0xFF006B4A)`: `0x` মানে hex, প্রথম `FF` মানে alpha (পুরো অস্বচ্ছ), বাকি `006B4A` হলো রং।",
        "`abstract final class AppColors` মানে এই class থেকে object বানানো যায় না, কেউ extend করতে পারে না। শুধু `static const` মান রাখার আধার।",
      ],
      analogy: "Tailwind-এর `tailwind.config.js`-এর `colors`, বা CSS variable `--color-green`। `AppColors` সেটাই, Dart-এ।",
    },
    {
      title: "ThemeData আর ColorScheme",
      paras: [
        "`ThemeData` সব widget-এর ডিফল্ট চেহারা ঠিক করে। `ColorScheme` তার ভেতরে রঙের ভূমিকা ভাগ করে: `primary` (মূল রং), `onPrimary` (primary-র উপরের লেখার রং), `surface` (কার্ড), `onSurface` (কার্ডের লেখা), `outline` (border)।",
        "`scaffoldBackgroundColor` দিয়ে screen-এর পটভূমি ঠিক হয়।",
        "`MaterialApp(theme: AppTheme.light, ...)` দিলে সব widget এই থিম পায়। কোনো widget-এ `Theme.of(context).colorScheme.primary` লিখলে সেই রং মেলে। অন্ধকার মোডের জন্য আলাদা `AppTheme.dark` বানাবে (তোমার design-এ dark মোডের রং আছে)।",
        "font: তোমার প্রজেক্টে `google_fonts`-এর Outfit ব্যবহার হয়, `textTheme: GoogleFonts.outfitTextTheme()` দিয়ে। বাংলা লেখার জন্য Noto Sans Bengali fallback রাখা পরিকল্পনা আছে।",
      ],
      code: { file: "example_1.dart", caption: "তোমার `app_theme.dart`-এর সরল রূপ। রঙের মান তোমার design token থেকে।" },
    },
  ],
  quiz: [
    {
      q: "`abstract final class AppColors` কেন ব্যবহার করা হয়?",
      options: [
        "রং দ্রুত দেখাতে",
        "এটা শুধু `static const` মানের আধার; object বানানো বা extend করা যায় না",
        "dark mode চালু করতে",
        "রং বদলানো যায় বলে",
      ],
      answer: 1,
      why: "রঙের তালিকা শুধু একটা namespace। কেউ ভুল করে instance বানাতে পারবে না।",
    },
    {
      q: "`Color(0xFF006B4A)`-এ প্রথম `FF` কী?",
      options: ["লাল (red)", "alpha: রংটা পুরো অস্বচ্ছ", "ব্রাইটনেস কম", "hex-এর শুরুর চিহ্ন"],
      answer: 1,
      why: "format `0xAARRGGBB`। `FF` alpha মানে পুরো অস্বচ্ছ, `00` মানে পুরো স্বচ্ছ।",
    },
    {
      q: "কার্ডের ভেতরের লেখার রং কোথায় ঠিক করবে?",
      options: [
        "প্রতিটা Text-এ `Color(0xFF1F1D1A)` লিখে",
        "`ColorScheme`-এর `onSurface`-এ, একবার",
        "`main()`-এর ভেতরে",
        "`pubspec.yaml`-এ",
      ],
      answer: 1,
      why: "থিমে একবার ঠিক করলে সব widget সেটা মানে, আর রং বদলাতে এক জায়গা বদলালেই হয়।",
    },
  ],
  challenge: {
    title: "AppColors আর AppTheme.light লেখো",
    task: "ক) `abstract final class AppColors` লেখো এই চারটা `static const` রং সহ (তোমার design token থেকে): `green = 0xFF006B4A`, `onGreen = 0xFFFFFFFF`, `background = 0xFFFAF7F0`, `foreground = 0xFF1F1D1A`। খ) `abstract final class AppTheme`-এ `static ThemeData get light` লেখো: `useMaterial3: true`, `colorScheme: const ColorScheme.light(primary: AppColors.green, onPrimary: AppColors.onGreen, onSurface: AppColors.foreground)`, আর `scaffoldBackgroundColor: AppColors.background`।",
    starter: "starter.dart",
    solution: "solution.dart",
    checks: [
      { desc: "`abstract final class AppColors` আছে", re: "abstract\\s+final\\s+class\\s+AppColors\\b", hint: "`abstract final class AppColors { ... }`" },
      {
        desc: "brand green `Color(0xFF006B4A)` আছে",
        re: "static\\s+const\\s+green\\s*=\\s*Color\\s*\\(\\s*0xFF006B4A\\s*\\)",
        hint: "`static const green = Color(0xFF006B4A);`। hex অক্ষর বড় হাতের লেখা ভালো।",
      },
      {
        desc: "background রং `0xFFFAF7F0` আছে",
        re: "static\\s+const\\s+background\\s*=\\s*Color\\s*\\(\\s*0xFFFAF7F0\\s*\\)",
        hint: "`static const background = Color(0xFFFAF7F0);`",
      },
      {
        desc: "`onGreen` আর `foreground` token আছে",
        re: "static\\s+const\\s+onGreen\\s*=[\\s\\S]*static\\s+const\\s+foreground\\s*=",
        hint: "`static const onGreen = Color(0xFFFFFFFF);` আর `static const foreground = Color(0xFF1F1D1A);`",
      },
      { desc: "`abstract final class AppTheme` আছে", re: "abstract\\s+final\\s+class\\s+AppTheme\\b", hint: "`abstract final class AppTheme { ... }`" },
      { desc: "`static ThemeData get light` আছে", re: "static\\s+ThemeData\\s+get\\s+light\\b", hint: "`static ThemeData get light { return ThemeData(...); }`" },
      {
        desc: "`colorScheme: const ColorScheme.light(...)` আছে, primary হলো `AppColors.green`",
        re: "colorScheme\\s*:\\s*const\\s+ColorScheme\\.light\\s*\\([\\s\\S]*primary\\s*:\\s*AppColors\\.green",
        hint: "`colorScheme: const ColorScheme.light(primary: AppColors.green, ...)`। দেখো, কোনো hard-coded `Color(...)` নেই।",
      },
      {
        desc: "`scaffoldBackgroundColor: AppColors.background` আছে",
        re: "scaffoldBackgroundColor\\s*:\\s*AppColors\\.background",
        hint: "`ThemeData(...)`-এর ভেতরে `scaffoldBackgroundColor: AppColors.background,`",
      },
    ],
  },
};
