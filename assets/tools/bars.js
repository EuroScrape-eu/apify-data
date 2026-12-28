/* New bars, restaurants and liquor stores in New York and Texas: liquor licenses just issued. Reads the states' own open-data APIs
   (Socrata, CORS *) from the visitor's browser; nothing goes through EuroScrape. License holders that are companies only, never a
   person's name; city and ZIP only, no street, no phone. */
(function () {
  function recup(url, essai) {
    essai = essai || 0;
    function encore(e) { if (essai >= 2) throw e; return new Promise(function (ok) { setTimeout(ok, 1500 * (essai + 1)); }).then(function () { return recup(url, essai + 1); }); }
    return fetch(url).then(function (r) {
      if (r.ok) return r.json();
      var e = new Error('HTTP ' + r.status); if (r.status === 429 || r.status >= 500) return encore(e); throw e;
    }, encore);
  }
  var ROBOT = 'https://apify.com/euroscrape/us-new-companies', MAX = 4000;
  var FORMES = ['%LLC%', '%L.L.C%', '%L L C%', '% INC%', '%,INC%', '% CORP%', '% LTD%', '% LIMITED%', '% COMPANY%', '% CO', '% CO.%', '% LP', '% L.P%', '%LLP%', '%L.L.P%'];
  function societes(c) { return '(' + FORMES.map(function (m) { return 'upper(' + c + ") like '" + m + "'"; }).join(' or ') + ')'; }
  var TX = { MB: 'Bar or restaurant, mixed beverage permit', BG: 'Wine and malt beverage permit (bar, restaurant or store)', BE: 'Bar, malt beverage on-premise license',
    BQ: 'Store, wine and malt beverage permit', BF: 'Store, malt beverage license', Q: 'Wine-only package store', P: 'Liquor store', N: 'Private club', G: 'Winery', BW: 'Brewery', D: 'Distillery' };
  var COMTES = { BROOKLYN: 'KINGS', MANHATTAN: 'NEW YORK', 'STATEN ISLAND': 'RICHMOND' };
  function txt(s) { return String(s || '').replace(/\s+/g, ' ').trim(); }
  var S = {
    NY: { nom: 'New York', code: 'NYL', source: 'the New York State Liquor Authority', base: 'https://data.ny.gov/resource/9s3h-dpkz.json', date: 'originalissuedate',
      cols: 'licensepermitid,premisescounty,description,legalname,dba,city,zipcode,originalissuedate,actualaddressofpremises',
      filtre: ["statename='New York'", "description not like 'Additional Bar%'", "description not like 'Direct Shipper%'", "description not in ('Manufacturer''s Temporary','Wholesaler''s Temporary')", societes('legalname')],
      // the state also fills this date at renewals: only the license numbers of the same year are new
      periode: function (du, au) {
        var p = []; for (var a = +du.slice(0, 4); a <= +au.slice(0, 4); a++) p.push("(licensepermitid like '____-" + String(a).slice(2) + "-%' and originalissuedate between '" + (du > a + '-01-01' ? du : a + '-01-01') + "T00:00:00' and '" + (au < a + '-12-31' ? au : a + '-12-31') + "T23:59:59')");
        return '(' + p.join(' or ') + ')';
      },
      lieu: function (v) { return "(upper(city)='" + v + "' or upper(premisescounty)='" + (COMTES[v] || v) + "' or zipcode='" + v + "')"; },
      genre: { food: "(upper(description) like '%RESTAURANT%' or upper(description) like '%TAVERN%' or upper(description) like '%BAR%' or upper(description) like '%CLUB%' or upper(description) like '%HOTEL%' or upper(description) like '%FOOD & BEVERAGE%' or upper(description) like '%CABARET%' or upper(description) like '%CATER%')",
        shop: "(upper(description) like '%GROCERY%' or upper(description) like '%STORE%')", maker: "(upper(description) like '%BREW%' or upper(description) like '%WINERY%' or upper(description) like '%DISTILL%' or upper(description) like '%CIDER%')" },
      mot: function (m) { return "(upper(legalname) like '%" + m + "%' or upper(dba) like '%" + m + "%' or upper(description) like '%" + m + "%')"; },
      lire: function (r) { var g = txt(r.description); return { name: txt(r.legalname), dba: txt(r.dba), kind: /^temporary retail$/i.test(g) ? 'Temporary retail permit (full license pending)' : g, date: r.originalissuedate, city: r.city, zip: r.zipcode, county: r.premisescounty, cle: txt(r.actualaddressofpremises) }; } },
    TX: { nom: 'Texas', code: 'TXL', source: 'the Texas Alcoholic Beverage Commission', base: 'https://data.texas.gov/resource/7hf9-qc9f.json', date: 'original_issue_date',
      cols: 'license_id,license_type,trade_name,owner,original_issue_date,city,zip,county,address',
      filtre: ["state='TX'", 'license_type in (' + Object.keys(TX).map(function (k) { return "'" + k + "'"; }).join(',') + ')', societes('owner')],
      periode: function (du, au) { return "original_issue_date between '" + du + "T00:00:00' and '" + au + "T23:59:59'"; },
      lieu: function (v) { return "(upper(city)='" + v + "' or upper(county)='" + v + "' or zip='" + v + "')"; },
      genre: { food: "license_type in ('MB','BG','BE','N')", shop: "license_type in ('BQ','BF','Q','P')", maker: "license_type in ('G','BW','D')" },
      mot: function (m) { return "(upper(owner) like '%" + m + "%' or upper(trade_name) like '%" + m + "%')"; },
      lire: function (r) { return { name: txt(r.owner), dba: txt(r.trade_name), kind: TX[r.license_type] || '', date: r.original_issue_date, city: r.city, zip: r.zip, county: r.county, cle: txt(r.address) }; } }
  };
  var METIER = /\b(bar|grill|cafe|coffee|kitchen|restaurant|pizza|pizzeria|deli|market|mart|liquors?|wines?|spirits|tavern|pub|lounge|club|house|bistro|sushi|ramen|taco|tacos|taqueria|cantina|brewing|brewery|winery|food|foods|foodmart|store|shop|grocery|hotel|inn|bbq|burger|burgers|noodle|thai|indian|italian|mexican|steakhouse|seafood|eatery|diner|bakery|express|stop|corner|social|room)\b/i;
  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function neutre(s) { return /^[=+@\t\r]/.test(s) || /^-(?!\d+([.,]\d+)?$)/.test(s) ? "'" + s : s; }
  function tc(s) { s = txt(s); return s === s.toUpperCase() ? s.toLowerCase().replace(/(^|[\s\-&(\/])([a-z])/g, function (m, a, b) { return a + b.toUpperCase(); }).replace(/\b(llc|lp|llp|ii|iii|iv|bbq|nyc)\b/gi, function (m) { return m.toUpperCase(); }) : s; }
  // a trade name that looks like a first and last name is not shown
  function enseigne(d, n) { if (!d || /^(n\/?a|none|tbd)$/i.test(d) || d.toUpperCase() === n.toUpperCase()) return ''; return /^[a-z'’-]+\s+([a-z]\.?\s+)?[a-z'’-]+$/i.test(d) && !METIER.test(d) ? '' : tc(d); }
  function us(d) { d = String(d || '').slice(0, 10).split('-'); return d.length === 3 ? d[1] + '/' + d[2] + '/' + d[0] : ''; }
  function lancer(ev) {
    if (ev) ev.preventDefault();
    var st = $('bars-state').value, s = S[st], jours = +$('bars-days').value, genre = $('bars-kind').value;
    var up = function (x) { return txt(x).toUpperCase().replace(/[%_]/g, '').replace(/'/g, "''"); };
    var lieuVu = txt($('bars-city').value), lieu = up(lieuVu).replace(/ COUNTY$/, ''), motVu = txt($('bars-kw').value), mot = up(motVu);
    var au = new Date().toISOString().slice(0, 10), du = new Date(Date.now() - jours * 86400e3).toISOString().slice(0, 10);
    var w = s.filtre.concat([s.periode(du, au)]);
    if (lieu) w.push(s.lieu(lieu)); if (genre) w.push(s.genre[genre]); if (mot) w.push(s.mot(mot));
    var sortie = $('bars-res'), bouton = $('bars-go'); bouton.disabled = true;
    sortie.innerHTML = '<div class="resultat"><p class="quoi">Reading the ' + esc(s.nom) + ' license file…</p></div>';
    recup(s.base + '?' + new URLSearchParams({ $select: s.cols, $where: w.join(' and '), $order: s.date + ' DESC', $limit: String(MAX) })).then(function (res) {
      var vus = {}, rows = [];
      res.forEach(function (r) {
        var x = s.lire(r), k = (x.name + '|' + x.cle).toUpperCase(); if (vus[k]) return; vus[k] = 1;
        rows.push({ date: String(x.date || '').slice(0, 10), name: tc(x.name), dba: enseigne(x.dba, x.name), kind: x.kind, city: tc(x.city), zip: txt(x.zip).slice(0, 5), county: tc(x.county) });
      });
      var h = '<div class="resultat"><p class="grand"><strong>' + rows.length.toLocaleString('en-US') + (res.length >= MAX ? '+' : '') + '</strong> new licensed ' + (rows.length === 1 ? 'place' : 'places') + ' in ' + esc(s.nom) + '</p>' +
        '<p class="quoi">First license issued since ' + us(du) + (lieu ? ' in ' + esc(tc(lieuVu)) : '') + (mot ? ', matching “' + esc(motVu) + '”' : '') + ', read live from the open data of ' + esc(s.source) + '.' + (st === 'NY' && genre ? ' Temporary retail permits, about half of the New York file, do not say which kind of place they are for: choose “All kinds” to see them.' : '') + '</p>';
      if (!rows.length) { sortie.innerHTML = h + '<p>No license for these filters. Try a longer period, or a county instead of a city.</p></div>'; return; }
      var c = {}; rows.forEach(function (x) { if (x.county) c[x.county] = (c[x.county] || 0) + 1; });
      var tete = Object.keys(c).sort(function (a, b) { return c[b] - c[a]; }).slice(0, 5);
      if (!lieu && tete.length > 1) h += '<p>Most new licenses by county: ' + tete.map(function (k) { return esc(k) + ' (' + c[k] + ')'; }).join(', ') + '.</p>';
      h += '<div style="overflow-x:auto"><table><thead><tr><th>Issued</th><th>Place</th><th>License</th><th>City</th><th>ZIP</th><th>County</th></tr></thead><tbody>';
      rows.slice(0, 200).forEach(function (x) {
        h += '<tr><td>' + us(x.date) + '</td><td>' + (x.dba ? '<strong>' + esc(x.dba) + '</strong><br><span class="petit">' + esc(x.name) + '</span>' : esc(x.name)) + '</td><td>' + esc(x.kind) + '</td><td>' + esc(x.city) + '</td><td>' + esc(x.zip) + '</td><td>' + esc(x.county) + '</td></tr>';
      });
      h += '</tbody></table></div>' + (rows.length > 200 ? '<p class="petit">200 shown here, all ' + rows.length.toLocaleString('en-US') + ' in the CSV.</p>' : '');
      var csv = [['issued', 'trade_name', 'company', 'license', 'city', 'zip', 'county', 'state']].concat(rows.map(function (x) { return [x.date, x.dba, x.name, x.kind, x.city, x.zip, x.county, st]; }))
        .map(function (l) { return l.map(function (v) { v = neutre(String(v == null ? '' : v)); return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }).join(','); }).join('\n');
      h += '<p class="ligne"><a class="copier" download="new-liquor-licenses-' + st.toLowerCase() + '.csv" href="data:text/csv;charset=utf-8,' + encodeURIComponent('\ufeff' + csv) + '">Download ' + rows.length.toLocaleString('en-US') + ' places (CSV)</a></p>';
      var saisie = { states: [s.code], daysBack: jours, maxItems: 500, monitorName: 'new-bars-' + st.toLowerCase() + (lieu ? '-' + lieu.toLowerCase().replace(/[^a-z0-9]+/g, '-') : '') };
      if (lieu) saisie.locations = [tc(lieuVu)]; if (mot) saisie.keywords = [motVu.toLowerCase()];
      var j = JSON.stringify(saisie, null, 2);
      h += '<h3>With the street address, every morning</h3><p>The <a href="' + ROBOT + '">US New Business Leads</a> Actor reads the same licenses with the address of the place, and with a monitor name returns only the ones issued since its last run, by Slack, Telegram, Discord or webhook. ' +
        '$3 per 1,000 companies plus $0.003 per run, the first 20 of every run free, no subscription. Input ready to paste' + (genre ? ' (it returns every kind of place, each with its license type)' : '') + ':</p><pre><code>' + esc(j) + '</code></pre>' +
        '<p class="ligne"><button type="button" class="copier" id="bars-copie">Copy this input</button> <a class="lien-fort" href="' + ROBOT + '">Open the Actor on Apify →</a></p>';
      sortie.innerHTML = h + '</div>';
      $('bars-copie').addEventListener('click', function () { if (navigator.clipboard) navigator.clipboard.writeText(j); this.textContent = 'Copied'; });
    }).catch(function (e) {
      sortie.innerHTML = '<div class="resultat"><p class="erreur">The ' + esc(s.nom) + ' open-data portal did not answer (' + esc(e.message) + '). Try again in a few seconds.</p></div>';
    }).then(function () { bouton.disabled = false; });
  }
  document.addEventListener('DOMContentLoaded', function () {
    var f = $('bars'); if (!f) return;
    var q = new URLSearchParams(location.search), st = (q.get('state') || '').trim().toUpperCase().replace(/[-_+]+/g, ' ');
    if (st === 'NEW YORK') st = 'NY'; if (st === 'TEXAS') st = 'TX'; if (st !== 'NY' && st !== 'TX') st = '';
    if (st) $('bars-state').value = st;
    if (q.get('city')) $('bars-city').value = q.get('city').slice(0, 60);
    if (q.get('q')) $('bars-kw').value = q.get('q').slice(0, 60);
    if (/^(food|shop|maker)$/.test(q.get('kind') || '')) $('bars-kind').value = q.get('kind');
    if (/^(7|30|90)$/.test(q.get('days') || '')) $('bars-days').value = q.get('days');
    f.addEventListener('submit', lancer);
    if (st) lancer();
  });
})();
