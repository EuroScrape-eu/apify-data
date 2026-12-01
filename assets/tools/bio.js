/* EuroScrape : opérateurs certifiés bio d'un département (/tools/organic-operators-france, /fr/outils/operateurs-bio), 28/11/2026.
   Le navigateur lit l'annuaire officiel de l'Agence Bio (opendata.agencebio.org, Licence Ouverte) : rien ne passe par nous.
   Jamais le gérant ni les téléphones de la source (données de personnes). */
(function () {
  'use strict';
  function neutre(s) { return /^[=+@\t\r]/.test(s) || /^-(?!\d+([.,]\d+)?$)/.test(s) ? "'" + s : s; }  // 30/11/2026 : une cellule « =… » venue d'une API ne devient pas une formule dans Excel
  var FR = document.documentElement.lang === 'fr', PAGE = 500, MAX = 4000;
  var BASE = 'https://opendata.agencebio.org/api/gouv/operateurs/';
  var ACT = { PRODUCTION: ['Production', 'Production'], PREPARATION: ['Processing', 'Transformation'], DISTRIBUTION: ['Distribution', 'Distribution'], STOCKAGE: ['Storage', 'Stockage'], IMPORTATION: ['Import', 'Importation'], EXPORTATION: ['Export', 'Exportation'], RESTAURATION: ['Catering', 'Restauration'], TRANSPORT: ['Transport', 'Transport'] };
  var ACT_URL = { Production: 1, Preparation: 1, Distribution: 1, Stockage: 1, Importation: 1, Exportation: 1 };
  function libAct(k) { var a = ACT[simple(k)]; return a ? a[FR ? 1 : 0] : k; }
  function t(en, fr) { return FR ? fr : en; }
  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function sur(u) { u = String(u == null ? '' : u).trim(); return /^(https?:\/\/|\/(?!\/))/i.test(u) ? u : '#'; }  // 30/11/2026 : seuls les liens http(s) ou internes (pas de « javascript: » venu d'une API)
  function attendre(ms) { return new Promise(function (ok) { setTimeout(ok, ms); }); }
  function txt(v) { var s = String(v == null ? '' : v).replace(/\s+/g, ' ').trim(); return s === '0000' ? '' : s; }
  function simple(s) { return txt(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase(); }

  function page(url, essai) {
    return fetch(url, { headers: { accept: 'application/json' } }).then(function (r) {
      if ((r.status === 429 || r.status >= 500) && essai < 3) return attendre(1500 * (essai + 1)).then(function () { return page(url, essai + 1); });
      if (!r.ok) throw new Error('http ' + r.status);
      return r.json();
    });
  }
  function tout(params) {
    var lignes = [], total = 0;
    function suite(debut) {
      var p = new URLSearchParams(params); p.set('nb', String(PAGE)); p.set('debut', String(debut));
      return page(BASE + '?' + p.toString(), 0).then(function (d) {
        var items = d.items || []; total = Number(d.nbTotal) || total;
        lignes = lignes.concat(items);
        if (items.length && debut + PAGE < total && lignes.length < MAX) return suite(debut + PAGE);
        var vus = {}, uniques = lignes.filter(function (x) { var k = String(x.numeroBio || x.id); if (vus[k]) return false; vus[k] = 1; return true; });
        return { lignes: uniques, coupe: lignes.length >= MAX && debut + PAGE < total };
      });
    }
    return suite(0);
  }

  // Certificat retenu : un certificat en cours (ENGAGEE) sinon le plus récent. Adresse : le siège social, sinon la première active.
  function certificat(l) {
    l = (l || []).filter(Boolean);
    var enCours = l.filter(function (c) { return c.etatCertification === 'ENGAGEE'; });
    if (enCours.length) return enCours[0];
    return l.sort(function (a, b) { return String(b.dateEngagement || '').localeCompare(String(a.dateEngagement || '')); })[0] || null;
  }
  function adresse(l) {
    l = (l || []).filter(function (a) { return a && a.active !== false; });
    for (var i = 0; i < l.length; i += 1) if ((l[i].typeAdresseOperateurs || []).indexOf('Siège social') >= 0) return l[i];
    return l[0] || null;
  }
  function site(u) { var s = txt(typeof u === 'string' ? u : (u && (u.url || u.siteWeb))); return s && /^(https?:\/\/)?[^\s/]+\.[^\s/]+/i.test(s) ? (/^https?:\/\//i.test(s) ? s : 'https://' + s) : ''; }
  function propre(r) {
    var c = certificat(r.certificats), a = adresse(r.adressesOperateurs), v = r.venteAnnuaire || {};
    return {
      numero: r.numeroBio, nom: txt(r.denominationcourante) || txt(r.raisonSociale), siret: /^\d{14}$/.test(String(r.siret || '')) ? String(r.siret) : '', naf: txt(r.codeNAF),
      adresse: txt(a && a.lieu), cp: txt(a && a.codePostal), ville: txt(a && a.ville), lat: a && a.lat, lon: a && a['long'],
      activites: (r.activites || []).map(function (x) { return txt(x && x.nom); }).filter(Boolean),
      produits: (r.productions || []).map(function (x) { return txt(x && x.nom); }).filter(Boolean).filter(function (x, i, l) { return l.indexOf(x) === i; }),
      etat: c ? c.etatCertification : '', organisme: txt(c && c.organisme), depuis: String((c && c.dateEngagement) || '').slice(0, 10), mixte: r.mixite === 'Oui',
      particuliers: v.venteParticuliers === true, gros: v.venteProsGros === true, detail: v.venteProsDetail === true, restauration: v.venteRestauCommerciale === true, cantines: v.venteRestauCollective === true,
      sites: (r.siteWebs || []).map(site).filter(Boolean)
    };
  }
  function csv(l) {
    var tete = ['organic_number', 'name', 'siret', 'naf', 'address', 'postcode', 'city', 'activities', 'products', 'status', 'certifier', 'engaged_on', 'mixed_farm', 'sells_to_consumers', 'wholesale', 'retail', 'catering', 'canteens', 'website', 'latitude', 'longitude'];
    return [tete.join(',')].concat(l.map(function (x) {
      return [x.numero, x.nom, x.siret, x.naf, x.adresse, x.cp, x.ville, x.activites.join(' | '), x.produits.join(' | '), x.etat, x.organisme, x.depuis, x.mixte ? 'yes' : 'no', x.particuliers ? 'yes' : 'no', x.gros ? 'yes' : 'no', x.detail ? 'yes' : 'no', x.restauration ? 'yes' : 'no', x.cantines ? 'yes' : 'no', x.sites[0] || '', x.lat, x.lon]
        .map(function (c) { return '"' + neutre(String(c == null ? '' : c)).replace(/"/g, '""') + '"'; }).join(',');
    })).join('\r\n');
  }

  function init() {
    var boite = $('bio'), res = $('bio-res'), bouton = $('bio-go');
    if (!boite) return;
    var q = new URLSearchParams(location.search);
    if (q.get('dep')) $('bio-dep').value = q.get('dep');
    if (q.get('act') && ACT_URL[q.get('act')]) $('bio-act').value = q.get('act');
    if (q.get('ou')) $('bio-ou').value = q.get('ou');
    if (q.get('prod')) $('bio-prod').value = q.get('prod');
    boite.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var dep = $('bio-dep').value.trim().toUpperCase(), act = $('bio-act').value, ou = $('bio-ou').value.trim(), produit = $('bio-prod').value.trim(), part = $('bio-part').checked;
      if (/^\d$/.test(dep)) dep = '0' + dep;
      if (!/^(\d{2,3}|2A|2B)$/.test(dep)) { res.innerHTML = '<p class="erreur">' + t('Type a département number (69, 2A, 971…).', 'Tapez un numéro de département (69, 2A, 971…).') + '</p>'; return; }
      var params = { departements: dep };
      if (act) params.activite = act;
      if (produit.length >= 2) params.produit = produit;
      bouton.disabled = true;
      res.innerHTML = '<p class="petit">' + t('Reading the Agence Bio directory…', 'Lecture de l’annuaire de l’Agence Bio…') + '</p>';
      tout(params).then(function (r) {
        var lignes = r.lignes.map(propre).filter(function (x) { return x.etat === 'ENGAGEE' && x.nom; });
        var coupe = r.coupe;
        if (ou) {
          var cp = /^\d{5}$/.test(ou), nom = simple(ou);
          lignes = lignes.filter(function (x) { return cp ? x.cp === ou : simple(x.ville) === nom || simple(x.ville).indexOf(nom + ' ') === 0; });
        }
        if (part) lignes = lignes.filter(function (x) { return x.particuliers; });
        if (!lignes.length) {
          res.innerHTML = '<p class="erreur">' + t('No certified operator found. Check the département number, or remove a filter.', 'Aucun opérateur engagé trouvé. Vérifiez le numéro de département, ou retirez un filtre.') + '</p>';
          return;
        }
        var par = {}, sites = 0, particuliers = 0;
        lignes.forEach(function (x) { x.activites.forEach(function (a) { par[a] = (par[a] || 0) + 1; }); if (x.sites.length) sites += 1; if (x.particuliers) particuliers += 1; });
        lignes.sort(function (a, b) { return (b.sites.length ? 1 : 0) - (a.sites.length ? 1 : 0) || String(b.depuis).localeCompare(String(a.depuis)); });
        var h = '<div class="resultat"><p class="grand"><strong>' + lignes.length + '</strong> ' + (lignes.length > 1 ? t('certified organic operators', 'opérateurs engagés en bio') : t('certified organic operator', 'opérateur engagé en bio')) + '</p>' +
          '<p class="quoi">' + Object.keys(par).sort(function (a, b) { return par[b] - par[a]; }).map(function (k) { return esc(libAct(k).toLowerCase()) + ' : ' + par[k]; }).join(' · ') + '</p>' +
          '<p class="petit">' + sites + t(' with a website · ', ' avec un site web · ') + particuliers + t(' sell to consumers', ' vendent aux particuliers') + '</p>' +
          (coupe ? '<p class="petit">' + t('Only the first ' + MAX + ' operators of the département were read: add an activity or a product.', 'Seuls les ' + MAX + ' premiers opérateurs du département ont été lus : ajoutez une activité ou un produit.') + '</p>' : '') +
          '<p><button type="button" class="copier" id="bio-csv">' + t('Download CSV', 'Télécharger le CSV') + '</button></p>' +
          (boite.getAttribute('data-robot') ? '<p class="petit">' + t('All of France, every activity and product, and only the new or changed operators each week: ', 'Toute la France, toutes les activités et tous les produits, et seulement les opérateurs nouveaux ou modifiés chaque semaine : ') +
            '<a href="https://apify.com/euroscrape/france-organic-operators" rel="noopener">France Organic Operators</a>.</p>' : '') +
          '<table class="chiffres"><thead><tr><th>' + t('Operator', 'Opérateur') + '</th><th>' + t('Activity', 'Activité') + '</th><th>' + t('Products', 'Productions') + '</th></tr></thead><tbody>' +
          lignes.slice(0, 200).map(function (x) {
            return '<tr><td><strong>' + esc(x.nom) + '</strong><br><span class="petit">' + esc(x.cp) + ' ' + esc(x.ville) + (x.depuis ? t(' · certified since ', ' · engagé depuis ') + esc(x.depuis.slice(0, 4)) : '') + '</span>' +
              (x.sites[0] ? ' <a class="petit" href="' + esc(sur(x.sites[0])) + '" rel="noopener nofollow">' + t('website', 'site') + '</a>' : '') + '</td>' +
              '<td>' + esc(x.activites.map(libAct).join(', ')) + (x.particuliers ? '<br><span class="petit">' + t('sells to consumers', 'vente aux particuliers') + '</span>' : '') + '</td>' +
              '<td class="petit">' + esc(x.produits.slice(0, 3).join(' · ')) + (x.produits.length > 3 ? ' · +' + (x.produits.length - 3) : '') + '</td></tr>';
          }).join('') + '</tbody></table>' +
          (lignes.length > 200 ? '<p class="petit">' + t('The table shows 200; the CSV has all ' + lignes.length + '.', 'Le tableau en montre 200 ; le CSV les contient tous (' + lignes.length + ').') + '</p>' : '') + '</div>';
        res.innerHTML = h;
        $('bio-csv').addEventListener('click', function () {
          var a = document.createElement('a');
          a.href = URL.createObjectURL(new Blob(['﻿' + csv(lignes)], { type: 'text/csv;charset=utf-8' }));
          a.download = t('organic-operators-', 'operateurs-bio-') + dep.toLowerCase() + (act ? '-' + act.toLowerCase() : '') + '.csv';
          document.body.appendChild(a); a.click(); a.remove();
        });
      }).catch(function (e) {
        if (window.console) console.error('operateurs-bio', e);
        res.innerHTML = '<p class="erreur">' + t('The Agence Bio service did not answer. Try again in a minute.', 'Le service de l’Agence Bio n’a pas répondu. Réessayez dans une minute.') + '</p>';
      }).then(function () { bouton.disabled = false; });
    });
    if (q.get('dep')) boite.requestSubmit ? boite.requestSubmit() : bouton.click();
  }
  init();
})();
