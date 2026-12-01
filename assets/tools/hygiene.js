/* EuroScrape : contrôles sanitaires des restaurants et commerces alimentaires d'une commune (/tools/restaurant-hygiene-france,
   /fr/outils/controles-sanitaires-restaurants), 28/11/2026. Le navigateur lit l'API ouverte Alim'confiance (DGAL, Opendatasoft) :
   rien ne passe par nous. La raison sociale n'est jamais lue ni affichée (nom de personne pour un commerçant individuel). */
(function () {
  'use strict';
  function neutre(s) { return /^[=+@\t\r]/.test(s) || /^-(?!\d+([.,]\d+)?$)/.test(s) ? "'" + s : s; }  // 30/11/2026 : une cellule « =… » venue d'une API ne devient pas une formule dans Excel
  var FR = document.documentElement.lang === 'fr', MAX = 1000, PAGE = 100;
  var BASE = 'https://dgal.opendatasoft.com/api/explore/v2.1/catalog/datasets/export_alimconfiance/records';
  var CHAMPS = 'app_libelle_etablissement,app_libelle_activite_etablissement,adresse_activite,code_postal,libelle_commune,date_inspection,synthese_eval_sanit,siret';
  var NIVEAUX = { 'Très satisfaisant': ['Very satisfactory', 'Très satisfaisant', 'ok2'], 'Satisfaisant': ['Satisfactory', 'Satisfaisant', 'ok1'],
    'A améliorer': ['To be improved', 'À améliorer', 'moyen'], 'A corriger de manière urgente': ['Urgent corrective action', 'À corriger de manière urgente', 'mauvais'] };
  function t(en, fr) { return FR ? fr : en; }
  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function attendre(ms) { return new Promise(function (ok) { setTimeout(ok, ms); }); }
  function plat(s) { return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim(); }
  function chaine(s) { return '"' + String(s).replace(/\\/g, '\\\\').replace(/"/g, '\\"') + '"'; }
  function date(d) { var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(d || ''); return m ? (FR ? m[3] + '/' + m[2] + '/' + m[1] : m[3] + '/' + m[2] + '/' + m[1]) : ''; }

  function page(url, essai) {
    return fetch(url).then(function (r) {
      if ((r.status === 429 || r.status >= 500) && essai < 3) return attendre(1500 * (essai + 1)).then(function () { return page(url, essai + 1); });
      if (!r.ok) throw new Error('http ' + r.status);
      return r.json();
    });
  }
  function tout(where) {
    var lignes = [], total = 0;
    function suite(offset) {
      var u = BASE + '?select=' + CHAMPS + '&order_by=date_inspection%20desc&limit=' + PAGE + '&offset=' + offset + '&where=' + encodeURIComponent(where);
      return page(u, 0).then(function (d) {
        total = d.total_count || 0; lignes = lignes.concat(d.results || []);
        if ((d.results || []).length === PAGE && lignes.length < Math.min(total, MAX)) return suite(offset + PAGE);
        return { lignes: lignes, total: total };
      });
    }
    return suite(0);
  }
  function act(x) { var a = x.app_libelle_activite_etablissement; return Array.isArray(a) ? a.join(', ') : (a || ''); }
  function csv(l) {
    var tete = ['establishment', 'activity', 'address', 'postcode', 'city', 'inspection_date', 'rating', 'rating_fr', 'siret'];
    return [tete.join(',')].concat(l.map(function (x) {
      var n = NIVEAUX[x.synthese_eval_sanit] || [x.synthese_eval_sanit, x.synthese_eval_sanit];
      return [x.app_libelle_etablissement, act(x), x.adresse_activite, x.code_postal, x.libelle_commune, (x.date_inspection || '').slice(0, 10), n[0], n[1], x.siret]
        .map(function (c) { return '"' + neutre(String(c == null ? '' : c)).replace(/"/g, '""') + '"'; }).join(',');
    })).join('\r\n');
  }

  function init() {
    var boite = $('hyg'), res = $('hyg-res'), bouton = $('hyg-go');
    if (!boite) return;
    boite.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var ou = $('hyg-ou').value.trim(), activite = $('hyg-act').value, niveau = $('hyg-niv').value;
      if (ou.length < 2) { res.innerHTML = '<p class="erreur">' + t('Type a city name, a postcode or a département number.', 'Tapez un nom de commune, un code postal ou un numéro de département.') + '</p>'; return; }
      var conds = [], cp = /^\d{5}$/.test(ou), dep = /^(\d{2}|2A|2B|97\d)$/i.test(ou);
      if (cp) conds.push('code_postal=' + chaine(ou));
      else if (dep) conds.push('startswith(code_postal,' + chaine(ou.length === 2 ? ou.toUpperCase().replace('2A', '20').replace('2B', '20') : ou) + ')');
      else conds.push('search(libelle_commune,' + chaine(ou) + ')');
      if (activite) conds.push('app_libelle_activite_etablissement=' + chaine(activite));
      if (niveau === 'bas') conds.push('synthese_eval_sanit in ("A améliorer","A corriger de manière urgente")');
      else if (niveau === 'urgent') conds.push('synthese_eval_sanit="A corriger de manière urgente"');
      bouton.disabled = true;
      res.innerHTML = '<p class="petit">' + t('Reading the Alim’confiance data…', 'Lecture des données Alim’confiance…') + '</p>';
      tout(conds.join(' and ')).then(function (r) {
        var lignes = r.lignes, cible = plat(ou);
        if (!cp && !dep) {
          var memes = lignes.filter(function (x) { var c = plat(x.libelle_commune); return c === cible || (c.indexOf(cible + ' ') === 0 && /arrondissement/.test(c)); });
          if (memes.length) lignes = memes;
        }
        if (!lignes.length) {
          res.innerHTML = '<p class="erreur">' + t('No inspection found for “', 'Aucun contrôle trouvé pour « ') + esc(ou) + t('” in the last 12 months with these filters. Try the postcode or the département number.', ' » sur les 12 derniers mois avec ces filtres. Essayez le code postal ou le numéro de département.') + '</p>';
          return;
        }
        var par = {}; lignes.forEach(function (x) { par[x.synthese_eval_sanit] = (par[x.synthese_eval_sanit] || 0) + 1; });
        var ordre = ['A corriger de manière urgente', 'A améliorer', 'Satisfaisant', 'Très satisfaisant'];
        var premier = lignes[0] ? date(lignes[0].date_inspection) : '', dernier = lignes[lignes.length - 1] ? date(lignes[lignes.length - 1].date_inspection) : '';
        var h = '<div class="resultat"><p class="grand"><strong>' + lignes.length + '</strong> ' + (lignes.length > 1 ? t('inspections', 'contrôles') : t('inspection', 'contrôle')) +
          (r.total > lignes.length && (cp || dep) ? ' <span class="petit">' + t('(first ' + MAX + ' of ' + r.total + ')', '(les ' + MAX + ' premiers sur ' + r.total + ')') + '</span>' : '') + '</p>' +
          '<p class="quoi">' + ordre.filter(function (k) { return par[k]; }).map(function (k) { return '<span class="niv ' + NIVEAUX[k][2] + '">' + esc(t(NIVEAUX[k][0], NIVEAUX[k][1])) + ' : ' + par[k] + '</span>'; }).join(' · ') + '</p>' +
          '<p class="petit">' + t('Inspections from ', 'Contrôles du ') + esc(dernier) + t(' to ', ' au ') + esc(premier) + t(', most recent first.', ', du plus récent au plus ancien.') + '</p>' +
          '<p><button type="button" class="copier" id="hyg-csv">' + t('Download CSV', 'Télécharger le CSV') + '</button></p>' +
          '<p class="petit">' + (boite.getAttribute('data-robot') ? t('Every département, every activity, and only the new inspections each week: ', 'Tous les départements, toutes les activités, et seulement les nouveaux contrôles chaque semaine : ') +
          '<a href="https://apify.com/euroscrape/france-food-hygiene" rel="noopener">France Food Hygiene Inspections</a>. ' : '') +
          t('The company behind a SIRET (legal name, activity, accounts): ', 'La société derrière un SIRET (dénomination, activité, comptes) : ') + '<a href="https://apify.com/euroscrape/france-companies" rel="noopener">French Companies</a>.</p>' +
          '<table class="chiffres"><thead><tr><th>' + t('Establishment', 'Établissement') + '</th><th>' + t('Inspected', 'Contrôlé le') + '</th><th>' + t('Result', 'Résultat') + '</th></tr></thead><tbody>' +
          lignes.slice(0, 200).map(function (x) {
            var n = NIVEAUX[x.synthese_eval_sanit] || [x.synthese_eval_sanit, x.synthese_eval_sanit, ''];
            return '<tr><td><strong>' + esc(x.app_libelle_etablissement) + '</strong><br><span class="petit">' + esc(act(x)) + ' · ' + esc(x.adresse_activite || '') + ', ' + esc(x.code_postal) + ' ' + esc(x.libelle_commune) + '</span></td>' +
              '<td>' + esc(date(x.date_inspection)) + '</td><td><span class="niv ' + n[2] + '">' + esc(t(n[0], n[1])) + '</span></td></tr>';
          }).join('') + '</tbody></table>' +
          (lignes.length > 200 ? '<p class="petit">' + t('The table shows 200; the CSV has all ' + lignes.length + '.', 'Le tableau en montre 200 ; le CSV les contient tous (' + lignes.length + ').') + '</p>' : '') + '</div>';
        res.innerHTML = h;
        $('hyg-csv').addEventListener('click', function () {
          var a = document.createElement('a');
          a.href = URL.createObjectURL(new Blob(['﻿' + csv(lignes)], { type: 'text/csv;charset=utf-8' }));
          a.download = t('hygiene-inspections-', 'controles-sanitaires-') + ou.replace(/[^a-z0-9]+/gi, '-').toLowerCase() + '.csv';
          document.body.appendChild(a); a.click(); a.remove();
        });
      }).catch(function () {
        res.innerHTML = '<p class="erreur">' + t('The Alim’confiance service did not answer. Try again in a minute.', 'Le service Alim’confiance n’a pas répondu. Réessayez dans une minute.') + '</p>';
      }).then(function () { bouton.disabled = false; });
    });
  }
  init();
  // 28/11 : les pages /fr/controles-sanitaires/<département> renvoient ici avec ?ou=<commune>&niv=bas : formulaire prérempli et lancé
  try {
    var q = new URLSearchParams(location.search), ou0 = q.get('ou');
    if (ou0 && $('hyg')) { $('hyg-ou').value = ou0.slice(0, 80); if (q.get('niv') === 'bas' || q.get('niv') === 'urgent') $('hyg-niv').value = q.get('niv'); $('hyg').dispatchEvent(new Event('submit', { cancelable: true })); }
  } catch (e) { /* rien */ }
})();
