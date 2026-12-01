/* Nouvelles entreprises sans nom de domaine (30/11/2026).
   Lit les créations du BODACC (DILA) d'un département depuis le navigateur, garde les sociétés (jamais les entrepreneurs
   individuels, qui sont des personnes), écarte comme le robot les sociétés civiles, holdings et immatriculations « sans activité »,
   devine les noms de domaine à leur nom (même règle que no-website-leads : moteur/contacts.js domainesDevines) et demande au DNS
   public (DNS over HTTPS de Google, sinon Cloudflare) s'ils existent. Rien ne passe par EuroScrape, rien n'est enregistré.
   Bilingue : les textes suivent la langue de la page (fr → /fr/outils/nouvelles-entreprises-sans-site, en → /tools/new-french-companies-without-website). */
(function () {
  var FR = document.documentElement.lang === 'fr';
  function T(fr, en) { return FR ? fr : en; }
  var LOC = FR ? 'fr-FR' : 'en-GB';
  var API = 'https://bodacc-datadila.opendatasoft.com/api/explore/v2.1/catalog/datasets/annonces-commerciales/records';
  var NWL = 'https://apify.com/euroscrape/no-website-leads';
  var MAX = 150, PARALLELE = 8, PAR_SOCIETE = 6;
  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function neutre(s) { return /^[=+@\t\r]/.test(s) || /^-(?!\d+([.,]\d+)?$)/.test(s) ? "'" + s : s; }  // 30/11/2026 : une cellule « =… » venue d'une API ne devient pas une formule dans Excel
  function sur(u) { u = String(u == null ? '' : u).trim(); return /^(https?:\/\/|\/(?!\/))/i.test(u) ? u : '#'; }  // 30/11/2026 : seuls les liens http(s) ou internes (pas de « javascript: » venu d'une API)
  function iso(d) { return d.toISOString().slice(0, 10); }
  function date(s) { var p = String(s || '').slice(0, 10).split('-'); return p.length === 3 ? (FR ? p[2] + '/' + p[1] + '/' + p[0] : s.slice(0, 10)) : (s || ''); }
  function json(s) { try { return typeof s === 'string' ? JSON.parse(s) : (s || {}); } catch (e) { return {}; } }
  function un(x) { return Array.isArray(x) ? x[0] : x; }
  function plat(s) { return String(s || '').toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, ''); }

  // --- mêmes règles que le robot (acteurs/no-website-leads/src/filtres.js, cas FR) ---
  var FORME_FR = /soci[ée]t[ée] civile(?! professionnelle| d'exploitation agricole)|\bsci\b|\bscpi\b|\bsccv\b|groupement foncier/i;
  var POSSEDER = 'acquisition|achat|souscription|prise|propriete|detention|apport';
  var GERER = 'gestion|administration|exploitation|location|cession|vente|revente|disposition|animation|arbitrage|transfert|creation|mise en valeur|construction|renovation|amenagement|transformation|edification|prise a bail|activite';
  var LIAISON = "[\\s,;:-]+|\\bet\\b|\\bou\\b|\\bl[ae]\\b|\\bles\\b|l'|\\([^)]{0,90}\\)|en vue de la revente|sous quelque forme que ce soit|par tous moyens|par voie d'achat(?:,| ou)(?: d')? ?apport(?: ou autrement)?|directe ou indirecte";
  var DEVANT = "(?:de|des|du|d')\\s*(?:tous types de |tous les |toutes les |tous |toutes |tout |toute |un |une |la |les |l')*";
  var TITRES = "participations?|titres|valeurs mobilieres|parts sociales|parts d'interets?|droits sociaux|actions|interets dans|holding";
  var IMMEUBLES = 'immeubles?|biens(?: (?:et|ou) droits)?(?: mobiliers et)? immobiliers|droits immobiliers|terrains?|logements?|(?:son|leur|ses|ce|un) (?:propre )?patrimoine';
  var ENTETE = "(?:la societe a pour objet[^:.]{0,60}:\\s*)?";
  function debut(verbes, objets) { return new RegExp('^' + ENTETE + '(?:' + LIAISON + ')*(?:(?:' + verbes + ')(?:' + LIAISON + ')*)+' + DEVANT + '(?:' + objets + ')'); }
  var HOLDING_FR = debut(POSSEDER + '|' + GERER, TITRES);
  var POSSEDE_IMMEUBLES_FR = debut(POSSEDER + '|' + GERER, IMMEUBLES);
  var VERBE_DE_POSSESSION = new RegExp('\\b(?:' + POSSEDER + ')\\b');
  function sansBesoinDeSite(s) {
    if (s.sansActivite) return true;
    if (FORME_FR.test(s.forme || '')) return true;
    var texte = plat(s.activite).replace(/[’‘`´]/g, "'").trim();
    if (/\bholding\b/.test(texte.slice(0, 100)) || HOLDING_FR.test(texte)) return true;
    var m = POSSEDE_IMMEUBLES_FR.exec(texte);
    return Boolean(m) && VERBE_DE_POSSESSION.test(m[0]);
  }
  // --- noms de domaine devinés à partir du nom (acteurs/no-website-leads/src/moteur/contacts.js, pays FR) ---
  var MOTS_JURIDIQUES = /\b(societe|ste|entreprise|ets|etablissements?|groupe|sarl|sas|sasu|eurl|sa|sci|snc|selarl|scop|holding|france|et|de|du|des|la|le|les|l|d)\b/g;
  function domainesDevines(nom, sigle) {
    var base = String(nom || '').toLowerCase().replace(/&/g, ' and ').normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/\(.*?\)/g, ' ').replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
    var sans = base.replace(MOTS_JURIDIQUES, ' ').replace(/\s+/g, ' ').trim();
    var v = [];
    function ajouter(x) { var mots = String(x || '').split(' ').filter(Boolean); if (mots.length) { v.push(mots.join('')); v.push(mots.join('-')); } }
    ajouter(sans); ajouter(base);
    var s2 = String(sigle || '').toLowerCase().replace(/[^a-z0-9]/g, '');
    if (s2.length >= 3) v.push(s2);
    var out = [];
    v.filter(function (x, i) { return x.length >= 3 && x.length <= 40 && v.indexOf(x) === i; }).forEach(function (x) { out.push(x + '.fr'); out.push(x + '.com'); });
    return out;
  }
  // --- DNS public (DNS over HTTPS) : 'adresse' (un serveur répond), 'sans_adresse' (le domaine existe, rien ne répond), null (n'existe pas), 'inconnu' ---
  function doh(nom) {
    return fetch('https://dns.google/resolve?name=' + encodeURIComponent(nom) + '&type=A').then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .catch(function () {
        return fetch('https://cloudflare-dns.com/dns-query?name=' + encodeURIComponent(nom) + '&type=A', { headers: { accept: 'application/dns-json' } })
          .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); }).catch(function () { return null; });
      });
  }
  function repond(r) { return r && r.Status === 0 && (r.Answer || []).some(function (a) { return a.type === 1 || a.type === 5; }); }
  function etatDns(d) {
    return doh(d).then(function (r) {
      if (!r) return 'inconnu';
      if (r.Status === 3) return null;
      if (repond(r)) return 'adresse';
      return doh('www.' + d).then(function (w) { return repond(w) ? 'adresse' : 'sans_adresse'; });
    });
  }
  function pool(taches, n, progres) {
    var i = 0, faites = 0, res = new Array(taches.length);
    function suivant() {
      if (i >= taches.length) return Promise.resolve();
      var k = i++;
      return taches[k]().then(function (v) { res[k] = v; faites++; if (progres) progres(faites, taches.length); return suivant(); });
    }
    var w = []; for (var j = 0; j < Math.min(n, taches.length); j++) w.push(suivant());
    return Promise.all(w).then(function () { return res; });
  }
  // --- BODACC ---
  function lire(where) {
    var acc = [];
    function suite(off) {
      var q = new URLSearchParams({ where: where, limit: '100', offset: String(off), order_by: 'dateparution desc' });
      return fetch(API + '?' + q.toString()).then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); }).then(function (d) {
        acc = acc.concat(d.results || []);
        if ((d.results || []).length === 100 && off < 900) return suite(off + 100);
        return { lignes: acc, total: d.total_count };
      });
    }
    return suite(0);
  }
  function annonce(r) {
    var p = un(json(r.listepersonnes).personne) || {};
    if (p.typePersonne !== 'pm') return { physique: true };
    var e = un(json(r.listeetablissements).etablissement) || {};
    var acte = json(r.acte);
    var siren = String((p.numeroImmatriculation || {}).numeroIdentification || un(r.registre) || '').replace(/\D/g, '').slice(0, 9);
    var nom = String(p.denomination || r.commercant || '').trim();
    var enseigne = String(p.nomCommercial || e.nomCommercial || e.enseigne || '').trim();
    if (enseigne && enseigne.toLowerCase() === nom.toLowerCase()) enseigne = '';
    return {
      physique: false, nom: nom, enseigne: enseigne, sigle: p.sigle || '', siren: siren, forme: p.formeJuridique || '',
      activite: String(e.activite || '').trim(), ville: [r.cp, r.ville].filter(Boolean).join(' '), date: r.dateparution || '',
      sansActivite: /sans activit/i.test(((acte.creation || {}).categorieCreation) || ''), url: r.url_complete || '', immat: acte.dateImmatriculation || '', debutActivite: String(acte.dateCommencementActivite || '').slice(0, 10)
    };
  }
  var ICONE = { adresse: '●', sans_adresse: '○', inconnu: '?' };
  // 30/11/2026 : même phrase d'accroche que le robot no-website-leads (src/accroche.js, format France), dans le CSV
  var MOIS_FR = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
  var PETITS_FR = { de: 1, des: 1, du: 1, la: 1, le: 1, les: 1, et: 1, en: 1, au: 1, aux: 1, sur: 1, pour: 1, 'à': 1, "d'": 1, "l'": 1 };
  var SIGLES = /^(llc|lp|llp|pllc|inc|ltd|plc|sas|sasu|sarl|eurl|sa|snc|sci|selarl|scop|ii|iii|iv|usa|uk|us|btp|it|ia|ai|3d)$/i;
  function nomLisible(n) {
    n = String(n || '').trim(); if (!n || n !== n.toUpperCase()) return n;
    return n.toLowerCase().split(/(\s+|-)/).map(function (m, i) {
      if (!m.trim() || m === '-') return m;
      if (SIGLES.test(m)) return ({ ltd: 'Ltd', inc: 'Inc' }[m] || m.toUpperCase());
      if (i > 0 && PETITS_FR[m]) return m;
      return m.replace(/^([dl]')?(\p{L})/u, function (x, apo, l) { return (apo || '') + l.toUpperCase(); });
    }).join('');
  }
  function accroche(x, domaine) {
    var nom = nomLisible(x.enseigne || x.nom); if (!nom) return '';
    // jamais la date de parution (quelques jours après l'immatriculation) : immatriculation, sinon début d'activité, sinon pas de date (comme le robot)
    function jourFr(v) { var d = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(v || '')); return d ? ((+d[3] === 1 ? '1er' : +d[3]) + ' ' + MOIS_FR[+d[2] - 1] + ' ' + d[1]) : null; }
    var debut = 'Félicitations pour la création de la société ' + nom;
    if (jourFr(x.immat)) debut = "Félicitations pour l'immatriculation de la société " + nom + ' le ' + jourFr(x.immat);
    else if (jourFr(x.debutActivite)) debut += ', qui ' + (x.debutActivite > iso(new Date()) ? 'démarre' : 'a démarré') + ' son activité le ' + jourFr(x.debutActivite);
    return domaine ? debut + ' : vous avez le nom ' + domaine + ", mais aucun site n'y est encore en ligne." : debut + " : je n'ai trouvé aucun site à son nom pour l'instant.";
  }
  function lancer(ev) {
    if (ev) ev.preventDefault();
    var dep = $('ss-dep').value, jours = +$('ss-jours').value, motBrut = $('ss-mot').value.trim(), mot = plat(motBrut);
    var depuis = iso(new Date(Date.now() - jours * 86400e3));
    var where = 'familleavis="creation" and numerodepartement="' + dep + '" and dateparution>=date\'' + depuis + '\'';
    var sortie = $('ss-res'), bouton = $('ss-go');
    bouton.disabled = true;
    sortie.innerHTML = '<div class="resultat"><p class="quoi">' + T('Lecture du BODACC…', 'Reading the BODACC…') + '</p></div>';
    lire(where).then(function (d) {
      var tous = d.lignes.map(annonce);
      var physiques = tous.filter(function (x) { return x.physique; }).length;
      var societes = tous.filter(function (x) { return !x.physique && x.nom; });
      var ecartees = societes.filter(sansBesoinDeSite).length;
      var L = societes.filter(function (x) { return !sansBesoinDeSite(x) && (!mot || plat(x.activite + ' ' + x.nom + ' ' + x.enseigne).indexOf(mot) >= 0); });
      var verifiees = L.slice(0, MAX);
      if (!verifiees.length) {
        sortie.innerHTML = '<div class="resultat"><p>' + T('Aucune société ne correspond sur la période. Essayez 30 jours ou un autre mot.', 'No company matches over the period. Try 30 days or another word.') + '</p></div>';
        return;
      }
      verifiees.forEach(function (x) { x.domaines = domainesDevines(x.nom).concat(x.enseigne ? domainesDevines(x.enseigne) : []).filter(function (v, i, a) { return a.indexOf(v) === i; }).slice(0, PAR_SOCIETE); });
      var taches = [];
      verifiees.forEach(function (x) { x.etats = {}; x.domaines.forEach(function (dm) { taches.push(function () { return etatDns(dm).then(function (s) { x.etats[dm] = s; }); }); }); });
      var quoi = sortie.querySelector('.quoi');
      return pool(taches, PARALLELE, function (f, n) { if (quoi) quoi.textContent = T('Vérification des noms de domaine : ', 'Checking domain names: ') + f + ' / ' + n; }).then(function () {
        verifiees.forEach(function (x) {
          var v = x.domaines.map(function (dm) { return x.etats[dm]; });
          x.actif = x.domaines.filter(function (dm) { return x.etats[dm] === 'adresse'; });
          x.verdict = x.actif.length ? 'actif' : (v.indexOf('sans_adresse') >= 0 ? 'enregistre' : (v.indexOf('inconnu') >= 0 ? 'inconnu' : 'aucun'));
        });
        var ordre = { aucun: 0, enregistre: 1, inconnu: 2, actif: 3 };
        verifiees.sort(function (a, b) { return ordre[a.verdict] - ordre[b.verdict] || String(b.date).localeCompare(String(a.date)); });
        var n = function (k) { return verifiees.filter(function (x) { return x.verdict === k; }).length; };
        var sans = n('aucun'), enr = n('enregistre'), actifs = n('actif');
        var h = '<div class="resultat"><p class="grand"><strong>' + sans.toLocaleString(LOC) + '</strong> ' + T('sur ', 'of ') + verifiees.length.toLocaleString(LOC) +
          T(' nouvelles sociétés n’ont aucun nom de domaine à leur nom', ' new companies have no domain name at their name') + '</p>';
        h += '<p class="quoi">' + T('Département ', 'Département ') + esc(dep) + T(', créations publiées au BODACC depuis le ', ', creations published in the BODACC since ') + date(depuis) +
          (mot ? T(', activité contenant « ', ', activity containing “') + esc(motBrut) + T(' »', '”') : '') + '. ' +
          T(enr + (enr > 1 ? ' ont' : ' a') + ' un domaine à leur nom où rien ne répond, ' + actifs + ' un domaine actif (leur site, ou celui d’un homonyme). ',
            enr + (enr === 1 ? ' has' : ' have') + ' a domain at their name where nothing answers, ' + actifs + ' an active domain (their site, or a namesake’s). ') +
          T('Écartées : ' + physiques + ' entrepreneurs individuels (des personnes, jamais affichés), ' + ecartees + ' sociétés civiles, holdings ou immatriculations sans activité.',
            'Set aside: ' + physiques + ' sole traders (people, never shown), ' + ecartees + ' property-holding, holding or no-activity companies.') +
          (L.length > MAX ? T(' Les ' + MAX + ' plus récentes sont vérifiées sur ' + L.length + '.', ' The ' + MAX + ' most recent are checked, out of ' + L.length + '.') : '') + '</p>';
        h += '<div style="overflow-x:auto"><table><thead><tr><th>' + T('Parution', 'Published') + '</th><th>' + T('Société', 'Company') + '</th><th>' + T('Activité', 'Activity') + '</th><th>' + T('Commune', 'Town') +
          '</th><th>' + T('Domaines vérifiés', 'Domains checked') + '</th></tr></thead><tbody>';
        verifiees.forEach(function (x) {
          var dom = x.domaines.map(function (dm) { var s = x.etats[dm]; return (s ? ICONE[s] : '✕') + ' ' + esc(dm); }).join('<br>');
          var badge = { aucun: T('aucun domaine', 'no domain'), enregistre: T('domaine sans site', 'domain, no site'), inconnu: T('à revoir', 'unclear'), actif: T('domaine actif', 'active domain') }[x.verdict];
          h += '<tr><td>' + date(x.date) + '</td><td>' + (x.url ? '<a href="' + esc(sur(x.url)) + '" rel="noopener" target="_blank">' + esc(x.nom) + '</a>' : esc(x.nom)) + (x.enseigne ? ' <span class="petit">(' + esc(x.enseigne) + ')</span>' : '') +
            '<br><span class="petit">' + esc(x.forme) + ' · ' + esc(badge) + '</span></td><td>' + esc(x.activite.slice(0, 140)) + '</td><td>' + esc(x.ville) + '</td><td class="petit">' + dom + '</td></tr>';
        });
        h += '</tbody></table></div><p class="petit">' + T('✕ le domaine n’existe pas · ○ il existe, rien ne répond · ● un serveur répond (le robot vérifie si c’est bien le site de la société).',
          '✕ the domain does not exist · ○ it exists, nothing answers · ● a server answers (the Actor checks whether it is really the company’s site).') + '</p>';
        var saisie = { countries: ['FR'], frDepartments: [dep], registeredInLastDays: Math.max(jours, 7), monitorName: (FR ? 'nouvelles-sans-site-' : 'new-no-website-') + dep.toLowerCase() };
        if (motBrut) saisie.activityKeywords = [motBrut];
        var s = JSON.stringify(saisie, null, 2);
        h += '<p class="ligne"><button type="button" class="copier" id="ss-csv">' + T('Télécharger le CSV (sans domaine et domaine sans site, avec une phrase d’accroche pour chacune)', 'Download the CSV (no domain, and domain without a site, with an opening line in French for each)') + '</button></p>';
        h += '<h3>' + T('Recevoir chaque semaine les nouvelles sociétés sans site', 'Get the new companies without a website every week') + '</h3><p>' + T(
          'Le robot <a href="' + NWL + '">No-Website Leads</a> fait la même chose sur toutes les créations, puis lit la page qui répond : site en construction, domaine à vendre, page d’un homonyme, date de création du domaine comparée à celle de la société. Il couvre aussi le Royaume-Uni (Companies House) et six États américains. En veille, il ne rend que les nouvelles. 0,005 $ par société sans site, les sociétés écartées ne coûtent rien. Saisie prête à coller :',
          'The <a href="' + NWL + '">No-Website Leads</a> Actor does the same on every creation, then reads the page that answers: site under construction, domain for sale, a namesake’s page, domain creation date against the company’s. It also covers the UK (Companies House) and six US states. In monitor mode it returns only the new ones. $0.005 per company without a website; companies set aside cost nothing. Ready-to-paste input:') + '</p>';
        h += '<pre><code>' + esc(s) + '</code></pre><p class="ligne"><button type="button" class="copier" id="ss-copie">' + T('Copier cette saisie', 'Copy this input') + '</button> <a class="lien-fort" href="' + NWL + '">' + T('Ouvrir le robot sur Apify →', 'Open the Actor on Apify →') + '</a></p>';
        sortie.innerHTML = h + '</div>';
        var c = $('ss-copie');
        if (c) c.addEventListener('click', function () { if (navigator.clipboard) navigator.clipboard.writeText(s); c.textContent = T('Copié', 'Copied'); });
        var v = $('ss-csv');
        if (v) v.addEventListener('click', function () {
          var entete = FR ? ['parution', 'societe', 'siren', 'forme', 'activite', 'commune', 'verdict', 'domaines_verifies', 'annonce', 'accroche'] : ['published', 'company', 'siren', 'legal_form', 'activity', 'town', 'verdict', 'domains_checked', 'notice', 'opening_line_fr'];
          var lignes = [entete].concat(verifiees.filter(function (x) { return x.verdict === 'aucun' || x.verdict === 'enregistre'; }).map(function (x) {
            var dsa = x.verdict === 'enregistre' ? x.domaines.filter(function (dm) { return x.etats[dm] === 'sans_adresse'; })[0] : '';
            return [x.date, x.nom, x.siren, x.forme, x.activite, x.ville, x.verdict === 'aucun' ? T('aucun domaine', 'no domain') : T('domaine sans site', 'domain without a site'), x.domaines.join(' '), x.url, accroche(x, dsa)];
          }));
          var csv = lignes.map(function (l) { return l.map(function (z) { z = neutre(String(z == null ? '' : z)); return /[",;\n]/.test(z) ? '"' + z.replace(/"/g, '""') + '"' : z; }).join(','); }).join('\n');
          var a = document.createElement('a');
          a.href = URL.createObjectURL(new Blob(['﻿' + csv], { type: 'text/csv;charset=utf-8' }));
          a.download = T('societes-sans-site-', 'companies-without-website-') + dep + '-' + iso(new Date()) + '.csv';
          document.body.appendChild(a); a.click(); a.remove();
        });
      });
    }).catch(function (e) {
      sortie.innerHTML = '<div class="resultat"><p class="erreur">' + T('Le BODACC n’a pas répondu (', 'The BODACC did not answer (') + esc(e.message) + T('). Réessayez dans quelques secondes.', '). Try again in a few seconds.') + '</p></div>';
    }).then(function () { bouton.disabled = false; });
  }
  document.addEventListener('DOMContentLoaded', function () {
    var f = $('ss'); if (!f) return;
    var q = new URLSearchParams(location.search);
    if (q.get('dep')) $('ss-dep').value = q.get('dep').toUpperCase();
    if (q.get('q')) $('ss-mot').value = q.get('q');
    f.addEventListener('submit', lancer);
    if (q.get('dep')) lancer();
  });
})();
