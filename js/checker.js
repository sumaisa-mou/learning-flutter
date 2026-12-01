const STRING_LITERAL = /'(?:\\.|[^'\\\n])*'|"(?:\\.|[^"\\\n])*"/g;

export function stripComments(code) {
  return code
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/(^|[^:'"])\/\/.*$/gm, "$1");
}

export function bracketsBalanced(code) {
  const text = stripComments(code).replace(STRING_LITERAL, "''");
  const pairs = { ")": "(", "]": "[", "}": "{" };
  const stack = [];

  for (const char of text) {
    if ("([{".includes(char)) {
      stack.push(char);
    } else if (char in pairs) {
      if (stack.pop() !== pairs[char]) {
        return false;
      }
    }
  }

  return stack.length === 0;
}

export function runChecks(code, checks) {
  const clean = stripComments(code);

  const results = [
    {
      desc: "সব ( ) [ ] { } ঠিকমতো খোলা ও বন্ধ হয়েছে",
      hint: "কোথাও একটা বন্ধনী বাদ পড়েছে বা বেশি আছে। প্রতিটা খোলা বন্ধনীর জন্য একটা বন্ধ বন্ধনী গুনে দেখো।",
      ok: bracketsBalanced(code),
    },
  ];

  for (const check of checks) {
    results.push({
      desc: check.desc,
      hint: check.hint,
      ok: new RegExp(check.re, check.flags ?? "").test(clean),
    });
  }

  return results;
}
