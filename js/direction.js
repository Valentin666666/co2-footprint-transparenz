/*
 * Schreibrichtung (Schriftkultur) der Besuchenden.
 * Setzt dir auf <html> und tauscht das passende Bootstrap-Stylesheet.
 * Bei dir="rtl" dreht sich das Zeilenlayout, das lokale Menü steht dann rechts.
 */
(function () {
  "use strict";

  var RTL_LANGS = ["ar", "he", "fa", "ur", "ps", "sd", "yi", "dv", "ku"];
  var STORAGE_KEY = "schreibrichtung"; // "auto" | "ltr" | "rtl"
  var CSS_LTR = "vendor/bootstrap/bootstrap.min.css";
  var CSS_RTL = "vendor/bootstrap/bootstrap.rtl.min.css";

  function readChoice() {
    try {
      var v = window.localStorage.getItem(STORAGE_KEY);
      return v === "ltr" || v === "rtl" ? v : "auto";
    } catch (e) {
      return "auto";
    }
  }

  function saveChoice(value) {
    try {
      window.localStorage.setItem(STORAGE_KEY, value);
    } catch (e) {
      /* Speicher nicht verfuegbar: Auswahl gilt nur fuer diese Sitzung */
    }
  }

  function detectDirection() {
    var langs = navigator.languages && navigator.languages.length
      ? navigator.languages
      : [navigator.language || "de"];
    var primary = String(langs[0]).toLowerCase().split("-")[0];
    return RTL_LANGS.indexOf(primary) !== -1 ? "rtl" : "ltr";
  }

  function apply(choice) {
    var dir = choice === "auto" ? detectDirection() : choice;
    var html = document.documentElement;
    html.setAttribute("dir", dir);
    var link = document.getElementById("bootstrap-css");
    var wanted = dir === "rtl" ? CSS_RTL : CSS_LTR;
    if (link && link.getAttribute("href") !== wanted) {
      link.setAttribute("href", wanted);
    }
    return dir;
  }

  // Sofort ausfuehren (Skript steht im <head>), damit kein Aufblitzen entsteht.
  var current = readChoice();
  apply(current);

  document.addEventListener("DOMContentLoaded", function () {
    var select = document.getElementById("direction-select");
    var status = document.getElementById("direction-status");

    function updateStatus(dir) {
      if (status) {
        // textContent statt innerHTML: kein HTML aus Daten wird interpretiert
        status.textContent = dir === "rtl"
          ? "Aktiv: rechts nach links (RTL)"
          : "Aktiv: links nach rechts (LTR)";
      }
    }

    if (select) {
      select.value = current;
      select.addEventListener("change", function () {
        var value = select.value;
        if (value !== "auto" && value !== "ltr" && value !== "rtl") {
          value = "auto"; // nur erlaubte Werte uebernehmen
        }
        saveChoice(value);
        updateStatus(apply(value));
      });
    }
    updateStatus(document.documentElement.getAttribute("dir"));
  });
})();
