import 'package:material_ui/material_ui.dart';

abstract final class AppColors {
  static const green = Color(0xFF006B4A);
  static const onGreen = Color(0xFFFFFFFF);
  static const background = Color(0xFFFAF7F0);
  static const foreground = Color(0xFF1F1D1A);
}

abstract final class AppTheme {
  static ThemeData get light {
    return ThemeData(
      useMaterial3: true,
      colorScheme: const ColorScheme.light(
        primary: AppColors.green,
        onPrimary: AppColors.onGreen,
        onSurface: AppColors.foreground,
      ),
      scaffoldBackgroundColor: AppColors.background,
    );
  }
}

void main() {
  runApp(
    MaterialApp(
      theme: AppTheme.light,
      home: const Scaffold(body: Center(child: Text('RoomAnchor'))),
    ),
  );
}
