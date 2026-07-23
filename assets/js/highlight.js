/**
 * highlight.js
 * A tiny, dependency-free syntax highlighter for the code samples in this
 * book. It isn't a full grammar for every language the book uses (C++,
 * Java, Python, JavaScript, PHP, shell) — it's a pragmatic, generic
 * tokenizer that colors comments, strings, numbers, keywords, capitalized
 * type names, and function calls consistently across all of them.
 */
(function () {
  var KEYWORDS = [
    "if", "else", "elif", "for", "foreach", "while", "do", "return", "break",
    "continue", "switch", "case", "default", "class", "struct", "interface",
    "enum", "public", "private", "protected", "static", "final", "const",
    "void", "int", "long", "short", "double", "float", "bool", "boolean",
    "char", "string", "String", "var", "let", "def", "function", "lambda",
    "self", "this", "None", "none", "null", "NULL", "nullptr", "True",
    "False", "true", "false", "new", "delete", "try", "except", "catch",
    "finally", "throw", "throws", "import", "from", "as", "with", "in",
    "is", "and", "or", "not", "pass", "yield", "async", "await", "template",
    "typename", "namespace", "using", "include", "define", "undef", "goto",
    "sizeof", "virtual", "override", "operator", "extends", "implements",
    "package", "export", "assert", "raise", "global", "nonlocal", "echo",
    "end", "then", "fi", "done", "unset", "typedef", "unsigned", "signed"
  ];

  var KEYWORD_RE = "\\b(?:" + KEYWORDS.join("|") + ")\\b";

  var RULE_SOURCE = [
    // 1: comments — //, /* */, #, <!-- -->
    "(\\/\\/[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/|#(?!define|include)[^\\n]*|<!--[\\s\\S]*?-->)",
    // 2: preprocessor / shebang-ish directives
    "(#(?:define|include)[^\\n]*)",
    // 3: strings — double, single, backtick
    "(\"(?:\\\\.|[^\"\\\\])*\"|'(?:\\\\.|[^'\\\\])*'|`(?:\\\\.|[^`\\\\])*`)",
    // 4: numbers
    "(\\b0x[0-9a-fA-F]+\\b|\\b\\d+\\.\\d+\\b|\\b\\d+\\b)",
    // 5: keywords
    "(" + KEYWORD_RE + ")",
    // 6: function calls: word immediately followed by (
    "(\\b[A-Za-z_][A-Za-z0-9_]*(?=\\())",
    // 7: capitalized type-ish identifiers
    "(\\b[A-Z][A-Za-z0-9_]*\\b)"
  ];

  var COMBINED = new RegExp(RULE_SOURCE.join("|"), "g");
  var CLASS_BY_GROUP = ["comment", "comment", "string", "number", "keyword", "func", "type"];

  function escapeHtml(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function tokenize(src) {
    var out = "";
    var lastIndex = 0;
    var m;
    COMBINED.lastIndex = 0;
    while ((m = COMBINED.exec(src))) {
      out += escapeHtml(src.slice(lastIndex, m.index));
      var cls = "plain";
      for (var g = 1; g <= 7; g++) {
        if (m[g] !== undefined) {
          cls = CLASS_BY_GROUP[g - 1];
          break;
        }
      }
      out += '<span class="tok-' + cls + '">' + escapeHtml(m[0]) + "</span>";
      lastIndex = COMBINED.lastIndex;
      if (m.index === COMBINED.lastIndex) COMBINED.lastIndex++;
    }
    out += escapeHtml(src.slice(lastIndex));
    return out;
  }

  function highlightAll() {
    var blocks = document.querySelectorAll("pre code[data-highlight]");
    blocks.forEach(function (block) {
      var raw = block.textContent;
      block.innerHTML = tokenize(raw);
    });
  }

  document.addEventListener("DOMContentLoaded", highlightAll);
})();
