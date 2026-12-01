/* ENGLISH COPY of marches.js (26/11/2026) : French public tenders and awards of the week, by département, read live from the BOAMP open data.
   Lit l'API open data du BOAMP (DILA) depuis le navigateur ; rien ne passe par EuroScrape. La saisie générée est celle du robot
   eu-public-tenders (mode tenders ou awards, frenchDepartments, keywords, alertes). */
(function () {
  var API = 'https://boamp-datadila.opendatasoft.com/api/explore/v2.1/catalog/datasets/boamp/records';
  var ROBOT = 'https://apify.com/euroscrape/eu-public-tenders';
  var BOAMP_ROBOT = 'https://apify.com/euroscrape/boamp-scraper';
  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function sur(u) { u = String(u == null ? '' : u).trim(); return /^(https?:\/\/|\/(?!\/))/i.test(u) ? u : '#'; }  // 30/11/2026 : seuls les liens http(s) ou internes (pas de « javascript: » venu d'une API)
  function iso(d) { return d.toISOString().slice(0, 10); }
  function fr(s) { return String(s || '').slice(0, 10); }
  function liste(v) { return Array.isArray(v) ? v.join(', ') : (v || ''); }
  function lire(where) {
    var acc = [];
    function suite(off) {
      var q = new URLSearchParams({ where: where, limit: '100', offset: String(off), order_by: 'dateparution desc',
        select: 'idweb,objet,nomacheteur,dateparution,datelimitereponse,type_marche,procedure_libelle,titulaire,descripteur_libelle,url_avis,nature' });
      return fetch(API + '?' + q.toString()).then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); }).then(function (d) {
        acc = acc.concat(d.results || []);
        if ((d.results || []).length === 100 && off < 400) return suite(off + 100);
        return { lignes: acc, total: d.total_count };
      });
    }
    return suite(0);
  }
  function lancer(ev) {
    if (ev) ev.preventDefault();
    var dep = $('mp-dep').value, jours = +$('mp-jours').value, mode = $('mp-mode').value, mot = $('mp-mot').value.trim();
    var depuis = iso(new Date(Date.now() - jours * 86400e3));
    var where = 'code_departement="' + dep + '" and dateparution>=date\'' + depuis + '\' and nature="' + (mode === 'awards' ? 'ATTRIBUTION' : 'APPEL_OFFRE') + '"';
    if (mot) where += ' and (search(objet, "' + mot.replace(/["\\]/g, ' ') + '") or search(descripteur_libelle, "' + mot.replace(/["\\]/g, ' ') + '"))';
    var sortie = $('mp-res'), bouton = $('mp-go');
    bouton.disabled = true;
    sortie.innerHTML = '<div class="resultat"><p class="quoi">Reading the BOAMP…</p></div>';
    lire(where).then(function (d) {
      var L = d.lignes, aw = mode === 'awards';
      var h = '<div class="resultat"><p class="grand"><strong>' + L.length.toLocaleString('en-GB') + '</strong> ' + (aw ? (L.length > 1 ? 'contract awards' : 'contract award') : (L.length > 1 ? 'tender notices' : 'tender notice')) + '</p>';
      h += '<p class="quoi">Published in the BOAMP since ' + fr(depuis) + ' for département ' + esc(dep) + (mot ? ', “' + esc(mot) + '”' : '') + ', read live on ' +
        new Date().toLocaleString('en-GB', { dateStyle: 'long', timeStyle: 'short' }) + '.' + (d.total > L.length ? ' Only the ' + L.length + ' most recent were read.' : '') + '</p>';
      if (!L.length) { sortie.innerHTML = h + '<p>No notice in the period.</p></div>'; bouton.disabled = false; return; }
      h += '<div style="overflow-x:auto"><table><thead><tr><th>Published</th><th>Subject</th><th>Buyer</th><th>Type</th><th>' + (aw ? 'Winner' : 'Deadline') + '</th></tr></thead><tbody>';
      L.forEach(function (x) {
        h += '<tr><td>' + fr(x.dateparution) + '</td><td><a href="' + esc(sur(x.url_avis)) + '" rel="noopener" target="_blank">' + esc(String(x.objet || '').slice(0, 180)) + '</a></td><td>' +
          esc(x.nomacheteur) + '</td><td>' + esc(liste(x.type_marche)) + '</td><td>' + (aw ? esc(liste(x.titulaire).slice(0, 120)) : fr(x.datelimitereponse)) + '</td></tr>';
      });
      h += '</tbody></table></div>';
      var saisie = aw ? { mode: 'awards', frenchDepartments: [dep], publishedWithinDays: 7, language: 'en', monitorName: 'awards-' + dep.toLowerCase() }
                      : { departments: [dep], onlyOpen: true, daysBack: 7, maxItems: 100, monitorName: 'tenders-' + dep.toLowerCase() };
      if (mot) saisie.keywords = [mot];
      var s = JSON.stringify(saisie, null, 2), R = aw ? ROBOT : BOAMP_ROBOT;
      h += '<h3>Get them every morning</h3><p>' + (aw
        ? 'The <a href="' + ROBOT + '">EU Public Tenders</a> Actor reads the BOAMP, TED (all of Europe) and French contract awards, filters by words, CPV codes, value and deadline, and can send each new notice to Slack, Telegram, Discord or a webhook. $0.005 per award, no subscription. Ready-to-paste input (schedule it daily):'
        : 'The <a href="' + BOAMP_ROBOT + '">BOAMP Scraper</a> returns one row per tender (buyer, deadline, value, lots, CPV, documents link), filtered by keyword, département, contract type, CPV code and value, and with a monitor name it reports only new tenders. $0.003 per tender plus $0.003 per run, the first 10 tenders of every run are free. Ready-to-paste input (schedule it daily):') + '</p>';
      h += '<pre><code>' + esc(s) + '</code></pre><p class="ligne"><button type="button" class="copier" id="mp-copie">Copy this input</button> <a class="lien-fort" href="' + R + '">Open the Actor on Apify →</a></p>';
      sortie.innerHTML = h + '</div>';
      var c = $('mp-copie');
      if (c) c.addEventListener('click', function () { if (navigator.clipboard) navigator.clipboard.writeText(s); c.textContent = 'Copied'; });
    }).catch(function (e) {
      sortie.innerHTML = '<div class="resultat"><p class="erreur">The BOAMP did not answer (' + esc(e.message) + '). Try again in a few seconds.</p></div>';
    }).then(function () { bouton.disabled = false; });
  }
  document.addEventListener('DOMContentLoaded', function () {
    var f = $('mp'); if (!f) return;
    var q = new URLSearchParams(location.search);
    if (q.get('dep')) $('mp-dep').value = q.get('dep').toUpperCase();
    if (q.get('q')) $('mp-mot').value = q.get('q');
    f.addEventListener('submit', lancer);
    if (q.get('dep')) lancer();
  });
})();
