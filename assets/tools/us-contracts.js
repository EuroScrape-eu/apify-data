/* US federal contracts awarded over the last days, by state, keyword, NAICS and amount (13/11/2026).
   Reads USAspending.gov's open API (CORS *) from the visitor's browser; nothing goes through EuroScrape. Same API, filters and
   columns as the us-federal-contracts Actor (contracts family A-D). Recipients are registered federal contractors (SAM). */
(function () {
  var API = 'https://api.usaspending.gov/api/v2/search/';
  var ROBOT = 'https://apify.com/euroscrape/us-federal-contracts';
  // 13/11/2026 : tant que le robot n'est pas public sur le Store, sa fiche Apify répond 404 : on renvoie vers sa page d'exemple
  // (encadré « Coming soon »). Le jour de la publication, le vrai lien revient seul.
  fetch('https://api.apify.com/v2/store?username=euroscrape&limit=100').then(function (r) { return r.json(); }).then(function (d) {
    if ((d.data && d.data.items || []).some(function (x) { return x.name === 'us-federal-contracts'; })) return;
    ROBOT = '/examples/us-federal-contracts/';
    document.querySelectorAll('a[href="https://apify.com/euroscrape/us-federal-contracts"]').forEach(function (a) { a.href = ROBOT; if (/Open the Actor on Apify/.test(a.textContent)) a.textContent = 'See the Actor (Apify Store launch soon) →'; });
  }).catch(function () {});
  var CHAMPS = ['Award ID', 'Recipient Name', 'Recipient Location', 'Award Amount', 'Description', 'Awarding Agency', 'Awarding Sub Agency', 'Start Date', 'Last Modified Date', 'NAICS', 'Place of Performance State Code', 'Place of Performance Zip5'];
  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function neutre(s) { return /^[=+@\t\r]/.test(s) || /^-(?!\d+([.,]\d+)?$)/.test(s) ? "'" + s : s; }  // 30/11/2026 : une cellule « =… » venue d'une API ne devient pas une formule dans Excel
  function tc(s) { s = String(s || '').trim(); return s === s.toUpperCase() ? s.toLowerCase().replace(/(^|[\s\-(\/])([a-z])/g, function (m, a, b) { return a + b.toUpperCase(); }).replace(/\b(llc|inc|lp|llp|us|usa|it|ii|iii)\b/gi, function (m) { return m.toUpperCase(); }) : s; }
  function usd(n) { n = Number(n); return isFinite(n) && n ? '$' + Math.round(n).toLocaleString('en-US') : ''; }
  function us(d) { return d ? new Date(String(d).slice(0, 10) + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : ''; }
  function post(path, corps) {
    return fetch(API + path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(corps) }).then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); });
  }
  function lancer(ev) {
    if (ev) ev.preventDefault();
    var st = $('fc-state').value, mot = $('fc-kw').value.trim(), naics = $('fc-naics').value.replace(/\D/g, '').slice(0, 6), jours = +$('fc-days').value, min = +$('fc-min').value || 0;
    var au = new Date(), du = new Date(Date.now() - jours * 86400e3);
    var f = { time_period: [{ start_date: du.toISOString().slice(0, 10), end_date: au.toISOString().slice(0, 10) }], award_type_codes: ['A', 'B', 'C', 'D'] };
    if (st) f.place_of_performance_locations = [{ country: 'USA', state: st }];
    if (mot) f.keywords = [mot];
    if (naics.length >= 2) f.naics_codes = [naics];
    if (min) f.award_amounts = [{ lower_bound: min }];
    var sortie = $('fc-res'), bouton = $('fc-go');
    bouton.disabled = true;
    sortie.innerHTML = '<div class="resultat"><p class="quoi">Reading USAspending.gov…</p></div>';
    var pages = [1, 2, 3].map(function (p) { return post('spending_by_award/', { filters: f, fields: CHAMPS, limit: 100, page: p, sort: 'Award Amount', order: 'desc', subawards: false }); });
    Promise.all([post('spending_by_award_count/', { filters: f })].concat(pages)).then(function (res) {
      var total = (res[0].results || {}).contracts || 0, L = [];
      res.slice(1).forEach(function (d) { L = L.concat(d.results || []); });
      var vus = {}; L = L.filter(function (r) { var k = r['Award ID'] + '|' + r['Recipient Name']; if (vus[k]) return false; vus[k] = 1; return true; });
      var somme = L.reduce(function (a, r) { return a + (Number(r['Award Amount']) || 0); }, 0);
      var parAg = {}; L.forEach(function (r) { var a = r['Awarding Agency'] || '—'; parAg[a] = (parAg[a] || 0) + 1; });
      var lieu = st ? $('fc-state').options[$('fc-state').selectedIndex].text : 'the United States';
      var h = '<div class="resultat"><p class="grand"><strong>' + total.toLocaleString('en-US') + '</strong> federal contracts with an action in ' + esc(lieu) + '</p>';
      h += '<p class="quoi">From ' + us(f.time_period[0].start_date) + ' to ' + us(f.time_period[0].end_date) + (mot ? ', “' + esc(mot) + '”' : '') + (naics ? ', NAICS ' + esc(naics) : '') + (min ? ', $' + min.toLocaleString('en-US') + ' or more' : '') +
        ', read live from USAspending.gov on ' + new Date().toLocaleString('en-US', { dateStyle: 'long', timeStyle: 'short' }) + '. An action is a new award, a modification or an obligation; USAspending shows contracts about 3 days after the action.' +
        (total > L.length ? ' The ' + L.length + ' largest are listed here.' : '') + '</p>';
      if (!L.length) { sortie.innerHTML = h + '<p>No contract for these filters. Try a longer period or a broader keyword.</p></div>'; return; }
      h += '<p>Total of the contracts listed: <strong>' + usd(somme) + '</strong>. Top agencies: ' + Object.keys(parAg).sort(function (a, b) { return parAg[b] - parAg[a]; }).slice(0, 5).map(function (a) { return esc(tc(a)) + ' (' + parAg[a] + ')'; }).join(', ') + '.</p>';
      h += '<div style="overflow-x:auto"><table><thead><tr><th>Amount</th><th>Contractor</th><th>Agency</th><th>What</th><th>NAICS</th><th>State</th></tr></thead><tbody>';
      L.slice(0, 200).forEach(function (r) {
        var n = r.NAICS && typeof r.NAICS === 'object' ? r.NAICS : {}, gid = r.generated_internal_id, loc = r['Recipient Location'] || {};
        h += '<tr><td class="n">' + usd(r['Award Amount']) + '</td><td>' + esc(tc(r['Recipient Name'])) + (loc.city_name ? ' <span class="petit">' + esc(tc(loc.city_name)) + ', ' + esc(loc.state_code || '') + '</span>' : '') + '</td><td>' + esc(tc(r['Awarding Sub Agency'] || r['Awarding Agency'])) +
          '</td><td>' + (gid ? '<a href="https://www.usaspending.gov/award/' + encodeURIComponent(gid) + '" rel="noopener" target="_blank">' : '') + esc(tc(String(r.Description || '').slice(0, 120))) + (gid ? '</a>' : '') + '</td><td>' + esc(n.code || '') + '</td><td>' + esc(r['Place of Performance State Code'] || '') + '</td></tr>';
      });
      h += '</tbody></table></div>' + (L.length > 200 ? '<p class="petit">200 shown here, all ' + L.length + ' in the CSV.</p>' : '');
      var csv = [['amount', 'contractor', 'contractor_city', 'contractor_state', 'agency', 'sub_agency', 'description', 'naics', 'naics_label', 'performance_state', 'start_date', 'last_modified', 'award_id', 'url']].concat(L.map(function (r) {
        var n = r.NAICS && typeof r.NAICS === 'object' ? r.NAICS : {}, loc = r['Recipient Location'] || {};
        return [r['Award Amount'], r['Recipient Name'], loc.city_name, loc.state_code, r['Awarding Agency'], r['Awarding Sub Agency'], r.Description, n.code, n.description, r['Place of Performance State Code'], r['Start Date'], r['Last Modified Date'], r['Award ID'], r.generated_internal_id ? 'https://www.usaspending.gov/award/' + r.generated_internal_id : ''];
      })).map(function (l) { return l.map(function (v) { v = neutre(String(v == null ? '' : v)); return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }).join(','); }).join('\n');
      h += '<p class="ligne"><a class="copier" download="federal-contracts' + (st ? '-' + st.toLowerCase() : '') + '.csv" href="data:text/csv;charset=utf-8,' + encodeURIComponent('﻿' + csv) + '">Download ' + L.length + ' contracts (CSV)</a></p>';
      var saisie = { daysBack: Math.max(jours, 7), awardTypes: ['contracts'], sortBy: 'amount', maxItems: 500, monitorName: 'federal-contracts' + (st ? '-' + st.toLowerCase() : '') };
      if (st) saisie.states = [st];
      if (mot) saisie.keywords = [mot];
      if (naics) saisie.naicsCodes = [naics];
      if (min) saisie.minAmount = min;
      var s = JSON.stringify(saisie, null, 2);
      h += '<h3>Get the new contracts every morning</h3><p>The <a href="' + ROBOT + '">US Federal Contracts</a> Actor reads the same API without the 300 cap, adds contractor UEI and address, PSC codes, grants and loans if you want them, ' +
        'open SAM.gov opportunities with your free key, and in monitor mode returns only new awards, by Slack, Telegram, Discord or webhook. $0.002 per award, the first 20 of every run free, no subscription. Input ready to paste (schedule it daily):</p>';
      h += '<pre><code>' + esc(s) + '</code></pre><p class="ligne"><button type="button" class="copier" id="fc-copie">Copy this input</button> <a class="lien-fort" href="' + ROBOT + '">' + (ROBOT.indexOf('/examples/') === 0 ? 'See the Actor (Apify Store launch soon) →' : 'Open the Actor on Apify →') + '</a></p>';
      sortie.innerHTML = h + '</div>';
      var c = $('fc-copie'); if (c) c.addEventListener('click', function () { if (navigator.clipboard) navigator.clipboard.writeText(s); c.textContent = 'Copied'; });
    }).catch(function (e) {
      sortie.innerHTML = '<div class="resultat"><p class="erreur">USAspending.gov did not answer (' + esc(e.message) + '). Try again in a few seconds.</p></div>';
    }).then(function () { bouton.disabled = false; });
  }
  document.addEventListener('DOMContentLoaded', function () {
    var f = $('fc'); if (!f) return;
    var q = new URLSearchParams(location.search);
    if (q.get('state')) $('fc-state').value = q.get('state').toUpperCase();
    if (q.get('q')) $('fc-kw').value = q.get('q');
    f.addEventListener('submit', lancer);
    if (q.get('state') || q.get('q')) lancer();
  });
})();
