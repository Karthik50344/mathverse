/* SPDX-License-Identifier: MIT */
// Runs before first paint so a saved theme does not flash.
try {
  var t = localStorage.getItem("mathverse.theme");
  if (t === "dark" || t === "light") document.documentElement.dataset.theme = t;
} catch (e) {}
