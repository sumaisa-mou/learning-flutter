import 'package:flutter_test/flutter_test.dart';

String paidLabel(int paidMinor, int totalMinor) {
  return paidMinor >= totalMinor ? 'Paid in full' : 'Part paid';
}

void main() {
}
