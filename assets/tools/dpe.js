/* EuroScrape : outil « Mon logement est-il interdit à la location ? » (/fr/outils/dpe-adresse) et sa version anglaise
   « French energy rating (DPE) check » (/tools/french-energy-rating-check, 29/11/2026 : même script, textes selon la langue de la page).
   Sources lues directement depuis le navigateur : API Adresse (BAN) et DPE logements existants (ADEME, depuis juillet 2021).
   Rien ne passe par EuroScrape. */
(function () {
  'use strict';
  var FR = document.documentElement.lang === 'fr';
  function T(fr, en) { return FR ? fr : en; }
  var BAN = 'https://api-adresse.data.gouv.fr/search/';
  var DPE = 'https://data.ademe.fr/data-fair/api/v1/datasets/dpe03existant/';
  var CHAMPS = 'numero_dpe,etiquette_dpe,etiquette_ges,date_etablissement_dpe,date_fin_validite_dpe,type_batiment,surface_habitable_logement,numero_etage_appartement,complement_adresse_logement,conso_5_usages_par_m2_ep,adresse_ban';
  // Loi Climat et résilience (2021), France métropolitaine : classe à partir de laquelle un logement ne peut plus être loué.
  var INTERDIT = { G: '2025-01-01', F: '2028-01-01', E: '2034-01-01' };
  var COULEURS = { A: '#009c6d', B: '#52b153', C: '#a5cc74', D: '#f4e70f', E: '#f0b40f', F: '#eb8235', G: '#d7221f' };
  var TYPES = { appartement: 'flat', maison: 'house', immeuble: 'whole building' };

  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function dateFr(iso) { if (!iso) return '—'; return new Date(iso.slice(0, 10) + 'T12:00:00').toLocaleDateString(FR ? 'fr-FR' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' }); }
  function aujourdhui() { return new Date().toISOString().slice(0, 10); }
  function pastille(l) { return '<span class="dpe-l" style="background:' + (COULEURS[l] || '#999') + '">' + esc(l || '?') + '</span>'; }
  function json(url) { return fetch(url).then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); }); }
  function typeTxt(t) { return FR ? t : (TYPES[t] || t); }

  function verdict(l) {
    if (INTERDIT[l]) {
      if (INTERDIT[l] <= aujourdhui()) return { cls: 'rouge', txt: T('Classe ' + l + ' : interdit à la location depuis le ' + dateFr(INTERDIT[l]) + ' pour un nouveau bail ou un renouvellement (France métropolitaine, sauf dérogation).',
                                                                     'Class ' + l + ': banned from letting since ' + dateFr(INTERDIT[l]) + ' for any new lease or renewal (mainland France, barring exemptions).') };
      return { cls: 'orange', txt: T('Classe ' + l + ' : encore louable, mais interdit à la location à partir du ' + dateFr(INTERDIT[l]) + '.',
                                     'Class ' + l + ': can still be let, but banned from letting from ' + dateFr(INTERDIT[l]) + '.') };
    }
    if ('ABCD'.indexOf(l) >= 0 && l) return { cls: 'vert', txt: T('Classe ' + l + ' : aucune interdiction de location prévue par la loi actuelle.', 'Class ' + l + ': no letting ban under the current law.') };
    return { cls: '', txt: T('Classe inconnue.', 'Unknown class.') };
  }

  function ligne(d) {
    var v = verdict(d.etiquette_dpe), expire = d.date_fin_validite_dpe && d.date_fin_validite_dpe.slice(0, 10) < aujourdhui();
    var etage = d.type_batiment === 'appartement' && d.numero_etage_appartement > 0 ? T('étage ', 'floor ') + d.numero_etage_appartement : '';
    var comp = d.complement_adresse_logement && !/N\/A|\d+\.\d+\.\d+/.test(d.complement_adresse_logement) ? d.complement_adresse_logement.slice(0, 60) : '';
    var quoi = [typeTxt(d.type_batiment), d.surface_habitable_logement ? Math.round(d.surface_habitable_logement) + ' m²' : '', etage, comp].filter(Boolean).join(' · ');
    return '<li class="dpe-item">' + pastille(d.etiquette_dpe) +
      '<div><strong>' + esc(quoi || T('Logement', 'Home')) + '</strong>' +
      '<p class="dpe-v ' + v.cls + '">' + esc(v.txt) + '</p>' +
      '<p class="petit">' + T('DPE n° ', 'Certificate no. ') + esc(d.numero_dpe) + T(' du ', ' of ') + dateFr(d.date_etablissement_dpe) +
      (d.conso_5_usages_par_m2_ep ? ' · ' + Math.round(d.conso_5_usages_par_m2_ep) + T(' kWh/m²/an', ' kWh/m²/year') : '') +
      (d.etiquette_ges ? ' · ' + T('GES ', 'climate ') + esc(d.etiquette_ges) : '') + ' · ' +
      (expire ? '<span class="erreur">' + T('expiré le ', 'expired on ') + dateFr(d.date_fin_validite_dpe) + '</span>' : T('valable jusqu’au ', 'valid until ') + dateFr(d.date_fin_validite_dpe)) +
      ' · <a href="https://observatoire-dpe-audit.ademe.fr/afficher-dpe/' + encodeURIComponent(d.numero_dpe) + '" target="_blank" rel="noopener">' + T('voir le DPE', 'official record') + '</a></p></div></li>';
  }

  function rue(p) {
    var nom = p.street || p.name;
    var q = new URLSearchParams({ field: 'etiquette_dpe', code_insee_ban_eq: p.citycode, nom_rue_ban_eq: nom });
    return json(DPE + 'values_agg?' + q).then(function (r) {
      if (!r.total) return '';
      var n = {};
      r.aggs.forEach(function (a) { n[a.value] = a.total; });
      var barres = 'ABCDEFG'.split('').map(function (l) {
        var k = n[l] || 0;
        return '<div class="dpe-b">' + pastille(l) + '<span class="dpe-jauge"><i style="width:' + Math.round(100 * k / r.total) + '%;background:' + COULEURS[l] + '"></i></span><span class="n">' + k + '</span></div>';
      }).join('');
      var fg = (n.F || 0) + (n.G || 0);
      return '<h3>' + T('Dans la rue : ', 'In the street: ') + esc(nom) + ', ' + esc(p.city) + '</h3><p class="petit">' +
        T(r.total + ' DPE enregistrés dans la rue, dont ' + fg + ' en F ou G (' + Math.round(100 * fg / r.total) + ' %).',
          r.total + ' certificates recorded in the street, ' + fg + ' of them rated F or G (' + Math.round(100 * fg / r.total) + ' %).') + '</p>' + barres;
    }).catch(function () { return ''; });
  }

  function resume(lignes) {
    var n = {}, txt = [];
    lignes.forEach(function (d) { n[d.etiquette_dpe] = (n[d.etiquette_dpe] || 0) + 1; });
    'ABCDEFG'.split('').forEach(function (l) { if (n[l]) txt.push(pastille(l) + ' ' + n[l]); });
    var interdits = (n.G || 0), bientot = (n.F || 0) + (n.E || 0);
    return '<p class="dpe-resume">' + txt.join(' ') + '</p>' +
      (interdits ? '<p class="dpe-v rouge">' + T(interdits + ' logement(s) classé(s) G : déjà interdit(s) à la location.', interdits + ' home(s) rated G: already banned from letting.') + '</p>' : '') +
      (bientot ? '<p class="dpe-v orange">' + T(bientot + ' logement(s) classé(s) E ou F : interdiction à venir (F en 2028, E en 2034).', bientot + ' home(s) rated E or F: ban to come (F in 2028, E in 2034).') + '</p>' : '') +
      (!interdits && !bientot ? '<p class="dpe-v vert">' + T('Aucun DPE de cette adresse n’est concerné par une interdiction.', 'No certificate at this address is affected by a letting ban.') + '</p>' : '');
  }

  function chercher(p) {
    var res = $('dpe-res');
    res.innerHTML = '<p class="petit">' + T('Recherche des DPE au ', 'Looking up the certificates at ') + esc(p.label) + '…</p>';
    var q = new URLSearchParams({ size: '30', qs: 'identifiant_ban:"' + p.id + '"', sort: '-date_etablissement_dpe', select: CHAMPS });
    Promise.all([json(DPE + 'lines?' + q), rue(p)]).then(function (x) {
      var lignes = x[0].results || [], h = '<div class="resultat">';
      if (lignes.length) {
        var tot = x[0].total || lignes.length;
        h += '<p class="grand"><strong>' + tot + '</strong>' + T(' DPE au ', ' certificate(s) at ') + esc(p.label) + '</p>' +
          (tot > lignes.length ? '<p class="petit">' + T('Les ' + lignes.length + ' plus récents sont détaillés ci-dessous.', 'The ' + lignes.length + ' most recent are detailed below.') + '</p>' : '') +
          '<p class="quoi">' + T('Du plus récent au plus ancien. Dans un immeuble, chaque appartement a son propre DPE : repérez le vôtre par la surface et l’étage.',
                                 'Most recent first. In a building, each flat has its own certificate: find yours by floor area and floor.') + '</p>' +
          resume(lignes) +
          '<ul class="dpe-liste">' + lignes.slice(0, 8).map(ligne).join('') + '</ul>' +
          (lignes.length > 8 ? '<details><summary>' + T('Voir les ' + (lignes.length - 8) + ' autres DPE', 'Show the ' + (lignes.length - 8) + ' other certificates') + '</summary><ul class="dpe-liste">' + lignes.slice(8).map(ligne).join('') + '</ul></details>' : '');
      } else {
        h += '<p class="grand">' + T('Aucun DPE récent trouvé à cette adresse exacte.', 'No recent certificate found at this exact address.') + '</p><p class="quoi">' +
          T('La base de l’ADEME ne contient que les DPE réalisés depuis juillet 2021, avec une adresse reconnue. Un logement sans DPE valable ne peut pas être mis en location : le DPE doit être joint au bail. Les DPE de la rue donnent une idée du bâti alentour.',
            'The ADEME base only holds certificates issued since July 2021 with a recognised address. A home without a valid certificate cannot be let: the certificate must be attached to the lease. The street’s certificates give an idea of the surrounding buildings.') + '</p>';
      }
      res.innerHTML = h + x[1] + '</div>';
    }).catch(function () {
      res.innerHTML = '<p class="erreur">' + T('La base de l’ADEME ne répond pas pour le moment. Réessayez dans une minute.', 'The ADEME base is not answering right now. Try again in a minute.') + '</p>';
    });
  }

  function init() {
    var champ = $('dpe-adr'), liste = $('dpe-sugg'), boite = $('dpe');
    if (!champ) return;
    var minuterie, propositions = [];
    function fermer() { liste.innerHTML = ''; liste.hidden = true; }
    function choisir(i) {
      var p = propositions[i]; if (!p) return;
      champ.value = p.label; fermer(); chercher(p);
      try { history.replaceState(null, '', '?adresse=' + encodeURIComponent(p.label)); } catch (e) {}
    }
    function suggerer(texte, mode) {
      if (texte.length < 5) { fermer(); return; }
      json(BAN + '?' + new URLSearchParams({ q: texte, limit: '6', type: 'housenumber', autocomplete: mode === 'go' ? '0' : '1' })).then(function (r) {
        propositions = r.features.map(function (f) { return f.properties; });
        if (mode === 'go') {
          if (propositions.length) choisir(0);
          else $('dpe-res').innerHTML = '<p class="erreur">' + T('Adresse introuvable. Indiquez le numéro, la rue et la ville.', 'Address not found. Give the number, the street and the town.') + '</p>';
          return;
        }
        liste.innerHTML = propositions.map(function (p, i) { return '<li><button type="button" data-i="' + i + '">' + esc(p.label) + '</button></li>'; }).join('');
        liste.hidden = !propositions.length;
      }).catch(fermer);
    }
    champ.addEventListener('input', function () { clearTimeout(minuterie); var v = champ.value.trim(); minuterie = setTimeout(function () { suggerer(v, 'liste'); }, 250); });
    liste.addEventListener('click', function (ev) { var b = ev.target.closest('button'); if (b) choisir(+b.getAttribute('data-i')); });
    boite.addEventListener('submit', function (ev) { ev.preventDefault(); if (propositions.length && !liste.hidden) choisir(0); else suggerer(champ.value.trim(), 'go'); });
    document.addEventListener('click', function (ev) { if (!boite.contains(ev.target)) fermer(); });
    var a = new URLSearchParams(location.search).get('adresse');
    if (a) { champ.value = a.slice(0, 200); suggerer(champ.value, 'go'); }
  }
  init();
})();
