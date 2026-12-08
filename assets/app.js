(function () {
  "use strict";
  var cards = Array.prototype.slice.call(document.querySelectorAll("[data-phase-card]"));
  var search = document.getElementById("phase-search");
  var filters = Array.prototype.slice.call(document.querySelectorAll("[data-filter]"));
  var empty = document.getElementById("empty-state");
  var checks = Array.prototype.slice.call(document.querySelectorAll("[data-progress]"));
  var progressLabel = document.getElementById("progress-label");
  var progressFill = document.getElementById("progress-fill");
  var storageKey = "rtd-roadmap-progress-v1";
  var activeFilter = "all";

  function readProgress() {
    try {
      var value = JSON.parse(window.localStorage.getItem(storageKey) || "{}");
      return value && typeof value === "object" ? value : {};
    } catch (error) {
      return {};
    }
  }

  function saveProgress(value) {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(value));
    } catch (error) {
      // The checklist remains usable for this page view if storage is unavailable.
    }
  }

  function updateProgress() {
    var count = checks.filter(function (item) { return item.checked; }).length;
    var total = checks.length;
    var pct = total ? Math.round((count / total) * 100) : 0;
    var digits = String(count).replace(/\d/g, function (d) { return "۰۱۲۳۴۵۶۷۸۹"[Number(d)]; });
    var totalDigits = String(total).replace(/\d/g, function (d) { return "۰۱۲۳۴۵۶۷۸۹"[Number(d)]; });
    if (progressLabel) progressLabel.textContent = digits + " از " + totalDigits + " دروازه";
    if (progressFill) progressFill.style.width = pct + "%";
  }

  function applyFilters() {
    var q = search ? search.value.trim().toLocaleLowerCase() : "";
    var visible = 0;
    cards.forEach(function (card) {
      var domainMatch = activeFilter === "all" || card.getAttribute("data-domain") === activeFilter;
      var text = (card.textContent || "") + " " + (card.getAttribute("data-search") || "");
      var searchMatch = !q || text.toLocaleLowerCase().indexOf(q) !== -1;
      var show = domainMatch && searchMatch;
      card.hidden = !show;
      if (show) visible += 1;
    });
    if (empty) empty.hidden = visible !== 0;
  }

  var saved = readProgress();
  checks.forEach(function (item) {
    item.checked = saved[item.getAttribute("data-progress")] === true;
    item.addEventListener("change", function () {
      var current = readProgress();
      current[item.getAttribute("data-progress")] = item.checked;
      saveProgress(current);
      updateProgress();
    });
  });
  if (search) search.addEventListener("input", applyFilters);
  filters.forEach(function (button) {
    button.addEventListener("click", function () {
      activeFilter = button.getAttribute("data-filter") || "all";
      filters.forEach(function (other) {
        var active = other === button;
        other.classList.toggle("active", active);
        other.setAttribute("aria-pressed", active ? "true" : "false");
      });
      applyFilters();
    });
  });
  updateProgress();
  applyFilters();
}());
