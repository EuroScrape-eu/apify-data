/* EuroScrape : bornes de recharge d'une commune (/tools/ev-charging-stations-france, /fr/outils/bornes-recharge), 27/11/2026.
   Le navigateur lit directement le fichier consolidé IRVE de data.gouv.fr par son API tabulaire : rien ne passe par nous. */
(function () {
  'use strict';
  function neutre(s) { return /^[=+@\t\r]/.test(s) || /^-(?!\d+([.,]\d+)?$)/.test(s) ? "'" + s : s; }  // 30/11/2026 : une cellule « =… » venue d'une API ne devient pas une formule dans Excel
  var FR = document.documentElement.lang === 'fr', MAX_PDC = 1000;
  var BASE = 'https://tabular-api.data.gouv.fr/api/resources/eb76d20a-8501-400e-b336-d85724de5435/data/';
  function t(en, fr) { return FR ? fr : en; }
  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function attendre(ms) { return new Promise(function (ok) { setTimeout(ok, ms); }); }

  function page(url, essai) {
    return fetch(url).then(function (r) {
      if ((r.status === 429 || r.status >= 500) && essai < 3) return attendre(1500 * (essai + 1)).then(function () { return page(url, essai + 1); });
      if (!r.ok) throw new Error('http ' + r.status);
      return r.json();
    });
  }
  function tout(filtre, kw) {
    var lignes = [], url = BASE + '?page_size=100&' + filtre + (kw ? '&puissance_nominale__greater=' + (kw - 0.01) : '');
    function suite(u) {
      return page(u, 0).then(function (d) {
        lignes = lignes.concat(d.data || []);
        var n = d.links && d.links.next;
        if (n && lignes.length < MAX_PDC) return suite(n);
        return { lignes: lignes, total: (d.meta && d.meta.total) || lignes.length };
      });
    }
    return suite(url);
  }

  function requetes(saisie) {
    var s = saisie.trim();
    if (/^\d{5}$/.test(s) || /^2[AB]\d{3}$/i.test(s)) {
      s = s.toUpperCase();
      return ['code_insee_commune__exact=' + s, 'consolidated_code_postal__exact=' + s, 'adresse_station__contains=' + encodeURIComponent(s)];
    }
    return ['consolidated_commune__exact=' + encodeURIComponent(s)];
  }

  function regrouper(lignes) {
    var st = {}, ordre = [];
    lignes.forEach(function (l) {
      var cle = l.id_station_itinerance || l.nom_station + '|' + l.adresse_station;
      var s = st[cle];
      if (!s) {
        s = st[cle] = { id: l.id_station_itinerance || '', nom: l.nom_station || '', adresse: l.adresse_station || '', commune: l.consolidated_commune || '',
          operateur: l.nom_operateur || l.nom_enseigne || '', amenageur: l.nom_amenageur || '', pdc: {}, kw: 0, prises: {}, gratuit: l.gratuit, cb: l.paiement_cb,
          horaires: l.horaires || '', pmr: l.accessibilite_pmr || '', tarif: l.tarification || '', mise: l.date_mise_en_service || '', maj: l.date_maj || '',
          lat: l.consolidated_latitude, lon: l.consolidated_longitude, implantation: l.implantation_station || '' };
        ordre.push(cle);
      }
      s.pdc[l.id_pdc_itinerance || l.__id] = 1;
      var p = Number(l.puissance_nominale) || 0; if (p > s.kw) s.kw = p;
      if (l.prise_type_combo_ccs) s.prises.CCS = 1; if (l.prise_type_2) s.prises['Type 2'] = 1;
      if (l.prise_type_chademo) s.prises.CHAdeMO = 1; if (l.prise_type_ef) s.prises['E/F'] = 1; if (l.prise_type_autre) s.prises[t('other', 'autre')] = 1;
      if (l.date_mise_en_service && (!s.mise || l.date_mise_en_service < s.mise)) s.mise = l.date_mise_en_service;
      if (l.date_maj && l.date_maj > s.maj) s.maj = l.date_maj;
    });
    return ordre.map(function (k) { var s = st[k]; s.n = Object.keys(s.pdc).length; s.prisesTxt = Object.keys(s.prises).join(', '); return s; })
      .sort(function (a, b) { return b.kw - a.kw || b.n - a.n; });
  }

  function csv(stations) {
    var tete = ['station_id', 'name', 'address', 'city', 'operator', 'owner', 'charging_points', 'max_power_kw', 'plugs', 'free', 'card_payment', 'opening_hours', 'accessibility', 'pricing', 'commissioned', 'updated', 'latitude', 'longitude'];
    return [tete.join(',')].concat(stations.map(function (s) {
      return [s.id, s.nom, s.adresse, s.commune, s.operateur, s.amenageur, s.n, s.kw, s.prisesTxt, s.gratuit, s.cb, s.horaires, s.pmr, s.tarif, s.mise, s.maj, s.lat, s.lon]
        .map(function (v) { return '"' + neutre(String(v == null ? '' : v)).replace(/"/g, '""') + '"'; }).join(',');
    })).join('\r\n');
  }

  function init() {
    var boite = $('irve'), champ = $('irve-ou'), kw = $('irve-kw'), res = $('irve-res'), bouton = $('irve-go');
    if (!boite) return;
    boite.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var saisie = champ.value.trim();
      if (saisie.length < 2) { res.innerHTML = '<p class="erreur">' + t('Type a city name, a postcode or an INSEE code.', 'Tapez un nom de commune, un code postal ou un code INSEE.') + '</p>'; return; }
      var mini = Number(kw.value) || 0;
      bouton.disabled = true;
      res.innerHTML = '<p class="petit">' + t('Reading the national file…', 'Lecture du fichier national…') + '</p>';
      var qs = requetes(saisie), vus = {}, lignes = [], coupe = false;
      var chaine = Promise.resolve();
      qs.forEach(function (q) {
        chaine = chaine.then(function () {
          return tout(q, mini).then(function (r) {
            if (r.total > r.lignes.length) coupe = true;
            r.lignes.forEach(function (l) { if (!vus[l.__id]) { vus[l.__id] = 1; lignes.push(l); } });
          });
        });
      });
      chaine.then(function () {
        if (!lignes.length && !/^\d/.test(saisie)) {
          return tout('consolidated_commune__contains=' + encodeURIComponent(saisie), mini).then(function (r) { coupe = r.total > r.lignes.length; lignes = r.lignes; });
        }
      }).then(function () {
        var stations = regrouper(lignes);
        if (!stations.length) {
          res.innerHTML = '<p class="erreur">' + t('No charging point found for “', 'Aucun point de charge trouvé pour « ') + esc(saisie) + t('”. Try the city name as written on the map, or a lower minimum power.', ' ». Essayez le nom de la commune tel qu’il s’écrit sur la carte, ou une puissance minimale plus basse.') + '</p>';
          return;
        }
        var pdc = stations.reduce(function (a, s) { return a + s.n; }, 0), rapides = stations.filter(function (s) { return s.kw >= 50; }).length;
        var h = '<div class="resultat"><p class="grand"><strong>' + stations.length + '</strong> ' + t('stations', 'stations') + ' · <strong>' + pdc + '</strong> ' + t('charging points', 'points de charge') + '</p>' +
          '<p class="quoi">' + rapides + (rapides > 1 ? t(' stations at 50 kW or more', ' stations à 50 kW ou plus') : t(' station at 50 kW or more', ' station à 50 kW ou plus')) + (mini ? t(' · filter: ', ' · filtre : ') + mini + ' kW ' + t('minimum', 'minimum') : '') + '</p>' +
          (coupe ? '<p class="petit">' + t('Only the first ' + MAX_PDC + ' charging points were read: narrow the search or use the robot below for the full list.', 'Seuls les ' + MAX_PDC + ' premiers points de charge ont été lus : affinez la recherche ou utilisez le robot ci-dessous pour la liste complète.') + '</p>' : '') +
          '<p><button type="button" class="copier" id="irve-csv">' + t('Download CSV', 'Télécharger le CSV') + '</button></p>' +
          '<p class="petit">' + t('A whole department, every plug and every day, reporting only new stations: ', 'Un département entier, toutes les prises, chaque jour, avec seulement les nouvelles stations : ') +
          '<a href="https://apify.com/euroscrape/irve-charging-stations" rel="noopener">IRVE Charging Stations</a>' + t(' ($0.003 per row, first 10 of each run free).', ' (0,003 $ la ligne, 10 premières gratuites à chaque lancement).') + '</p>' +
          '<table class="chiffres"><thead><tr><th>' + t('Station', 'Station') + '</th><th>' + t('Power', 'Puissance') + '</th><th>' + t('Points', 'Points') + '</th><th>' + t('Plugs', 'Prises') + '</th></tr></thead><tbody>' +
          stations.slice(0, 150).map(function (s) {
            var carte = s.lat && s.lon ? ' <a class="petit" href="https://www.openstreetmap.org/?mlat=' + esc(s.lat) + '&mlon=' + esc(s.lon) + '#map=18/' + esc(s.lat) + '/' + esc(s.lon) + '" rel="noopener">' + t('map', 'carte') + '</a>' : '';
            return '<tr><td><strong>' + esc(s.nom) + '</strong><br><span class="petit">' + esc(s.adresse) + ' · ' + esc(s.operateur) + (s.gratuit === true ? ' · ' + t('free', 'gratuit') : '') + '</span>' + carte + '</td>' +
              '<td>' + (s.kw ? esc(s.kw) + ' kW' : '?') + '</td><td>' + s.n + '</td><td>' + esc(s.prisesTxt) + '</td></tr>';
          }).join('') + '</tbody></table>' +
          (stations.length > 150 ? '<p class="petit">' + t('Table shows the 150 most powerful stations; the CSV has all ', 'Le tableau montre les 150 stations les plus puissantes ; le CSV les contient toutes (') + stations.length + t('.', ').') + '</p>' : '') + '</div>';
        res.innerHTML = h;
        $('irve-csv').addEventListener('click', function () {
          var a = document.createElement('a');
          a.href = URL.createObjectURL(new Blob(['﻿' + csv(stations)], { type: 'text/csv;charset=utf-8' }));
          a.download = t('ev-charging-stations', 'bornes-recharge') + '-' + saisie.replace(/[^a-z0-9]+/gi, '-').toLowerCase() + '.csv';
          document.body.appendChild(a); a.click(); a.remove();
        });
      }).catch(function () {
        res.innerHTML = '<p class="erreur">' + t('The data.gouv.fr service did not answer. Try again in a minute.', 'Le service de data.gouv.fr n’a pas répondu. Réessayez dans une minute.') + '</p>';
      }).then(function () { bouton.disabled = false; });
    });
  }
  init();
})();
