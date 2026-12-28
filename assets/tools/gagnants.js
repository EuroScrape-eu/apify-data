/* EuroScrape : qui a gagné les marchés publics français (/tools/french-public-contract-winners, /fr/outils/marches-publics-attribues).
   Le navigateur lit le fichier consolidé des données essentielles de la commande publique (data.gouv.fr, Licence Ouverte 2.0) :
   rien ne passe par nous. Une ligne de la source = un titulaire ; les lignes d'un même marché se suivent et sont regroupées. */
(function () {
  'use strict';
  var FR = document.documentElement.lang === 'fr', PAGE = 200, PAGES = 5;
  var API = 'https://tabular-api.data.gouv.fr/api/resources/22847056-61df-452d-837d-8b8ceadbfc52/data/';
  var COL = ['uid', 'objet', 'montant', 'montant_anomalie', 'dateNotification', 'acheteur_id', 'acheteur_nom', 'acheteur_departement_code', 'acheteur_commune_nom',
    'titulaire_id', 'titulaire_nom', 'titulaire_commune_nom', 'titulaire_departement_code', 'titulaire_categorie', 'procedure', 'techniques', 'offresRecues', 'dureeMois', 'codeCPV', 'type'];
  function neutre(s) { return /^[=+@\t\r]/.test(s) || /^-(?!\d+([.,]\d+)?$)/.test(s) ? "'" + s : s; }
  function t(en, fr) { return FR ? fr : en; }
  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function txt(v) { return String(v == null ? '' : v).replace(/\\[rn]/g, ' ').replace(/\s+/g, ' ').trim(); }
  function nu(s) { return txt(s).normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim(); }
  function nom(s) { s = txt(s); var m = s.match(/^(.+?) \((.+)\)$/); return m && nu(m[1]) === nu(m[2]) ? m[1] : s; }
  function euros(n) { return n == null ? '—' : Number(n).toLocaleString(FR ? 'fr-FR' : 'en-GB', { maximumFractionDigits: 0 }) + ' €'; }
  function date(d) { d = String(d || '').slice(0, 10); return FR && d ? d.split('-').reverse().join('/') : d; }
  function attendre(ms) { return new Promise(function (ok) { setTimeout(ok, ms); }); }

  // La source distingue « batiment » et « bâtiment » : une lettre qui peut porter un accent devient « _ » (n'importe quel caractère),
  // puis dedans() vérifie le mot exact.
  function motifs(m) {
    m = nu(m); if (m.length > 4) m = m.replace(/([a-z]{3})[sx]$/, '$1');
    var pleins = function (x) { return x.replace(/_/g, '').length; };
    var large = m.replace(/[aeiouc ]/g, '_');
    if (pleins(large) >= 4) return [large];
    var e = m.replace(/[e ]/g, '_');
    if (pleins(e) < 3) return [m.replace(/ /g, '_')];
    var l = [e];
    e.split('').forEach(function (c, i) { if (/[aiouc]/.test(c)) { var x = e.slice(0, i) + '_' + e.slice(i + 1); if (pleins(x) >= 3) l.push(x); } });
    return l;
  }
  function dedans(texte, mot) {
    texte = ' ' + nu(texte) + ' '; mot = nu(mot); if (mot.length > 4) mot = mot.replace(/([a-z]{3})[sx]$/, '$1');
    if (mot.length <= 3) return new RegExp(' ' + mot + '[sx]? ').test(texte);
    return texte.indexOf(' ' + mot) >= 0;
  }
  function numero(s) { var c = String(s).replace(/[\s.\-]/g, ''); return /^\d{9}(\d{5})?$/.test(c) ? c : ''; }
  function condition(champId, champNom, v) {
    var n = numero(v);
    if (n) return n.length === 14 ? champId + '__exact=' + n : champId + '__greater=' + n + '00000&' + champId + '__less=' + n + '99999';
    return 'or=(' + motifs(v).map(function (m) { return champNom + '__contains.' + encodeURIComponent(m); }).join(',') + ')';
  }

  function lire(url, essai) {
    return fetch(url, { headers: { accept: 'application/json' } }).then(function (r) {
      if ((r.status === 429 || r.status >= 500) && essai < 3) return attendre(1500 * (essai + 1)).then(function () { return lire(url, essai + 1); });
      if (!r.ok) throw new Error('http ' + r.status);
      return r.json();
    });
  }
  function tout(filtre, dire) {
    var lignes = [], total = 0;
    function une(p) { return lire(API + '?' + filtre + '&columns=' + COL.join(',') + '&page_size=' + PAGE + '&page=' + p, 0); }
    function suite(p, fin) {
      if (p > fin) return { lignes: lignes, total: total, coupe: lignes.length < total };
      return Promise.all(p < fin ? [une(p), une(p + 1)] : [une(p)]).then(function (l) {
        l.forEach(function (d) { lignes = lignes.concat(d.data || []); });
        dire(lignes.length, total);
        return suite(p + 2, fin);
      });
    }
    return une(1).then(function (d) {
      total = (d.meta && d.meta.total) || 0; lignes = d.data || [];
      dire(lignes.length, total);
      return suite(2, Math.min(PAGES, Math.ceil(total / PAGE)));
    });
  }
  function marches(lignes) {
    var l = [], g = null;
    lignes.forEach(function (r) {
      if (!g || g.uid !== r.uid) {
        g = { uid: r.uid, objet: txt(r.objet), date: String(r.dateNotification || '').slice(0, 10), acheteur: nom(r.acheteur_nom), acheteurId: txt(r.acheteur_id), dep: txt(r.acheteur_departement_code), ville: txt(r.acheteur_commune_nom),
          montant: r.montant_anomalie === 'aberrant' || r.montant == null ? null : Number(r.montant), faux: r.montant_anomalie === 'aberrant' ? r.montant : null,
          procedure: txt(r.procedure), cadre: /accord-cadre/i.test(r.techniques || ''), offres: r.offresRecues, mois: r.dureeMois, cpv: txt(r.codeCPV), type: txt(r.type), gagnants: [] };
        l.push(g);
      }
      if (r.titulaire_id && !g.gagnants.some(function (x) { return x.id === r.titulaire_id; })) g.gagnants.push({ id: txt(r.titulaire_id), nom: /[a-z]/i.test(nom(r.titulaire_nom)) ? nom(r.titulaire_nom) : t('not identified', 'non identifié') + ' (' + txt(r.titulaire_id) + ')', flou: !/[a-z]/i.test(nom(r.titulaire_nom)), ville: txt(r.titulaire_commune_nom), dep: txt(r.titulaire_departement_code) });
    });
    return l;
  }
  function classement(l, cle) {
    var m = {};
    l.forEach(function (x) { cle(x).forEach(function (k) { if (!k.nom || k.flou) return; var c = String(k.id).slice(0, 9) || k.nom; m[c] = m[c] || { nom: k.nom, n: 0 }; m[c].n += 1; }); });
    return Object.keys(m).map(function (k) { return m[k]; }).sort(function (a, b) { return b.n - a.n; }).slice(0, 5);
  }
  function csv(l) {
    var tete = ['award_date', 'object', 'buyer', 'buyer_siret', 'buyer_department', 'winners', 'winner_ids', 'winner_cities', 'amount_eur', 'declared_amount_looks_wrong', 'framework_agreement', 'procedure', 'bids_received', 'duration_months', 'cpv', 'type', 'source_url'];
    return [tete.join(',')].concat(l.map(function (x) {
      return [x.date, x.objet, x.acheteur, x.acheteurId, x.dep, x.gagnants.map(function (g) { return g.nom; }).join(' | '), x.gagnants.map(function (g) { return g.id; }).join(' | '), x.gagnants.map(function (g) { return g.ville; }).join(' | '),
        x.montant, x.faux == null ? '' : x.faux, x.cadre ? 'yes' : 'no', x.procedure, x.offres, x.mois, x.cpv, x.type, API + '?uid__exact=' + encodeURIComponent(x.uid)]
        .map(function (c) { return '"' + neutre(String(c == null ? '' : c)).replace(/"/g, '""') + '"'; }).join(',');
    })).join('\r\n');
  }

  function init() {
    var boite = $('gagnants'), res = $('gagnants-res'), bouton = $('gagnants-go');
    if (!boite) return;
    var prm = new URLSearchParams(location.search), noms = { ent: ['entreprise', 'company'], ach: ['acheteur', 'buyer'], mot: ['mot', 'word'], dep: ['dep'], per: ['periode', 'period'] }, auto = false;
    Object.keys(noms).forEach(function (k) { noms[k].forEach(function (n) { var v = prm.get(n); if (!v) return; if (k === 'per') { if (/^(3|12|36|0)$/.test(v)) $('gagnants-per').value = v; } else { $('gagnants-' + k).value = v; auto = true; } }); });
    boite.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var ent = $('gagnants-ent').value.trim(), ach = $('gagnants-ach').value.trim(), mot = $('gagnants-mot').value.trim(), dep = $('gagnants-dep').value.trim().toUpperCase(), per = Number($('gagnants-per').value);
      if (/^\d$/.test(dep)) dep = '0' + dep;
      if (/^\d{5}$/.test(dep)) dep = /^9[78]/.test(dep) ? dep.slice(0, 3) : /^20[01]/.test(dep) ? '2A' : /^20/.test(dep) ? '2B' : dep.slice(0, 2);
      var court = [ent, ach, mot].some(function (x) { return x && nu(x).length < 3; });
      if (court || (dep && !/^(0[1-9]|[1-8]\d|9[0-5]|2[AB]|9[78]\d)$/.test(dep)) || !(ent || ach || mot || dep)) {
        res.innerHTML = '<p class="erreur">' + (court ? t('Type at least 3 letters.', 'Tapez au moins 3 lettres.') : dep ? t('This département number does not exist.', 'Ce numéro de département n’existe pas.') : t('Fill in at least one field.', 'Remplissez au moins un champ.')) + '</p>'; return;
      }
      var f = ['donneesActuelles__exact=true', 'dateNotification__less=' + new Date().toISOString().slice(0, 10)];
      if (per) { var d = new Date(); d.setMonth(d.getMonth() - per); f.push('dateNotification__greater=' + d.toISOString().slice(0, 10)); }
      if (ent) f.push(condition('titulaire_id', 'titulaire_nom', ent));
      if (ach) f.push(condition('acheteur_id', 'acheteur_nom', ach));
      if (mot) f.push('or=(' + motifs(mot).map(function (m) { return 'objet__contains.' + encodeURIComponent(m); }).join(',') + ')');
      if (dep) f.push('acheteur_departement_code__exact=' + dep);
      bouton.disabled = true;
      res.innerHTML = '<p class="petit" id="gagnants-etat">' + t('Reading the official file… (up to 20 seconds over several years)', 'Lecture du fichier officiel… (jusqu’à 20 secondes sur plusieurs années)') + '</p>';
      tout(f.join('&'), function (n, total) { var e = $('gagnants-etat'); if (e) e.textContent = t('Reading: ', 'Lecture : ') + n + ' / ' + total; }).then(function (r) {
        var l = marches(r.lignes.filter(function (x) {
          return (!ent || numero(ent) || dedans(x.titulaire_nom, ent)) && (!ach || numero(ach) || dedans(x.acheteur_nom, ach)) && (!mot || dedans(x.objet, mot));
        }));
        if (!l.length) { res.innerHTML = '<p class="erreur">' + t('No awarded contract found. Try a longer period, a shorter name or the SIREN number.', 'Aucun marché attribué trouvé. Essayez une période plus longue, un nom plus court ou le numéro SIREN.') + '</p>'; return; }
        var montants = l.filter(function (x) { return x.montant > 0; }).map(function (x) { return x.montant; }).sort(function (a, b) { return a - b; });
        var med = montants.length ? montants[Math.floor((montants.length - 1) / 2)] : null;
        var top = ent && !ach ? classement(l, function (x) { return [{ id: x.acheteurId, nom: x.acheteur }]; }) : classement(l, function (x) { return x.gagnants; });
        var h = '<div class="resultat"><p class="grand"><strong>' + l.length.toLocaleString(FR ? 'fr-FR' : 'en-GB') + '</strong> ' + (l.length > 1 ? t('awarded contracts', 'marchés attribués') : t('awarded contract', 'marché attribué')) + (r.coupe ? t(' (the most recent ones)', ' (les plus récents)') : '') + '</p>' +
          '<p class="quoi">' + (med == null ? '' : t('Median amount: ', 'Montant médian : ') + esc(euros(med)) + ' · ') + t('from ', 'du ') + esc(date(l[l.length - 1].date)) + t(' to ', ' au ') + esc(date(l[0].date)) + '</p>' +
          (top.length > 1 ? '<p class="petit">' + (ent && !ach ? t('Main buyers: ', 'Principaux acheteurs : ') : t('Most frequent winners: ', 'Gagnants les plus fréquents : ')) + top.map(function (x) { return esc(x.nom) + ' (' + x.n + ')'; }).join(' · ') + '</p>' : '') +
          (r.coupe ? '<p class="petit">' + t('The source has ' + r.total + ' lines for this search; only the ' + r.lignes.length + ' most recent were read here. Add a word or a département to narrow it, or get them all with the ', 'La source a ' + r.total + ' lignes pour cette recherche ; seules les ' + r.lignes.length + ' plus récentes sont lues ici. Ajoutez un mot ou un département, ou récupérez tout avec le robot ') +
            '<a href="https://apify.com/euroscrape/eu-public-tenders" rel="noopener">EU Public Tenders</a>.</p>' : '') +
          '<p><button type="button" class="copier" id="gagnants-csv">' + t('Download CSV', 'Télécharger le CSV') + '</button></p>' +
          '<table class="chiffres"><thead><tr><th>' + t('Contract', 'Marché') + '</th><th>' + t('Winner', 'Gagnant') + '</th><th class="n">' + t('Amount', 'Montant') + '</th></tr></thead><tbody>' +
          l.slice(0, 100).map(function (x) {
            return '<tr><td>' + esc(x.objet.length > 180 ? x.objet.slice(0, 177) + '…' : x.objet) + '<br><span class="petit">' + esc(date(x.date)) + ' · ' + esc(x.acheteur) + (x.dep ? ' (' + esc(x.dep) + ')' : '') + '</span></td>' +
              '<td>' + x.gagnants.slice(0, 4).map(function (g) { var s = /^\d{14}$/.test(g.id) ? g.id.slice(0, 9) : ''; return (s ? '<a href="https://annuaire-entreprises.data.gouv.fr/entreprise/' + s + '" rel="noopener nofollow">' + esc(g.nom) + '</a>' : esc(g.nom)) + (g.ville ? ' <span class="petit">' + esc(g.ville) + '</span>' : ''); }).join('<br>') + (x.gagnants.length > 4 ? '<br><span class="petit">+ ' + (x.gagnants.length - 4) + '</span>' : '') + '</td>' +
              '<td class="n">' + (x.faux != null ? '<span class="petit">' + t('typing error at the buyer', 'erreur de saisie de l’acheteur') + '</span>' : esc(euros(x.montant))) + (x.cadre ? '<br><span class="petit">' + t('framework', 'accord-cadre') + '</span>' : '') + (x.offres ? '<br><span class="petit">' + esc(x.offres) + ' ' + (x.offres > 1 ? t('bids', 'offres') : t('bid', 'offre')) + '</span>' : '') + '</td></tr>';
          }).join('') + '</tbody></table>' + (l.length > 100 ? '<p class="petit">' + t('The table shows 100; the CSV has all ' + l.length + '.', 'Le tableau en montre 100 ; le CSV les contient tous (' + l.length + ').') + '</p>' : '') + '</div>';
        res.innerHTML = h;
        $('gagnants-csv').addEventListener('click', function () {
          var a = document.createElement('a');
          a.href = URL.createObjectURL(new Blob(['\ufeff' + csv(l)], { type: 'text/csv;charset=utf-8' }));
          a.download = t('awarded-contracts-', 'marches-attribues-') + (nu([ent, ach, mot, dep].filter(Boolean).join(' ')).replace(/ /g, '-') || 'france') + '.csv';
          document.body.appendChild(a); a.click(); a.remove();
        });
      }).catch(function (e) {
        if (window.console) console.error('gagnants', e);
        res.innerHTML = '<p class="erreur">' + t('The official file did not answer in time. Shorten the period or try again in a minute.', 'Le fichier officiel n’a pas répondu à temps. Raccourcissez la période ou réessayez dans une minute.') + '</p>';
      }).then(function () { bouton.disabled = false; });
    });
    if (auto) { if (boite.requestSubmit) boite.requestSubmit(); else bouton.click(); }
  }
  init();
})();
