/* Entreprises mises en liquidation, redressement ou sauvegarde cette semaine, par département (13/11/2026).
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
  function fr(s) { var p = String(s).split('-'); return p.length === 3 ? p[2] + '/' + p[1] + '/' + p[0] : s; }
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
      date: r.dateparution, jugement: j.date || '', nature: /conversion/i.test(j.nature || '') ? 'conversion en liquidation judiciaire'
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
    sortie.innerHTML = '<div class="resultat"><p class="quoi">Lecture du BODACC…</p></div>';
    lire(where).then(function (d) {
      var L = d.lignes.map(ligne).filter(Boolean);
      var soc = L.filter(function (x) { return x.siren; });
      var h = '<div class="resultat"><p class="grand"><strong>' + L.length.toLocaleString('fr-FR') + '</strong> ' + (L.length > 1 ? 'entreprises' : 'entreprise') + '</p>';
      h += '<p class="quoi">Ouvertures publiées au BODACC depuis le ' + fr(depuis) + ' dans le département ' + esc(dep) + ', lues en direct le ' +
        new Date().toLocaleString('fr-FR', { dateStyle: 'long', timeStyle: 'short' }) + '. ' + soc.length + (soc.length > 1 ? ' sociétés, ' : ' société, ') + (L.length - soc.length) + (L.length - soc.length > 1 ? ' entrepreneurs individuels' : ' entrepreneur individuel') + ' (noms masqués).' +
        (d.lignes.length >= 500 && d.total > 500 ? ' Seules les 500 annonces les plus récentes ont été lues.' : '') + '</p>';
      if (!L.length) { sortie.innerHTML = h + '<p>Aucune ouverture sur la période.</p></div>'; return; }
      h += '<div style="overflow-x:auto"><table><thead><tr><th>Parution</th><th>Entreprise</th><th>Commune</th><th>Procédure</th><th>SIREN</th></tr></thead><tbody>';
      L.forEach(function (x) {
        h += '<tr><td>' + fr(x.date) + '</td><td>' + (x.nom === null ? '<em>Entrepreneur individuel</em>' : (x.url ? '<a href="' + esc(sur(x.url)) + '" rel="noopener" target="_blank">' + esc(x.nom) + '</a>' : esc(x.nom))) +
          '</td><td>' + esc(x.ville) + '</td><td>' + esc(x.nature) + '</td><td>' + esc(x.siren) + '</td></tr>';
      });
      h += '</tbody></table></div>';
      if (soc.length) {
        var saisie = JSON.stringify({ sirens: soc.map(function (x) { return x.siren; }).slice(0, 500), legalProceedings: true }, null, 2);
        h += '<h3>Aller plus loin avec ces sociétés</h3><p>Le robot <a href="' + ROBOT + '">French Companies Scraper</a> donne pour chacune l’activité (code NAF), l’effectif, les dirigeants, le numéro de TVA et l’état de la procédure, en un fichier : 0,004 $ par société. Saisie prête à coller :</p>';
        h += '<pre><code>' + esc(saisie) + '</code></pre><p class="ligne"><button type="button" class="copier" id="liq-copie">Copier cette saisie</button> <button type="button" class="copier" id="liq-csv">Télécharger le CSV des sociétés</button> <a class="lien-fort" href="' + ROBOT + '">Ouvrir le robot sur Apify →</a></p>';
        h += '<p class="petit">Être prévenu chaque semaine, pour vos propres clients ou fournisseurs : <a href="/fr/alerte-liquidation-fournisseur">alerte de liquidation sur une liste de SIREN</a>.</p>';
      }
      sortie.innerHTML = h + '</div>';
      var c = $('liq-copie');
      if (c) c.addEventListener('click', function () {
        if (navigator.clipboard) navigator.clipboard.writeText(JSON.stringify({ sirens: soc.map(function (x) { return x.siren; }).slice(0, 500), legalProceedings: true }, null, 2));
        c.textContent = 'Copié';
      });
      var v = $('liq-csv');
      if (v) v.addEventListener('click', function () {
        var lignes = [['parution', 'jugement', 'entreprise', 'siren', 'commune', 'procedure', 'tribunal', 'annonce']].concat(soc.map(function (x) { return [x.date, x.jugement, x.nom, x.siren, x.ville, x.nature, x.tribunal, x.url]; }));
        var csv = lignes.map(function (l) { return l.map(function (s) { s = neutre(String(s == null ? '' : s)); return /[",;\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; }).join(','); }).join('\n');
        var a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob(['﻿' + csv], { type: 'text/csv;charset=utf-8' }));
        a.download = 'liquidations-' + dep + '-' + iso(new Date()) + '.csv';
        document.body.appendChild(a); a.click(); a.remove();
      });
    }).catch(function (e) {
      sortie.innerHTML = '<div class="resultat"><p class="erreur">Le BODACC n’a pas répondu (' + esc(e.message) + '). Réessayez dans quelques secondes.</p></div>';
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
