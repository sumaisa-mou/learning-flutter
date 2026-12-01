import 'package:material_ui/material_ui.dart';

abstract final class AppColors {
  static const green = Color(0xFF006B4A);
  static const onGreen = Color(0xFFFFFFFF);
  static const background = Color(0xFFFAF7F0);
  static const card = Color(0xFFFFFEFB);
  static const foreground = Color(0xFF1F1D1A);
  static const border = Color(0xFFE5DEC9);
}

abstract final class AppTheme {
  static ThemeData get light {
    return ThemeData(
      useMaterial3: true,
      colorScheme: const ColorScheme.light(
        primary: AppColors.green,
        onPrimary: AppColors.onGreen,
        surface: AppColors.card,
        onSurface: AppColors.foreground,
        outline: AppColors.border,
      ),
      scaffoldBackgroundColor: AppColors.background,
    );
  }
}

class ThemedButton extends StatelessWidget {
  const ThemedButton({super.key});

  @override
  Widget build(BuildContext context) {
    final primary = Theme.of(context).colorScheme.primary;

    return FilledButton(
      onPressed: () {},
      style: FilledButton.styleFrom(backgroundColor: primary),
      child: const Text('Check in'),
    );
  }
}

void main() {
  runApp(
    MaterialApp(
      theme: AppTheme.light,
      home: const Scaffold(body: Center(child: ThemedButton())),
    ),
  );
}
