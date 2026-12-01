/* EuroScrape : écoles, collèges et lycées d'une commune (/tools/french-schools-list, /fr/outils/ecoles-colleges-lycees), 28/11/2026.
   Le navigateur lit l'annuaire officiel de l'Éducation nationale (API Opendatasoft, Licence Ouverte) : rien ne passe par nous.
   Coordonnées institutionnelles seulement (téléphone, courriel et site de l'établissement) ; le jeu ne contient aucun nom de personne. */
(function () {
  'use strict';
  function neutre(s) { return /^[=+@\t\r]/.test(s) || /^-(?!\d+([.,]\d+)?$)/.test(s) ? "'" + s : s; }  // 30/11/2026 : une cellule « =… » venue d'une API ne devient pas une formule dans Excel
  var FR = document.documentElement.lang === 'fr', MAX = 2000, PAGE = 100;
  var BASE = 'https://data.education.gouv.fr/api/explore/v2.1/catalog/datasets/fr-en-annuaire-education/records';
  var CHAMPS = 'identifiant_de_l_etablissement,nom_etablissement,type_etablissement,statut_public_prive,libelle_nature,adresse_1,code_postal,nom_commune,telephone,mail,web,restauration,hebergement,ulis,apprentissage,section_internationale,section_europeenne,appartenance_education_prioritaire,fiche_onisep';
  var TYPES = { 'Ecole': ['Primary school', 'École'], 'Collège': ['Middle school (collège)', 'Collège'], 'Lycée': ['High school (lycée)', 'Lycée'], 'EREA': ['EREA', 'EREA'] };
  function t(en, fr) { return FR ? fr : en; }
  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function sur(u) { u = String(u == null ? '' : u).trim(); return /^(https?:\/\/|\/(?!\/))/i.test(u) ? u : '#'; }  // 30/11/2026 : seuls les liens http(s) ou internes (pas de « javascript: » venu d'une API)
  function attendre(ms) { return new Promise(function (ok) { setTimeout(ok, ms); }); }
  function plat(s) { return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim(); }
  function chaine(s) { return '"' + String(s).replace(/\\/g, '\\\\').replace(/"/g, '\\"') + '"'; }
  function oui(x) { return x === 1 || x === '1' || x === true; }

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
      var u = BASE + '?select=' + CHAMPS + '&order_by=type_etablissement,nom_etablissement&limit=' + PAGE + '&offset=' + offset + '&where=' + encodeURIComponent(where);
      return page(u, 0).then(function (d) {
        total = d.total_count || 0; lignes = lignes.concat(d.results || []);
        if ((d.results || []).length === PAGE && lignes.length < Math.min(total, MAX)) return suite(offset + PAGE);
        return { lignes: lignes, total: total };
      });
    }
    return suite(0);
  }
  function options(x) {
    var o = [];
    if (oui(x.restauration)) o.push(t('canteen', 'restauration'));
    if (oui(x.hebergement)) o.push(t('boarding', 'internat'));
    if (oui(x.ulis)) o.push('ULIS');
    if (oui(x.apprentissage)) o.push(t('apprenticeship', 'apprentissage'));
    if (oui(x.section_internationale)) o.push(t('international section', 'section internationale'));
    if (oui(x.section_europeenne)) o.push(t('European section', 'section européenne'));
    if (oui(x.appartenance_education_prioritaire)) o.push(t('priority education', 'éducation prioritaire'));
    return o.join(', ');
  }
  function csv(l) {
    var tete = ['uai', 'name', 'type', 'nature', 'status', 'address', 'postcode', 'city', 'phone', 'email', 'website', 'options', 'onisep'];
    return [tete.join(',')].concat(l.map(function (x) {
      return [x.identifiant_de_l_etablissement, x.nom_etablissement, x.type_etablissement, x.libelle_nature, x.statut_public_prive, x.adresse_1, x.code_postal, x.nom_commune, x.telephone, x.mail, x.web, options(x), x.fiche_onisep]
        .map(function (c) { return '"' + neutre(String(c == null ? '' : c)).replace(/"/g, '""') + '"'; }).join(',');
    })).join('\r\n');
  }

  function init() {
    var boite = $('eco'), res = $('eco-res'), bouton = $('eco-go');
    if (!boite) return;
    var prm = new URLSearchParams(location.search);   // 28/11/2026 : préremplissage depuis les pages /fr/ecoles/
    if (prm.get('ou')) $('eco-ou').value = prm.get('ou');
    if (prm.get('type')) { var st = $('eco-type'); for (var i = 0; i < st.options.length; i += 1) if (st.options[i].value === prm.get('type')) st.value = prm.get('type'); }
    if (prm.get('statut')) { var ss = $('eco-statut'); for (var j = 0; j < ss.options.length; j += 1) if (ss.options[j].value === prm.get('statut')) ss.value = prm.get('statut'); }
    boite.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var ou = $('eco-ou').value.trim(), type = $('eco-type').value, statut = $('eco-statut').value;
      if (ou.length < 2) { res.innerHTML = '<p class="erreur">' + t('Type a city name, a postcode or a département number.', 'Tapez un nom de commune, un code postal ou un numéro de département.') + '</p>'; return; }
      var conds = ['etat="OUVERT"'], cp = /^\d{5}$/.test(ou), dep = /^(\d{2}|2A|2B|97\d)$/i.test(ou);
      if (cp) conds.push('code_postal=' + chaine(ou));
      else if (dep) conds.push('code_departement=' + chaine(ou.length === 2 ? '0' + ou.toUpperCase() : ou));
      else conds.push('search(nom_commune,' + chaine(ou) + ')');
      if (type) conds.push('type_etablissement=' + chaine(type)); else conds.push('type_etablissement in ("Ecole","Collège","Lycée","EREA")');
      if (statut) conds.push('statut_public_prive=' + chaine(statut));
      bouton.disabled = true;
      res.innerHTML = '<p class="petit">' + t('Reading the official school directory…', 'Lecture de l’annuaire officiel de l’Éducation nationale…') + '</p>';
      tout(conds.join(' and ')).then(function (r) {
        var lignes = r.lignes, cible = plat(ou);
        if (!cp && !dep) {
          var memes = lignes.filter(function (x) { var c = plat(x.nom_commune); return c === cible || (c.indexOf(cible + ' ') === 0 && /arrondissement/.test(c)); });
          if (memes.length) lignes = memes;
        }
        if (!lignes.length) {
          res.innerHTML = '<p class="erreur">' + t('No school found for “', 'Aucun établissement trouvé pour « ') + esc(ou) + t('” with these filters. Try the postcode or the département number.', ' » avec ces filtres. Essayez le code postal ou le numéro de département.') + '</p>';
          return;
        }
        var parType = {}, parStatut = {}, avecMail = 0, avecTel = 0;
        lignes.forEach(function (x) { parType[x.type_etablissement] = (parType[x.type_etablissement] || 0) + 1; parStatut[x.statut_public_prive] = (parStatut[x.statut_public_prive] || 0) + 1; if (x.mail) avecMail++; if (x.telephone) avecTel++; });
        var h = '<div class="resultat"><p class="grand"><strong>' + lignes.length + '</strong> ' + (lignes.length > 1 ? t('schools', 'établissements') : t('school', 'établissement')) +
          (r.total > lignes.length && (cp || dep) ? ' <span class="petit">' + t('(first ' + MAX + ' of ' + r.total + ')', '(les ' + MAX + ' premiers sur ' + r.total + ')') + '</span>' : '') + '</p>' +
          '<p class="quoi">' + Object.keys(parType).map(function (k) { return esc(t((TYPES[k] || [k, k])[0], (TYPES[k] || [k, k])[1])) + ' : ' + parType[k]; }).join(' · ') +
          ' — ' + Object.keys(parStatut).map(function (k) { return esc(k === 'Public' ? t('public', 'public') : t('private', 'privé')) + ' : ' + parStatut[k]; }).join(' · ') + '</p>' +
          '<p class="petit">' + avecMail + t(' with an e-mail address · ', ' avec une adresse e-mail · ') + avecTel + t(' with a phone number', ' avec un téléphone') + '</p>' +
          '<p><button type="button" class="copier" id="eco-csv">' + t('Download CSV', 'Télécharger le CSV') + '</button></p>' +
          (boite.getAttribute('data-robot') ? '<p class="petit">' + t('All of France, by type, status and options (boarding, canteen, sections), and only the new or changed schools each month: ', 'Toute la France, par type, statut et options (internat, cantine, sections), et seulement les établissements nouveaux ou modifiés chaque mois : ') +
          '<a href="https://apify.com/euroscrape/france-schools-directory" rel="noopener">France Schools Directory</a>.</p>' : '') +
          '<table class="chiffres"><thead><tr><th>' + t('School', 'Établissement') + '</th><th>' + t('Contact', 'Contact') + '</th></tr></thead><tbody>' +
          lignes.slice(0, 200).map(function (x) {
            var w = x.web ? (/^https?:\/\//i.test(x.web) ? x.web : 'https://' + x.web) : '', op = options(x);
            return '<tr><td><strong>' + esc(x.nom_etablissement) + '</strong><br><span class="petit">' + esc(x.libelle_nature || x.type_etablissement) + ' · ' + esc(x.statut_public_prive === 'Public' ? t('public', 'public') : t('private', 'privé')) + ' · ' + esc(x.adresse_1 || '') + ', ' + esc(x.code_postal) + ' ' + esc(x.nom_commune) + (op ? ' · ' + esc(op) : '') + '</span></td>' +
              '<td class="petit">' + (x.telephone ? esc(x.telephone) + '<br>' : '') + (x.mail ? '<a href="mailto:' + esc(x.mail) + '">' + esc(x.mail) + '</a><br>' : '') + (w ? '<a href="' + esc(sur(w)) + '" rel="noopener nofollow">' + t('website', 'site') + '</a>' : '') + '</td></tr>';
          }).join('') + '</tbody></table>' +
          (lignes.length > 200 ? '<p class="petit">' + t('The table shows 200; the CSV has all ' + lignes.length + '.', 'Le tableau en montre 200 ; le CSV les contient tous (' + lignes.length + ').') + '</p>' : '') + '</div>';
        res.innerHTML = h;
        $('eco-csv').addEventListener('click', function () {
          var a = document.createElement('a');
          a.href = URL.createObjectURL(new Blob(['﻿' + csv(lignes)], { type: 'text/csv;charset=utf-8' }));
          a.download = t('schools-', 'etablissements-scolaires-') + ou.replace(/[^a-z0-9]+/gi, '-').toLowerCase() + '.csv';
          document.body.appendChild(a); a.click(); a.remove();
        });
      }).catch(function () {
        res.innerHTML = '<p class="erreur">' + t('The education ministry service did not answer. Try again in a minute.', 'Le service du ministère n’a pas répondu. Réessayez dans une minute.') + '</p>';
      }).then(function () { bouton.disabled = false; });
    });
    if (prm.get('ou')) { if (boite.requestSubmit) boite.requestSubmit(); else bouton.click(); }
  }
  init();
})();
