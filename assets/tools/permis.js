/* Permis de construire récents d'un département, sociétés demandeuses seulement (13/11/2026).
   Lit l'API DiDo du ministère (base Sitadel, Licence Ouverte) depuis le navigateur ; rien ne passe par EuroScrape.
   Les demandeurs particuliers sont exclus (CJ_DEM >= 1). Saisie générée : celle du robot france-building-permits.
   29/11/2026 : bilingue, les textes suivent la langue de la page (fr → /fr/outils/permis-construire-recents, en → /tools/french-building-permits-recent). */
(function () {
  var FR = document.documentElement.lang === 'fr';
  function T(fr, en) { return FR ? fr : en; }
  var LOC = FR ? 'fr-FR' : 'en-GB';
  var BASE = 'https://data.statistiques.developpement-durable.gouv.fr/dido/api/v1/datafiles/';
  var RID = { housing: '8b35affb-55fc-4c1f-915b-7750f974446a', nonResidential: 'f8f0700f-806c-40a7-83b1-f21cf507e7c4' };
  var ROBOT = 'https://apify.com/euroscrape/france-building-permits';
  var ETAT = FR ? { 2: 'autorisé', 4: 'annulé', 5: 'commencé', 6: 'achevé' } : { 2: 'granted', 4: 'cancelled', 5: 'started', 6: 'completed' };
  var DEST = FR ? { 1: 'logement', 2: 'hébergement hôtelier', 3: 'bureaux', 4: 'commerce, services', 6: 'industrie', 7: 'agricole', 8: 'entrepôt', 9: 'service public' }
    : { 1: 'housing', 2: 'hotel accommodation', 3: 'offices', 4: 'retail, services', 6: 'industry', 7: 'agricultural', 8: 'warehouse', 9: 'public service' };
  var MAX = 300;
  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function neutre(s) { return /^[=+@\t\r]/.test(s) || /^-(?!\d+([.,]\d+)?$)/.test(s) ? "'" + s : s; }  // 30/11/2026 : une cellule « =… » venue d'une API ne devient pas une formule dans Excel
  function fr(s) { var p = String(s || '').slice(0, 10).split('-'); return p.length === 3 ? (FR ? p[2] + '/' + p[1] + '/' + p[0] : p[0] + '-' + p[1] + '-' + p[2]) : ''; }
  function n(v) { var x = parseFloat(v); return isFinite(x) ? x : 0; }
  function nb(v) { return v.toLocaleString(LOC); }
  function csv(t) {
    var L = [], l = [], c = '', q = false;
    for (var i = 0; i < t.length; i++) {
      var ch = t[i];
      if (q) { if (ch === '"') { if (t[i + 1] === '"') { c += '"'; i++; } else q = false; } else c += ch; }
      else if (ch === '"') q = true;
      else if (ch === ';') { l.push(c); c = ''; }
      else if (ch === '\n') { l.push(c.replace(/\r$/, '')); L.push(l); l = []; c = ''; }
      else c += ch;
    }
    if (c || l.length) { l.push(c); L.push(l); }
    var h = L.shift() || [];
    return L.filter(function (r) { return r.length > 1; }).map(function (r) { var o = {}; h.forEach(function (k, j) { o[k] = r[j]; }); return o; });
  }
  function lancer(ev) {
    if (ev) ev.preventDefault();
    var dep = $('pc-dep').value, cat = $('pc-cat').value, mois = +$('pc-mois').value, cp = $('pc-cp').value.replace(/\D/g, '').slice(0, 5), min = +$('pc-min').value || 0;
    var d = new Date(); d.setMonth(d.getMonth() - mois);
    var depuis = d.toISOString().slice(0, 10);
    var p = new URLSearchParams({ DEP_CODE: 'eq:' + dep, DATE_REELLE_AUTORISATION: 'gte:' + depuis, CJ_DEM: 'gte:1', withColumnName: 'true', withColumnDescription: 'false', withColumnUnit: 'false' });
    if (cp.length === 5) p.set('ADR_CODPOST_TER', 'in:' + cp);
    if (min > 0) p.set(cat === 'housing' ? 'NB_LGT_TOT_CREES' : 'SURF_LOC_CREEE', 'gte:' + min);
    var sortie = $('pc-res'), bouton = $('pc-go');
    bouton.disabled = true;
    sortie.innerHTML = '<div class="resultat"><p class="quoi">' + T('Lecture de la base Sitadel…', 'Reading the Sitadel database…') + '</p></div>';
    fetch(BASE + RID[cat] + '/csv?' + p.toString()).then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.text(); }).then(function (t) {
      var L = csv(t).sort(function (a, b) { return String(b.DATE_REELLE_AUTORISATION).localeCompare(String(a.DATE_REELLE_AUTORISATION)); });
      var tot = L.length, lg = 0, surf = 0, socs = {};
      L.forEach(function (x) { lg += n(x.NB_LGT_TOT_CREES); surf += n(cat === 'housing' ? x.SURF_HAB_CREEE : x.SURF_LOC_CREEE); if (x.SIREN_DEM) socs[x.SIREN_DEM] = 1; });
      var dern = L.length ? L[0].DATE_REELLE_AUTORISATION : '';
      var h = '<div class="resultat"><p class="grand"><strong>' + nb(tot) + '</strong> ' + (FR ? 'permis ' + (cat === 'housing' ? 'de logements' : 'de locaux') + ' déposés par des sociétés'
        : (cat === 'housing' ? 'housing' : 'non-residential') + ' permits filed by companies') + '</p>';
      h += '<p class="quoi">' + T('Département ', 'Département ') + esc(dep) + (cp.length === 5 ? T(', code postal ', ', postcode ') + esc(cp) : '') + T(', autorisés depuis le ', ', granted since ') + fr(depuis) +
        (min ? ', ' + min + (cat === 'housing' ? T(' logements', ' dwellings') : ' m²') + T(' ou plus', ' or more') : '') +
        '. ' + nb(Object.keys(socs).length) + T(' sociétés différentes', ' different companies') + (cat === 'housing' ? ', ' + nb(lg) + T(' logements', ' dwellings') : '') + ', ' + nb(Math.round(surf)) + T(' m² créés. ', ' m² created. ') +
        T('Sitadel est mis à jour chaque mois avec un décalage : dernier permis lu, autorisé le ', 'Sitadel is updated monthly, with a lag: latest permit read, granted on ') + (dern ? fr(dern) : '—') + '.' +
        (tot > MAX ? T(' Les ' + MAX + ' plus récents sont affichés.', ' The ' + MAX + ' most recent are shown.') : '') + '</p>';
      if (!tot) { sortie.innerHTML = h + '<p>' + T('Aucun permis sur la période. Essayez 12 mois ou un autre filtre.', 'No permit over the period. Try 12 months or another filter.') + '</p></div>'; return; }
      h += '<div style="overflow-x:auto"><table><thead><tr><th>' + T('Autorisé le', 'Granted on') + '</th><th>' + T('Société', 'Company') + '</th><th>' + T('Commune', 'Town') + '</th><th>' + T('Projet', 'Project') + '</th><th>' + T('Statut', 'Status') + '</th></tr></thead><tbody>';
      L.slice(0, MAX).forEach(function (x) {
        var projet = cat === 'housing' ? (n(x.NB_LGT_TOT_CREES) + (FR ? ' logement' + (n(x.NB_LGT_TOT_CREES) > 1 ? 's' : '') : ' dwelling' + (n(x.NB_LGT_TOT_CREES) > 1 ? 's' : '')) + (n(x.SURF_HAB_CREEE) ? ', ' + nb(n(x.SURF_HAB_CREEE)) + ' m²' : ''))
          : ((DEST[n(x.DESTINATION_PRINCIPALE)] || T('locaux', 'premises')) + (n(x.SURF_LOC_CREEE) ? ', ' + nb(n(x.SURF_LOC_CREEE)) + ' m²' : ''));
        var soc = esc(x.DENOM_DEM || '—') + (x.SIREN_DEM ? ' <span class="petit">' + esc(x.SIREN_DEM) + '</span>' : '');
        h += '<tr><td>' + fr(x.DATE_REELLE_AUTORISATION) + '</td><td>' + soc + '</td><td>' + esc(x.ADR_LOCALITE_TER || x.COMM) + ' ' + esc(x.ADR_CODPOST_TER || '') + '</td><td>' + esc(projet) + '</td><td>' + esc(ETAT[n(x.ETAT_DAU)] || '') + '</td></tr>';
      });
      h += '</tbody></table></div>';
      var saisie = { locations: [cp.length === 5 ? cp : dep], permitTypes: [cat], monthsBack: Math.max(mois, 3), monitorName: (FR ? 'permis-' : 'permits-') + dep.toLowerCase() + (cp.length === 5 ? '-' + cp : '') };
      if (min > 0) saisie[cat === 'housing' ? 'minDwellings' : 'minFloorArea'] = min;
      var s = JSON.stringify(saisie, null, 2);
      var entete = FR ? ['autorise_le', 'societe', 'siren', 'commune', 'code_postal', 'adresse', 'logements', 'surface_m2', 'statut', 'numero']
        : ['granted_on', 'company', 'siren', 'town', 'postcode', 'address', 'dwellings', 'floor_area_m2', 'status', 'permit_number'];
      var lignes = [entete].concat(L.map(function (x) {
        return [x.DATE_REELLE_AUTORISATION, x.DENOM_DEM, x.SIREN_DEM, x.ADR_LOCALITE_TER, x.ADR_CODPOST_TER, ((x.ADR_NUM_TER || '') + ' ' + (x.ADR_LIBVOIE_TER || '')).trim(), n(x.NB_LGT_TOT_CREES), n(cat === 'housing' ? x.SURF_HAB_CREEE : x.SURF_LOC_CREEE), ETAT[n(x.ETAT_DAU)] || '', x.NUM_DAU];
      }));
      var texte = lignes.map(function (r) { return r.map(function (v) { v = neutre(String(v == null ? '' : v)); return /[;"\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }).join(';'); }).join('\n');
      h += '<p class="ligne"><a class="copier" download="' + T('permis-', 'permits-') + esc(dep) + '.csv" href="data:text/csv;charset=utf-8,' + encodeURIComponent('﻿' + texte) + '">' + T('Télécharger ces ' + tot + ' permis (CSV)', 'Download these ' + tot + ' permits (CSV)') + '</a></p>';
      h += '<h3>' + T('Être prévenu des nouveaux permis', 'Get notified of new permits') + '</h3><p>' + T('Le robot <a href="' + ROBOT + '">France Building Permits</a> lit la même base, ajoute la forme juridique et l’activité de chaque société, les parcelles cadastrales, ' +
        'un résumé par lieu et les principaux demandeurs, et en mode veille ne rend que les nouveaux permis et les changements de statut (Telegram, Discord, Slack ou webhook). ' +
        '0,003 $ par permis, les 20 premiers offerts, sans abonnement. Saisie prête à coller (planifiez-la chaque semaine) :',
        'The <a href="' + ROBOT + '">France Building Permits</a> Actor reads the same database, adds each company’s legal form and activity, the cadastral parcels, ' +
        'a summary per place and the main applicants, and in monitoring mode returns only the new permits and status changes (Telegram, Discord, Slack or webhook). ' +
        '$0.003 per permit, the first 20 free, no subscription. Ready-to-paste input (schedule it weekly):') + '</p>';
      h += '<pre><code>' + esc(s) + '</code></pre><p class="ligne"><button type="button" class="copier" id="pc-copie">' + T('Copier cette saisie', 'Copy this input') + '</button> <a class="lien-fort" href="' + ROBOT + '">' + T('Ouvrir le robot sur Apify →', 'Open the Actor on Apify →') + '</a></p>';
      sortie.innerHTML = h + '</div>';
      var c = $('pc-copie');
      if (c) c.addEventListener('click', function () { if (navigator.clipboard) navigator.clipboard.writeText(s); c.textContent = T('Copié', 'Copied'); });
    }).catch(function (e) {
      sortie.innerHTML = '<div class="resultat"><p class="erreur">' + T('La base Sitadel n’a pas répondu (', 'The Sitadel database did not answer (') + esc(e.message) + T('). Réessayez dans quelques secondes.', '). Try again in a few seconds.') + '</p></div>';
    }).then(function () { bouton.disabled = false; });
  }
  document.addEventListener('DOMContentLoaded', function () {
    var f = $('pc'); if (!f) return;
    var q = new URLSearchParams(location.search);
    if (q.get('dep')) $('pc-dep').value = q.get('dep').toUpperCase();
    if (q.get('cp')) $('pc-cp').value = q.get('cp').replace(/\D/g, '').slice(0, 5);
    f.addEventListener('submit', lancer);
    if (q.get('dep')) lancer();
  });
})();
