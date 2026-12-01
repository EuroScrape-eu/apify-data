/* French companies entering insolvency this week, by département (25/11/2026, English copy of liquidations.js).
   Lit l'API open data du BODACC (DILA) depuis le navigateur ; rien ne passe par EuroScrape. Une personne physique (entrepreneur
   individuel) n'est jamais nommée : nom, SIREN et lien masqués. Les SIREN des sociétés donnent la saisie du robot france-companies. */
(function () {
  var API = 'https://bodacc-datadila.opendatasoft.com/api/explore/v2.1/catalog/datasets/annonces-commerciales/records';
  var ROBOT = 'https://apify.com/euroscrape/france-companies';
  var TYPES = {
    liquidation: ['liquidation judiciaire'],
    redressement: ['redressement judiciaire'],
    sauvegarde: ['sauvegarde'],
    tout: ['liquidation judiciaire', 'redressement judiciaire', 'sauvegarde']
  };
  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function neutre(s) { return /^[=+@\t\r]/.test(s) || /^-(?!\d+([.,]\d+)?$)/.test(s) ? "'" + s : s; }  // 30/11/2026 : une cellule « =… » venue d'une API ne devient pas une formule dans Excel
  function sur(u) { u = String(u == null ? '' : u).trim(); return /^(https?:\/\/|\/(?!\/))/i.test(u) ? u : '#'; }  // 30/11/2026 : seuls les liens http(s) ou internes (pas de « javascript: » venu d'une API)
  function iso(d) { return d.toISOString().slice(0, 10); }
  function fr(s) { return String(s); }
  function json(s) { try { return typeof s === 'string' ? JSON.parse(s) : (s || {}); } catch (e) { return {}; } }
  function page(where, offset) {
    var q = new URLSearchParams({ where: where, limit: '100', offset: String(offset), order_by: 'dateparution desc' });
    return fetch(API + '?' + q.toString()).then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); });
  }
  function lire(where) {
    var acc = [];
    function suite(off) {
      return page(where, off).then(function (d) {
        acc = acc.concat(d.results || []);
        if ((d.results || []).length === 100 && off < 400) return suite(off + 100);
        return { lignes: acc, total: d.total_count };
      });
    }
    return suite(0);
  }
  function ligne(r) {
    var j = json(r.jugement), lp = json(r.listepersonnes), p = lp.personne || {};
    if (Array.isArray(p)) p = p[0] || {};
    var physique = p.typePersonne === 'pp';
    var siren = (Array.isArray(r.registre) ? r.registre[0] : String(r.registre || '').replace(/[^0-9,]/g, '').split(',')[0]) || '';
    // seuls les jugements d'ouverture et les conversions en liquidation (pas les listes de créances, qui citent le jugement)
    if (!/^Jugement d'ouverture|^Jugement de conversion/i.test(j.nature || '')) return null;
    return {
      date: r.dateparution, jugement: j.date || '', nature: /conversion/i.test(j.nature || '') ? 'conversion to compulsory liquidation'
        : (j.nature || '').replace(/^Jugement (d'ouverture d'une procédure de |d'ouverture de |prononçant la )/i, ''),
      nom: physique ? null : (r.commercant || ''), siren: physique ? '' : siren.slice(0, 9), ville: [r.cp, r.ville].filter(Boolean).join(' '),
      url: physique ? '' : (r.url_complete || ''), tribunal: r.tribunal || ''
    };
  }
  function lancer(ev) {
    if (ev) ev.preventDefault();
    var dep = $('liq-dep').value, jours = +$('liq-jours').value, type = $('liq-type').value;
    var depuis = iso(new Date(Date.now() - jours * 86400e3));
    var natures = TYPES[type].map(function (t) { return 'jugement like "' + t + '"'; }).join(' or ');
    // une ouverture de procédure, ou la conversion d'un redressement en liquidation ; puis le type choisi
    var where = 'familleavis="collective" and numerodepartement="' + dep + '" and dateparution>=date\'' + depuis + '\'' +
      ' and (jugement like "Jugement d\'ouverture"' + (type === 'sauvegarde' || type === 'redressement' ? '' : ' or jugement like "conversion en liquidation"') + ') and (' + natures + ')';
    var sortie = $('liq-res'), bouton = $('liq-go');
    bouton.disabled = true;
    sortie.innerHTML = '<div class="resultat"><p class="quoi">Reading the BODACC…</p></div>';
    lire(where).then(function (d) {
      var L = d.lignes.map(ligne).filter(Boolean);
      var soc = L.filter(function (x) { return x.siren; });
      var h = '<div class="resultat"><p class="grand"><strong>' + L.length.toLocaleString('en-GB') + '</strong> ' + (L.length === 1 ? 'company' : 'companies') + '</p>';
      h += '<p class="quoi">Proceedings published in the BODACC since ' + fr(depuis) + ' in département ' + esc(dep) + ', read live on ' +
        new Date().toLocaleString('en-GB', { dateStyle: 'long', timeStyle: 'short' }) + '. ' + soc.length + (soc.length === 1 ? ' company, ' : ' companies, ') + (L.length - soc.length) + (L.length - soc.length === 1 ? ' sole trader' : ' sole traders') + ' (names hidden).' +
        (d.lignes.length >= 500 && d.total > 500 ? ' Only the 500 most recent notices were read.' : '') + '</p>';
      if (!L.length) { sortie.innerHTML = h + '<p>No proceeding opened in this period.</p></div>'; return; }
      h += '<div style="overflow-x:auto"><table><thead><tr><th>Published</th><th>Company</th><th>Town</th><th>Proceeding</th><th>SIREN</th></tr></thead><tbody>';
      L.forEach(function (x) {
        h += '<tr><td>' + fr(x.date) + '</td><td>' + (x.nom === null ? '<em>Sole trader</em>' : (x.url ? '<a href="' + esc(sur(x.url)) + '" rel="noopener" target="_blank">' + esc(x.nom) + '</a>' : esc(x.nom))) +
          '</td><td>' + esc(x.ville) + '</td><td>' + esc(x.nature) + '</td><td>' + esc(x.siren) + '</td></tr>';
      });
      h += '</tbody></table></div>';
      if (soc.length) {
        var saisie = JSON.stringify({ sirens: soc.map(function (x) { return x.siren; }).slice(0, 500), legalProceedings: true }, null, 2);
        h += '<h3>Go further with these companies</h3><p>The <a href="' + ROBOT + '">French Companies Scraper</a> returns for each one its activity (NAF code), headcount, directors, VAT number and proceeding status in one file: $0.004 per company, and your first 50 companies are free on each Apify account. Ready-to-paste input:</p>';
        h += '<pre><code>' + esc(saisie) + '</code></pre><p class="ligne"><button type="button" class="copier" id="liq-copie">Copy this input</button> <button type="button" class="copier" id="liq-csv">Download the CSV of companies</button> <a class="lien-fort" href="' + ROBOT + '">Open the Actor on Apify →</a></p>';
        h += '<p class="petit">Get a weekly alert for your own customers or suppliers: <a href="/guides/french-supplier-insolvency-alerts">insolvency alerts on a list of SIREN numbers</a>.</p>';
      }
      sortie.innerHTML = h + '</div>';
      var c = $('liq-copie');
      if (c) c.addEventListener('click', function () {
        if (navigator.clipboard) navigator.clipboard.writeText(JSON.stringify({ sirens: soc.map(function (x) { return x.siren; }).slice(0, 500), legalProceedings: true }, null, 2));
        c.textContent = 'Copied';
      });
      var v = $('liq-csv');
      if (v) v.addEventListener('click', function () {
        var lignes = [['published', 'judgment', 'company', 'siren', 'town', 'proceeding', 'court', 'notice']].concat(soc.map(function (x) { return [x.date, x.jugement, x.nom, x.siren, x.ville, x.nature, x.tribunal, x.url]; }));
        var csv = lignes.map(function (l) { return l.map(function (s) { s = neutre(String(s == null ? '' : s)); return /[",;\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; }).join(','); }).join('\n');
        var a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob(['﻿' + csv], { type: 'text/csv;charset=utf-8' }));
        a.download = 'french-insolvencies-' + dep + '-' + iso(new Date()) + '.csv';
        document.body.appendChild(a); a.click(); a.remove();
      });
    }).catch(function (e) {
      sortie.innerHTML = '<div class="resultat"><p class="erreur">The BODACC did not answer (' + esc(e.message) + '). Try again in a few seconds.</p></div>';
    }).then(function () { bouton.disabled = false; });
  }
  document.addEventListener('DOMContentLoaded', function () {
    var f = $('liq'); if (!f) return;
    var q = new URLSearchParams(location.search);
    if (q.get('dep')) $('liq-dep').value = q.get('dep').toUpperCase();
    f.addEventListener('submit', lancer);
    if (q.get('dep')) lancer();
  });
})();
