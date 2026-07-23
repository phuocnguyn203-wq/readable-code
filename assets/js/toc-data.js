/**
 * toc-data.js
 * Single source of truth for the book's table of contents.
 * Used to render the sidebar, compute prev/next links, and power search.
 * `href` paths are relative to the site root (nav.js prefixes them with ROOT).
 */
(function (global) {
  var SITE = {
    title: "The Art of Readable Code",
    tagline: "An unofficial, illustrated documentation build of Boswell & Foucher's classic",
    parts: [
      {
        title: "Part I — Surface-Level Improvements",
        short: "Part I",
        items: [
          { id: "ch01", num: "1", title: "Code Should Be Easy to Understand", href: "chapters/ch01.html" },
          { id: "ch02", num: "2", title: "Packing Information into Names", href: "chapters/ch02.html" },
          { id: "ch03", num: "3", title: "Names That Can't Be Misconstrued", href: "chapters/ch03.html" },
          { id: "ch04", num: "4", title: "Aesthetics", href: "chapters/ch04.html" },
          { id: "ch05", num: "5", title: "Knowing What to Comment", href: "chapters/ch05.html" },
          { id: "ch06", num: "6", title: "Making Comments Precise and Compact", href: "chapters/ch06.html" }
        ]
      },
      {
        title: "Part II — Simplifying Loops and Logic",
        short: "Part II",
        items: [
          { id: "ch07", num: "7", title: "Making Control Flow Easy to Read", href: "chapters/ch07.html" },
          { id: "ch08", num: "8", title: "Breaking Down Giant Expressions", href: "chapters/ch08.html" },
          { id: "ch09", num: "9", title: "Variables and Readability", href: "chapters/ch09.html" }
        ]
      },
      {
        title: "Part III — Reorganizing Your Code",
        short: "Part III",
        items: [
          { id: "ch10", num: "10", title: "Extracting Unrelated Subproblems", href: "chapters/ch10.html" },
          { id: "ch11", num: "11", title: "One Task at a Time", href: "chapters/ch11.html" },
          { id: "ch12", num: "12", title: "Turning Thoughts into Code", href: "chapters/ch12.html" },
          { id: "ch13", num: "13", title: "Writing Less Code", href: "chapters/ch13.html" }
        ]
      },
      {
        title: "Part IV — Selected Topics",
        short: "Part IV",
        items: [
          { id: "ch14", num: "14", title: "Testing and Readability", href: "chapters/ch14.html" },
          { id: "ch15", num: "15", title: "Designing a Minute/Hour Counter", href: "chapters/ch15.html" }
        ]
      },
      {
        title: "Appendix",
        short: "Appendix",
        items: [
          { id: "appendix", num: "A", title: "Further Reading", href: "chapters/appendix.html" }
        ]
      }
    ],
    extras: [
      { id: "cheatsheet", icon: "⚡", title: "Quick-Reference Cheat Sheet", href: "cheatsheet.html" },
      { id: "glossary", icon: "🔤", title: "Glossary & Term Index", href: "glossary.html" }
    ]
  };

  // Flatten for prev/next + search convenience.
  SITE.flat = [];
  SITE.parts.forEach(function (part) {
    part.items.forEach(function (item) {
      SITE.flat.push({ id: item.id, num: item.num, title: item.title, href: item.href, part: part.title });
    });
  });

  global.SITE = SITE;
})(window);
