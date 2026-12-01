/* EuroScrape : artisans et entreprises RGE d'une commune (/tools/rge-certified-contractors-france, /fr/outils/artisans-rge), 28/11/2026.
   Le navigateur lit l'annuaire officiel des entreprises RGE publié par l'ADEME (data.ademe.fr, Licence Ouverte) : rien ne passe
   par nous. Ni téléphone ni e-mail ici : seulement l'entreprise, ses qualifications, l'organisme, la validité et le certificat. */
(function () {
  'use strict';
  function neutre(s) { return /^[=+@\t\r]/.test(s) || /^-(?!\d+([.,]\d+)?$)/.test(s) ? "'" + s : s; }  // 30/11/2026 : une cellule « =… » venue d'une API ne devient pas une formule dans Excel
  var FR = document.documentElement.lang === 'fr', PAGE = 1000, MAX = 6000;
  var BASE = 'https://data.ademe.fr/data-fair/api/v1/datasets/liste-des-entreprises-rge-2/lines';
  var CHAMPS = 'siret,nom_entreprise,code_postal,commune,domaine,meta_domaine,nom_qualification,code_qualification,organisme,lien_date_fin,url_qualification,latitude,longitude';
  // familles de travaux → domaines de la source
  var FAMILLES = {
    isolation: ['Isolation des combles perdus', "Isolation des murs par l'extérieur", 'Isolation des planchers bas', "Isolation des toitures terrasses ou des toitures par l'extérieur", "Isolation par l'intérieur des murs ou rampants de toitures  ou plafonds"],
    pac: ['Pompe à chaleur : chauffage', 'Chauffe-Eau Thermodynamique'],
    bois: ['Chaudière bois', 'Poêle ou insert bois'],
    gaz: ['Chaudière condensation ou micro-cogénération gaz ou fioul'],
    solaire: ['Panneaux solaires photovoltaïques', 'Chauffage et/ou eau chaude solaire'],
    fenetres: ["Fenêtres, volets, portes donnant sur l'extérieur", 'Fenêtres de toit'],
    ventilation: ['Ventilation mécanique'],
    audit: ['Audit énergétique Maison individuelle', 'Audit énergétique Logement collectif'],
    globale: ['Projet complet de rénovation'],
    etudes: ['Architecte', 'Etude thermique reglementaire', 'Etude enveloppe du bâtiment', 'Etude système technique bâtiment', 'Etude solaire photovoltaïque', 'Etude solaire thermique', 'Etude bois énergie', 'Etude forage géothermique', 'Etude eclairage', 'Etude ACV', 'Commisionnement']
  };
  function t(en, fr) { return FR ? fr : en; }
  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function sur(u) { u = String(u == null ? '' : u).trim(); return /^(https?:\/\/|\/(?!\/))/i.test(u) ? u : '#'; }  // 30/11/2026 : seuls les liens http(s) ou internes (pas de « javascript: » venu d'une API)
  function attendre(ms) { return new Promise(function (ok) { setTimeout(ok, ms); }); }
  function txt(v) { return String(v == null ? '' : v).replace(/\s+/g, ' ').trim(); }
  function simple(s) { return txt(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().replace(/-/g, ' ').replace(/^(ST|SAINT) /, 'SAINT ').replace(/^(STE|SAINTE) /, 'SAINTE '); }
  function titre(s) { return txt(s).toLowerCase().replace(/(^|[\s'-])(\p{L})/gu, function (m, a, b) { return a + b.toUpperCase(); }); }
  function qs(v) { return '"' + String(v).replace(/["\\]/g, ' ') + '"'; }

  function page(url, essai) {
    return fetch(url, { headers: { accept: 'application/json' } }).then(function (r) {
      if ((r.status === 429 || r.status >= 500) && essai < 3) return attendre(1500 * (essai + 1)).then(function () { return page(url, essai + 1); });
      if (!r.ok) throw new Error('http ' + r.status);
      return r.json();
    });
  }
  function tout(filtre, texte) {
    var lignes = [], total = 0;
    function suite(url) {
      return page(url, 0).then(function (d) {
        lignes = lignes.concat(d.results || []); total = d.total || total;
        if (d.next && lignes.length < total && lignes.length < MAX) return suite(d.next);
        return { lignes: lignes, total: total, coupe: lignes.length < total };
      });
    }
    return suite(BASE + '?size=' + PAGE + '&select=' + encodeURIComponent(CHAMPS) + (filtre ? '&qs=' + encodeURIComponent(filtre) : '') + (texte ? '&q_fields=commune&q=' + encodeURIComponent('"' + texte + '"') : ''));   // commune entre guillemets : « SAINT ETIENNE » ne ramène pas tous les Saint-*
  }
  // Une entreprise = un SIRET ; ses qualifications, la fin de validité la plus lointaine encore en cours, un certificat.
  function entreprises(lignes) {
    var par = {};
    lignes.forEach(function (l) {
      var k = txt(l.siret) || txt(l.nom_entreprise) + '|' + txt(l.code_postal);
      var e = par[k] || (par[k] = { siret: txt(l.siret), nom: txt(l.nom_entreprise), cp: txt(l.code_postal), ville: titre(l.commune), domaines: [], codes: [], organismes: [], fin: '', certificat: '', lat: l.latitude, lon: l.longitude });
      var d = txt(l.domaine);
      if (d && d !== 'Inconnu' && d !== 'Non renseigné' && e.domaines.indexOf(d) < 0) e.domaines.push(d);
      if (txt(l.code_qualification) && e.codes.indexOf(txt(l.code_qualification)) < 0) e.codes.push(txt(l.code_qualification));
      var o = txt(l.organisme); if (o && e.organismes.indexOf(o) < 0) e.organismes.push(o);
      var f = txt(l.lien_date_fin).slice(0, 10); if (f > e.fin) e.fin = f;
      if (!e.certificat && /^https?:\/\//i.test(txt(l.url_qualification))) e.certificat = txt(l.url_qualification);
    });
    return Object.keys(par).map(function (k) { return par[k]; });
  }
  function csv(l) {
    var tete = ['siret', 'company', 'postcode', 'city', 'domains', 'qualification_codes', 'certifiers', 'valid_until', 'certificate_url', 'latitude', 'longitude'];
    return [tete.join(',')].concat(l.map(function (x) {
      return [x.siret, x.nom, x.cp, x.ville, x.domaines.join(' | '), x.codes.join(' | '), x.organismes.join(' | '), x.fin, x.certificat, x.lat, x.lon]
        .map(function (c) { return '"' + neutre(String(c == null ? '' : c)).replace(/"/g, '""') + '"'; }).join(',');
    })).join('\r\n');
  }

  function init() {
    var boite = $('rge'), res = $('rge-res'), bouton = $('rge-go');
    if (!boite) return;
    var prm = new URLSearchParams(location.search);
    if (prm.get('ou')) $('rge-ou').value = prm.get('ou');
    if (prm.get('dom') && FAMILLES[prm.get('dom')]) $('rge-dom').value = prm.get('dom');
    boite.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var ou = $('rge-ou').value.trim(), fam = $('rge-dom').value;
      if (ou.length < 2) { res.innerHTML = '<p class="erreur">' + t('Type a city name, a postcode or a département number.', 'Tapez un nom de commune, un code postal ou un numéro de département.') + '</p>'; return; }
      var x = ou.toUpperCase().replace(/\s+/g, ' ');
      if (/^\d$/.test(x)) x = '0' + x;
      var filtre = '', lieu, commune = null, texte = null;
      if (/^\d{5}$/.test(x)) { filtre = 'code_postal:' + x; lieu = x; }
      else if (/^(0[1-9]|[1-8]\d|9[0-5]|97[1-6])$/.test(x)) { filtre = 'code_postal:' + x + '*'; lieu = t('département ', 'département ') + x; }
      else if (/^2[AB]$/.test(x)) { filtre = 'code_postal:20*'; lieu = t('Corsica', 'Corse'); }
      else { commune = simple(x); texte = commune; lieu = titre(x); }
      var domaines = fam ? FAMILLES[fam] : null;
      if (domaines) filtre += (filtre ? ' AND ' : '') + 'domaine:(' + domaines.map(qs).join(' OR ') + ')';
      bouton.disabled = true;
      res.innerHTML = '<p class="petit">' + t('Reading the ADEME directory…', 'Lecture de l’annuaire de l’ADEME…') + '</p>';
      tout(filtre, texte).then(function (r) {
        var lignes = r.lignes;
        if (commune) lignes = lignes.filter(function (l) { return simple(l.commune) === commune || simple(l.commune).indexOf(commune + ' ') === 0; });
        var auj = new Date().toISOString().slice(0, 10);
        lignes = lignes.filter(function (l) { return !txt(l.lien_date_fin) || txt(l.lien_date_fin).slice(0, 10) >= auj; });
        var ents = entreprises(lignes);
        if (!ents.length) {
          res.innerHTML = '<p class="erreur">' + t('No RGE company found for “', 'Aucune entreprise RGE trouvée pour « ') + esc(ou) + t('”. Try the postcode or the département number, or another type of work.', ' ». Essayez le code postal ou le numéro de département, ou un autre type de travaux.') + '</p>';
          return;
        }
        var par = {}; ents.forEach(function (e) { e.domaines.forEach(function (d) { par[d] = (par[d] || 0) + 1; }); });
        ents.sort(function (a, b) { return b.domaines.length - a.domaines.length || a.nom.localeCompare(b.nom); });
        var h = '<div class="resultat"><p class="grand"><strong>' + ents.length + '</strong> ' + (ents.length > 1 ? t('RGE-certified companies in ', 'entreprises RGE : ') : t('RGE-certified company in ', 'entreprise RGE : ')) + esc(lieu) + '</p>' +
          '<p class="quoi">' + Object.keys(par).sort(function (a, b) { return par[b] - par[a]; }).slice(0, 8).map(function (k) { return esc(k) + ' : ' + par[k]; }).join(' · ') + '</p>' +
          '<p class="petit">' + lignes.length + t(' qualifications in force', ' qualifications en cours') + (r.coupe ? t(' · only the first ' + MAX + ' were read: narrow the search', ' · seules les ' + MAX + ' premières ont été lues : précisez la recherche') : '') + '</p>' +
          '<p><button type="button" class="copier" id="rge-csv">' + t('Download CSV', 'Télécharger le CSV') + '</button></p>' +
          (boite.getAttribute('data-robot') ? '<p class="petit">' + t('All of France with phone, e-mail, website and company profile, and only the new certifications each week: ', 'Toute la France avec téléphone, e-mail, site web et fiche d’entreprise, et seulement les nouvelles qualifications chaque semaine : ') +
            '<a href="https://apify.com/euroscrape/france-certified-companies" rel="noopener">France Certified Companies</a>.</p>' : '') +
          '<table class="chiffres"><thead><tr><th>' + t('Company', 'Entreprise') + '</th><th>' + t('RGE qualifications', 'Qualifications RGE') + '</th><th>' + t('Valid until', 'Valable jusqu’au') + '</th></tr></thead><tbody>' +
          ents.slice(0, 200).map(function (e) {
            return '<tr><td><strong>' + esc(e.nom) + '</strong><br><span class="petit">' + esc(e.cp) + ' ' + esc(e.ville) + (e.siret ? ' · SIRET ' + esc(e.siret) : '') + '</span></td>' +
              '<td class="petit">' + esc(e.domaines.slice(0, 4).join(' · ')) + (e.domaines.length > 4 ? ' · +' + (e.domaines.length - 4) : '') + (e.organismes.length ? '<br>' + esc(e.organismes.map(titre).join(', ')) : '') + '</td>' +
              '<td>' + esc(e.fin && e.fin < '2090' ? e.fin : '—') + (e.certificat ? '<br><a class="petit" href="' + esc(sur(e.certificat)) + '" rel="noopener nofollow">' + t('certificate', 'certificat') + '</a>' : '') + '</td></tr>';
          }).join('') + '</tbody></table>' +
          (ents.length > 200 ? '<p class="petit">' + t('The table shows 200; the CSV has all ' + ents.length + '.', 'Le tableau en montre 200 ; le CSV les contient toutes (' + ents.length + ').') + '</p>' : '') + '</div>';
        res.innerHTML = h;
        $('rge-csv').addEventListener('click', function () {
          var a = document.createElement('a');
          a.href = URL.createObjectURL(new Blob(['\ufeff' + csv(ents)], { type: 'text/csv;charset=utf-8' }));
          a.download = 'rge-' + ou.replace(/[^a-z0-9]+/gi, '-').toLowerCase() + (fam ? '-' + fam : '') + '.csv';
          document.body.appendChild(a); a.click(); a.remove();
        });
      }).catch(function (e) {
        if (window.console) console.error('rge', e);
        res.innerHTML = '<p class="erreur">' + t('The ADEME service did not answer. Try again in a minute.', 'Le service de l’ADEME n’a pas répondu. Réessayez dans une minute.') + '</p>';
      }).then(function () { bouton.disabled = false; });
    });
    if (prm.get('ou')) { if (boite.requestSubmit) boite.requestSubmit(); else bouton.click(); }
  }
  init();
})();
