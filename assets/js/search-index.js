/**
 * search-index.js
 * A hand-maintained, static index of every chapter and section title in the
 * book. Kept as plain data (rather than fetched at runtime) so search works
 * instantly, offline, and without a server — including when the site is
 * opened directly from disk.
 */
(function (global) {
  var idx = [];

  function chapter(chapterLabel, href) {
    idx.push({ chapter: "Chapters", title: chapterLabel, href: href, kind: "Chapter" });
  }
  function section(chapterLabel, title, href) {
    idx.push({ chapter: chapterLabel, title: title, href: href, kind: "Section" });
  }

  // ---- Chapter 1 ----
  chapter("Chapter 1 — Code Should Be Easy to Understand", "chapters/ch01.html");
  var C1 = "Ch. 1 — Code Should Be Easy to Understand";
  section(C1, "What Makes Code \"Better\"?", "chapters/ch01.html#what-makes-code-better");
  section(C1, "The Fundamental Theorem of Readability", "chapters/ch01.html#fundamental-theorem");
  section(C1, "Is Smaller Always Better?", "chapters/ch01.html#is-smaller-always-better");
  section(C1, "Does Time-Till-Understanding Conflict with Other Goals?", "chapters/ch01.html#conflict-with-other-goals");
  section(C1, "The Hard Part", "chapters/ch01.html#the-hard-part");

  // ---- Chapter 2 ----
  chapter("Chapter 2 — Packing Information into Names", "chapters/ch02.html");
  var C2 = "Ch. 2 — Packing Information into Names";
  section(C2, "Choose Specific Words", "chapters/ch02.html#choose-specific-words");
  section(C2, "Finding More \"Colorful\" Words", "chapters/ch02.html#colorful-words");
  section(C2, "Avoid Generic Names Like tmp and retval", "chapters/ch02.html#avoid-generic-names");
  section(C2, "tmp", "chapters/ch02.html#tmp");
  section(C2, "Loop Iterators", "chapters/ch02.html#loop-iterators");
  section(C2, "The Verdict on Generic Names", "chapters/ch02.html#verdict-generic-names");
  section(C2, "Prefer Concrete Names over Abstract Names", "chapters/ch02.html#concrete-vs-abstract");
  section(C2, "Example: DISALLOW_EVIL_CONSTRUCTORS", "chapters/ch02.html#disallow-evil-constructors");
  section(C2, "Example: --run_locally", "chapters/ch02.html#run-locally");
  section(C2, "Attaching Extra Information to a Name", "chapters/ch02.html#attaching-extra-information");
  section(C2, "Values with Units", "chapters/ch02.html#values-with-units");
  section(C2, "Encoding Other Important Attributes / Hungarian Notation", "chapters/ch02.html#encoding-other-attributes");
  section(C2, "How Long Should a Name Be?", "chapters/ch02.html#name-length");
  section(C2, "Shorter Names Are Okay for Shorter Scope", "chapters/ch02.html#shorter-names-shorter-scope");
  section(C2, "Typing Long Names — Not a Problem Anymore", "chapters/ch02.html#typing-long-names");
  section(C2, "Acronyms and Abbreviations", "chapters/ch02.html#acronyms-and-abbreviations");
  section(C2, "Throwing Out Unneeded Words", "chapters/ch02.html#throwing-out-unneeded-words");
  section(C2, "Use Name Formatting to Convey Meaning", "chapters/ch02.html#name-formatting");
  section(C2, "Other Formatting Conventions", "chapters/ch02.html#other-formatting-conventions");
  section(C2, "Summary", "chapters/ch02.html#ch02-summary");

  // ---- Chapter 3 ----
  chapter("Chapter 3 — Names That Can't Be Misconstrued", "chapters/ch03.html");
  var C3 = "Ch. 3 — Names That Can't Be Misconstrued";
  section(C3, "Example: Filter()", "chapters/ch03.html#example-filter");
  section(C3, "Example: Clip(text, length)", "chapters/ch03.html#example-clip");
  section(C3, "Prefer min and max for (Inclusive) Limits", "chapters/ch03.html#min-max");
  section(C3, "Prefer first and last for Inclusive Ranges", "chapters/ch03.html#first-last");
  section(C3, "Prefer begin and end for Inclusive/Exclusive Ranges", "chapters/ch03.html#begin-end");
  section(C3, "Naming Booleans", "chapters/ch03.html#naming-booleans");
  section(C3, "Matching Expectations of Users", "chapters/ch03.html#matching-expectations");
  section(C3, "Example: get*()", "chapters/ch03.html#example-get");
  section(C3, "Example: list::size()", "chapters/ch03.html#example-list-size");
  section(C3, "Who's the Wizard?", "chapters/ch03.html#matching-expectations");
  section(C3, "Example: Evaluating Multiple Name Candidates", "chapters/ch03.html#evaluating-multiple-candidates");
  section(C3, "Summary", "chapters/ch03.html#ch03-summary");

  // ---- Chapter 4 ----
  chapter("Chapter 4 — Aesthetics", "chapters/ch04.html");
  var C4 = "Ch. 4 — Aesthetics";
  section(C4, "Why Do Aesthetics Matter?", "chapters/ch04.html#why-aesthetics-matter");
  section(C4, "Rearrange Line Breaks to Be Consistent and Compact", "chapters/ch04.html#rearrange-line-breaks");
  section(C4, "Use Methods to Clean Up Irregularity", "chapters/ch04.html#clean-up-irregularity");
  section(C4, "Use Column Alignment When Helpful", "chapters/ch04.html#column-alignment");
  section(C4, "Should You Use Column Alignment?", "chapters/ch04.html#should-you-align");
  section(C4, "Pick a Meaningful Order, and Use It Consistently", "chapters/ch04.html#meaningful-order");
  section(C4, "Organize Declarations into Blocks", "chapters/ch04.html#organize-declarations");
  section(C4, "Break Code into \"Paragraphs\"", "chapters/ch04.html#break-into-paragraphs");
  section(C4, "Personal Style versus Consistency", "chapters/ch04.html#personal-style-vs-consistency");
  section(C4, "Summary", "chapters/ch04.html#ch04-summary");

  // ---- Chapter 5 ----
  chapter("Chapter 5 — Knowing What to Comment", "chapters/ch05.html");
  var C5 = "Ch. 5 — Knowing What to Comment";
  section(C5, "What NOT to Comment", "chapters/ch05.html#what-not-to-comment");
  section(C5, "Don't Comment Just for the Sake of Commenting", "chapters/ch05.html#dont-comment-just-to-comment");
  section(C5, "Don't Comment Bad Names — Fix the Names Instead", "chapters/ch05.html#dont-comment-bad-names");
  section(C5, "Recording Your Thoughts", "chapters/ch05.html#recording-your-thoughts");
  section(C5, "Include \"Director Commentary\"", "chapters/ch05.html#director-commentary");
  section(C5, "Comment the Flaws in Your Code (TODO/FIXME/HACK/XXX)", "chapters/ch05.html#comment-flaws");
  section(C5, "Comment on Your Constants", "chapters/ch05.html#comment-constants");
  section(C5, "Put Yourself in the Reader's Shoes", "chapters/ch05.html#readers-shoes");
  section(C5, "Anticipating Likely Questions", "chapters/ch05.html#anticipating-questions");
  section(C5, "Advertising Likely Pitfalls", "chapters/ch05.html#advertising-pitfalls");
  section(C5, "\"Big Picture\" Comments", "chapters/ch05.html#big-picture-comments");
  section(C5, "Summary Comments", "chapters/ch05.html#summary-comments");
  section(C5, "Final Thoughts — Getting Over Writer's Block", "chapters/ch05.html#writers-block");
  section(C5, "Summary", "chapters/ch05.html#ch05-summary");

  // ---- Chapter 6 ----
  chapter("Chapter 6 — Making Comments Precise and Compact", "chapters/ch06.html");
  var C6 = "Ch. 6 — Making Comments Precise and Compact";
  section(C6, "Keep Comments Compact", "chapters/ch06.html#keep-comments-compact");
  section(C6, "Avoid Ambiguous Pronouns", "chapters/ch06.html#ambiguous-pronouns");
  section(C6, "Polish Sloppy Sentences", "chapters/ch06.html#polish-sloppy-sentences");
  section(C6, "Describe Function Behavior Precisely", "chapters/ch06.html#describe-behavior-precisely");
  section(C6, "Use Input/Output Examples That Illustrate Corner Cases", "chapters/ch06.html#input-output-examples");
  section(C6, "State the Intent of Your Code", "chapters/ch06.html#state-intent");
  section(C6, "\"Named Function Parameter\" Comments", "chapters/ch06.html#named-parameter-comments");
  section(C6, "Use Information-Dense Words", "chapters/ch06.html#information-dense-words");
  section(C6, "Summary", "chapters/ch06.html#ch06-summary");

  // ---- Chapter 7 ----
  chapter("Chapter 7 — Making Control Flow Easy to Read", "chapters/ch07.html");
  var C7 = "Ch. 7 — Making Control Flow Easy to Read";
  section(C7, "The Order of Arguments in Conditionals", "chapters/ch07.html#order-of-arguments");
  section(C7, "\"Yoda Notation\": Still Useful?", "chapters/ch07.html#order-of-arguments");
  section(C7, "The Order of if/else Blocks", "chapters/ch07.html#order-of-if-else");
  section(C7, "The ?: Conditional Expression (Ternary Operator)", "chapters/ch07.html#ternary-operator");
  section(C7, "Avoid do/while Loops", "chapters/ch07.html#avoid-do-while");
  section(C7, "Returning Early from a Function", "chapters/ch07.html#returning-early");
  section(C7, "The Infamous goto", "chapters/ch07.html#the-infamous-goto");
  section(C7, "Minimize Nesting", "chapters/ch07.html#minimize-nesting");
  section(C7, "How Nesting Accumulates", "chapters/ch07.html#how-nesting-accumulates");
  section(C7, "Removing Nesting by Returning Early", "chapters/ch07.html#removing-nesting-return-early");
  section(C7, "Removing Nesting Inside Loops", "chapters/ch07.html#removing-nesting-in-loops");
  section(C7, "Can You Follow the Flow of Execution?", "chapters/ch07.html#follow-flow-of-execution");
  section(C7, "Summary", "chapters/ch07.html#ch07-summary");

  // ---- Chapter 8 ----
  chapter("Chapter 8 — Breaking Down Giant Expressions", "chapters/ch08.html");
  var C8 = "Ch. 8 — Breaking Down Giant Expressions";
  section(C8, "Explaining Variables", "chapters/ch08.html#explaining-variables");
  section(C8, "Summary Variables", "chapters/ch08.html#summary-variables");
  section(C8, "Using De Morgan's Laws", "chapters/ch08.html#de-morgans-laws");
  section(C8, "Abusing Short-Circuit Logic", "chapters/ch08.html#abusing-short-circuit");
  section(C8, "Example: Wrestling with Complicated Logic", "chapters/ch08.html#wrestling-with-logic");
  section(C8, "Finding a More Elegant Approach", "chapters/ch08.html#more-elegant-approach");
  section(C8, "Breaking Down Giant Statements", "chapters/ch08.html#breaking-down-giant-statements");
  section(C8, "Another Creative Way to Simplify Expressions", "chapters/ch08.html#another-creative-way");
  section(C8, "Summary", "chapters/ch08.html#ch08-summary");

  // ---- Chapter 9 ----
  chapter("Chapter 9 — Variables and Readability", "chapters/ch09.html");
  var C9 = "Ch. 9 — Variables and Readability";
  section(C9, "Eliminating Variables", "chapters/ch09.html#eliminating-variables");
  section(C9, "Useless Temporary Variables", "chapters/ch09.html#useless-temp-variables");
  section(C9, "Eliminating Intermediate Results", "chapters/ch09.html#eliminating-intermediate-results");
  section(C9, "Eliminating Control Flow Variables", "chapters/ch09.html#eliminating-control-flow-variables");
  section(C9, "Shrink the Scope of Your Variables", "chapters/ch09.html#shrink-scope");
  section(C9, "if Statement Scope in C++", "chapters/ch09.html#if-scope-cpp");
  section(C9, "Creating \"Private\" Variables in JavaScript", "chapters/ch09.html#private-variables-js");
  section(C9, "JavaScript Global Scope", "chapters/ch09.html#js-global-scope");
  section(C9, "No Nested Scope in Python and JavaScript", "chapters/ch09.html#no-nested-scope");
  section(C9, "Moving Definitions Down", "chapters/ch09.html#moving-definitions-down");
  section(C9, "Prefer Write-Once Variables", "chapters/ch09.html#write-once-variables");
  section(C9, "A Final Example", "chapters/ch09.html#final-example");
  section(C9, "Summary", "chapters/ch09.html#ch09-summary");

  // ---- Chapter 10 ----
  chapter("Chapter 10 — Extracting Unrelated Subproblems", "chapters/ch10.html");
  var C10 = "Ch. 10 — Extracting Unrelated Subproblems";
  section(C10, "Introductory Example: findClosestLocation()", "chapters/ch10.html#find-closest-location");
  section(C10, "Pure Utility Code", "chapters/ch10.html#pure-utility-code");
  section(C10, "Other General-Purpose Code", "chapters/ch10.html#other-general-purpose-code");
  section(C10, "Unexpected Benefits", "chapters/ch10.html#unexpected-benefits");
  section(C10, "Create a Lot of General-Purpose Code", "chapters/ch10.html#lots-of-general-purpose-code");
  section(C10, "Is This Top-Down or Bottom-Up Programming?", "chapters/ch10.html#lots-of-general-purpose-code");
  section(C10, "Project-Specific Functionality", "chapters/ch10.html#project-specific-functionality");
  section(C10, "Simplifying an Existing Interface", "chapters/ch10.html#simplifying-existing-interface");
  section(C10, "Reshaping an Interface to Your Needs", "chapters/ch10.html#reshaping-interface");
  section(C10, "Taking Things Too Far", "chapters/ch10.html#taking-things-too-far");
  section(C10, "Summary", "chapters/ch10.html#ch10-summary");

  // ---- Chapter 11 ----
  chapter("Chapter 11 — One Task at a Time", "chapters/ch11.html");
  var C11 = "Ch. 11 — One Task at a Time";
  section(C11, "Tasks Can Be Small", "chapters/ch11.html#tasks-can-be-small");
  section(C11, "Extracting Values from an Object", "chapters/ch11.html#extracting-values-from-object");
  section(C11, "Applying \"One Task at a Time\"", "chapters/ch11.html#applying-one-task-at-a-time");
  section(C11, "Another Approach", "chapters/ch11.html#another-approach-ch11");
  section(C11, "A Larger Example", "chapters/ch11.html#a-larger-example");
  section(C11, "Further Improvements", "chapters/ch11.html#further-improvements");
  section(C11, "Summary", "chapters/ch11.html#ch11-summary");

  // ---- Chapter 12 ----
  chapter("Chapter 12 — Turning Thoughts into Code", "chapters/ch12.html");
  var C12 = "Ch. 12 — Turning Thoughts into Code";
  section(C12, "Describing Logic Clearly", "chapters/ch12.html#describing-logic-clearly");
  section(C12, "Knowing Your Libraries Helps", "chapters/ch12.html#knowing-your-libraries-helps");
  section(C12, "Applying This Method to Larger Problems", "chapters/ch12.html#applying-to-larger-problems");
  section(C12, "An English Description of the Solution", "chapters/ch12.html#english-description");
  section(C12, "Applying the Method Recursively", "chapters/ch12.html#applying-recursively");
  section(C12, "Summary", "chapters/ch12.html#ch12-summary");

  // ---- Chapter 13 ----
  chapter("Chapter 13 — Writing Less Code", "chapters/ch13.html");
  var C13 = "Ch. 13 — Writing Less Code";
  section(C13, "Don't Bother Implementing That Feature", "chapters/ch13.html#dont-bother-implementing");
  section(C13, "Question and Break Down Your Requirements", "chapters/ch13.html#question-requirements");
  section(C13, "Example: A Store Locator", "chapters/ch13.html#example-store-locator");
  section(C13, "Example: Adding a Cache", "chapters/ch13.html#example-adding-cache");
  section(C13, "Keeping Your Codebase Small", "chapters/ch13.html#keeping-codebase-small");
  section(C13, "Be Familiar with the Libraries Around You", "chapters/ch13.html#familiar-with-libraries");
  section(C13, "Example: Lists and Sets in Python", "chapters/ch13.html#lists-and-sets-python");
  section(C13, "Why Reusing Libraries Is Such a Win", "chapters/ch13.html#why-reusing-is-win");
  section(C13, "Example: Using Unix Tools Instead of Coding", "chapters/ch13.html#unix-tools-example");
  section(C13, "Summary", "chapters/ch13.html#ch13-summary");

  // ---- Chapter 14 ----
  chapter("Chapter 14 — Testing and Readability", "chapters/ch14.html");
  var C14 = "Ch. 14 — Testing and Readability";
  section(C14, "Make Tests Easy to Read and Maintain", "chapters/ch14.html#make-tests-easy-to-read");
  section(C14, "What's Wrong with This Test?", "chapters/ch14.html#whats-wrong-with-this-test");
  section(C14, "Making This Test More Readable", "chapters/ch14.html#making-this-test-more-readable");
  section(C14, "Creating the Minimal Test Statement", "chapters/ch14.html#minimal-test-statement");
  section(C14, "Implementing Custom \"Minilanguages\"", "chapters/ch14.html#minilanguages");
  section(C14, "Making Error Messages Readable", "chapters/ch14.html#making-error-messages-readable");
  section(C14, "Using Better Versions of assert()", "chapters/ch14.html#better-assert");
  section(C14, "Hand-Crafted Error Messages", "chapters/ch14.html#hand-crafted-error-messages");
  section(C14, "Choosing Good Test Inputs", "chapters/ch14.html#choosing-good-test-inputs");
  section(C14, "Simplifying the Input Values", "chapters/ch14.html#simplifying-input-values");
  section(C14, "Multiple Tests of Functionality", "chapters/ch14.html#multiple-tests-functionality");
  section(C14, "Naming Test Functions", "chapters/ch14.html#naming-test-functions");
  section(C14, "What Was Wrong with That Test?", "chapters/ch14.html#what-was-wrong-with-that-test");
  section(C14, "Test-Friendly Development", "chapters/ch14.html#test-friendly-development");
  section(C14, "Going Too Far", "chapters/ch14.html#going-too-far");
  section(C14, "Summary", "chapters/ch14.html#ch14-summary");

  // ---- Chapter 15 ----
  chapter("Chapter 15 — Designing a Minute/Hour Counter", "chapters/ch15.html");
  var C15 = "Ch. 15 — Designing a Minute/Hour Counter";
  section(C15, "The Problem", "chapters/ch15.html#the-problem");
  section(C15, "Defining the Class Interface", "chapters/ch15.html#defining-class-interface");
  section(C15, "Improving the Names", "chapters/ch15.html#improving-the-names");
  section(C15, "Improving the Comments", "chapters/ch15.html#improving-the-comments");
  section(C15, "Attempt 1: A Naive Solution", "chapters/ch15.html#attempt-1-naive");
  section(C15, "Is the Code Easy to Understand?", "chapters/ch15.html#is-code-easy-to-understand");
  section(C15, "An Easier-to-Read Version", "chapters/ch15.html#easier-to-read-version");
  section(C15, "Performance Problems", "chapters/ch15.html#performance-problems");
  section(C15, "Attempt 2: Conveyor Belt Design", "chapters/ch15.html#attempt-2-conveyor-belt");
  section(C15, "Implementing the Two-Stage Conveyor Belt Design", "chapters/ch15.html#implementing-conveyor-belt");
  section(C15, "Are We Done?", "chapters/ch15.html#are-we-done");
  section(C15, "Attempt 3: A Time-Bucketed Design", "chapters/ch15.html#attempt-3-time-bucketed");
  section(C15, "Implementing the Time-Bucketed Design", "chapters/ch15.html#implementing-time-bucketed");
  section(C15, "Implementing TrailingBucketCounter", "chapters/ch15.html#implementing-trailing-bucket-counter");
  section(C15, "Implementing ConveyorQueue", "chapters/ch15.html#implementing-conveyor-queue");
  section(C15, "Comparing the Three Solutions", "chapters/ch15.html#comparing-solutions");
  section(C15, "Summary", "chapters/ch15.html#ch15-summary");

  // ---- Appendix ----
  chapter("Appendix A — Further Reading", "chapters/appendix.html");
  var CA = "Appendix A — Further Reading";
  section(CA, "Books on Writing High-Quality Code", "chapters/appendix.html#high-quality-code");
  section(CA, "Books on Various Programming Topics", "chapters/appendix.html#programming-topics");
  section(CA, "Books of Historical Note", "chapters/appendix.html#historical-note");

  // ---- Reference pages ----
  chapter("Cheat Sheet", "cheatsheet.html");
  chapter("Glossary & Term Index", "glossary.html");
  chapter("Home", "index.html");

  global.SEARCH_INDEX = idx;
})(window);
