/* EuroScrape : outils gratuits sur le registre français des entreprises.
   Les requêtes partent du navigateur vers l'API officielle Recherche d'entreprises (DINUM, Licence Ouverte 2.0).
   Rien n'est envoyé à EuroScrape ni stocké. Outil non officiel. */
(function () {
  'use strict';
  var API = 'https://recherche-entreprises.api.gouv.fr/search';
  var FR = (document.documentElement.lang || 'en').slice(0, 2) === 'fr';
  var PLAFOND = 10000;
  var SALARIES = '01,02,03,11,12,21,22,31,32,41,42,51,52,53';
  var DIX_PLUS = '11,12,21,22,31,32,41,42,51,52,53';
  var registre = null;

  function t(en, fr) { if (FR) return fr; var d = window.ES_I18N; return d && Object.prototype.hasOwnProperty.call(d, en) ? d[en] : en; }
  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function nombre(n) { return Number(n).toLocaleString(FR ? 'fr-FR' : 'en-US'); }
  function dollars(n) {
    var v = (Math.round(Number(n) * 100 + 1e-6) / 100).toLocaleString(FR ? 'fr-FR' : 'en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    return FR ? v + ' $' : '$' + v;
  }
  // « bakeries » doit aussi répondre à « bakery », « plumbers » à « plumber »
  function singuliers(mots) {
    return String(mots || '').split(/[\s,]+/).map(function (m) {
      if (/ies$/.test(m)) return m.slice(0, -3) + 'y';
      if (/s$/.test(m)) return m.slice(0, -1);
      return '';
    }).join(' ');
  }
  function plat(s) {
    return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[’'`\-,()\/]/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function attendre(ms) { return new Promise(function (ok) { setTimeout(ok, ms); }); }
  function charger() {
    if (!registre) {
      registre = fetch('/assets/tools/fr-register.json').then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
      }).then(function (d) {
        d.index = Object.keys(d.naf).map(function (code) {
          return { code: code, libelle: d.naf[code], cle: plat(code + ' ' + code.replace('.', '') + ' ' + d.naf[code] + ' ' + (d.mots[code] || '') + ' ' + singuliers(d.mots[code])) };
        });
        return d;
      });
    }
    return registre;
  }
  function appel(params, essai) {
    essai = essai || 0;
    return fetch(API + '?' + new URLSearchParams(params).toString()).then(function (r) {
      if (r.status === 429 && essai < 3) return attendre(1200 * (essai + 1)).then(function () { return appel(params, essai + 1); });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    });
  }
  function codeNaf(texte) {
    var m = String(texte || '').toUpperCase().replace(/\s/g, '').match(/^(\d{2})\.?(\d{2})([A-Z])/);
    return m ? m[1] + '.' + m[2] + m[3] : null;
  }
  function chercherNaf(d, texte, max) {
    var mots = plat(texte).split(' ').filter(Boolean);
    if (!mots.length) return [];
    var q = plat(texte), sansPoint = q.replace(/[. ]/g, '');
    var trouves = [];
    d.index.forEach(function (e) {
      for (var i = 0; i < mots.length; i++) if (e.cle.indexOf(mots[i]) < 0) return;
      var rang = 3;
      if (plat(e.code).replace(/[. ]/g, '').indexOf(sansPoint) === 0) rang = 0;
      else if (d.mots[e.code] && (' ' + plat(d.mots[e.code] + ' ' + singuliers(d.mots[e.code])) + ' ').indexOf(' ' + q) >= 0) rang = 1;
      else if (plat(e.libelle).indexOf(q) === 0) rang = 2;
      trouves.push({ e: e, rang: rang });
    });
    trouves.sort(function (a, b) { return a.rang - b.rang || (a.e.code < b.e.code ? -1 : 1); });
    return trouves.slice(0, max || 50).map(function (x) { return x.e; });
  }
  function copier(bouton, texte) {
    var fin = function () { var avant = bouton.textContent; bouton.textContent = t('Copied', 'Copié'); setTimeout(function () { bouton.textContent = avant; }, 1500); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(texte).then(fin, function () {});
  }
  function brancherCopie(racine) {
    Array.prototype.forEach.call(racine.querySelectorAll('[data-copie]'), function (b) {
      b.addEventListener('click', function () { copier(b, b.getAttribute('data-copie')); });
    });
  }

  /* ---------- 1. Compteur d'entreprises ---------- */
  function compteur() {
    var boite = $('cpt');
    if (!boite) return;
    var champ = $('cpt-act'), liste = $('cpt-sug'), dep = $('cpt-dep'), sortie = $('cpt-res'), bouton = $('cpt-go'), msg = $('cpt-msg');
    var prix = parseFloat(boite.getAttribute('data-prix')) || 0.004;
    var prixContacts = parseFloat(boite.getAttribute('data-contacts')) || 0.025;
    var depart = parseFloat(boite.getAttribute('data-depart')) || 0.003;
    var robot = boite.getAttribute('data-robot');
    var choisi = null;

    function choisir(d, code) {
      choisi = code;
      champ.value = code + ' · ' + d.naf[code];
      liste.hidden = true;
      liste.innerHTML = '';
    }
    function suggerer(d) {
      choisi = null;
      var res = chercherNaf(d, champ.value, 8);
      if (!res.length) { liste.hidden = true; liste.innerHTML = ''; return; }
      liste.innerHTML = res.map(function (e) {
        return '<li><button type="button" data-code="' + esc(e.code) + '"><code>' + esc(e.code) + '</code> ' + esc(e.libelle) + '</button></li>';
      }).join('');
      liste.hidden = false;
    }
    champ.addEventListener('input', function () { charger().then(suggerer).catch(function () {}); });
    champ.addEventListener('focus', function () { if (!choisi && champ.value) charger().then(suggerer).catch(function () {}); });
    liste.addEventListener('click', function (ev) {
      var b = ev.target.closest('button[data-code]');
      if (b) charger().then(function (d) { choisir(d, b.getAttribute('data-code')); });
    });
    document.addEventListener('click', function (ev) { if (!ev.target.closest('#cpt .champ')) liste.hidden = true; });

    function compter(d, code, departement) {
      var base = { per_page: 1, etat_administratif: 'A', activite_principale: code };
      if (departement) base.departement = departement;
      function un(plus) { return appel(Object.assign({}, base, plus || {})).then(function (r) { return r.total_results; }); }
      bouton.disabled = true;
      msg.textContent = '';
      sortie.innerHTML = '<div class="resultat"><p class="quoi">' + t('Reading the official register…', 'Lecture du registre officiel…') + '</p></div>';
      return Promise.all([
        un(), un({ est_entrepreneur_individuel: 'true' }), un({ tranche_effectif_salarie: SALARIES }),
        un({ tranche_effectif_salarie: DIX_PLUS }), un({ est_rge: 'true' }),
        appel(Object.assign({}, base, { per_page: 10 })).then(function (r) { return r.results || []; }, function () { return []; })
      ]).then(function (c) {
        afficher(d, code, departement, { actives: c[0], individuelles: c[1], employeuses: c[2], dix: c[3], rge: c[4], apercu: c[5] });
      }).catch(function (e) {
        sortie.innerHTML = '<div class="resultat"><p class="erreur">' + t('The official API did not answer (', 'L’API officielle n’a pas répondu (') + esc(e.message) +
          t('). Try again in a few seconds.', '). Réessayez dans quelques secondes.') + '</p></div>';
      }).then(function () { bouton.disabled = false; });
    }
    function part(n, total) {
      if (!total || total >= PLAFOND || n >= PLAFOND) return '';
      var p = 100 * n / total;
      return (p > 0 && p < 1 ? '< 1' : String(Math.round(p))) + (FR ? ' %' : '%');
    }
    // 13/11/2026 : les 10 premières sociétés, pour voir ce que donne la liste avant de l'exporter. Le nom d'un
    // entrepreneur individuel est celui d'une personne : il n'est pas affiché.
    function apercu(res, total) {
      if (!res || !res.length) return '';
      var h = '<h3>' + t('A first look at the list', 'Un premier aperçu de la liste') + '</h3><table><thead><tr><th>' + t('Company', 'Entreprise') +
        '</th><th>' + t('Town', 'Commune') + '</th><th class="n">' + t('Created', 'Créée') + '</th><th class="n">' + t('Directors on file', 'Dirigeants connus') + '</th></tr></thead><tbody>';
      res.slice(0, 10).forEach(function (r) {
        var ei = r.nature_juridique === '1000';
        var nom = ei ? '<em>' + t('Sole proprietor (name not shown)', 'Entrepreneur individuel (nom masqué)') + '</em>' : esc(r.nom_complet || r.nom_raison_sociale || '');
        // la commune de l'établissement qui répond à la recherche (le siège peut être dans un autre département)
        var lieu = (r.matching_etablissements && r.matching_etablissements[0]) || r.siege || {};
        var ville = lieu.libelle_commune || (r.siege && r.siege.libelle_commune) || '';
        h += '<tr><td>' + nom + '</td><td>' + esc(ville) + '</td><td class="n">' + esc(String(r.date_creation || '').slice(0, 4)) + '</td><td class="n">' +
          (ei ? '–' : nombre((r.dirigeants || []).length)) + '</td></tr>';
      });
      h += '</tbody></table><p class="petit">' + t('The first 10 of ', 'Les 10 premières sur ') + val(total) +
        t(', in the order of the official search. The export adds the SIREN, full address, headcount, the directors’ names and roles, the VAT number and, on request, website, emails and phones.',
          ', dans l’ordre de la recherche officielle. L’export ajoute le SIREN, l’adresse complète, l’effectif, le nom et la qualité des dirigeants, le numéro de TVA et, sur demande, site web, e-mails et téléphones.') + '</p>';
      return h;
    }
    function val(n) { return n >= PLAFOND ? t('10,000 or more', '10 000 ou plus') : nombre(n); }
    function afficher(d, code, departement, c) {
      var lieu = departement ? d.departements[departement] + ' (' + departement + ')' : t('all of France', 'France entière');
      var plafond = c.actives >= PLAFOND;
      var saisie = { nafCodes: [code] };
      if (departement) saisie.departments = [departement];
      saisie.maxItems = plafond ? 20000 : Math.max(c.actives, 1);
      var json = JSON.stringify(saisie, null, 2);
      var lignes = [
        [t('Sole proprietorships (entreprises individuelles)', 'Entreprises individuelles'), c.individuelles],
        [t('With at least one employee', 'Avec au moins un salarié'), c.employeuses],
        [t('With 10 employees or more', 'Avec 10 salariés ou plus'), c.dix]
      ];
      if (c.rge > 0) lignes.push([t('RGE-certified (energy renovation label)', 'Certifiées RGE'), c.rge]);
      var h = '<div class="resultat">';
      h += '<p class="grand"><strong>' + val(c.actives) + '</strong> ' + t('active companies', 'entreprises actives') + '</p>';
      h += '<p class="quoi">NAF ' + esc(code) + ' · ' + esc(d.naf[code]) + ' · ' + esc(lieu) + '. ' +
        t('Read live from the official register on ', 'Lu en direct dans le registre officiel le ') +
        esc(new Date().toLocaleString(FR ? 'fr-FR' : 'en-GB', { dateStyle: 'long', timeStyle: 'short' })) + '.</p>';
      if (c.actives === 0) {
        h += '<p>' + t('No active company has this main activity in this area.', 'Aucune entreprise active n’a cette activité principale dans cette zone.') + '</p></div>';
        sortie.innerHTML = h;
        return;
      }
      h += '<table><thead><tr><th>' + t('Of which', 'Dont') + '</th><th class="n">' + t('Companies', 'Entreprises') + '</th><th class="n">' + t('Share', 'Part') + '</th></tr></thead><tbody>';
      lignes.forEach(function (l) { h += '<tr><td>' + esc(l[0]) + '</td><td class="n">' + val(l[1]) + '</td><td class="n">' + part(l[1], c.actives) + '</td></tr>'; });
      h += '</tbody></table>';
      if (plafond) {
        h += '<p class="petit">' + t('The official search stops counting at 10,000. ', 'La recherche officielle arrête de compter à 10 000. ') +
          '<button type="button" class="copier" id="cpt-split">' + t('Count past 10,000', 'Compter au-delà de 10 000') + '</button> ' +
          t('(one search per department, Paris by postcode: under a minute)', '(une recherche par département, Paris par code postal : moins d’une minute)') + '</p><p id="cpt-split-res" aria-live="polite"></p>';
      }
      h += '<p class="petit">' + (departement
        ? t('Counted: active companies whose main activity is this NAF code and that have at least one establishment in the department. Headcount ranges are the ones declared to INSEE; many companies have none on file.',
          'Sont comptées : les entreprises actives dont l’activité principale est ce code NAF et qui ont au moins un établissement dans le département. Les tranches d’effectif sont celles déclarées à l’INSEE ; beaucoup d’entreprises n’en ont pas.')
        : t('Counted: active companies whose main activity is this NAF code. Headcount ranges are the ones declared to INSEE; many companies have none on file.',
          'Sont comptées : les entreprises actives dont l’activité principale est ce code NAF. Les tranches d’effectif sont celles déclarées à l’INSEE ; beaucoup d’entreprises n’en ont pas.')) + '</p>';
      h += apercu(c.apercu, c.actives);
      h += '<h3>' + t('Get the list', 'Obtenir la liste') + '</h3>';
      if (plafond) {
        h += '<p>' + t('The French Companies Scraper has no 10,000 cap: it splits large searches on its own. It costs ', 'Le robot French Companies Scraper n’a pas de plafond à 10 000 : il découpe seul les grandes recherches. Il coûte ') +
          dollars(prix * 1000) + t(' per 1,000 companies.', ' pour 1 000 entreprises.') + '</p>';
      } else {
        h += '<p>' + t('Exporting these ', 'Exporter ces ') + nombre(c.actives) + t(' companies with the French Companies Scraper costs about ', ' entreprises avec le robot French Companies Scraper coûte environ ') +
          '<strong>' + dollars(c.actives * prix + depart) + '</strong>' +
          t(' (SIREN, address, headcount, directors, VAT number). Website, emails and phones are optional: ', ' (SIREN, adresse, effectif, dirigeants, numéro de TVA). Site web, e-mails et téléphones en option : ') +
          dollars(prixContacts * 1000) + t(' per 1,000 companies where they are found.', ' pour 1 000 entreprises où ils sont trouvés.') + '</p>';
      }
      h += '<pre><code>' + esc(json) + '</code></pre>';
      h += '<p class="ligne"><button type="button" class="copier" data-copie="' + esc(json) + '">' + t('Copy this input', 'Copier cette saisie') + '</button> ' +
        '<a class="lien-fort" href="' + esc(robot) + '">' + t('Open the Actor on Apify →', 'Ouvrir le robot sur Apify →') + '</a></p>';
      h += '</div>';
      sortie.innerHTML = h;
      brancherCopie(sortie);
      var bs = $('cpt-split');
      if (bs) bs.addEventListener('click', function () { bs.disabled = true; decouper(d, code, departement); });
    }
    // 16/11/2026 : au-delà du plafond de 10 000, une recherche par département (Paris par code postal), ~6 requêtes/s
    function decouper(d, code, departement) {
      var zone = $('cpt-split-res');
      var deps = departement ? [departement] : Object.keys(d.departements);
      var paris = []; for (var i = 1; i <= 20; i++) paris.push('750' + (i < 10 ? '0' : '') + i); paris.push('75116');
      var somme = 0, faites = 0, recherches = 0, restent = [], prochain = 0, k = 0;
      // 4 recherches à la fois, départs espacés de 170 ms : jamais plus de 6 requêtes par seconde (limite publiée : 7)
      function compte(plus) {
        recherches++;
        var maintenant = Date.now(), depart = Math.max(maintenant, prochain);
        prochain = depart + 170;
        return attendre(depart - maintenant).then(function () {
          return appel(Object.assign({ per_page: 1, etat_administratif: 'A', activite_principale: code }, plus)).then(function (r) { return r.total_results; });
        });
      }
      function un(dep) {
        return compte({ departement: dep }).then(function (n) {
          if (n < PLAFOND) { somme += n; return; }
          if (dep !== '75') { somme += n; restent.push(dep); return; }
          return Promise.all(paris.map(function (cp) {
            return compte({ code_postal: cp }).then(function (m) { somme += m; if (m >= PLAFOND) restent.push(cp); });
          }));
        }).then(function () { faites++; zone.textContent = t('Counting… ', 'Comptage… ') + faites + ' / ' + deps.length; });
      }
      function ouvrier() { if (k >= deps.length) return Promise.resolve(); var dep = deps[k++]; return un(dep).then(ouvrier); }
      Promise.all([ouvrier(), ouvrier(), ouvrier(), ouvrier()]).then(function () {
        var h = '<strong>' + (restent.length ? t('At least ', 'Au moins ') : t('About ', 'Environ ')) + nombre(somme) + '</strong> ' +
          t('active companies, the sum of ', 'entreprises actives : la somme de ') + nombre(recherches) + t(' official searches.', ' recherches officielles.') + ' ';
        h += t('A company with establishments in several departments (or Paris postcodes) counts in each, so this sum is higher than the number of distinct companies: for software companies (NAF 62.01Z, 16 Nov 2026) the sum was 125,100 for about 101,200 distinct companies, 24% more.',
          'Une entreprise qui a des établissements dans plusieurs départements (ou codes postaux de Paris) compte dans chacun : cette somme dépasse donc le nombre d’entreprises distinctes. Pour les éditeurs de logiciels (NAF 62.01Z, 16/11/2026), la somme était de 125 100 pour environ 101 200 entreprises distinctes, soit 24 % de plus.') + ' ';
        if (restent.length) h += t('Still capped at 10,000: ', 'Encore plafonné à 10 000 : ') + esc(restent.join(', ')) + '.';
        zone.innerHTML = h;
      }).catch(function (e) {
        zone.textContent = t('The official API stopped answering (', 'L’API officielle a cessé de répondre (') + e.message + t('). Try again in a minute.', '). Réessayez dans une minute.');
      });
    }
    boite.addEventListener('submit', function (ev) {
      ev.preventDefault();
      charger().then(function (d) {
        var code = choisi;
        if (!code) {
          var c = codeNaf(champ.value);
          if (c && d.naf[c]) code = c;
          else {
            var res = chercherNaf(d, champ.value, 2);
            if (res.length === 1) code = res[0].code;
          }
        }
        if (!code) {
          msg.textContent = t('Pick an activity from the list (type a trade or a NAF code).', 'Choisissez une activité dans la liste (tapez un métier ou un code NAF).');
          champ.focus();
          suggerer(d);
          return;
        }
        choisir(d, code);
        try {
          var u = new URL(location.href);
          u.searchParams.set('naf', code);
          if (dep.value) u.searchParams.set('dep', dep.value); else u.searchParams.delete('dep');
          history.replaceState(null, '', u.toString());
        } catch (_) {}
        return compter(d, code, dep.value);
      }).catch(function () {
        msg.textContent = t('The activity list could not be loaded. Reload the page.', 'La liste des activités n’a pas pu être chargée. Rechargez la page.');
      });
    });
    // lien partagé : ?naf=43.22A&dep=38
    var p = new URLSearchParams(location.search), naf = codeNaf(p.get('naf')), d0 = (p.get('dep') || '').toUpperCase();
    if (naf) {
      charger().then(function (d) {
        if (!d.naf[naf]) return;
        if (d0 && d.departements[d0]) dep.value = d0;
        choisir(d, naf);
        return compter(d, naf, dep.value);
      }).catch(function () {});
    }
  }

  /* ---------- 2. SIREN / SIRET -> numéro de TVA ---------- */
  function luhn(chiffres) {
    var somme = 0;
    for (var i = 0; i < chiffres.length; i++) {
      var c = chiffres.charCodeAt(chiffres.length - 1 - i) - 48;
      if (i % 2 === 1) { c *= 2; if (c > 9) c -= 9; }
      somme += c;
    }
    return somme % 10 === 0;
  }
  function cleTva(siren) {
    var cle = (12 + 3 * (parseInt(siren, 10) % 97)) % 97;
    return (cle < 10 ? '0' : '') + cle;
  }
  // 02/12/2026 : SIRET : Luhn sur les 14 chiffres, sauf les établissements de La Poste (hors siège) : somme des 14 chiffres multiple de 5
  function siretOk(s) {
    if (s.slice(0, 9) === '356000000' && s !== '35600000000048') {
      var n = 0;
      for (var i = 0; i < 14; i++) n += s.charCodeAt(i) - 48;
      return n % 5 === 0;
    }
    return luhn(s);
  }
  function tva() {
    var boite = $('tva');
    if (!boite) return;
    var champ = $('tva-num'), sortie = $('tva-res'), bouton = $('tva-go');
    function erreur(texte) { sortie.innerHTML = '<div class="resultat"><p class="erreur">' + esc(texte) + '</p></div>'; }
    // 02/12/2026 : numéro de TVA de Monaco (FR + clé + 9 chiffres commençant par 000) : pas un SIREN, donc ni Luhn ni fiche au registre
    function monaco(cle, chiffres) {
      var numero = 'FR' + (/^\d{2}$/.test(cle) ? cleTva(chiffres) : cle) + chiffres;
      var h = '<div class="resultat"><p class="quoi">' + t('Monaco VAT number', 'Numéro de TVA de Monaco') + '</p>';
      h += '<p class="ligne"><span class="tva">' + esc(numero) + '</span><button type="button" class="copier" data-copie="' + esc(numero) + '">' + t('Copy', 'Copier') + '</button></p>';
      if (!/^\d{2}$/.test(cle)) h += '<p>' + t('The number you typed has a key with letters: it cannot be checked here. Check it in VIES.',
        'Le numéro saisi a une clé avec des lettres : elle ne se contrôle pas ici. Vérifiez-le dans VIES.') + '</p>';
      else if (cle === cleTva(chiffres)) h += '<p>✓ ' + t('The key of the number you typed is correct.', 'La clé du numéro saisi est correcte.') + '</p>';
      else h += '<p class="erreur">' + t('The key of the number you typed (', 'La clé du numéro saisi (') + esc(cle) +
        t(') does not match its 9 digits. The expected number is shown above.', ') ne correspond pas à ses 9 chiffres. Le numéro attendu est affiché ci-dessus.') + '</p>';
      h += '<p class="petit">' + t('Companies based in Monaco have French VAT numbers whose 9 digits start with 000. These digits are not a SIREN, so there is no record in the French company register. Confirm the number in ',
        'Les entreprises installées à Monaco ont un numéro de TVA français dont les 9 chiffres commencent par 000. Ces chiffres ne sont pas un SIREN : il n’y a donc pas de fiche au registre des entreprises français. Confirmez le numéro dans ') +
        '<a href="https://ec.europa.eu/taxation_customs/vies/" rel="noopener">VIES</a>' + t(', the European Commission’s register.', ', le registre de la Commission européenne.') + '</p></div>';
      sortie.innerHTML = h;
      brancherCopie(sortie);
    }
    function lancer() {
      var brut = champ.value.toUpperCase().replace(/[\s.\-_]/g, '');
      var siren = null, siret = null, cleDonnee = null;
      if (/^\d{9}$/.test(brut)) siren = brut;
      else if (/^\d{14}$/.test(brut)) { siret = brut; siren = brut.slice(0, 9); }
      else if (/^FR[0-9A-Z]{2}\d{9}$/.test(brut)) { cleDonnee = brut.slice(2, 4); siren = brut.slice(4); }
      else return erreur(t('Type a SIREN (9 digits), a SIRET (14 digits) or a French VAT number (FR + 11 characters).',
        'Saisissez un SIREN (9 chiffres), un SIRET (14 chiffres) ou un numéro de TVA français (FR + 11 caractères).'));
      if (cleDonnee && siren.slice(0, 3) === '000') return monaco(cleDonnee, siren);
      if (!luhn(siren)) return erreur(t('This is not a valid SIREN: the check digit does not match (Luhn formula). Check for a typing error.',
        'Ce n’est pas un SIREN valide : le chiffre de contrôle ne correspond pas (formule de Luhn). Vérifiez la saisie.'));
      var numero = cleDonnee && !/^\d{2}$/.test(cleDonnee) ? brut : 'FR' + cleTva(siren) + siren;  // clé à lettres : on garde le numéro saisi
      var h = '<div class="resultat">';
      h += '<p class="quoi">' + t('Intra-community VAT number for SIREN ', 'Numéro de TVA intracommunautaire du SIREN ') + esc(siren.replace(/(\d{3})(\d{3})(\d{3})/, '$1 $2 $3')) + '</p>';
      h += '<p class="ligne"><span class="tva">' + esc(numero) + '</span><button type="button" class="copier" data-copie="' + esc(numero) + '">' + t('Copy', 'Copier') + '</button></p>';
      if (cleDonnee) {
        if (!/^\d{2}$/.test(cleDonnee)) h += '<p>' + t('The number you typed has a key with letters: it cannot be checked here. Check it in VIES.',
          'Le numéro saisi a une clé avec des lettres : elle ne se contrôle pas ici. Vérifiez-le dans VIES.') + '</p>';
        else if (cleDonnee === cleTva(siren)) h += '<p>✓ ' + t('The key of the number you typed matches its SIREN.', 'La clé du numéro saisi correspond bien à son SIREN.') + '</p>';
        else h += '<p class="erreur">' + t('The key of the number you typed (', 'La clé du numéro saisi (') + esc(cleDonnee) +
          t(') does not match this SIREN. The expected number is shown above.', ') ne correspond pas à ce SIREN. Le numéro attendu est affiché ci-dessus.') + '</p>';
      }
      if (siret && !siretOk(siret)) h += '<p class="erreur">' + t('The SIREN part is valid, but the full SIRET fails its check digit.',
        'La partie SIREN est valide, mais le SIRET complet échoue au contrôle.') + '</p>';
      h += '<p class="petit">' + t('This is the number the company has if it is registered for VAT. Small businesses under the VAT exemption scheme often have none in use: confirm in ',
        'C’est le numéro que porte l’entreprise si elle est assujettie à la TVA. Les petites entreprises en franchise en base n’en utilisent souvent pas : confirmez dans ') +
        '<a href="https://ec.europa.eu/taxation_customs/vies/" rel="noopener">VIES</a>' + t(', the European Commission’s register.', ', le registre de la Commission européenne.') + '</p>';
      h += '<div id="tva-fiche"><p class="quoi">' + t('Reading the official register…', 'Lecture du registre officiel…') + '</p></div></div>';
      sortie.innerHTML = h;
      brancherCopie(sortie);
      bouton.disabled = true;
      Promise.all([charger(), appel({ q: siren, per_page: 1 })]).then(function (r) {
        var d = r[0], e = (r[1].results || []).filter(function (x) { return x.siren === siren; })[0];
        if (e && !e.etat_administratif && !(e.nom_complet || e.nom_raison_sociale)) e = null;  // 01/12/2026 : fiche vide renvoyée par le registre (ex. 123456789) : introuvable, pas « cessée »
        var z = $('tva-fiche');
        if (!z) return;
        if (!e) {
          z.innerHTML = '<p>' + t('No published company with this SIREN in the register: the number is unknown, or the company asked not to be listed.',
            'Aucune entreprise publiée avec ce SIREN dans le registre : numéro inconnu, ou entreprise ayant demandé à ne pas être diffusée.') + '</p>';
          return;
        }
        var s = e.siege || {}, actif = e.etat_administratif === 'A';
        var lignes = [
          [t('Name', 'Nom'), esc(e.nom_complet || e.nom_raison_sociale || '')],
          [t('Status', 'État'), '<span class="pastille-etat' + (actif ? '' : ' ferme') + '">' + (actif ? t('Active', 'Active') : t('Ceased', 'Cessée')) + '</span>'],
          [t('Activity', 'Activité'), e.activite_principale ? '<code>' + esc(e.activite_principale) + '</code> ' + esc(d.naf[e.activite_principale] || '') : ''],
          [t('Head office', 'Siège'), esc([s.code_postal, s.libelle_commune].filter(Boolean).join(' '))],
          [t('Head office SIRET', 'SIRET du siège'), esc(s.siret || '')],
          [t('Created', 'Création'), esc(e.date_creation || '')],
          [t('Legal form', 'Forme juridique'), esc(d.formes[e.nature_juridique] || e.nature_juridique || '')],
          [t('Category', 'Catégorie'), esc(e.categorie_entreprise || '')],
          [t('Headcount', 'Effectif'), esc(d.tranches[e.tranche_effectif_salarie] || '')]
        ].filter(function (l) { return l[1]; });
        var f = '<h3>' + t('In the official register', 'Dans le registre officiel') + '</h3><dl class="fiche">';
        lignes.forEach(function (l) { f += '<dt>' + l[0] + '</dt><dd>' + l[1] + '</dd>'; });
        f += '</dl><p class="petit">' + t('Source: API Recherche d’entreprises (DINUM), read live. ', 'Source : API Recherche d’entreprises (DINUM), lue en direct. ') +
          '<a href="https://annuaire-entreprises.data.gouv.fr/entreprise/' + esc(siren) + '" rel="noopener">' + t('Full record in the official directory', 'Fiche complète dans l’annuaire officiel') + ' ↗</a></p>';
        // 01/12/2026 : la suite, sous le résultat : toute une liste de SIREN dans French Companies (lien suivi, offre lue dans le code)
        var suite = boite.getAttribute('data-suite'), offre = boite.getAttribute('data-offre');
        if (suite) {
          f += '<div class="suite-robot"><p><strong>' + t('A whole list of SIRENs?', 'Toute une liste de SIREN ?') + '</strong> ' +
            t('Paste them into French Companies: VAT number, directors, headcount and address of every company, in one run, as a spreadsheet.',
              'Collez-les dans le robot French Companies : numéro de TVA, dirigeants, effectif et adresse de chaque entreprise, en un seul passage, dans un tableur.') +
            (offre ? t(' The first {n} companies are free, once per Apify account.', ' Les {n} premières entreprises sont offertes, une fois par compte Apify.').replace('{n}', offre) : '') +
            '</p><p><a class="lien-fort" href="' + esc(suite) + '">' + t('Try it with my list →', 'Essayer avec ma liste →') + '</a></p></div>';
        }
        z.innerHTML = f;
      }).catch(function (err) {
        var z = $('tva-fiche');
        if (z) z.innerHTML = '<p class="erreur">' + t('The official API did not answer (', 'L’API officielle n’a pas répondu (') + esc(err.message) +
          t('). The VAT number above is computed locally and stays correct.', '). Le numéro de TVA ci-dessus est calculé sur place et reste juste.') + '</p>';
      }).then(function () { bouton.disabled = false; });
    }
    boite.addEventListener('submit', function (ev) { ev.preventDefault(); lancer(); });
    var q = new URLSearchParams(location.search).get('siren');
    if (q && /^\d{9}$/.test(q)) { champ.value = q; lancer(); }
  }

  /* ---------- 3. Recherche de code NAF ---------- */
  function naf() {
    var boite = $('naf');
    if (!boite) return;
    var champ = $('naf-q'), sortie = $('naf-res'), compte = $('naf-n');
    var lien = boite.getAttribute('data-compteur');
    function rendre(d, res, titre) {
      compte.textContent = titre;
      sortie.innerHTML = res.map(function (e) {
        return '<li><code>' + esc(e.code) + '</code><span class="l">' + esc(e.libelle) +
          (!FR && d.mots[e.code] ? ' <span class="petit">(' + esc(d.mots[e.code].split(',')[0]) + ')</span>' : '') + '</span>' +
          '<button type="button" class="copier" data-copie="' + esc(e.code) + '">' + t('Copy', 'Copier') + '</button>' +
          '<a href="' + esc(lien) + '?naf=' + encodeURIComponent(e.code) + '">' + t('Count companies →', 'Compter les entreprises →') + '</a></li>';
      }).join('');
      brancherCopie(sortie);
    }
    function maj(d) {
      var q = champ.value.trim();
      if (!q) {
        var courants = d.index.filter(function (e) { return d.mots[e.code]; });
        return rendre(d, courants, t('Common trades. Type to search all ', 'Métiers courants. Tapez pour chercher parmi les ') + d.index.length + t(' codes.', ' codes.'));
      }
      var res = chercherNaf(d, q, 60);
      rendre(d, res, res.length ? (res.length >= 60 ? t('First 60 codes found', '60 premiers codes trouvés') : res.length + t(' code(s) found', ' code(s) trouvé(s)'))
        : t('No code found. Try another word, in French if you can (the official labels are in French).', 'Aucun code trouvé. Essayez un autre mot.'));
    }
    champ.addEventListener('input', function () { charger().then(maj).catch(function () {}); });
    boite.addEventListener('submit', function (ev) { ev.preventDefault(); });
    var q = new URLSearchParams(location.search).get('q');
    if (q) champ.value = q.slice(0, 80);
    charger().then(maj).catch(function () {
      compte.textContent = t('The list could not be loaded. Reload the page.', 'La liste n’a pas pu être chargée. Rechargez la page.');
    });
  }

  compteur(); tva(); naf();
})();
