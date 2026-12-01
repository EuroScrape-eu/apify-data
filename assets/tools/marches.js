/* Appels d'offres et résultats de marchés publics de la semaine, par département (13/11/2026).
   Lit l'API open data du BOAMP (DILA) depuis le navigateur ; rien ne passe par EuroScrape. La saisie générée est celle du robot
   eu-public-tenders (mode tenders ou awards, frenchDepartments, keywords, alertes). */
(function () {
  var API = 'https://boamp-datadila.opendatasoft.com/api/explore/v2.1/catalog/datasets/boamp/records';
  var ROBOT = 'https://apify.com/euroscrape/eu-public-tenders';
  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function sur(u) { u = String(u == null ? '' : u).trim(); return /^(https?:\/\/|\/(?!\/))/i.test(u) ? u : '#'; }  // 30/11/2026 : seuls les liens http(s) ou internes (pas de « javascript: » venu d'une API)
  function iso(d) { return d.toISOString().slice(0, 10); }
  function fr(s) { var p = String(s || '').slice(0, 10).split('-'); return p.length === 3 ? p[2] + '/' + p[1] + '/' + p[0] : ''; }
  function liste(v) { return Array.isArray(v) ? v.join(', ') : (v || ''); }
  function lire(where) {
    var acc = [];
    function suite(off) {
      var q = new URLSearchParams({ where: where, limit: '100', offset: String(off), order_by: 'dateparution desc',
        select: 'idweb,objet,nomacheteur,dateparution,datelimitereponse,type_marche,procedure_libelle,titulaire,descripteur_libelle,url_avis,nature' });
      return fetch(API + '?' + q.toString()).then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); }).then(function (d) {
        acc = acc.concat(d.results || []);
        if ((d.results || []).length === 100 && off < 400) return suite(off + 100);
        return { lignes: acc, total: d.total_count };
      });
    }
    return suite(0);
  }
  function lancer(ev) {
    if (ev) ev.preventDefault();
    var dep = $('mp-dep').value, jours = +$('mp-jours').value, mode = $('mp-mode').value, mot = $('mp-mot').value.trim();
    var depuis = iso(new Date(Date.now() - jours * 86400e3));
    var where = 'code_departement="' + dep + '" and dateparution>=date\'' + depuis + '\' and nature="' + (mode === 'awards' ? 'ATTRIBUTION' : 'APPEL_OFFRE') + '"';
    if (mot) where += ' and (search(objet, "' + mot.replace(/["\\]/g, ' ') + '") or search(descripteur_libelle, "' + mot.replace(/["\\]/g, ' ') + '"))';
    var sortie = $('mp-res'), bouton = $('mp-go');
    bouton.disabled = true;
    sortie.innerHTML = '<div class="resultat"><p class="quoi">Lecture du BOAMP…</p></div>';
    lire(where).then(function (d) {
      var L = d.lignes, aw = mode === 'awards';
      var h = '<div class="resultat"><p class="grand"><strong>' + L.length.toLocaleString('fr-FR') + '</strong> ' + (aw ? (L.length > 1 ? 'résultats de marché' : 'résultat de marché') : (L.length > 1 ? 'avis de marché' : 'avis de marché')) + '</p>';
      h += '<p class="quoi">Publiés au BOAMP depuis le ' + fr(depuis) + ' pour le département ' + esc(dep) + (mot ? ', « ' + esc(mot) + ' »' : '') + ', lus en direct le ' +
        new Date().toLocaleString('fr-FR', { dateStyle: 'long', timeStyle: 'short' }) + '.' + (d.total > L.length ? ' Seuls les ' + L.length + ' plus récents ont été lus.' : '') + '</p>';
      if (!L.length) { sortie.innerHTML = h + '<p>Aucun avis sur la période.</p></div>'; bouton.disabled = false; return; }
      h += '<div style="overflow-x:auto"><table><thead><tr><th>Parution</th><th>Objet</th><th>Acheteur</th><th>Type</th><th>' + (aw ? 'Titulaire' : 'Date limite') + '</th></tr></thead><tbody>';
      L.forEach(function (x) {
        h += '<tr><td>' + fr(x.dateparution) + '</td><td><a href="' + esc(sur(x.url_avis)) + '" rel="noopener" target="_blank">' + esc(String(x.objet || '').slice(0, 180)) + '</a></td><td>' +
          esc(x.nomacheteur) + '</td><td>' + esc(liste(x.type_marche)) + '</td><td>' + (aw ? esc(liste(x.titulaire).slice(0, 120)) : fr(x.datelimitereponse)) + '</td></tr>';
      });
      h += '</tbody></table></div>';
      var saisie = { mode: aw ? 'awards' : 'tenders', frenchDepartments: [dep], publishedWithinDays: 7, language: 'fr', monitorName: 'marches-' + dep.toLowerCase() };
      if (mot) saisie.keywords = [mot];
      var s = JSON.stringify(saisie, null, 2);
      h += '<h3>Les recevoir chaque matin</h3><p>Le robot <a href="' + ROBOT + '">EU Public Tenders</a> lit le BOAMP, TED (toute l’Europe) et les données essentielles des marchés, ' +
        'filtre par mots, codes CPV, montant et date limite, et peut envoyer chaque nouvel avis sur Slack, Telegram, Discord ou un webhook. ' + (aw ? '0,005 $ par résultat de marché' : '0,003 $ par avis') + ', sans abonnement. Saisie prête à coller (planifiez-la chaque jour) :</p>';
      h += '<pre><code>' + esc(s) + '</code></pre><p class="ligne"><button type="button" class="copier" id="mp-copie">Copier cette saisie</button> <a class="lien-fort" href="' + ROBOT + '">Ouvrir le robot sur Apify →</a></p>';
      sortie.innerHTML = h + '</div>';
      var c = $('mp-copie');
      if (c) c.addEventListener('click', function () { if (navigator.clipboard) navigator.clipboard.writeText(s); c.textContent = 'Copié'; });
    }).catch(function (e) {
      sortie.innerHTML = '<div class="resultat"><p class="erreur">Le BOAMP n’a pas répondu (' + esc(e.message) + '). Réessayez dans quelques secondes.</p></div>';
    }).then(function () { bouton.disabled = false; });
  }
  document.addEventListener('DOMContentLoaded', function () {
    var f = $('mp'); if (!f) return;
    var q = new URLSearchParams(location.search);
    if (q.get('dep')) $('mp-dep').value = q.get('dep').toUpperCase();
    if (q.get('q')) $('mp-mot').value = q.get('q');
    f.addEventListener('submit', lancer);
    if (q.get('dep')) lancer();
  });
})();
