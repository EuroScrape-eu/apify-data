/* EuroScrape : contrôle d'une liste de SIREN (/tools/bulk-siren-check, /fr/outils/verifier-siren), 12/11/2026.
   Pour chaque SIREN : fiche du registre (API Recherche d'entreprises, DINUM) et procédures collectives publiées au BODACC
   (API de la DILA). Tout se passe dans le navigateur, directement auprès des deux API publiques : rien ne passe par nous.
   Classement des annonces BODACC : le même que le robot france-companies (acteurs/france-companies/src/bodacc.js). */
(function () {
  'use strict';
  function neutre(s) { return /^[=+@\t\r]/.test(s) || /^-(?!\d+([.,]\d+)?$)/.test(s) ? "'" + s : s; }  // 30/11/2026 : une cellule « =… » venue d'une API ne devient pas une formule dans Excel
  var FR = document.documentElement.lang === 'fr', MAX = 100;
  var API = 'https://recherche-entreprises.api.gouv.fr/search';
  var BODACC = 'https://bodacc-datadila.opendatasoft.com/api/explore/v2.1/catalog/datasets/annonces-commerciales/records';
  function t(en, fr) { if (FR) return fr; var d = window.ES_I18N; return d && Object.prototype.hasOwnProperty.call(d, en) ? d[en] : en; }
  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function sur(u) { u = String(u == null ? '' : u).trim(); return /^(https?:\/\/|\/(?!\/))/i.test(u) ? u : '#'; }  // 30/11/2026 : seuls les liens http(s) ou internes (pas de « javascript: » venu d'une API)
  function attendre(ms) { return new Promise(function (ok) { setTimeout(ok, ms); }); }
  function sansAccent(s) { return String(s || '').toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, ''); }

  function lire(texte) {
    var vus = {}, liste = [], mauvais = [];
    texte.split(/[\n,;\t]+/).forEach(function (x) {
      var c = x.replace(/\D/g, '');
      if (!x.trim()) return;
      if (c.length === 14) c = c.slice(0, 9);          // un SIRET : son SIREN
      if (c.length !== 9) { mauvais.push(x.trim()); return; }
      if (!vus[c]) { vus[c] = 1; liste.push(c); }
    });
    return { liste: liste, mauvais: mauvais };
  }

  function classer(nature, complement) {
    var t2 = sansAccent((nature || '') + ' ' + (complement || ''));
    if (/cloture[^.]{0,80}(insuffisance d.actif|extinction du passif)/.test(t2) || (/cloture/.test(t2) && /(liquidation|redressement|sauvegarde|procedure)/.test(t2))) return 'closed';
    if (/resolution du plan/.test(t2)) return 'liquidation';
    if (/plan de cession/.test(t2)) return 'sale_plan';
    if (/plan de redressement/.test(t2)) return 'recovery_plan';
    if (/plan de sauvegarde/.test(t2)) return 'safeguard_plan';
    if (/liquidat/.test(t2) || /\bl\.?\s?64[1-4]-\d/.test(t2)) return 'liquidation';
    if (/\bl\.?\s?63[1-2]-\d/.test(t2) || /redressement/.test(t2)) return 'receivership';
    if (/sauvegarde/.test(t2)) return 'safeguard';
    return 'other';
  }
  var LIB = {
    liquidation: [t('Liquidation', 'Liquidation judiciaire'), 'ko'], receivership: [t('Receivership', 'Redressement judiciaire'), 'ko'],
    safeguard: [t('Safeguard', 'Sauvegarde'), 'ko'], sale_plan: [t('Sale plan', 'Plan de cession'), 'ko'],
    recovery_plan: [t('Recovery plan', 'Plan de redressement'), 'att'], safeguard_plan: [t('Safeguard plan', 'Plan de sauvegarde'), 'att'],
    closed: [t('Proceedings closed', 'Procédure clôturée'), 'att'], in_proceedings: [t('Proceedings on record', 'Procédure en cours'), 'ko'],
    none: [t('None on record', 'Aucune publiée'), 'ok']
  };
  function json(s) { if (!s) return {}; if (typeof s === 'object') return s; try { return JSON.parse(s); } catch (e) { return {}; } }

  function registre(siren, essai) {
    return fetch(API + '?q=' + siren + '&per_page=1').then(function (r) {
      if (r.status === 429 && essai < 4) return attendre(1200 * (essai + 1)).then(function () { return registre(siren, essai + 1); });
      return r.json();
    }).then(function (d) {
      if (!d || !d.results) return { erreur: true };
      var e = d.results.filter(function (x) { return x.siren === siren; })[0];
      if (!e || (!e.etat_administratif && !(e.nom_raison_sociale || e.nom_complet))) return { introuvable: true };  // 01/12/2026 : fiche vide renvoyée par le registre (ex. 123456789) : introuvable, pas « fermée »
      var s = e.siege || {};
      return { nom: e.nom_raison_sociale || e.nom_complet, actif: e.etat_administratif === 'A', ferme: e.date_fermeture || null,
               ville: [s.code_postal, s.libelle_commune].filter(Boolean).join(' '), naf: e.activite_principale || '' };
    }).catch(function () { return { erreur: true }; });
  }
  function procedures(lot) {
    var where = 'familleavis="collective" and (' + lot.map(function (s) { return 'registre="' + s + '"'; }).join(' or ') + ')';
    var base = BODACC + '?select=' + encodeURIComponent('registre,dateparution,jugement,url_complete') + '&order_by=' + encodeURIComponent('dateparution desc') +
      '&limit=100&where=' + encodeURIComponent(where);
    // 12/11/2026 : une société très citée remplissait seule les 100 annonces d'une page et les autres passaient pour « aucune » :
    // on lit toutes les pages (au plus 20, soit 2 000 annonces par lot)
    function pages(offset, acc) {
      return fetch(base + '&offset=' + offset).then(function (r) { return r.json(); }).then(function (d) {
        if (!d || !d.results) throw new Error('bodacc');
        acc = acc.concat(d.results);
        return (d.results.length === 100 && offset < 1900 && acc.length < (d.total_count || 0)) ? pages(offset + 100, acc) : acc;
      });
    }
    return pages(0, []).then(function (liste) {
      var par = {};
      liste.forEach(function (r) {
        var regs = (Array.isArray(r.registre) ? r.registre : [r.registre]).map(function (x) { return String(x || '').replace(/\s/g, ''); });
        var siren = regs.filter(function (x) { return lot.indexOf(x) >= 0; })[0];
        if (!siren) return;
        var j = json(r.jugement);
        (par[siren] = par[siren] || []).push({ ev: classer(j.nature, j.complementJugement), date: r.dateparution, url: r.url_complete });
      });
      var out = {};
      lot.forEach(function (s) {
        var evs = par[s] || [], e = evs.filter(function (x) { return x.ev !== 'other'; })[0];
        out[s] = !evs.length ? { st: 'none' } : !e ? { st: 'in_proceedings', date: evs[0].date, url: evs[0].url } : { st: e.ev, date: e.date, url: e.url };
      });
      return out;
    }).catch(function () { var out = {}; lot.forEach(function (s) { out[s] = { st: null }; }); return out; });
  }

  function csv(lignes) {
    var tete = ['siren', 'name', 'register_status', 'closed_on', 'head_office', 'naf', 'collective_proceedings', 'bodacc_date', 'bodacc_url'];
    return [tete.join(',')].concat(lignes.map(function (l) {
      var r = l.r, p = l.p || {};
      return [l.siren, r.nom || '', r.introuvable ? 'not found' : r.erreur ? 'not checked' : r.actif ? 'active' : 'ceased', r.ferme || '', r.ville || '', r.naf || '',
              p.st || 'not checked', p.date || '', p.url || ''].map(function (v) { return '"' + neutre(String(v)).replace(/"/g, '""') + '"'; }).join(',');
    })).join('\r\n');
  }

  function init() {
    var boite = $('siren'), champ = $('siren-liste'), res = $('siren-res'), bouton = $('siren-go');
    if (!boite) return;
    boite.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var lu = lire(champ.value), liste = lu.liste;
      if (!liste.length) { res.innerHTML = '<p class="erreur">' + t('Paste at least one SIREN (9 digits) or SIRET (14 digits).', 'Collez au moins un SIREN (9 chiffres) ou SIRET (14 chiffres).') + '</p>'; return; }
      var trop = liste.length > MAX; liste = liste.slice(0, MAX);
      bouton.disabled = true;
      var lignes = liste.map(function (s) { return { siren: s, r: null, p: null }; }), fini = 0;
      function rendre() {
        var faits = lignes.filter(function (l) { return l.r; });
        var actifs = faits.filter(function (l) { return l.r.actif; }).length, fermes = faits.filter(function (l) { return l.r.nom && !l.r.actif; }).length;
        var proc = lignes.filter(function (l) { return l.p && l.p.st && LIB[l.p.st] && LIB[l.p.st][1] === 'ko'; }).length;
        var h = '<div class="resultat"><p class="grand"><strong>' + fini + '</strong>/' + liste.length + t(' checked', ' contrôlés') + '</p>' +
          '<p class="quoi">' + actifs + t(' active · ', actifs > 1 ? ' actives · ' : ' active · ') + fermes + t(' ceased · ', fermes > 1 ? ' fermées · ' : ' fermée · ') + proc + t(' under collective proceedings', ' sous procédure collective') + '</p>' +
          (trop ? '<p class="petit">' + t('Only the first {n} numbers were checked.', 'Seuls les {n} premiers numéros ont été contrôlés.').replace('{n}', MAX) + '</p>' : '') +
          (lu.mauvais.length ? '<p class="petit">' + t('Skipped (not a SIREN or SIRET): ', 'Ignorés (ni SIREN ni SIRET) : ') + esc(lu.mauvais.slice(0, 5).join(', ')) + '</p>' : '') +
          (fini === liste.length ? '<p><button type="button" class="copier" id="siren-csv">' + t('Download CSV', 'Télécharger le CSV') + '</button></p>' +
            '<p class="petit">' + t('Same check for thousands of companies, with VAT numbers in VIES, and a weekly watch that only reports what changed: ',
                                    'Le même contrôle pour des milliers de sociétés, avec la TVA dans VIES, et une veille chaque semaine qui ne signale que ce qui a changé : ') +
            '<a href="https://apify.com/euroscrape/france-companies" rel="noopener">French Companies Scraper</a>' + t(' ($4 per 1,000 companies).', ' (4 $ les 1 000 sociétés).') + '</p>' : '') +
          '<table class="chiffres"><thead><tr><th>SIREN</th><th>' + t('Company', 'Société') + '</th><th>' + t('Register', 'Registre') + '</th><th>' + t('Collective proceedings (BODACC)', 'Procédure collective (BODACC)') + '</th></tr></thead><tbody>' +
          lignes.map(function (l) {
            var r = l.r || {}, p = l.p || {}, lib = LIB[p.st];
            var reg = !l.r ? '…' : r.introuvable ? t('Not found', 'Introuvable') : r.erreur ? t('Not checked', 'Non vérifié') : r.actif ? t('Active', 'Active') : t('Ceased', 'Fermée') + (r.ferme ? ' (' + esc(r.ferme) + ')' : '');
            var pro = !l.p ? '…' : !lib ? t('Not checked', 'Non vérifié') : '<span class="pastille-etat' + (lib[1] === 'ok' ? '' : ' ferme') + '">' + esc(lib[0]) + '</span>' +
              (p.date ? ' <span class="petit">' + esc(p.date) + '</span>' : '') + (p.url ? ' <a class="petit" href="' + esc(sur(p.url)) + '" rel="noopener">' + t('notice', 'annonce') + '</a>' : '');
            return '<tr><td><code>' + esc(l.siren) + '</code></td><td>' + esc(r.nom || '') + (r.ville ? '<br><span class="petit">' + esc(r.ville) + '</span>' : '') + '</td><td>' + reg + '</td><td>' + pro + '</td></tr>';
          }).join('') + '</tbody></table></div>';
        res.innerHTML = h;
        var b = $('siren-csv');
        if (b) b.addEventListener('click', function () {
          var a = document.createElement('a');
          a.href = URL.createObjectURL(new Blob(['﻿' + csv(lignes)], { type: 'text/csv;charset=utf-8' }));
          a.download = t('siren-check', 'controle-siren') + '-' + new Date().toISOString().slice(0, 10) + '.csv';
          document.body.appendChild(a); a.click(); a.remove();
        });
      }
      rendre();
      // procédures collectives par lots de 40 (une requête BODACC par lot), registre un par un (l'API limite à 7 appels/s)
      var lots = [];
      for (var k = 0; k < liste.length; k += 40) lots.push(liste.slice(k, k + 40));
      var pBodacc = lots.reduce(function (pr, lot) {
        return pr.then(function () { return procedures(lot).then(function (o) { lignes.forEach(function (l) { if (o[l.siren]) l.p = o[l.siren]; }); rendre(); }); });
      }, Promise.resolve());
      var i = 0;
      function suivant() {
        if (i >= lignes.length) return Promise.resolve();
        var l = lignes[i++];
        return registre(l.siren, 0).then(function (r) { l.r = r; fini++; rendre(); return attendre(220); }).then(suivant);
      }
      Promise.all([pBodacc, suivant()]).then(function () { bouton.disabled = false; rendre(); });
    });
  }
  init();
})();
