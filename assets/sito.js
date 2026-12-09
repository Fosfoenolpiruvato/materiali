// Materiale didattico ed esercizi - funzioni della pagina
(function () {
  "use strict";

  // 1. Etichetta "Nuovo" sui materiali pubblicati negli ultimi 7 giorni
  var GIORNI_NUOVO = 7;
  var oggi = new Date();
  document.querySelectorAll(".voce[data-data]").forEach(function (voce) {
    var parti = voce.getAttribute("data-data").split("-");
    if (parti.length !== 3) return;
    var data = new Date(+parti[0], +parti[1] - 1, +parti[2]);
    var giorni = (oggi - data) / 86400000;
    if (giorni >= 0 && giorni < GIORNI_NUOVO) {
      var info = voce.querySelector(".voce-info");
      if (!info) return;
      var et = document.createElement("span");
      et.className = "etichetta etichetta-nuovo";
      et.textContent = "Nuovo";
      info.insertBefore(et, info.firstChild);
    }
  });

  // 2. Ricerca nella pagina di sezione
  var campo = document.getElementById("cerca");
  if (campo) {
    var normalizza = function (t) {
      return (t || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
    };
    var voci = Array.prototype.slice.call(document.querySelectorAll(".gruppo .voce"));
    var testi = voci.map(function (v) { return normalizza(v.getAttribute("data-cerca")); });
    var gruppi = document.querySelectorAll(".gruppo");
    var nessuno = document.querySelector(".nessun-risultato");

    campo.addEventListener("input", function () {
      var parole = normalizza(campo.value).split(/\s+/).filter(Boolean);
      var trovati = 0;
      voci.forEach(function (v, i) {
        var ok = parole.every(function (p) { return testi[i].indexOf(p) !== -1; });
        v.hidden = !ok;
        if (ok) trovati++;
      });
      gruppi.forEach(function (g) {
        g.hidden = !g.querySelector(".voce:not([hidden])");
      });
      if (nessuno) nessuno.hidden = trovati > 0;
    });
  }

  // 3. Indice "In questa pagina" per gli esercizi lunghi
  var indice = document.querySelector(".indice");
  var testo = document.querySelector(".testo");
  if (indice && testo) {
    var largo = window.matchMedia("(min-width: 1100px)");
    var titoli = testo.querySelectorAll("h2, h3");
    if (titoli.length >= 5) {
      var lista = indice.querySelector("ol");
      titoli.forEach(function (h, i) {
        if (!h.id) h.id = "parte-" + (i + 1);
        var li = document.createElement("li");
        li.className = "livello-" + h.tagName.charAt(1);
        var a = document.createElement("a");
        a.href = "#" + h.id;
        a.textContent = h.textContent;
        a.addEventListener("click", function () {
          if (!largo.matches) indice.open = false;
        });
        li.appendChild(a);
        lista.appendChild(li);
      });
      indice.hidden = false;
      var articolo = indice.closest(".esercizio");
      if (articolo) articolo.classList.add("con-indice");
      // Schermo largo: indice laterale sempre aperto.
      // Schermo stretto: indice chiuso, si apre toccandolo.
      // Si adatta anche quando si ridimensiona la finestra o si ruota il tablet.
      var adatta = function () { indice.open = largo.matches; };
      adatta();
      if (largo.addEventListener) largo.addEventListener("change", adatta);
      else if (largo.addListener) largo.addListener(adatta);
    }
  }
})();
