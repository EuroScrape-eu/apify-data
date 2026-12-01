/* EuroScrape : associations déclarées au Journal officiel cette semaine, par département (/fr/outils/nouvelles-associations,
   /tools/new-french-associations), 27/11/2026. Le navigateur interroge directement l'API ouverte de la DILA (JOAFE) : rien ne passe par nous. */
(function () {
  'use strict';
  function neutre(s) { return /^[=+@\t\r]/.test(s) || /^-(?!\d+([.,]\d+)?$)/.test(s) ? "'" + s : s; }  // 30/11/2026 : une cellule « =… » venue d'une API ne devient pas une formule dans Excel
  var FR = document.documentElement.lang === 'fr', MAX = 300;
  var BASE = 'https://journal-officiel-datadila.opendatasoft.com/api/explore/v2.1/catalog/datasets/jo_associations/records';
  var CHAMPS = 'id,numero_rna,titre,objet,typeavis,dateparution,datedeclaration,domaine_activite_libelle_categorise,adresse_actuelle,codepostal_actuel,commune_actuelle,siteweb,lieusouspref,lieupref';
  function t(en, fr) { return FR ? fr : en; }
  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function attendre(ms) { return new Promise(function (ok) { setTimeout(ok, ms); }); }
  function q(s) { return '"' + String(s).replace(/["\\]/g, ' ') + '"'; }
  function jour(n) { var d = new Date(Date.now() - n * 864e5); return d.toISOString().slice(0, 10); }
  function dep(c) { return c === '2A' ? '20A' : c === '2B' ? '20B' : c; }

  function lot(where, offset, essai) {
    var url = BASE + '?select=' + encodeURIComponent(CHAMPS) + '&where=' + encodeURIComponent(where) +
      '&order_by=' + encodeURIComponent('dateparution desc') + '&limit=100&offset=' + offset;
    return fetch(url).then(function (r) {
      if ((r.status === 429 || r.status >= 500) && essai < 3) return attendre(1500 * (essai + 1)).then(function () { return lot(where, offset, essai + 1); });
      if (!r.ok) throw new Error('http ' + r.status);
      return r.json();
    });
  }
  function domaine(x) {
    var d = x.domaine_activite_libelle_categorise; d = Array.isArray(d) ? d[0] : d;
    return d ? String(d).split('/')[0] : '';
  }
  function csv(lignes) {
    var tete = ['rna', 'name', 'purpose', 'notice', 'published', 'declared', 'activity', 'address', 'postcode', 'city', 'website', 'prefecture'];
    return [tete.join(',')].concat(lignes.map(function (x) {
      return [x.numero_rna, x.titre, x.objet, x.typeavis, x.dateparution, x.datedeclaration, (x.domaine_activite_libelle_categorise || []).join(' | '), x.adresse_actuelle, x.codepostal_actuel, x.commune_actuelle, x.siteweb, x.lieusouspref || x.lieupref]
        .map(function (v) { return '"' + neutre(String(v == null ? '' : v)).replace(/"/g, '""') + '"'; }).join(',');
    })).join('\r\n');
  }

  function init() {
    var boite = $('asso'), res = $('asso-res'), bouton = $('asso-go');
    if (!boite) return;
    var prm = new URLSearchParams(location.search);   // 28/11/2026 : préremplissage depuis les pages /fr/associations/
    if (prm.get('dep')) $('asso-dep').value = prm.get('dep');
    if (prm.get('type')) { var st = $('asso-type'); for (var i = 0; i < st.options.length; i += 1) if (st.options[i].value === prm.get('type')) st.value = prm.get('type'); }
    if (prm.get('jours')) { var sj = $('asso-jours'); for (var j = 0; j < sj.options.length; j += 1) if (sj.options[j].value === prm.get('jours')) sj.value = prm.get('jours'); }
    boite.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var d = $('asso-dep').value, type = $('asso-type').value, jours = Number($('asso-jours').value) || 7, mot = $('asso-mot').value.trim();
      var where = 'typeavis=' + q(type) + ' and departement_code=' + q(dep(d)) + ' and dateparution>=' + q(jour(jours));
      if (mot) where += ' and (search(titre, ' + q(mot) + ') or search(objet, ' + q(mot) + '))';
      bouton.disabled = true;
      res.innerHTML = '<p class="petit">' + t('Reading the Journal officiel…', 'Lecture du Journal officiel…') + '</p>';
      var lignes = [], total = 0;
      function suite(off) {
        return lot(where, off, 0).then(function (r) {
          total = r.total_count || 0; lignes = lignes.concat(r.results || []);
          if ((r.results || []).length === 100 && lignes.length < Math.min(total, MAX)) return suite(off + 100);
        });
      }
      suite(0).then(function () {
        if (!lignes.length) {
          res.innerHTML = '<p class="erreur">' + t('No notice of this type in this département over the period' + (mot ? ' with this word' : '') + '.', 'Aucune annonce de ce type dans ce département sur la période' + (mot ? ' avec ce mot' : '') + '.') + '</p>';
          return;
        }
        var parDom = {};
        lignes.forEach(function (x) { var k = domaine(x) || t('not stated', 'non précisé'); parDom[k] = (parDom[k] || 0) + 1; });
        var tops = Object.keys(parDom).sort(function (a, b) { return parDom[b] - parDom[a]; }).slice(0, 3);
        var h = '<div class="resultat"><p class="grand"><strong>' + total + '</strong> ' + t('notices', 'annonces') + '</p>' +
          '<p class="quoi">' + esc(type) + ' · ' + t('last ', '') + jours + t(' days', ' derniers jours') + (mot ? ' · « ' + esc(mot) + ' »' : '') + '</p>' +
          '<p class="petit">' + t('Most frequent activities: ', 'Activités les plus fréquentes : ') + tops.map(function (k) { return esc(k) + ' (' + parDom[k] + ')'; }).join(', ') + '</p>' +
          (total > lignes.length ? '<p class="petit">' + t('Only the latest ' + lignes.length + ' are listed: shorten the period, add a word, or use the robot below.', 'Seules les ' + lignes.length + ' dernières sont listées : raccourcissez la période, ajoutez un mot, ou utilisez le robot ci-dessous.') + '</p>' : '') +
          '<p><button type="button" class="copier" id="asso-csv">' + t('Download CSV', 'Télécharger le CSV') + '</button></p>' +
          '<p class="petit">' + t('Every département, every week, reporting only new notices: ', 'Tous les départements, chaque semaine, avec seulement les nouvelles annonces : ') +
          '<a href="https://apify.com/euroscrape/french-associations" rel="noopener">French Associations</a>' + t(' ($0.003 per notice, first 10 of each run free).', ' (0,003 $ l’annonce, 10 premières gratuites à chaque lancement).') + '</p>' +
          '<table class="chiffres"><thead><tr><th>' + t('Association', 'Association') + '</th><th>' + t('City', 'Commune') + '</th><th>' + t('Published', 'Parution') + '</th></tr></thead><tbody>' +
          lignes.slice(0, 150).map(function (x) {
            var objet = String(x.objet || ''); if (objet.length > 220) objet = objet.slice(0, 217) + '…';
            var site = x.siteweb ? ' · <a class="petit" href="' + esc(/^https?:\/\//.test(x.siteweb) ? x.siteweb : 'https://' + x.siteweb) + '" rel="noopener nofollow">' + t('website', 'site') + '</a>' : '';
            return '<tr><td><strong>' + esc(x.titre) + '</strong><br><span class="petit">' + esc(objet) + '</span>' + site + '</td><td>' + esc(x.commune_actuelle || x.lieusouspref || '') + '</td><td>' + esc(x.dateparution) + '</td></tr>';
          }).join('') + '</tbody></table>' +
          (lignes.length > 150 ? '<p class="petit">' + t('The table shows 150; the CSV has the ' + lignes.length + ' notices read.', 'Le tableau en montre 150 ; le CSV contient les ' + lignes.length + ' annonces lues.') + '</p>' : '') + '</div>';
        res.innerHTML = h;
        $('asso-csv').addEventListener('click', function () {
          var a = document.createElement('a');
          a.href = URL.createObjectURL(new Blob(['\ufeff' + csv(lignes)], { type: 'text/csv;charset=utf-8' }));
          a.download = t('new-french-associations-', 'nouvelles-associations-') + d + '-' + jour(0) + '.csv';
          document.body.appendChild(a); a.click(); a.remove();
        });
      }).catch(function () {
        res.innerHTML = '<p class="erreur">' + t('The Journal officiel open data service did not answer. Try again in a minute.', 'Le service de données du Journal officiel n’a pas répondu. Réessayez dans une minute.') + '</p>';
      }).then(function () { bouton.disabled = false; });
    });
    if (prm.get('dep')) { if (boite.requestSubmit) boite.requestSubmit(); else bouton.click(); }
  }
  init();
})();
