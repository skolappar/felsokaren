/* Felsökaren – app. Systemet är en rad knappar, rösten är förinspelade mp3-filer. */
(function () {
  "use strict";
  const D = window.FELSOK;
  const $ = (id) => document.getElementById(id);
  const el = {
    start: $("start"), spela: $("spela"), slut: $("slut"), niva: $("niva"),
    hud: $("hud"), fraga: $("fraga"), system: $("system"), karta: $("karta"),
    forklaring: $("forklaring"), nasta: $("nasta"), prickar: $("hudprickar"),
    stjarnor: $("stjarnrad"), ljud: $("ljudknapp"), slutstjarnor: $("slutstjarnor"),
    slutrad: $("slutrad"), slutrubrik: $("slutrubrik"), nivaRad: $("nivarad"),
    nivaRubrik: $("nivarubrik")
  };

  const S = { niva: 0, idx: 0, stjarnor: 0, fel: 0, ljud: true, uppgifter: [], last: false, nastaNiva: 0 };

  /* ---------------- röst ---------------- */
  function säg(text) {
    if (!S.ljud || !text) return;
    if (typeof window.__rost === "function") {
      if (!window.__rost(text)) console.warn("saknar mp3:", text);
    } else console.warn("saknar mp3:", text);
  }
  function tyst() { if (typeof window.__rostStopp === "function") window.__rostStopp(); }

  let ak = null;
  function blip(frekvens, langd) {
    if (!S.ljud) return;
    try {
      ak = ak || new (window.AudioContext || window.webkitAudioContext)();
      const o = ak.createOscillator(), g = ak.createGain();
      o.type = "triangle"; o.frequency.value = frekvens; g.gain.value = 0.06;
      o.connect(g); g.connect(ak.destination); o.start();
      g.gain.exponentialRampToValueAtTime(0.0001, ak.currentTime + (langd || 0.12));
      o.stop(ak.currentTime + (langd || 0.12) + 0.02);
    } catch (e) { /* ljud är inte ett krav */ }
  }

  /* ---------------- ikoner (ritade i kod) ---------------- */
  const IKON = {
    mobil: '<rect x="11" y="4" width="10" height="24" rx="2.5"/><path d="M14.5 25.5h3"/>',
    mast: '<path d="M16 4v24M16 4l-7 24M16 4l7 24M11.5 18h9M9 26h14"/><path d="M21 8q4 2 4 6M25 5q6 3 6 9"/>',
    nat: '<circle cx="6" cy="16" r="3"/><circle cx="26" cy="8" r="3"/><circle cx="26" cy="24" r="3"/><path d="M9 15l14-6M9 17l14 6"/>',
    verk: '<path d="M4 27V14l7-4v17M11 27V10h9v17M20 27V16h8v11"/><path d="M2 27h28"/><path d="M14 6V3h3v3"/>',
    pump: '<circle cx="16" cy="16" r="9"/><path d="M16 10v6l5 4"/><path d="M25 16h5"/>',
    torn: '<path d="M10 9h12v13H10z"/><path d="M8 9h16M13 22l-2 6M19 22l2 6"/><path d="M10 13h12"/>',
    ror: '<path d="M3 13h26v6H3z"/><path d="M9 10v12M23 10v12"/>',
    kran: '<path d="M6 8h12v5H6z"/><path d="M12 13v7"/><path d="M9 20h6v4"/><path d="M18 10h7v7"/>',
    avlopp: '<rect x="6" y="6" width="20" height="20" rx="3"/><path d="M12 12v8M16 12v8M20 12v8M10 16h12"/>',
    el: '<path d="M18 3L8 18h7l-2 11 11-16h-8z"/>',
    transformator: '<rect x="5" y="7" width="22" height="18" rx="2"/><circle cx="12" cy="16" r="3.5"/><circle cx="21" cy="16" r="3.5"/>',
    stolpe: '<path d="M16 3v26M8 9h16M6 16h20M10 27l6-18 6 18"/>',
    skap: '<rect x="7" y="4" width="18" height="24" rx="2"/><path d="M12 10h8M12 16h8M12 22h8"/>',
    lastbil: '<path d="M3 9h13v12H3z"/><path d="M16 13h6l4 4v4h-10z"/><circle cx="9" cy="24" r="2.5"/><circle cx="21" cy="24" r="2.5"/>',
    terminal: '<path d="M3 27V12l13-7 13 7v15"/><path d="M10 27v-9h12v9"/><path d="M2 27h28"/>',
    tag: '<rect x="7" y="4" width="18" height="20" rx="3"/><path d="M7 12h18M11 18h3M18 18h3"/><path d="M10 24l-3 5M22 24l3 5"/>',
    bud: '<path d="M3 12h12v10H3z"/><path d="M15 15h6l5 4v3H15z"/><circle cx="9" cy="25" r="2.5"/><circle cx="22" cy="25" r="2.5"/>',
    router: '<rect x="4" y="18" width="24" height="9" rx="2"/><path d="M9 23h2M14 23h2"/><path d="M11 14q5-4 10 0M13 10q3-2 6 0"/>',
    dator: '<rect x="3" y="6" width="26" height="17" rx="2"/><path d="M11 27h10M16 23v4"/>',
    signal: '<path d="M16 3v26"/><circle cx="16" cy="9" r="4"/><path d="M8 27h16"/>',
    lampa: '<path d="M16 4a8 8 0 0 0-5 14v3h10v-3a8 8 0 0 0-5-14z"/><path d="M12 25h8M13 28h6"/>'
  };
  function ikon(namn) {
    return '<svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">' +
      (IKON[namn] || IKON.skap) + "</svg>";
  }

  /* ---------------- Kotten ---------------- */
  function kotten(uttryck) {
    const mun = {
      glad: '<path d="M46 66 q14 12 28 0" stroke="#3b2f22" stroke-width="4" fill="none" stroke-linecap="round"/>',
      tanker: '<path d="M48 68 q13 5 24 0" stroke="#3b2f22" stroke-width="4" fill="none" stroke-linecap="round"/>',
      hejar: '<path d="M45 64 q15 16 30 0" stroke="#3b2f22" stroke-width="4" fill="none" stroke-linecap="round"/>',
      firar: '<path d="M45 63 q15 18 30 0 z" fill="#c0563b" stroke="#3b2f22" stroke-width="2.5"/>',
      lyssnar: '<ellipse cx="60" cy="67" rx="6" ry="7" fill="#3b2f22"/>'
    }[uttryck] || "";
    const ögon = uttryck === "tanker"
      ? '<circle cx="49" cy="52" r="4.5" fill="#3b2f22"/><circle cx="71" cy="52" r="4.5" fill="#3b2f22"/><path d="M44 43 q5-4 10 0" stroke="#3b2f22" stroke-width="2.5" fill="none"/><path d="M66 43 q5-4 10 0" stroke="#3b2f22" stroke-width="2.5" fill="none"/>'
      : '<circle cx="49" cy="52" r="5.5" fill="#3b2f22"/><circle cx="71" cy="52" r="5.5" fill="#3b2f22"/><circle cx="50.5" cy="50" r="1.8" fill="#fff"/><circle cx="72.5" cy="50" r="1.8" fill="#fff"/>';
    const armar = (uttryck === "hejar" || uttryck === "firar")
      ? '<path d="M30 70 q-14 -8 -18 -22" stroke="#6b4a2f" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M90 70 q14 -8 18 -22" stroke="#6b4a2f" stroke-width="6" fill="none" stroke-linecap="round"/>'
      : '<path d="M32 78 q-12 6 -14 16" stroke="#6b4a2f" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M88 78 q12 6 14 16" stroke="#6b4a2f" stroke-width="6" fill="none" stroke-linecap="round"/>';
    const stjarnor = uttryck === "firar"
      ? '<path d="M20 26 l3 7 7 1 -5 5 1 7 -6-3 -6 3 1-7 -5-5 7-1z" fill="#e8b53a"/><path d="M100 20 l3 7 7 1 -5 5 1 7 -6-3 -6 3 1-7 -5-5 7-1z" fill="#e8b53a"/>'
      : "";
    return `<svg viewBox="0 0 120 130" role="img" aria-label="Kotten">${stjarnor}
      ${armar}
      <ellipse cx="60" cy="86" rx="30" ry="34" fill="#8a5a34"/>
      <ellipse cx="60" cy="86" rx="30" ry="34" fill="none" stroke="#6b4a2f" stroke-width="3"/>
      <path d="M34 74 q12 6 24 2 M36 88 q12 6 24 2 M38 102 q10 5 22 2 M62 76 q12 4 24-2 M64 90 q12 4 24-2 M66 104 q10 3 20 0" stroke="#6b4a2f" stroke-width="3" fill="none" stroke-linecap="round"/>
      <ellipse cx="60" cy="56" rx="26" ry="22" fill="#f0d3ae"/>
      <path d="M34 50 q-8 -14 6 -20 q-2 10 6 14" fill="#8a5a34"/>
      <path d="M86 50 q8 -14 -6 -20 q2 10 -6 14" fill="#8a5a34"/>
      ${ögon}${mun}
      <circle cx="38" cy="62" r="4" fill="#e79a86" opacity=".55"/>
      <circle cx="82" cy="62" r="4" fill="#e79a86" opacity=".55"/>
    </svg>`;
  }

  /* ---------------- spel ---------------- */
  function uppgifterINiva(n) { return D.UPPGIFTER.filter((u) => u.niva === n); }

  function startaNiva(n) {
    S.niva = n; S.idx = 0;
    S.uppgifter = uppgifterINiva(n);
    el.niva.hidden = true; el.slut.hidden = true; el.start.hidden = true;
    el.hud.hidden = false; el.spela.hidden = false;
    if (window.skolappar && window.skolappar.event) window.skolappar.event("level", n + 1);
    tyst();
    säg(D.NIVÅER[n].intro);
    visaUppgift();
  }

  function visaUppgift() {
    const u = S.uppgifter[S.idx];
    S.fel = 0; S.last = false;
    el.fraga.textContent = u.fraga;
    el.system.textContent = u.system;
    el.forklaring.hidden = true; el.forklaring.textContent = "";
    el.nasta.hidden = true;
    ritaKarta();
    ritaPrickar();
    säg(u.fraga);
    if (window.skolappar && window.skolappar.event) window.skolappar.event("round_start");
  }

  function ritaKarta() {
    const u = S.uppgifter[S.idx];
    el.karta.innerHTML = "";
    u.noder.forEach((nod, i) => {
      if (i) {
        const p = document.createElement("span");
        p.className = "pil"; p.setAttribute("aria-hidden", "true"); p.textContent = "→";
        el.karta.appendChild(p);
      }
      const b = document.createElement("button");
      b.type = "button";
      b.className = "nod";
      b.setAttribute("aria-label", "Del: " + nod.namn);
      b.innerHTML = '<span class="ik">' + ikon(nod.ikon) + "</span><span class=\"nm\">" + nod.namn + "</span>";
      b.addEventListener("click", () => valj(i, b));
      el.karta.appendChild(b);
    });
  }

  function ritaPrickar() {
    el.prickar.innerHTML = "";
    S.uppgifter.forEach((_, i) => {
      const i2 = document.createElement("i");
      if (i < S.idx) i2.className = "klar";
      if (i === S.idx) i2.className = "nu";
      el.prickar.appendChild(i2);
    });
    el.stjarnor.textContent = "★ " + S.stjarnor;
  }

  function valj(i, knapp) {
    if (S.last) return;
    const u = S.uppgifter[S.idx];
    if (i === u.ratt) {
      S.last = true;
      knapp.classList.add("ratt");
      blip(660);
      if (S.fel === 0) S.stjarnor++;
      el.stjarnor.textContent = "★ " + S.stjarnor;
      el.forklaring.textContent = D.RATT + " " + u.forklaring;
      el.forklaring.hidden = false;
      el.nasta.hidden = false;
      Array.from(el.karta.querySelectorAll(".nod")).forEach((b) => { b.disabled = true; });
      blip(880, 0.16);
      säg(D.RATT + " " + u.forklaring);
      if (window.skolappar && window.skolappar.event) {
        window.skolappar.event("round_done", Math.round(((S.idx + 1) / S.uppgifter.length) * 100));
      }
    } else {
      S.fel++;
      knapp.classList.add("fel");
      blip(180, 0.18);
      setTimeout(() => knapp.classList.remove("fel"), 700);
      if (S.fel === 1) säg(D.FEL1);
      else {
        säg(D.FEL2);
        const rattKnapp = el.karta.querySelectorAll(".nod")[u.ratt];
        if (rattKnapp) rattKnapp.classList.add("puls");
      }
    }
  }

  function nasta() {
    S.idx++;
    if (S.idx < S.uppgifter.length) { visaUppgift(); return; }
    tyst();
    if (S.niva < D.NIVÅER.length - 1) {
      el.spela.hidden = true; el.hud.hidden = true;
      el.nivaRubrik.textContent = "Snyggt!";
      el.nivaRad.textContent = D.NIVÅ_KLAR;
      $("kottenniva").innerHTML = kotten("hejar");
      el.niva.hidden = false;
      säg(D.NIVÅ_KLAR);
      S.nastaNiva = S.niva + 1;
    } else {
      el.spela.hidden = true; el.hud.hidden = true;
      el.slutstjarnor.textContent = "★ " + S.stjarnor + " av " + D.UPPGIFTER.length;
      el.slutrubrik.textContent = D.ALLA_KLARA;
      el.slutrad.textContent = D.SLUT_RAD;
      $("kottenslut").innerHTML = kotten("firar");
      el.slut.hidden = false;
      säg(D.ALLA_KLARA + " " + D.SLUT_RAD);
    }
  }

  function borja() {
    S.stjarnor = 0; S.niva = 0;
    el.stjarnor.textContent = "★ 0";
    tyst();
    startaNiva(0);
  }

  function ljudLage() {
    el.ljud.textContent = S.ljud ? "🔊" : "🔇";
    el.ljud.setAttribute("aria-label", S.ljud ? "Stäng av ljud" : "Sätt på ljud");
  }
  el.ljud.addEventListener("click", () => {
    S.ljud = !S.ljud;
    ljudLage();
    if (!S.ljud) tyst();
    else säg(D.NIVÅER[S.niva].intro);
    if (!S.ljud && window.skolappar && window.skolappar.event) window.skolappar.event("sound_off");
  });

  $("spelaknapp").addEventListener("click", borja);
  $("igenknapp").addEventListener("click", borja);
  $("fortsattknapp").addEventListener("click", () => startaNiva(S.nastaNiva));
  el.nasta.addEventListener("click", nasta);

  $("kottenstart").innerHTML = kotten("tanker");
  ljudLage();

  /* dev/testkrok */
  window.__spel = {
    S, startaNiva, visaUppgift, nasta, valjNod: (i) => {
      const b = el.karta.querySelectorAll(".nod")[i];
      if (b) valj(i, b);
    },
    rattIndex: () => S.uppgifter[S.idx].ratt,
    kotten
  };
})();
