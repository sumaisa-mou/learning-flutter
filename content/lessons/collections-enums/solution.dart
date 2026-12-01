enum PaymentStatus {
  succeeded,
  pending,
  failed,
  cancelled,
  unknown;

  static PaymentStatus fromApi(String? value) {
    return switch (value) {
      'succeeded' => PaymentStatus.succeeded,
      'pending' => PaymentStatus.pending,
      'failed' => PaymentStatus.failed,
      'cancelled' => PaymentStatus.cancelled,
      _ => PaymentStatus.unknown,
    };
  }
}

void main() {
  print(PaymentStatus.fromApi('pending'));
  print(PaymentStatus.fromApi('refunded'));
}
