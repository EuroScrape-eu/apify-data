/* EuroScrape : installations classées (ICPE) d'une commune ou d'un département (/tools/icpe-industrial-sites-france,
   /fr/outils/installations-classees-icpe), 28/11/2026. Le navigateur lit l'API Géorisques (ministère de la Transition écologique,
   Licence Ouverte) et geo.api.gouv.fr pour trouver le code de la commune : rien ne passe par nous. Un exploitant individuel
   (M., Mme…) n'est pas nommé. */
(function () {
  'use strict';
  function neutre(s) { return /^[=+@\t\r]/.test(s) || /^-(?!\d+([.,]\d+)?$)/.test(s) ? "'" + s : s; }  // 30/11/2026 : une cellule « =… » venue d'une API ne devient pas une formule dans Excel
  var FR = document.documentElement.lang === 'fr', PAGE = 500, MAX = 5000;   // la source coupe les réponses au-delà de ~500 lignes
  var API = 'https://georisques.gouv.fr/api/v1/installations_classees';
  var GEO = 'https://geo.api.gouv.fr/communes?fields=code,nom,codeDepartement,population&boost=population&limit=5&nom=';
  var FICHE = 'https://www.georisques.gouv.fr/risques/installations/donnees/details/';
  function t(en, fr) { return FR ? fr : en; }
  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function sur(u) { u = String(u == null ? '' : u).trim(); return /^(https?:\/\/|\/(?!\/))/i.test(u) ? u : '#'; }  // 30/11/2026 : seuls les liens http(s) ou internes (pas de « javascript: » venu d'une API)
  function attendre(ms) { return new Promise(function (ok) { setTimeout(ok, ms); }); }
  function txt(v) { var s = String(v == null ? '' : v).replace(/\s+/g, ' ').trim(); return s; }
  function personne(nom) { return /^(M\.|MME\b|MLLE\b|MR\b|MONSIEUR\b|MADAME\b|MADEMOISELLE\b|M\s|MME\s)/i.test(txt(nom)); }
  function nomAffiche(nom) { return personne(nom) ? t('Individual operator (name withheld)', 'Exploitant individuel (nom retiré)') : txt(nom) || t('(no name)', '(sans nom)'); }

  function lire(url, essai) {
    return fetch(url, { headers: { accept: 'application/json' } }).then(function (r) {
      if ((r.status === 429 || r.status >= 500) && essai < 3) return attendre(1500 * (essai + 1)).then(function () { return lire(url, essai + 1); });
      if (!r.ok) throw new Error('http ' + r.status);
      return r.json();
    });
  }
  function tout(zone) {
    var lignes = [], total = 0;
    function suite(page) {
      var p = new URLSearchParams(zone); p.set('page', String(page)); p.set('page_size', String(PAGE));
      return lire(API + '?' + p.toString(), 0).then(function (d) {
        var items = d.data || []; total = Number(d.results) || total;
        lignes = lignes.concat(items);
        if (items.length === PAGE && lignes.length < total && lignes.length < MAX) return suite(page + 1);
        return { lignes: lignes, total: total, coupe: lignes.length < total };
      });
    }
    return suite(1);
  }
  function rapports(r) {
    return (r.inspections || []).filter(function (i) { var f = i.fichierInspection; return f && /publiable/i.test(f.typeFichier || '') && /^https:\/\/(www\.)?georisques\.gouv\.fr\//.test(f.urlFichier || ''); })
      .map(function (i) { return { date: txt(i.dateInspection), url: i.fichierInspection.urlFichier }; })
      .sort(function (a, b) { return b.date.localeCompare(a.date); });
  }
  function propre(r) {
    var rap = rapports(r), insp = (r.inspections || []).map(function (i) { return txt(i.dateInspection); }).filter(Boolean).sort().reverse();
    return {
      aiot: txt(r.codeAIOT), nom: nomAffiche(r.raisonSociale), brut: txt(r.raisonSociale), siret: personne(r.raisonSociale) ? '' : (/^\d{14}$/.test(String(r.siret || '')) ? String(r.siret) : ''),
      adresse: [r.adresse1, r.adresse2, r.adresse3].map(txt).filter(Boolean).join(', '), cp: txt(r.codePostal), ville: txt(r.commune), insee: txt(r.codeInsee), naf: txt(r.codeNaf),
      regime: txt(r.regime), seveso: txt(r.statutSeveso), ied: r.ied === true, priorite: r.prioriteNationale === true,
      eolienne: r.eolienne === true, carriere: r.carriere === true, elevage: r.bovins === true || r.porcs === true || r.volailles === true, industrie: r.industrie === true,
      etat: txt(r.etatActivite), service: txt(r.serviceAIOT), lat: r.latitude, lon: r.longitude,
      inspections: insp.length, derniere: insp[0] || '', rapport: rap[0] || null, rubriques: (r.rubriques || []).map(function (x) { return txt(x.numeroRubrique); }).filter(Boolean)
    };
  }
  function csv(l) {
    var tete = ['aiot_code', 'operator', 'siret', 'address', 'postcode', 'city', 'insee_code', 'naf', 'regime', 'seveso', 'ied', 'national_priority', 'wind', 'quarry', 'livestock', 'industry', 'activity_status', 'inspection_service', 'inspections', 'last_inspection', 'last_report_url', 'rubrics', 'latitude', 'longitude', 'georisques_url'];
    return [tete.join(',')].concat(l.map(function (x) {
      return [x.aiot, x.nom, x.siret, x.adresse, x.cp, x.ville, x.insee, x.naf, x.regime, x.seveso, x.ied ? 'yes' : 'no', x.priorite ? 'yes' : 'no', x.eolienne ? 'yes' : 'no', x.carriere ? 'yes' : 'no', x.elevage ? 'yes' : 'no', x.industrie ? 'yes' : 'no',
        x.etat, x.service, x.inspections, x.derniere, x.rapport ? x.rapport.url : '', x.rubriques.join(' | '), x.lat, x.lon, x.aiot ? FICHE + x.aiot : '']
        .map(function (c) { return '"' + neutre(String(c == null ? '' : c)).replace(/"/g, '""') + '"'; }).join(',');
    })).join('\r\n');
  }

  // Lieu tapé → zone de l'API : numéro de département, code INSEE, ou nom de commune (geo.api.gouv.fr).
  function zoneDe(ou) {
    var x = ou.toUpperCase().replace(/\s+/g, ' ').trim();
    if (/^\d$/.test(x)) x = '0' + x;
    if (/^(0[1-9]|[1-8]\d|9[0-5]|2[AB]|97[1-6])$/.test(x)) return Promise.resolve({ zone: { departement: x }, lieu: t('département ', 'département ') + x });
    if (/^(\d{5}|2[AB]\d{3})$/.test(x)) return Promise.resolve({ zone: { code_insee: x }, lieu: t('INSEE code ', 'code INSEE ') + x });
    return lire(GEO + encodeURIComponent(ou), 0).then(function (l) {
      if (!l.length) throw new Error('commune inconnue');
      var c = l[0];
      return { zone: { code_insee: c.code }, lieu: c.nom + ' (' + c.codeDepartement + ')', autres: l.slice(1).map(function (y) { return y.nom + ' (' + y.codeDepartement + ')'; }) };
    });
  }

  function init() {
    var boite = $('icpe'), res = $('icpe-res'), bouton = $('icpe-go');
    if (!boite) return;
    var prm = new URLSearchParams(location.search);
    if (prm.get('ou')) $('icpe-ou').value = prm.get('ou');
    if (prm.get('regime')) $('icpe-regime').value = prm.get('regime');
    if (prm.get('type')) $('icpe-type').value = prm.get('type');
    boite.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var ou = $('icpe-ou').value.trim(), regime = $('icpe-regime').value, type = $('icpe-type').value, actifs = $('icpe-actifs').checked;
      if (ou.length < 2) { res.innerHTML = '<p class="erreur">' + t('Type a city name, an INSEE code or a département number.', 'Tapez un nom de commune, un code INSEE ou un numéro de département.') + '</p>'; return; }
      bouton.disabled = true;
      res.innerHTML = '<p class="petit">' + t('Reading Géorisques…', 'Lecture de Géorisques…') + '</p>';
      var lieu = '', autres = [];
      zoneDe(ou).then(function (z) {
        lieu = z.lieu; autres = z.autres || [];
        return tout(z.zone);
      }).then(function (r) {
        var lignes = r.lignes.map(propre);
        if (regime) lignes = lignes.filter(function (x) { return x.regime === regime; });
        if (type === 'seveso') lignes = lignes.filter(function (x) { return /seuil/i.test(x.seveso); });
        else if (type === 'eolienne') lignes = lignes.filter(function (x) { return x.eolienne; });
        else if (type === 'carriere') lignes = lignes.filter(function (x) { return x.carriere; });
        else if (type === 'elevage') lignes = lignes.filter(function (x) { return x.elevage; });
        else if (type === 'industrie') lignes = lignes.filter(function (x) { return x.industrie; });
        if (actifs) lignes = lignes.filter(function (x) { return !/fin d.exploitation|cess|arr[êe]t|ferm/i.test(x.etat); });
        if (!lignes.length) {
          res.innerHTML = '<p class="erreur">' + t('No classified installation found for ', 'Aucune installation classée trouvée pour ') + esc(lieu) + t(' with these filters.', ' avec ces filtres.') +
            (autres.length ? ' ' + t('Other towns with this name: ', 'Autres communes de ce nom : ') + esc(autres.join(', ')) + t('. Type the INSEE code to pick one.', '. Tapez le code INSEE pour en choisir une.') : '') + '</p>';
          return;
        }
        var par = {}, seveso = 0, rapports = 0;
        lignes.forEach(function (x) { par[x.regime || '?'] = (par[x.regime || '?'] || 0) + 1; if (/seuil/i.test(x.seveso)) seveso += 1; if (x.rapport) rapports += 1; });
        var ordre = { 'Autorisation': 0, 'Enregistrement': 1, 'Déclaration': 2 };
        lignes.sort(function (a, b) { return (/seuil/i.test(b.seveso) ? 1 : 0) - (/seuil/i.test(a.seveso) ? 1 : 0) || (ordre[a.regime] === undefined ? 9 : ordre[a.regime]) - (ordre[b.regime] === undefined ? 9 : ordre[b.regime]) || b.derniere.localeCompare(a.derniere); });
        var h = '<div class="resultat"><p class="grand"><strong>' + lignes.length + '</strong> ' + (lignes.length > 1 ? t('classified installations in ', 'installations classées : ') : t('classified installation in ', 'installation classée : ')) + esc(lieu) + '</p>' +
          '<p class="quoi">' + Object.keys(par).sort(function (a, b) { return par[b] - par[a]; }).map(function (k) { return esc(k.toLowerCase()) + ' : ' + par[k]; }).join(' · ') + '</p>' +
          '<p class="petit">' + seveso + ' Seveso · ' + rapports + t(' with a published inspection report', ' avec un rapport d’inspection publié') + (r.coupe ? t(' · only the first ' + MAX + ' were read', ' · seules les ' + MAX + ' premières ont été lues') : '') + '</p>' +
          (autres.length ? '<p class="petit">' + t('Other towns with this name: ', 'Autres communes de ce nom : ') + esc(autres.join(', ')) + t('. Type the INSEE code to pick one.', '. Tapez le code INSEE pour en choisir une.') + '</p>' : '') +
          '<p><button type="button" class="copier" id="icpe-csv">' + t('Download CSV', 'Télécharger le CSV') + '</button></p>' +
          (boite.getAttribute('data-robot') ? '<p class="petit">' + t('All of France, with rubrics, every inspection report and only what changed each week: ', 'Toute la France, avec les rubriques, tous les rapports d’inspection et seulement ce qui change chaque semaine : ') +
            '<a href="https://apify.com/euroscrape/france-icpe-installations" rel="noopener">France ICPE Installations</a>.</p>' : '') +
          '<table class="chiffres"><thead><tr><th>' + t('Installation', 'Installation') + '</th><th>' + t('Regime', 'Régime') + '</th><th>' + t('Last inspection', 'Dernière inspection') + '</th></tr></thead><tbody>' +
          lignes.slice(0, 200).map(function (x) {
            var tags = [x.eolienne ? t('wind', 'éolien') : '', x.carriere ? t('quarry', 'carrière') : '', x.elevage ? t('livestock', 'élevage') : '', x.industrie ? t('industry', 'industrie') : '', x.ied ? 'IED' : '', x.priorite ? t('national priority', 'priorité nationale') : ''].filter(Boolean);
            return '<tr><td><strong>' + esc(x.nom) + '</strong><br><span class="petit">' + esc(x.adresse) + (x.adresse ? ', ' : '') + esc(x.cp) + ' ' + esc(x.ville) + (tags.length ? ' · ' + esc(tags.join(', ')) : '') + '</span>' +
              (x.aiot ? ' <a class="petit" href="' + esc(FICHE + x.aiot) + '" rel="noopener nofollow">Géorisques</a>' : '') + '</td>' +
              '<td>' + esc(x.regime) + (/seuil/i.test(x.seveso) ? '<br><strong class="petit">' + esc(x.seveso) + '</strong>' : '') + (x.etat && /fin d.exploitation|cess|arr[êe]t|ferm/i.test(x.etat) ? '<br><span class="petit">' + esc(x.etat) + '</span>' : '') + '</td>' +
              '<td>' + (x.derniere ? esc(x.derniere) : '—') + (x.rapport ? '<br><a class="petit" href="' + esc(sur(x.rapport.url)) + '" rel="noopener nofollow">' + t('report', 'rapport') + '</a>' : '') + '</td></tr>';
          }).join('') + '</tbody></table>' +
          (lignes.length > 200 ? '<p class="petit">' + t('The table shows 200; the CSV has all ' + lignes.length + '.', 'Le tableau en montre 200 ; le CSV les contient toutes (' + lignes.length + ').') + '</p>' : '') + '</div>';
        res.innerHTML = h;
        $('icpe-csv').addEventListener('click', function () {
          var a = document.createElement('a');
          a.href = URL.createObjectURL(new Blob(['﻿' + csv(lignes)], { type: 'text/csv;charset=utf-8' }));
          a.download = t('icpe-', 'icpe-') + ou.replace(/[^a-z0-9]+/gi, '-').toLowerCase() + '.csv';
          document.body.appendChild(a); a.click(); a.remove();
        });
      }).catch(function (e) {
        if (window.console && String(e && e.message) !== 'commune inconnue') console.error('icpe', e);
        res.innerHTML = '<p class="erreur">' + (String(e && e.message) === 'commune inconnue' ? t('No French town with this name. Try the INSEE code or the département number.', 'Aucune commune de ce nom. Essayez le code INSEE ou le numéro de département.')
          : t('Géorisques did not answer. Try again in a minute.', 'Géorisques n’a pas répondu. Réessayez dans une minute.')) + '</p>';
      }).then(function () { bouton.disabled = false; });
    });
    if (prm.get('ou')) { if (boite.requestSubmit) boite.requestSubmit(); else bouton.click(); }
  }
  init();
})();
