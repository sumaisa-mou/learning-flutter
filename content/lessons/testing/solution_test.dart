import 'package:flutter_test/flutter_test.dart';

String paidLabel(int paidMinor, int totalMinor) {
  return paidMinor >= totalMinor ? 'Paid in full' : 'Part paid';
}

void main() {
  group('paidLabel', () {
    test('is Paid in full when paid equals total', () {
      expect(paidLabel(5000, 5000), 'Paid in full');
    });

    test('is Part paid when paid is less than total', () {
      expect(paidLabel(2000, 5000), 'Part paid');
    });
  });
}
