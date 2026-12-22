/*
 * Tabelle mit Sortierung und Filter.
 * Sicherheitsgrundsaetze:
 *  - Alle Inhalte werden mit textContent gesetzt, nie mit innerHTML.
 *  - Eingaben werden bereinigt, in der Laenge begrenzt und nur als Text verglichen.
 *  - Auswahlwerte werden gegen die bekannten Werte geprueft.
 */
(function () {
  "use strict";

  var MAX_LAENGE = 50;
  var daten = Array.isArray(window.EMISSIONSDATEN) ? window.EMISSIONSDATEN : [];
  var collator = new Intl.Collator("de", { sensitivity: "base", numeric: true });
  var zahl = new Intl.NumberFormat("de-AT", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

  var body = document.getElementById("emissions-body");
  var inputText = document.getElementById("filter-text");
  var selectLand = document.getElementById("filter-land");
  var status = document.getElementById("filter-status");
  var kopfZellen = document.querySelectorAll("#emissions-table th[aria-sort]");
  if (!body || !inputText || !selectLand) { return; }

  var zustand = { suche: "", land: "", spalte: "unternehmen", richtung: 1 };

  // Eingabe bereinigen: Unicode normalisieren, Steuerzeichen entfernen, kuerzen
  function bereinigen(text) {
    return String(text)
      .normalize("NFKC")
      .replace(/[\u0000-\u001F\u007F-\u009F]/g, "")
      .trim()
      .slice(0, MAX_LAENGE);
  }

  // Laenderliste aus den Daten ableiten
  var laender = [];
  daten.forEach(function (z) {
    if (laender.indexOf(z.land) === -1) { laender.push(z.land); }
  });
  laender.sort(collator.compare);
  laender.forEach(function (land) {
    var option = document.createElement("option");
    option.value = land;
    option.textContent = land;
    selectLand.appendChild(option);
  });

  function gefiltert() {
    var suche = zustand.suche.toLowerCase();
    return daten.filter(function (z) {
      var passtLand = zustand.land === "" || z.land === zustand.land;
      var passtText = suche === "" || z.unternehmen.toLowerCase().indexOf(suche) !== -1;
      return passtLand && passtText;
    });
  }

  function sortiert(zeilen) {
    var key = zustand.spalte;
    var dir = zustand.richtung;
    return zeilen.slice().sort(function (a, b) {
      var erg = key === "emissionen"
        ? a.emissionen - b.emissionen
        : collator.compare(a[key], b[key]);
      return erg * dir;
    });
  }

  function zelle(tr, text, klasse) {
    var td = document.createElement("td");
    td.textContent = text;
    if (klasse) { td.className = klasse; }
    tr.appendChild(td);
  }

  function zeichnen() {
    var zeilen = sortiert(gefiltert());
    body.textContent = ""; // leert den Inhalt ohne HTML zu parsen

    if (zeilen.length === 0) {
      var tr = document.createElement("tr");
      var td = document.createElement("td");
      td.colSpan = 4;
      td.className = "text-center text-body-secondary py-4";
      td.textContent = "Keine Treffer für diese Auswahl.";
      tr.appendChild(td);
      body.appendChild(tr);
    }

    var summe = 0;
    zeilen.forEach(function (z) {
      var tr = document.createElement("tr");
      zelle(tr, z.unternehmen);
      zelle(tr, z.land);
      zelle(tr, z.branche, "d-none d-sm-table-cell"); // auf dem Handy ausgeblendet
      zelle(tr, zahl.format(z.emissionen), "text-end");
      body.appendChild(tr);
      summe += z.emissionen;
    });

    var text = "Treffer: " + zeilen.length + " von " + daten.length + " Einträgen, Summe " + zahl.format(summe) + " Mio. t CO₂";
    if (zustand.suche !== "") {
      // Die Eingabe wird als Text angezeigt: zeigt in der Doku, dass Code nicht ausgefuehrt wird
      text += ". Suche: „" + zustand.suche + "“";
    }
    status.textContent = text;

    kopfZellen.forEach(function (th) {
      var button = th.querySelector("button");
      var anzeige = th.querySelector(".sort-indicator");
      var aktiv = button && button.getAttribute("data-sort") === zustand.spalte;
      th.setAttribute("aria-sort", aktiv ? (zustand.richtung === 1 ? "ascending" : "descending") : "none");
      if (anzeige) { anzeige.textContent = aktiv ? (zustand.richtung === 1 ? "▲" : "▼") : ""; }
    });
  }

  inputText.addEventListener("input", function () {
    zustand.suche = bereinigen(inputText.value);
    zeichnen();
  });

  selectLand.addEventListener("change", function () {
    var wert = selectLand.value;
    zustand.land = laender.indexOf(wert) !== -1 ? wert : ""; // nur bekannte Werte
    zeichnen();
  });

  var ERLAUBTE_SPALTEN = ["unternehmen", "land", "branche", "emissionen"];
  kopfZellen.forEach(function (th) {
    var button = th.querySelector("button");
    if (!button) { return; }
    button.addEventListener("click", function () {
      var spalte = button.getAttribute("data-sort");
      if (ERLAUBTE_SPALTEN.indexOf(spalte) === -1) { return; }
      if (zustand.spalte === spalte) {
        zustand.richtung = -zustand.richtung;
      } else {
        zustand.spalte = spalte;
        zustand.richtung = 1;
      }
      zeichnen();
    });
  });

  zeichnen();
})();
