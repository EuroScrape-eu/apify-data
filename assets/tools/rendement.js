/* EuroScrape : recherche d'une commune dans le classement du rendement locatif brut (30/11/2026).
   Lit /assets/tools/rendement-communes.json (écrit au build depuis les statistiques DVF de data.gouv.fr et la carte des loyers 2025).
   Tout se passe dans le navigateur ; rien n'est envoyé ni stocké. */
(function () {
  'use strict';
  var champ = document.getElementById('rdt-q'), sortie = document.getElementById('rdt-res');
  if (!champ || !sortie) return;
  var donnees = null, EN = champ.getAttribute('data-lang') === 'en', LOC = EN ? 'en-GB' : 'fr-FR';   // 30/11 : page anglaise /tools/french-rental-yield-by-town
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function plat(s) {
    return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[’'`\-,()\/]/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function pct(x) { return EN ? x.toFixed(1) + '%' : String(x.toFixed(1)).replace('.', ',') + '\u202f%'; }
  function eur(x, d) {
    var n = Number(x).toLocaleString(LOC, { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 });
    return EN ? '€' + n : n + '\u202f€';
  }
  function sur(u) { return /^\/(?!\/)/.test(u) ? u : '#'; }
  function charger() {
    if (!donnees) donnees = fetch('/assets/tools/rendement-communes.json').then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    });
    return donnees;
  }
  function chercher() {
    var q = plat(champ.value);
    if (q.length < 2) { sortie.innerHTML = ''; return; }
    charger().then(function (L) {
      var debut = [], dedans = [];
      L.forEach(function (c) {
        var n = plat(c.n);
        if (n.indexOf(q) === 0) debut.push(c); else if (n.indexOf(q) > 0 || c.d === q) dedans.push(c);
      });
      var res = debut.concat(dedans).slice(0, 8);
      if (!res.length) {
        sortie.innerHTML = EN
          ? '<p class="petit">No town of 10,000+ inhabitants with at least 50 apartment sales matches. For a smaller town, the DVF Actor gives the yield of every sale.</p>'
          : '<p class="petit">Aucune commune de plus de 10 000 habitants avec au moins 50 ventes d’appartements ne correspond. '
            + 'Pour une plus petite commune, le robot DVF France calcule le rendement de chaque vente.</p>';
        return;
      }
      sortie.innerHTML = '<ul>' + res.map(function (c) {
        if (EN) return '<li><strong>' + esc(c.n) + '</strong> (' + esc(c.d) + '): gross yield <strong>' + pct(c.r) + '</strong>'
          + ' — asking rent ' + eur(c.l, 2) + '/m²/month, sale price ' + eur(c.p) + '/m², ' + Number(c.v).toLocaleString(LOC) + ' sales. '
          + '<a href="' + esc(sur(c.u)) + '" hreflang="fr">Every town of the département (French page) →</a></li>';
        return '<li><strong>' + esc(c.n) + '</strong> (' + esc(c.d) + ') : rendement brut <strong>' + pct(c.r) + '</strong>'
          + ' — loyer ' + eur(c.l, 2) + '/m²/mois, prix ' + eur(c.p) + '/m², ' + Number(c.v).toLocaleString('fr-FR') + ' ventes. '
          + '<a href="' + esc(sur(c.u)) + '">Les communes du département →</a></li>';
      }).join('') + '</ul>';
    }).catch(function () {
      sortie.innerHTML = EN ? '<p class="petit">The ranking could not be loaded; the tables below still work.</p>'
        : '<p class="petit">Le classement n’a pas pu être chargé ; les pages par département ci-dessous restent lisibles.</p>';
    });
  }
  champ.addEventListener('input', chercher);
})();
