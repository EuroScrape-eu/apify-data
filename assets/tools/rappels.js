/* EuroScrape : contrôle d'une liste de codes-barres (GTIN) ou de marques dans RappelConso (/tools/product-recall-check,
   /fr/outils/verifier-rappels-produits), 26/11/2026. Tout se passe dans le navigateur, directement auprès de l'API ouverte
   de la DGCCRF (data.economie.gouv.fr, jeu rappelconso-v2-gtin-espaces) : rien ne passe par nous, rien n'est enregistré. */
(function () {
  'use strict';
  function neutre(s) { return /^[=+@\t\r]/.test(s) || /^-(?!\d+([.,]\d+)?$)/.test(s) ? "'" + s : s; }  // 30/11/2026 : une cellule « =… » venue d'une API ne devient pas une formule dans Excel
  var FR = document.documentElement.lang === 'fr', MAX = 50;
  var BASE = 'https://data.economie.gouv.fr/api/explore/v2.1/catalog/datasets/rappelconso-v2-gtin-espaces/records';
  function t(en, fr) { return FR ? fr : en; }
  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function sur(u) { u = String(u == null ? '' : u).trim(); return /^(https?:\/\/|\/(?!\/))/i.test(u) ? u : '#'; }  // 30/11/2026 : seuls les liens http(s) ou internes (pas de « javascript: » venu d'une API)
  function attendre(ms) { return new Promise(function (ok) { setTimeout(ok, ms); }); }
  function q(s) { return '"' + String(s).replace(/["\\]/g, ' ') + '"'; }

  function lire(texte) {
    var vus = {}, liste = [];
    texte.split(/[\n;\t]+/).forEach(function (x) {
      x = x.trim(); if (!x) return;
      var chiffres = x.replace(/[\s.\-]/g, ''), gtin = /^\d{8,14}$/.test(chiffres);
      var cle = gtin ? chiffres : x.toLowerCase();
      if (vus[cle]) return; vus[cle] = 1;
      liste.push({ saisie: gtin ? chiffres : x, gtin: gtin });
    });
    return liste;
  }

  function chercher(item, essai) {
    var where = item.gtin ? 'search(identification_produits, ' + q(item.saisie) + ')'
                          : '(search(marque_produit, ' + q(item.saisie) + ') or search(libelle, ' + q(item.saisie) + '))';
    var url = BASE + '?select=' + encodeURIComponent('numero_fiche,date_publication,marque_produit,libelle,motif_rappel,lien_vers_la_fiche_rappel') +
      '&order_by=' + encodeURIComponent('date_publication desc') + '&limit=1&where=' + encodeURIComponent(where);
    return fetch(url).then(function (r) {
      if (r.status === 429 && essai < 4) return attendre(1500 * (essai + 1)).then(function () { return chercher(item, essai + 1); });
      return r.json();
    }).then(function (d) {
      if (!d || typeof d.total_count !== 'number') return { erreur: true };
      var x = (d.results || [])[0] || {};
      return { n: d.total_count, date: (x.date_publication || '').slice(0, 10), marque: x.marque_produit || '', titre: x.libelle || '', motif: x.motif_rappel || '', url: x.lien_vers_la_fiche_rappel || '' };
    }).catch(function () { return { erreur: true }; });
  }

  function csv(lignes) {
    var tete = ['input', 'type', 'recalls_found', 'latest_date', 'brand', 'product', 'reason', 'url'];
    return [tete.join(',')].concat(lignes.map(function (l) {
      var r = l.r || {};
      return [l.saisie, l.gtin ? 'barcode' : 'brand_or_keyword', r.erreur ? 'not checked' : r.n, r.date || '', r.marque || '', r.titre || '', r.motif || '', r.url || '']
        .map(function (v) { return '"' + neutre(String(v == null ? '' : v)).replace(/"/g, '""') + '"'; }).join(',');
    })).join('\r\n');
  }

  function init() {
    var boite = $('rap'), champ = $('rap-liste'), res = $('rap-res'), bouton = $('rap-go');
    if (!boite) return;
    boite.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var liste = lire(champ.value);
      if (!liste.length) { res.innerHTML = '<p class="erreur">' + t('Paste at least one barcode (8 to 14 digits) or brand.', 'Collez au moins un code-barres (8 à 14 chiffres) ou une marque.') + '</p>'; return; }
      var trop = liste.length > MAX; liste = liste.slice(0, MAX);
      bouton.disabled = true;
      var lignes = liste.map(function (x) { return { saisie: x.saisie, gtin: x.gtin, r: null }; }), fini = 0;
      function rendre() {
        var trouves = lignes.filter(function (l) { return l.r && !l.r.erreur && l.r.n > 0; }).length;
        var h = '<div class="resultat"><p class="grand"><strong>' + fini + '</strong>/' + lignes.length + t(' checked', ' contrôlés') + '</p>' +
          '<p class="quoi">' + trouves + t(trouves === 1 ? ' entry with at least one recall' : ' entries with at least one recall', trouves > 1 ? ' entrées avec au moins un rappel' : ' entrée avec au moins un rappel') + '</p>' +
          (trop ? '<p class="petit">' + t('Only the first ' + MAX + ' entries were checked.', 'Seules les ' + MAX + ' premières entrées ont été contrôlées.') + '</p>' : '') +
          (fini === lignes.length ? '<p><button type="button" class="copier" id="rap-csv">' + t('Download CSV', 'Télécharger le CSV') + '</button></p>' +
            '<p class="petit">' + t('The same check for a whole catalogue, every day, reporting only new recalls: ', 'Le même contrôle pour tout un catalogue, chaque jour, avec seulement les nouveaux rappels : ') +
            '<a href="https://apify.com/euroscrape/rappelconso-scraper" rel="noopener">RappelConso Scraper</a>' + t(' ($0.003 per recall, first 10 of each run free).', ' (0,003 $ le rappel, 10 premiers gratuits à chaque lancement).') + '</p>' : '') +
          '<table class="chiffres"><thead><tr><th>' + t('Entry', 'Saisie') + '</th><th>' + t('Recalls', 'Rappels') + '</th><th>' + t('Latest recall', 'Dernier rappel') + '</th></tr></thead><tbody>' +
          lignes.map(function (l) {
            var r = l.r;
            var n = !r ? '…' : r.erreur ? t('Not checked', 'Non vérifié') : r.n > 0 ? '<span class="pastille-etat ferme">' + r.n + '</span>' : '<span class="pastille-etat">' + t('None on record', 'Aucun publié') + '</span>';
            var der = !r || r.erreur || !r.n ? '' : esc(r.marque) + (r.titre ? ' · ' + esc(r.titre) : '') + '<br><span class="petit">' + esc(r.date) + ' · ' + esc(r.motif) + '</span>' +
              (r.url ? ' <a class="petit" href="' + esc(sur(r.url)) + '" rel="noopener">' + t('official notice', 'fiche officielle') + '</a>' : '');
            return '<tr><td><code>' + esc(l.saisie) + '</code><br><span class="petit">' + (l.gtin ? t('barcode', 'code-barres') : t('brand or keyword', 'marque ou mot-clé')) + '</span></td><td>' + n + '</td><td>' + der + '</td></tr>';
          }).join('') + '</tbody></table></div>';
        res.innerHTML = h;
        var b = $('rap-csv');
        if (b) b.addEventListener('click', function () {
          var a = document.createElement('a');
          a.href = URL.createObjectURL(new Blob(['﻿' + csv(lignes)], { type: 'text/csv;charset=utf-8' }));
          a.download = t('product-recall-check', 'verification-rappels') + '-' + new Date().toISOString().slice(0, 10) + '.csv';
          document.body.appendChild(a); a.click(); a.remove();
        });
      }
      rendre();
      var i = 0;
      function suivant() {
        if (i >= lignes.length) return Promise.resolve();
        var l = lignes[i++];
        return chercher(l, 0).then(function (r) { l.r = r; fini++; rendre(); return attendre(250); }).then(suivant);
      }
      suivant().then(function () { bouton.disabled = false; rendre(); });
    });
  }
  init();
})();
