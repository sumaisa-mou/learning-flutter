sealed class LoginResult {
  const LoginResult();
}

class Authenticated extends LoginResult {
  const Authenticated(this.token);

  final String token;
}

class TwoFactorRequired extends LoginResult {
  const TwoFactorRequired(this.challengeToken);

  final String challengeToken;
}

String describe(LoginResult result) {
  return switch (result) {
    Authenticated(:final token) => 'Signed in with $token',
    TwoFactorRequired(:final challengeToken) => 'Code needed for $challengeToken',
  };
}

void main() {
  print(describe(const Authenticated('abc')));
  print(describe(const TwoFactorRequired('xyz')));
}
