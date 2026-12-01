export default {
  id: "go-router",
  no: 9,
  title: "go_router: navigation",
  minutes: 25,
  dartpad: false,
  summary: "`GoRouter`, `GoRoute`, path parameter, `context.go` বনাম `push`, `redirect` আর `ShellRoute`।",
  projectRefs: [
    {
      file: "lib/app/router/routes.dart",
      note: "সব path এক জায়গায় constant হিসেবে (`Routes.signIn`...)।",
    },
    {
      file: "lib/app/router/app_router.dart",
      note: "`GoRouter` একটা `Provider`-এর ভেতরে, `GoRoute` আর `ShellRoute` (নিচের bar-সহ main screen)। `state.extra as String` দিয়ে challenge token পাঠানো।",
    },
    {
      file: "lib/features/auth/presentation/sign_in_screen.dart",
      note: "`context.go(Routes.home)` আর `context.go(Routes.twoFactor, extra: challengeToken)`।",
    },
  ],
  sections: [
    {
      title: "route হলো URL",
      paras: [
        "go_router-এ প্রতিটা screen-এর একটা path আছে (`/home`, `/reservations/42`)। `GoRouter(routes: [...])`-এ path আর কোন screen দেখাবে তা লেখা হয়।",
        "path-এ `:id` লিখলে সেটা parameter। screen-এ `state.pathParameters['id']!` দিয়ে পাওয়া যায়। এছাড়া `extra:` দিয়ে যেকোনো object পাঠানো যায়, কিন্তু URL-এ সেটা থাকে না।",
        "সব path `abstract final class Routes`-এ constant রাখো। path লেখায় টাইপো এভাবেই এড়ানো যায়।",
      ],
      analogy: "Laravel-এর `routes/web.php`: `Route::get('/reservations/{id}', ...)`। go_router-এ `GoRoute(path: '/reservations/:id', builder: ...)`। Vue Router/React Router-এর সাথে প্রায় হুবহু মেলে।",
    },
    {
      title: "go না push",
      paras: [
        "`context.go(path)`: বর্তমান stack **বদলে** নতুন screen বসায়। সাইন-ইনের পর home-এ যেতে ব্যবহার করো, যাতে 'back' চাপলে আবার সাইন-ইনে না ফেরে।",
        "`context.push(path)`: বর্তমান screen-এর **উপরে** নতুন screen রাখে। 'back' চাপলে আগেরটায় ফেরা যায়। তালিকা থেকে বিস্তারিত screen খুলতে এটা ভালো।",
      ],
    },
    {
      title: "redirect: সাইন-ইন পাহারা",
      paras: [
        "`redirect:` প্রতিটা navigation-এর আগে চলে। null ফেরত দিলে যেখানে যাচ্ছিল সেখানেই যায়, আর কোনো path ফেরত দিলে সেখানে পাঠিয়ে দেয়।",
        "নিচের উদাহরণ: সাইন-ইন না থাকলে সব path থেকে `/sign-in`-এ পাঠাও, আর সাইন-ইন থাকলে `/sign-in`-এ ঢুকতে চাইলে `/home`-এ পাঠাও।",
        "তোমার আসল অ্যাপে `ShellRoute`-ও আছে: এটা কয়েকটা tab screen-এর চারপাশে একই bar (top bar আর floating nav) রাখে। `GoRouter`-কে `Provider`-এর ভেতরে রাখা হয়েছে যাতে ভবিষ্যতে session দেখে redirect করা যায়।",
      ],
      code: { file: "example_1.dart", caption: "path parameter, `context.push` আর `redirect` সহ পুরো router।" },
    },
  ],
  quiz: [
    {
      q: "সাইন-ইন সফল হলে home-এ যেতে কোনটা ঠিক, যাতে 'back' চাপলে আবার সাইন-ইনে না ফেরে?",
      options: ["`context.push(Routes.home)`", "`context.go(Routes.home)`", "`Navigator.pop()`", "`context.replace`-ই লাগবে না"],
      answer: 1,
      why: "`go` stack বদলে দেয়, তাই সাইন-ইন screen আর পেছনে থাকে না। `push` উপরে বসায়।",
    },
    {
      q: "`path: '/reservations/:id'` হলে screen-এ id কীভাবে পাবে?",
      options: [
        "`state.extra`",
        "`state.pathParameters['id']`",
        "`context.id`",
        "`Routes.id`",
      ],
      answer: 1,
      why: "`:id` অংশটা `state.pathParameters` Map-এ আসে। `extra` আলাদা, URL-এ থাকে না।",
    },
    {
      q: "`redirect:`-এ `return null;` মানে কী?",
      options: [
        "navigation বাতিল",
        "কোনো পুনর্নির্দেশ নেই, যেখানে যাচ্ছিল সেখানেই যাক",
        "error",
        "home-এ পাঠাও",
      ],
      answer: 1,
      why: "null মানে 'আমি কিছু বদলাচ্ছি না'। শুধু শর্ত মিললেই path ফেরত দাও।",
    },
  ],
  challenge: {
    title: "Router আর Routes লেখো",
    task: "১) `abstract final class Routes` লেখো: `signIn = '/sign-in'`, `home = '/home'`, `guestProfile = '/guests/:id'`। ২) `GoRouter buildRouter({required bool signedIn})` লেখো। `initialLocation: Routes.home`। `redirect`-এ: সাইন-ইন না থাকলে এবং বর্তমান পাথ `/sign-in` না হলে `Routes.signIn` ফেরত দেবে, না হলে `null`। ৩) তিনটা `GoRoute`: sign-in আর home-এ `PagePlaceholder(title: ...)`; guest profile-এ `state.pathParameters['id']!` পড়ে `PagePlaceholder(title: 'Guest $id')`।",
    starter: "starter.dart",
    solution: "solution.dart",
    checks: [
      { desc: "`abstract final class Routes` আছে", re: "abstract\\s+final\\s+class\\s+Routes\\b", hint: "`abstract final class Routes { ... }`" },
      {
        desc: "`guestProfile = '/guests/:id'` আছে",
        re: "static\\s+const\\s+guestProfile\\s*=\\s*'/guests/:id'",
        hint: "`static const guestProfile = '/guests/:id';`। `:id` হলো parameter।",
      },
      {
        desc: "`GoRouter buildRouter({required bool signedIn})` আছে",
        re: "GoRouter\\s+buildRouter\\s*\\(\\s*\\{\\s*required\\s+bool\\s+signedIn\\s*\\}\\s*\\)",
        hint: "`GoRouter buildRouter({required bool signedIn}) { return GoRouter(...); }`",
      },
      { desc: "`redirect:` আছে", re: "redirect\\s*:\\s*\\(", hint: "`redirect: (context, state) { ... },`" },
      {
        desc: "সাইন-ইন না থাকলে `Routes.signIn`-এ পাঠিয়েছ",
        re: "!\\s*signedIn[\\s\\S]*return\\s+Routes\\.signIn",
        hint: "`if (!signedIn && state.matchedLocation != Routes.signIn) { return Routes.signIn; }`",
      },
      { desc: "অন্য ক্ষেত্রে `return null;` আছে", re: "return\\s+null\\s*;", hint: "`redirect`-এর শেষে `return null;`" },
      { desc: "তিনটা `GoRoute(` আছে", re: "GoRoute\\s*\\([\\s\\S]*GoRoute\\s*\\([\\s\\S]*GoRoute\\s*\\(", hint: "sign-in, home, আর guestProfile: মোট তিনটা `GoRoute(path: ..., builder: ...)`।" },
      {
        desc: "`state.pathParameters['id']` দিয়ে id পড়েছ",
        re: "state\\.pathParameters\\s*\\[\\s*'id'\\s*\\]",
        hint: "`final id = state.pathParameters['id']!;`। `!` কারণ আমরা জানি path-এ `:id` আছে।",
      },
    ],
  },
};
