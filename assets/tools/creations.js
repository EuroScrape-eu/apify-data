/* Entreprises créées cette semaine, par département (13/11/2026). Lit les annonces « Créations » du BODACC (DILA)
   depuis le navigateur ; rien ne passe par EuroScrape. Jamais de nom de personne : entrepreneurs individuels masqués (nom, SIREN,
   lien) et le champ « administration » (gérants) n'est jamais lu. Les SIREN des sociétés donnent la saisie de france-companies.
   29/11/2026 : bilingue, les textes suivent la langue de la page (fr → /fr/outils/creations-semaine, en → /tools/new-french-companies-this-week). */
(function () {
  var FR = document.documentElement.lang === 'fr';
  function T(fr, en) { return FR ? fr : en; }
  var LOC = FR ? 'fr-FR' : 'en-GB';
  var API = 'https://bodacc-datadila.opendatasoft.com/api/explore/v2.1/catalog/datasets/annonces-commerciales/records';
  var FC = 'https://apify.com/euroscrape/france-companies', NWL = 'https://apify.com/euroscrape/no-website-leads';
  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function neutre(s) { return /^[=+@\t\r]/.test(s) || /^-(?!\d+([.,]\d+)?$)/.test(s) ? "'" + s : s; }  // 30/11/2026 : une cellule « =… » venue d'une API ne devient pas une formule dans Excel
  function sur(u) { u = String(u == null ? '' : u).trim(); return /^(https?:\/\/|\/(?!\/))/i.test(u) ? u : '#'; }  // 30/11/2026 : seuls les liens http(s) ou internes (pas de « javascript: » venu d'une API)
  function iso(d) { return d.toISOString().slice(0, 10); }
  function fr(s) { var p = String(s || '').split('-'); return p.length === 3 ? (FR ? p[2] + '/' + p[1] + '/' + p[0] : s) : (s || ''); }
  function json(s) { try { return typeof s === 'string' ? JSON.parse(s) : (s || {}); } catch (e) { return {}; } }
  function plat(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }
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
  function ligne(r) {
    var lp = json(r.listepersonnes), p = lp.personne || {};
    if (Array.isArray(p)) p = p[0] || {};
    var le = json(r.listeetablissements), e = le.etablissement || {};
    if (Array.isArray(e)) e = e[0] || {};
    var acte = json(r.acte);
    var physique = p.typePersonne === 'pp';
    var siren = (Array.isArray(r.registre) ? r.registre[0] : String(r.registre || '').replace(/[^0-9,]/g, '').split(',')[0]) || '';
    var forme = physique ? T('Entrepreneur individuel', 'Sole trader') : (p.formeJuridique || '');
    return {
      date: r.dateparution, debut: acte.dateCommencementActivite || '', physique: physique,
      nom: physique ? null : (p.denomination || r.commercant || ''), siren: physique ? '' : siren.slice(0, 9),
      forme: forme, sci: /civile immobili/i.test(forme), activite: String(e.activite || '').slice(0, 160),
      ville: [r.cp, r.ville].filter(Boolean).join(' '), url: physique ? '' : (r.url_complete || '')
    };
  }
  function lancer(ev) {
    if (ev) ev.preventDefault();
    var dep = $('cre-dep').value, jours = +$('cre-jours').value, mot = plat($('cre-mot').value.trim()), sansSci = $('cre-sci').checked;
    var depuis = iso(new Date(Date.now() - jours * 86400e3));
    var where = 'familleavis="creation" and numerodepartement="' + dep + '" and dateparution>=date\'' + depuis + '\'';
    var sortie = $('cre-res'), bouton = $('cre-go');
    bouton.disabled = true;
    sortie.innerHTML = '<div class="resultat"><p class="quoi">' + T('Lecture du BODACC…', 'Reading the BODACC…') + '</p></div>';
    lire(where).then(function (d) {
      var tous = d.lignes.map(ligne);
      var L = tous.filter(function (x) { return !(sansSci && x.sci) && (!mot || plat(x.activite + ' ' + (x.nom || '')).indexOf(mot) >= 0); });
      var soc = L.filter(function (x) { return x.siren; });
      var ei = L.length - soc.length;
      var h = '<div class="resultat"><p class="grand"><strong>' + L.length.toLocaleString(LOC) + '</strong> ' + (FR ? (L.length > 1 ? 'créations' : 'création') : (L.length > 1 ? 'new companies' : 'new company')) + '</p>';
      h += '<p class="quoi">' + T('Annonces « Créations » publiées au BODACC depuis le ', '“Creation” notices published in the BODACC since ') + fr(depuis) + T(' dans le département ', ' for département ') + esc(dep) + ' (' + tous.length + T(' lues', ' read') +
        (sansSci ? T(', SCI exclues', ', property companies (SCI) excluded') : '') + (mot ? T(', activité contenant « ', ', activity containing “') + esc($('cre-mot').value.trim()) + T(' »', '”') : '') + T('), lues en direct le ', '), read live on ') +
        new Date().toLocaleString(LOC, { dateStyle: 'long', timeStyle: 'short' }) + '. ' + soc.length + (FR ? (soc.length > 1 ? ' sociétés, ' : ' société, ') : (soc.length > 1 ? ' companies, ' : ' company, ')) +
        ei + (FR ? (ei > 1 ? ' entrepreneurs individuels' : ' entrepreneur individuel') + ' (noms masqués).' : (ei > 1 ? ' sole traders' : ' sole trader') + ' (names withheld).') +
        (d.lignes.length >= 1000 && d.total > 1000 ? T(' Seules les 1 000 annonces les plus récentes ont été lues.', ' Only the 1,000 most recent notices were read.') : '') + '</p>';
      if (!L.length) { sortie.innerHTML = h + '<p>' + T('Aucune création ne correspond.', 'No new company matches.') + '</p></div>'; bouton.disabled = false; return; }
      h += '<div style="overflow-x:auto"><table><thead><tr><th>' + T('Parution', 'Published') + '</th><th>' + T('Entreprise', 'Company') + '</th><th>' + T('Forme', 'Legal form') + '</th><th>' + T('Activité', 'Activity') + '</th><th>' + T('Commune', 'Town') + '</th><th>' + T('Début', 'Start') + '</th></tr></thead><tbody>';
      L.slice(0, 300).forEach(function (x) {
        h += '<tr><td>' + fr(x.date) + '</td><td>' + (x.physique ? '<em>' + T('Entrepreneur individuel', 'Sole trader') + '</em>' : (x.url ? '<a href="' + esc(sur(x.url)) + '" rel="noopener" target="_blank">' + esc(x.nom) + '</a>' : esc(x.nom))) +
          '</td><td>' + esc(x.forme) + '</td><td>' + esc(x.activite) + '</td><td>' + esc(x.ville) + '</td><td>' + fr(x.debut) + '</td></tr>';
      });
      h += '</tbody></table></div>' + (L.length > 300 ? '<p class="petit">' + T('Les 300 premières affichées ; le CSV contient toutes les sociétés.', 'The first 300 are shown; the CSV holds every company.') + '</p>' : '');
      if (soc.length) {
        var saisie = JSON.stringify({ sirens: soc.map(function (x) { return x.siren; }).slice(0, 1000), findContacts: true }, null, 2);
        h += '<h3>' + T('Prospecter ces nouvelles sociétés', 'Prospect these new companies') + '</h3><p>' + T('Le robot <a href="' + FC + '">French Companies Scraper</a> ajoute le code NAF, l’effectif, les dirigeants, le numéro de TVA et, quand il existe, le site web avec ses e-mails et téléphones : 0,004 $ par société, plus 0,025 $ quand des contacts sont trouvés. Saisie prête à coller :',
          'The <a href="' + FC + '">French Companies Scraper</a> Actor adds the NAF code, headcount, directors, VAT number and, when it exists, the website with its e-mails and phones: $0.004 per company, plus $0.025 when contacts are found. Ready-to-paste input:') + '</p>';
        h += '<pre><code>' + esc(saisie.length > 1500 ? saisie.slice(0, 1500) + '\n  …' : saisie) + '</code></pre><p class="ligne"><button type="button" class="copier" id="cre-copie">' + T('Copier cette saisie', 'Copy this input') + '</button> <button type="button" class="copier" id="cre-csv">' + T('Télécharger le CSV des sociétés', 'Download the companies CSV') + '</button> <a class="lien-fort" href="' + FC + '">' + T('Ouvrir le robot sur Apify →', 'Open the Actor on Apify →') + '</a></p>';
        h += '<p class="petit">' + T('Seulement celles qui n’ont pas encore de site web (agences web, imprimeurs, enseignes) : <a href="' + NWL + '">No-Website Leads</a>. Les chiffres du mois par département : <a href="/fr/creations/">créations par département</a>.',
          'Only the ones with no website yet (web agencies, printers, signage): <a href="' + NWL + '">No-Website Leads</a>. The month’s figures by département: <a href="/fr/creations/">new companies by département</a> (in French).') + '</p>';
      }
      sortie.innerHTML = h + '</div>';
      var c = $('cre-copie');
      if (c) c.addEventListener('click', function () { if (navigator.clipboard) navigator.clipboard.writeText(saisie); c.textContent = T('Copié', 'Copied'); });
      var v = $('cre-csv');
      if (v) v.addEventListener('click', function () {
        var entete = FR ? ['parution', 'entreprise', 'siren', 'forme', 'activite', 'commune', 'debut_activite', 'annonce'] : ['published', 'company', 'siren', 'legal_form', 'activity', 'town', 'activity_start', 'notice'];
        var lignes = [entete].concat(soc.map(function (x) { return [x.date, x.nom, x.siren, x.forme, x.activite, x.ville, x.debut, x.url]; }));
        var csv = lignes.map(function (l) { return l.map(function (s) { s = neutre(String(s == null ? '' : s)); return /[",;\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; }).join(','); }).join('\n');
        var a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob(['﻿' + csv], { type: 'text/csv;charset=utf-8' }));
        a.download = T('creations-', 'new-companies-') + dep + '-' + iso(new Date()) + '.csv';
        document.body.appendChild(a); a.click(); a.remove();
      });
    }).catch(function (e) {
      sortie.innerHTML = '<div class="resultat"><p class="erreur">' + T('Le BODACC n’a pas répondu (', 'The BODACC did not answer (') + esc(e.message) + T('). Réessayez dans quelques secondes.', '). Try again in a few seconds.') + '</p></div>';
    }).then(function () { bouton.disabled = false; });
  }
  document.addEventListener('DOMContentLoaded', function () {
    var f = $('cre'); if (!f) return;
    var q = new URLSearchParams(location.search);
    if (q.get('dep')) $('cre-dep').value = q.get('dep').toUpperCase();
    if (q.get('q')) $('cre-mot').value = q.get('q');
    f.addEventListener('submit', lancer);
    if (q.get('dep')) lancer();
  });
})();
