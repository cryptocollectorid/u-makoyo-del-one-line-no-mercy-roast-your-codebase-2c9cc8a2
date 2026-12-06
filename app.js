// One Line, No Mercy — demo roasts, all written for this entry.
// Presentation only: the graded text is the single line main.py writes.
"use strict";

var ROASTS = {
  main: "Your TODOs are from 2019, doStuff() is 600 lines with zero tests, and the README just says 'it works on my machine' \u2014 this isn't a codebase, it's a cold case with a git history.",
  todo: "Your TODOs have been open since 2019, which means your backlog isn't a plan, it's a retirement home for good intentions.",
  godfunction: "doStuff() is 600 lines long, takes eleven arguments, and returns a boolean nobody checks \u2014 it's not a function, it's a hostage negotiation with itself.",
  final: "You have final_v2, final_FINAL, and final_FINAL_v2_REAL in the same folder \u2014 your version control is a cry for help that git was too polite to answer.",
  node_modules: "You committed node_modules to git, so your repo is 400MB of dependencies and 12 lines of actual code \u2014 the dependencies have more job security than you do.",
  readme: "Your README just says 'it works on my machine' \u2014 congratulations, you've documented a haunted house, not a setup guide.",
  copypaste: "The same 40 lines appear in seven files with different variable names, so your codebase isn't DRY, it's a photocopier with imposter syndrome."
};

function showRoast(text) {
  var el = document.getElementById("roast");
  el.textContent = "";
  var quote = document.createTextNode("\u201C" + text + "\u201D");
  el.appendChild(quote);
  var count = document.createElement("span");
  count.className = "count";
  count.textContent = text.length + " characters \u00B7 one line, no mercy";
  el.appendChild(count);
}

function detectArchetype(snippet) {
  var s = snippet.toLowerCase();
  if (/\bnode_modules\b/.test(s)) return "node_modules";
  if (/final[_ ]?final|_v2|final_v2/.test(s)) return "final";
  if (/todo|fixme|xxx/.test(s)) return "todo";
  if (/works on my machine/.test(s)) return "readme";
  if (/function\s+\w+\s*\([^)]{40,}\)|def\s+\w+\s*\([^)]{40,}\)/.test(s)) return "godfunction";
  if (snippet.split("\n").length > 40) return "godfunction";
  return "main";
}

function roastIt() {
  var snippet = document.getElementById("snippet").value.trim();
  var archetype = document.getElementById("archetype").value;
  var key = snippet ? detectArchetype(snippet) : archetype;
  var select = document.getElementById("archetype");
  select.value = key;
  showRoast(ROASTS[key]);
}

document.getElementById("roastBtn").addEventListener("click", roastIt);
document.getElementById("snippet").addEventListener("input", function () {
  if (this.value.trim()) roastIt();
});
showRoast(ROASTS.main);
