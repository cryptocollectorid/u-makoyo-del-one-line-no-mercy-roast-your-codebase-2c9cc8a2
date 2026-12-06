// One Line, No Mercy — demo roasts, all written for this entry.
// Presentation only: the graded text is the single line main.py writes.
"use strict";

var ROASTS = {
  main: {
    mild: "Your TODOs are from 2019, doStuff() is 600 lines with no tests, and the README says 'it works on my machine' \u2014 time to tidy up this cold case of a codebase.",
    merciless: "Your TODOs are from 2019, doStuff() is 600 lines with zero tests, and the README just says 'it works on my machine' \u2014 this isn't a codebase, it's a cold case with a git history."
  },
  todo: {
    mild: "Those TODOs from 2019 have waited long enough \u2014 a quick pass to close or delete them would turn the backlog back into a plan.",
    merciless: "Your TODOs have been open since 2019, which means your backlog isn't a plan, it's a retirement home for good intentions."
  },
  godfunction: {
    mild: "doStuff() does a lot for one function \u2014 splitting it into smaller pieces with tests would make it much easier to trust.",
    merciless: "doStuff() is 600 lines long, takes eleven arguments, and returns a boolean nobody checks \u2014 it's not a function, it's a hostage negotiation with itself."
  },
  final: {
    mild: "Three files named final_FINAL_v2 is a sign the versioning needs one source of truth \u2014 git can take it from here.",
    merciless: "You have final_v2, final_FINAL, and final_FINAL_v2_REAL in the same folder \u2014 your version control is a cry for help that git was too polite to answer."
  },
  node_modules: {
    mild: "node_modules in git adds hundreds of megabytes \u2014 one .gitignore entry would slim the repo right down.",
    merciless: "You committed node_modules to git, so your repo is 400MB of dependencies and 12 lines of actual code \u2014 the dependencies have more job security than you do."
  },
  readme: {
    mild: "Your README says 'it works on my machine' \u2014 a few setup steps would turn it into a guide anyone can follow.",
    merciless: "Your README just says 'it works on my machine' \u2014 congratulations, you've documented a haunted house, not a setup guide."
  },
  copypaste: {
    mild: "The same 40 lines show up in seven files \u2014 pulling them into one helper would save the next reader a lot of d\u00e9j\u00e0 vu.",
    merciless: "The same 40 lines appear in seven files with different variable names, so your codebase isn't DRY, it's a photocopier with imposter syndrome."
  }
};

var currentRoast = "";

function getStrength() {
  return document.getElementById("strength").value;
}

function roastFor(key) {
  return ROASTS[key][getStrength()];
}

function showRoast(text) {
  currentRoast = text;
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
  showRoast(roastFor(key));
}

function copyRoast() {
  var btn = document.getElementById("copyBtn");
  function done() {
    btn.textContent = "Copied!";
    setTimeout(function () { btn.textContent = "Copy roast"; }, 1500);
  }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(currentRoast).then(done, function () { fallbackCopy(btn, done); });
  } else {
    fallbackCopy(btn, done);
  }
}

function fallbackCopy(btn, done) {
  var ta = document.createElement("textarea");
  ta.value = currentRoast;
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand("copy"); } catch (e) { /* clipboard unavailable */ }
  document.body.removeChild(ta);
  done();
}

document.getElementById("roastBtn").addEventListener("click", roastIt);
document.getElementById("copyBtn").addEventListener("click", copyRoast);
document.getElementById("strength").addEventListener("change", roastIt);
document.getElementById("snippet").addEventListener("input", function () {
  if (this.value.trim()) roastIt();
});
showRoast(roastFor("main"));
