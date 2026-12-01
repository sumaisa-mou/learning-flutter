import 'package:flutter_test/flutter_test.dart';

String balanceLabel(int balanceMinor) {
  return balanceMinor > 0 ? 'Due' : 'Paid';
}

void main() {
  group('balanceLabel', () {
    test('shows Due when the balance is above zero', () {
      expect(balanceLabel(150000), 'Due');
    });

    test('shows Paid when the balance is zero', () {
      expect(balanceLabel(0), 'Paid');
    });
  });
}
