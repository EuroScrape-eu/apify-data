/* EuroScrape : vérification de numéros de TVA en masse (/tools/bulk-vat-checker, /fr/outils/verifier-tva).
   Chaque numéro est contrôlé dans VIES (Commission européenne) via /api/vies (relais du Worker, rien n'est enregistré). */
(function () {
  'use strict';
  function neutre(s) { return /^[=+@\t\r]/.test(s) || /^-(?!\d+([.,]\d+)?$)/.test(s) ? "'" + s : s; }  // 30/11/2026 : une cellule « =… » venue d'une API ne devient pas une formule dans Excel
  var FR = document.documentElement.lang === 'fr', MAX = 100;
  function t(en, fr) { if (FR) return fr; var d = window.ES_I18N; return d && Object.prototype.hasOwnProperty.call(d, en) ? d[en] : en; }
  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function attendre(ms) { return new Promise(function (ok) { setTimeout(ok, ms); }); }
  var OCCUPE = /MAX_CONCURRENT|SERVICE_UNAVAILABLE|MS_UNAVAILABLE|TIMEOUT/;

  function lire(texte) {
    var vus = {}, liste = [];
    texte.split(/[\n,;\t]+/).forEach(function (x) {
      var n = x.toUpperCase().replace(/[^A-Z0-9]/g, '');
      if (n.length >= 4 && !vus[n]) { vus[n] = 1; liste.push(n); }
    });
    return liste;
  }
  function controler(n, essai) {
    return fetch('/api/vies?n=' + encodeURIComponent(n)).then(function (r) { return r.json(); }).then(function (d) {
      if (d.erreurVies && OCCUPE.test(d.erreurVies) && essai < 4) return attendre(1500 * (essai + 1)).then(function () { return controler(n, essai + 1); });
      return d;
    }).catch(function () { return { erreur: 'reseau' }; });
  }
  function statut(d) {
    if (d.erreur === 'format') return ['ko', t('Bad format (country code + number)', 'Format incorrect (code pays + numéro)')];
    if (d.erreur) return ['att', t('VIES did not answer', 'VIES n’a pas répondu')];
    if (d.erreurVies) return ['att', t('Not checked: ', 'Non vérifié : ') + d.erreurVies];
    return d.valide ? ['ok', t('Valid', 'Valide')] : ['ko', t('Invalid', 'Invalide')];
  }
  function adr(a) { return String(a || '').split(/\n/).map(function (x) { return x.trim().replace(/\s+,/g, ','); }).filter(Boolean).join(', '); }
  function csv(lignes) {
    var tete = ['vat_number', 'status', 'name', 'address', 'checked_at'];
    var corps = lignes.map(function (l) {
      return [l.n, l.s[1], l.d.nom || '', adr(l.d.adresse), l.d.date || ''].map(function (v) { return '"' + neutre(String(v)).replace(/"/g, '""') + '"'; }).join(',');
    });
    return [tete.join(',')].concat(corps).join('\r\n');
  }

  function init() {
    var boite = $('vat'), champ = $('vat-liste'), res = $('vat-res'), bouton = $('vat-go');
    if (!boite) return;
    boite.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var liste = lire(champ.value);
      if (!liste.length) { res.innerHTML = '<p class="erreur">' + t('Paste at least one VAT number.', 'Collez au moins un numéro de TVA.') + '</p>'; return; }
      var trop = liste.length > MAX; liste = liste.slice(0, MAX);
      bouton.disabled = true;
      var lignes = [], i = 0, fini = 0;
      function rendre() {
        var ok = lignes.filter(function (l) { return l.s[0] === 'ok'; }).length, ko = lignes.filter(function (l) { return l.s[0] === 'ko'; }).length;
        var h = '<div class="resultat"><p class="grand"><strong>' + fini + '</strong>/' + liste.length + t(' checked', ' contrôlés') + '</p>' +
          '<p class="quoi">' + ok + t(' valid · ', ' valides · ') + ko + t(' invalid · ', ' invalides · ') + (fini - ok - ko) + t(' not checked', ' non vérifiés') + '</p>' +
          (trop ? '<p class="petit">' + t('Only the first {n} numbers were checked.', 'Seuls les {n} premiers numéros ont été contrôlés.').replace('{n}', MAX) + '</p>' : '') +
          (fini === liste.length ? '<p><button type="button" class="copier" id="vat-csv">' + t('Download CSV', 'Télécharger le CSV') + '</button></p>' +
            '<p class="petit">' + t('A whole customer or supplier file, thousands of numbers in one run, on a schedule: ', 'Un fichier entier de clients ou de fournisseurs, des milliers de numéros en un passage, à date fixe : ') +
            '<a href="https://apify.com/euroscrape/vat-validator" rel="noopener">EU VAT Validator</a>' + t(' ($2 per 1,000 numbers).', ' (2 $ les 1 000 numéros).') + '</p>' : '') +
          '<table class="chiffres"><thead><tr><th>' + t('VAT number', 'Numéro de TVA') + '</th><th>' + t('Status', 'Statut') + '</th><th>' + t('Name and address (VIES)', 'Nom et adresse (VIES)') + '</th></tr></thead><tbody>' +
          lignes.map(function (l) {
            return '<tr><td><code>' + esc(l.n) + '</code></td><td><span class="pastille-etat' + (l.s[0] === 'ok' ? '' : ' ferme') + '">' + esc(l.s[1]) + '</span></td><td>' +
              esc(l.d.nom || '') + (l.d.adresse ? '<br><span class="petit">' + esc(adr(l.d.adresse)) + '</span>' : '') + '</td></tr>';
          }).join('') + '</tbody></table></div>';
        res.innerHTML = h;
        var b = $('vat-csv');
        if (b) b.addEventListener('click', function () {
          var a = document.createElement('a');
          a.href = URL.createObjectURL(new Blob(['﻿' + csv(lignes)], { type: 'text/csv;charset=utf-8' }));
          a.download = t('vat-check', 'controle-tva') + '-' + new Date().toISOString().slice(0, 10) + '.csv';
          document.body.appendChild(a); a.click(); a.remove();
        });
      }
      function suivant() {
        if (i >= liste.length) return Promise.resolve();
        var k = i++, n = liste[k];
        return controler(n, 0).then(function (d) { lignes[k] = { n: n, d: d, s: statut(d) }; fini++; rendre(); return attendre(250); }).then(suivant);
      }
      rendre();
      Promise.all([suivant(), suivant()]).then(function () { bouton.disabled = false; lignes = lignes.filter(Boolean); rendre(); });
    });
  }
  init();
})();
