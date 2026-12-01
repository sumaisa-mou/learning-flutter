export default {
  id: "state-forms",
  no: 6,
  title: "State আর ফর্ম",
  minutes: 25,
  dartpad: true,
  summary: "`StatefulWidget`, `setState`, `TextEditingController` আর `dispose`: সাইন-ইন ফর্ম এভাবেই চলে।",
  projectRefs: [
    {
      file: "lib/features/auth/presentation/sign_in_screen.dart",
      note: "`_emailController`, `_passwordController`, `_obscurePassword`, `dispose()` আর `if (!mounted)` সব আছে। এই পাঠ ঠিক এটাই ব্যাখ্যা করে।",
    },
    {
      file: "lib/features/auth/presentation/two_factor_screen.dart",
      note: "আরেকটা ফর্ম। (আমি পড়িনি, নিজে `dispose` আছে কিনা মিলিয়ে দেখো।)",
    },
  ],
  sections: [
    {
      title: "StatefulWidget: দুটো class কেন",
      paras: [
        "যে UI-র অবস্থা বদলায় (checkbox টিক দেওয়া, password দেখানো/লুকানো) তার জন্য `StatefulWidget`। এটা দুটো class নিয়ে: একটা widget (সংজ্ঞা, অপরিবর্তনীয়), আরেকটা `State` (বদলানো মান আর `build()` থাকে এখানে)।",
        "`State`-এর ভেতরের ভেরিয়েবল (`bool _remember`) বদলাতে হলে অবশ্যই `setState(() { ... })`-এর ভেতরে বদলাও। এতে Flutter জানে `build()` আবার চালাতে হবে। `setState` ছাড়া শুধু মান বদলালে screen বদলাবে না।",
        "নামের আগে `_` মানে private (ফাইলের বাইরে দেখা যায় না)। তাই `_RememberMeFormState`, `_remember`।",
      ],
      analogy: "React-এ `const [remember, setRemember] = useState(false)` এর জায়গায় Dart-এ `bool _remember` + `setState`। Vue-তে `ref(false)` বদলালে যেমন UI বদলায়, এখানে `setState` সেই সংকেত।",
      code: { file: "example_1.dart", caption: "checkbox আর email field সহ ছোট ফর্ম।" },
    },
    {
      title: "TextEditingController আর dispose",
      paras: [
        "`TextEditingController` একটা `TextField`-এর লেখা পড়তে (`.text`) আর বদলাতে (`.clear()`) দেয়। এটা `State`-এর ভেতরে একবার বানাও: `final _emailController = TextEditingController();`।",
        "**গুরুত্বপূর্ণ:** controller-এর ভেতরে সম্পদ থাকে। screen বন্ধ হলে `dispose()`-এ `_emailController.dispose();` লিখে ছাড়তে হবে, আর `super.dispose();` শেষে। না করলে memory leak হয়।",
        "async কাজের পর (`await`) screen এখনো আছে কিনা দেখতে `if (!mounted) return;` লেখো। না থাকলে `context` ব্যবহার করলে crash হতে পারে (তোমার `sign_in_screen.dart`-এ এটা আছে)।",
      ],
      analogy: "React-এ `useEffect(() => { return () => cleanup(); }, [])` যেমন, Flutter-এ `dispose()` তেমন। Vue-র `onUnmounted`।",
    },
  ],
  quiz: [
    {
      q: "`_remember = true;` লিখলাম কিন্তু `setState` ছাড়া। কী হবে?",
      options: [
        "ঠিকঠাক UI বদলাবে",
        "মান বদলাবে কিন্তু Flutter `build()` আবার চালাবে না, তাই screen পুরোনো দেখাবে",
        "compile error",
        "অ্যাপ crash করবে",
      ],
      answer: 1,
      why: "`setState` হলো Flutter-কে 'আবার আঁকো' বলার সংকেত। এটা ছাড়া শুধু ভেরিয়েবল বদলায়।",
    },
    {
      q: "`TextEditingController`-এর `dispose()` না লিখলে কী ক্ষতি?",
      options: [
        "কিছুই না",
        "memory leak: screen বন্ধ হওয়ার পরও controller-এর সম্পদ আটকে থাকে",
        "লেখা মুছে যায়",
        "compile হবে না",
      ],
      answer: 1,
      why: "controller নিজে listener ধরে রাখে। `dispose()` সেগুলো ছাড়ে। প্রতিটা controller-এর জন্য এটা লিখবে।",
    },
    {
      q: "`await` এর পর `if (!mounted) return;` কেন লেখা হয়?",
      options: [
        "দ্রুত করতে",
        "অপেক্ষার সময় screen বন্ধ হয়ে গেলে ভেঙে যাওয়া `context` ব্যবহার এড়াতে",
        "state রিসেট করতে",
        "Dart-এর নিয়ম",
      ],
      answer: 1,
      why: "নেটওয়ার্কের জন্য অপেক্ষার মধ্যে user পেছনে যেতে পারে। তখন `context` ব্যবহার করলে error আসে।",
    },
  ],
  challenge: {
    title: "GuestSearchField লেখো",
    task: "`GuestSearchField` নামে একটা `StatefulWidget` লেখো। তার `State` class-এ একটা `TextEditingController` থাকবে (`final _controller = TextEditingController();`)। `dispose()`-এ controller ছাড়বে। `build()` একটা `TextField` ফেরত দেবে: `controller: _controller`, hint `'Search guests'`, আর ডানদিকে একটা clear আইকন বোতাম (`suffixIcon: IconButton(...)`) যা চাপলে `_controller.clear` চলবে।",
    starter: "starter.dart",
    solution: "solution.dart",
    checks: [
      {
        desc: "`class GuestSearchField extends StatefulWidget` আছে",
        re: "class\\s+GuestSearchField\\s+extends\\s+StatefulWidget\\b",
        hint: "প্রথম class হলো widget: `class GuestSearchField extends StatefulWidget`",
      },
      {
        desc: "`createState()` আছে, `State<GuestSearchField>` ফেরত দেয়",
        re: "State<GuestSearchField>\\s+createState\\s*\\(\\s*\\)",
        hint: "`State<GuestSearchField> createState() => _GuestSearchFieldState();`",
      },
      {
        desc: "`extends State<GuestSearchField>` দিয়ে State class আছে",
        re: "class\\s+_\\w+\\s+extends\\s+State<GuestSearchField>",
        hint: "দ্বিতীয় class: `class _GuestSearchFieldState extends State<GuestSearchField>`",
      },
      {
        desc: "`TextEditingController()` বানিয়েছ",
        re: "TextEditingController\\s*\\(\\s*\\)",
        hint: "`final _controller = TextEditingController();`",
      },
      {
        desc: "`dispose()`-এ controller ছেড়েছ আর `super.dispose()` ডেকেছ",
        re: "void\\s+dispose\\s*\\(\\s*\\)\\s*\\{[\\s\\S]*_\\w+\\.dispose\\s*\\(\\s*\\)\\s*;[\\s\\S]*super\\.dispose\\s*\\(\\s*\\)",
        hint: "`void dispose() { _controller.dispose(); super.dispose(); }`। `super.dispose()` শেষে।",
      },
      { desc: "`TextField(` ব্যবহার করেছ `controller:` দিয়ে", re: "TextField\\s*\\([\\s\\S]*controller\\s*:\\s*_\\w+", hint: "`TextField(controller: _controller, ...)`" },
      { desc: "clear বোতাম আছে (`.clear`)", re: "_\\w+\\.clear\\b", hint: "`onPressed: _controller.clear,` লেখো (শেষে `()` লাগবে না, এটা ফাংশনের reference)।" },
    ],
  },
};
