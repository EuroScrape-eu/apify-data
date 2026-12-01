/* EuroScrape : hôtels, campings et résidences classés d'une commune (/tools/classified-hotels-france, /fr/outils/hotels-campings-classes),
   27/11/2026. Le navigateur lit la liste d'Atout France par l'API tabulaire de data.gouv.fr : rien ne passe par nous. */
(function () {
  'use strict';
  function neutre(s) { return /^[=+@\t\r]/.test(s) || /^-(?!\d+([.,]\d+)?$)/.test(s) ? "'" + s : s; }  // 30/11/2026 : une cellule « =… » venue d'une API ne devient pas une formule dans Excel
  var FR = document.documentElement.lang === 'fr', MAX = 2000;
  var BASE = 'https://tabular-api.data.gouv.fr/api/resources/3ce290bf-07ec-4d63-b12b-d0496193a535/data/';
  function t(en, fr) { return FR ? fr : en; }
  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function sur(u) { u = String(u == null ? '' : u).trim(); return /^(https?:\/\/|\/(?!\/))/i.test(u) ? u : '#'; }  // 30/11/2026 : seuls les liens http(s) ou internes (pas de « javascript: » venu d'une API)
  function attendre(ms) { return new Promise(function (ok) { setTimeout(ok, ms); }); }
  function v(x) { return x == null || x === '-' ? '' : x; }
  function etoiles(c) { var m = /^(\d)/.exec(String(c || '')); return m ? Number(m[1]) : 0; }

  function page(url, essai) {
    return fetch(url).then(function (r) {
      if ((r.status === 429 || r.status >= 500) && essai < 3) return attendre(1500 * (essai + 1)).then(function () { return page(url, essai + 1); });
      if (!r.ok) throw new Error('http ' + r.status);
      return r.json();
    });
  }
  function tout(filtres) {
    var lignes = [], url = BASE + '?page_size=100&' + filtres.join('&');
    function suite(u) {
      return page(u, 0).then(function (d) {
        lignes = lignes.concat(d.data || []);
        if (d.links && d.links.next && lignes.length < MAX) return suite(d.links.next);
        return { lignes: lignes, total: (d.meta && d.meta.total) || lignes.length };
      });
    }
    return suite(url);
  }
  function csv(l) {
    var tete = ['name', 'type', 'rating', 'category', 'classified_on', 'address', 'postcode', 'city', 'website', 'capacity', 'rooms', 'pitches', 'units', 'stay_type', 'extended'];
    return [tete.join(',')].concat(l.map(function (x) {
      return [x['NOM COMMERCIAL'], x['TYPOLOGIE ÉTABLISSEMENT'], v(x.CLASSEMENT), v(x['CATÉGORIE']), x['DATE DE CLASSEMENT'], x.ADRESSE, x['CODE POSTAL'], x.COMMUNE, v(x['SITE INTERNET']),
        v(x["CAPACITÉ D'ACCUEIL (PERSONNES)"]), v(x['NOMBRE DE CHAMBRES']), v(x["NOMBRE D'EMPLACEMENTS"]), v(x["NOMBRE D'UNITES D'HABITATION (résidences de tourisme)"]) || v(x['NOMBRE DE LOGEMENTS (villages de vacances)']), v(x['TYPE DE SÉJOUR']), x['classement prorogé']]
        .map(function (c) { return '"' + neutre(String(c == null ? '' : c)).replace(/"/g, '""') + '"'; }).join(',');
    })).join('\r\n');
  }

  function init() {
    var boite = $('heb'), res = $('heb-res'), bouton = $('heb-go');
    if (!boite) return;
    boite.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var ou = $('heb-ou').value.trim(), type = $('heb-type').value, mini = Number($('heb-min').value) || 0;
      if (ou.length < 2) { res.innerHTML = '<p class="erreur">' + t('Type a city name or a postcode.', 'Tapez un nom de commune ou un code postal.') + '</p>'; return; }
      var f = type ? ['TYPOLOGIE%20%C3%89TABLISSEMENT__exact=' + encodeURIComponent(type)] : [];
      var cp = /^\d{5}$/.test(ou), nom = ou.toUpperCase().replace(/\s+/g, ' ');
      var essais = cp ? [f.concat('CODE%20POSTAL__exact=' + ou)] : [f.concat('COMMUNE__contains=' + encodeURIComponent(ou))];
      bouton.disabled = true;
      res.innerHTML = '<p class="petit">' + t('Reading the Atout France list…', 'Lecture de la liste d’Atout France…') + '</p>';
      var coupe = false;
      function essayer(k) {
        return tout(essais[k]).then(function (r) {
          if (!r.lignes.length && k + 1 < essais.length) return essayer(k + 1);
          coupe = r.total > r.lignes.length; return r.lignes;
        });
      }
      essayer(0).then(function (lignes) {
        if (!cp) {
          var memes = lignes.filter(function (x) { var c = String(x.COMMUNE || '').toUpperCase(); return c === nom || (c.indexOf(nom + ' ') === 0 && /ARRONDISSEMENT/.test(c)); });
          if (memes.length) lignes = memes;
        }
        lignes = lignes.filter(function (x) { return !mini || etoiles(x.CLASSEMENT) >= mini; })
          .sort(function (a, b) { return etoiles(b.CLASSEMENT) - etoiles(a.CLASSEMENT) || (Number(v(b["CAPACITÉ D'ACCUEIL (PERSONNES)"])) || 0) - (Number(v(a["CAPACITÉ D'ACCUEIL (PERSONNES)"])) || 0); });
        if (!lignes.length) {
          res.innerHTML = '<p class="erreur">' + t('No classified establishment found for “', 'Aucun établissement classé trouvé pour « ') + esc(ou) + t('”. Try the postcode, or another type or rating.', ' ». Essayez le code postal, ou un autre type ou classement.') + '</p>';
          return;
        }
        var par = {}, lits = 0;
        lignes.forEach(function (x) { par[x['TYPOLOGIE ÉTABLISSEMENT']] = (par[x['TYPOLOGIE ÉTABLISSEMENT']] || 0) + 1; lits += Number(v(x["CAPACITÉ D'ACCUEIL (PERSONNES)"])) || 0; });
        var sites = lignes.filter(function (x) { return v(x['SITE INTERNET']); }).length;
        var h = '<div class="resultat"><p class="grand"><strong>' + lignes.length + '</strong> ' + (lignes.length > 1 ? t('classified establishments', 'établissements classés') : t('classified establishment', 'établissement classé')) + '</p>' +
          '<p class="quoi">' + Object.keys(par).map(function (k) { return esc(k.toLowerCase()) + ' : ' + par[k]; }).join(' · ') + '</p>' +
          '<p class="petit">' + t('Capacity: ', 'Capacité : ') + lits.toLocaleString(FR ? 'fr-FR' : 'en-GB') + t(' guests · ', ' personnes · ') + sites + t(' with a website', ' avec un site web') + '</p>' +
          (coupe ? '<p class="petit">' + t('Only the first ' + MAX + ' rows were read.', 'Seules les ' + MAX + ' premières lignes ont été lues.') + '</p>' : '') +
          '<p><button type="button" class="copier" id="heb-csv">' + t('Download CSV', 'Télécharger le CSV') + '</button></p>' +
          '<p class="petit">' + (boite.getAttribute('data-robot') ? t('Every département at once, with only the new classifications: ', 'Tous les départements d’un coup, avec les seuls nouveaux classements : ') +
          '<a href="https://apify.com/euroscrape/france-classified-accommodation" rel="noopener">France Classified Accommodation</a>. ' : '') + t('Hotel prices for these hotels, official site against booking sites: ', 'Les prix de ces hôtels, site officiel contre sites de réservation : ') +
          '<a href="https://apify.com/euroscrape/google-hotels-prices" rel="noopener">Google Hotels Prices</a>.</p>' +
          '<table class="chiffres"><thead><tr><th>' + t('Establishment', 'Établissement') + '</th><th>' + t('Rating', 'Classement') + '</th><th>' + t('Capacity', 'Capacité') + '</th></tr></thead><tbody>' +
          lignes.slice(0, 200).map(function (x) {
            var s = v(x['SITE INTERNET']), url = s ? (/^https?:\/\//i.test(s) ? s : 'https://' + s) : '';
            var cap = v(x["CAPACITÉ D'ACCUEIL (PERSONNES)"]), ch = v(x['NOMBRE DE CHAMBRES']), em = v(x["NOMBRE D'EMPLACEMENTS"]);
            return '<tr><td><strong>' + esc(x['NOM COMMERCIAL']) + '</strong><br><span class="petit">' + esc(String(x['TYPOLOGIE ÉTABLISSEMENT']).toLowerCase()) + ' · ' + esc(x.ADRESSE) + ', ' + esc(x['CODE POSTAL']) + ' ' + esc(x.COMMUNE) + '</span>' +
              (url ? ' <a class="petit" href="' + esc(sur(url)) + '" rel="noopener nofollow">' + t('website', 'site') + '</a>' : '') + '</td>' +
              '<td>' + esc(v(x.CLASSEMENT) || v(x['CATÉGORIE'])) + '<br><span class="petit">' + esc(x['DATE DE CLASSEMENT']) + '</span></td>' +
              '<td>' + (cap ? esc(cap) + t(' guests', ' pers.') : '') + (ch ? '<br><span class="petit">' + esc(ch) + t(' rooms', ' chambres') + '</span>' : '') + (em ? '<br><span class="petit">' + esc(em) + t(' pitches', ' emplacements') + '</span>' : '') + '</td></tr>';
          }).join('') + '</tbody></table>' +
          (lignes.length > 200 ? '<p class="petit">' + t('The table shows 200; the CSV has all ' + lignes.length + '.', 'Le tableau en montre 200 ; le CSV les contient tous (' + lignes.length + ').') + '</p>' : '') + '</div>';
        res.innerHTML = h;
        $('heb-csv').addEventListener('click', function () {
          var a = document.createElement('a');
          a.href = URL.createObjectURL(new Blob(['﻿' + csv(lignes)], { type: 'text/csv;charset=utf-8' }));
          a.download = t('classified-accommodation-', 'hebergements-classes-') + ou.replace(/[^a-z0-9]+/gi, '-').toLowerCase() + '.csv';
          document.body.appendChild(a); a.click(); a.remove();
        });
      }).catch(function () {
        res.innerHTML = '<p class="erreur">' + t('The data.gouv.fr service did not answer. Try again in a minute.', 'Le service de data.gouv.fr n’a pas répondu. Réessayez dans une minute.') + '</p>';
      }).then(function () { bouton.disabled = false; });
    });
  }
  init();
})();
