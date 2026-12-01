/* New companies filed this week in a US state (13/11/2026). Reads the states' own open-data APIs (Socrata,
   CORS *) from the visitor's browser; nothing goes through EuroScrape. Same sources and filters as the us-new-companies Actor:
   companies only (no assumed names of individuals, no people's names), city and ZIP only, never a street. */
(function () {
  var ROBOT = 'https://apify.com/euroscrape/us-new-companies';
  var MAX = 1000;
  function up(s) { return String(s || '').toUpperCase().replace(/'/g, "''"); }
  var S = {
    NY: { nom: 'New York', base: 'https://data.ny.gov/resource/n9v6-gdp6.json', date: 'initial_dos_filing_date', name: 'current_entity_name', form: 'entity_type',
      cols: 'dos_id,current_entity_name,initial_dos_filing_date,county,entity_type,dos_process_city,dos_process_zip,upper(dos_process_name)=upper(current_entity_name) as own',
      filtre: ["entity_type like 'DOMESTIC%'"], lieu: function (v) { return "(upper(county)='" + v + "' or upper(dos_process_city)='" + v + "')"; },
      lire: function (r) { var own = r.own === true || r.own === 'true'; return { city: own ? r.dos_process_city : '', zip: own ? r.dos_process_zip : '', county: r.county }; } },
    CO: { nom: 'Colorado', base: 'https://data.colorado.gov/resource/4ykn-tg5h.json', date: 'entityformdate', name: 'entityname', form: 'entitytype',
      cols: 'entityid,entityname,entitytype,entityformdate,principalcity,principalzipcode', filtre: ["jurisdictonofformation='CO'", "entitystatus='Good Standing'"],
      lieu: function (v) { return "upper(principalcity)='" + v + "'"; }, lire: function (r) { return { city: r.principalcity, zip: r.principalzipcode }; } },
    CT: { nom: 'Connecticut', base: 'https://data.ct.gov/resource/n7gp-d28j.json', date: 'date_registration', name: 'name', form: 'business_type',
      cols: 'accountnumber,name,date_registration,business_type,naics_code,billingcity,billingpostalcode', filtre: ["citizenship='Domestic'", "status='Active'"],
      lieu: function (v) { return "upper(billingcity)='" + v + "'"; }, lire: function (r) { return { city: r.billingcity, zip: r.billingpostalcode, activity: r.naics_code }; } },
    TX: { nom: 'Texas', base: 'https://data.texas.gov/resource/9cir-efmm.json', date: 'sos_charter_date', name: 'taxpayer_name', form: 'taxpayer_organizational_type', retard: 21,
      cols: 'secretary_of_state_sos_or_coa_file_number,taxpayer_name,taxpayer_organizational_type,sos_charter_date,taxpayer_city,taxpayer_zip', filtre: ["taxpayer_organizational_type in ('CL','CT')", "taxpayer_state='TX'"],
      lieu: function (v) { return "upper(taxpayer_city)='" + v + "'"; }, lire: function (r) { return { city: r.taxpayer_city, zip: r.taxpayer_zip }; } },
    OR: { nom: 'Oregon', base: 'https://data.oregon.gov/resource/tckn-sxa6.json', date: 'registry_date', name: 'business_name', form: 'entity_type', retard: 14,
      cols: 'registry_number,business_name,entity_type,registry_date,city,zip',
      filtre: ["associated_name_type='PRINCIPAL PLACE OF BUSINESS'", "entity_type in ('DOMESTIC LIMITED LIABILITY COMPANY','DOMESTIC BUSINESS CORPORATION','DOMESTIC PROFESSIONAL CORPORATION')", "state='OR'"],
      lieu: function (v) { return "upper(city)='" + v + "'"; }, lire: function (r) { return { city: r.city, zip: r.zip }; } }
  };
  var FORMES = { CL: 'LLC', CT: 'Corporation', DLLC: 'LLC', DPC: 'Corporation', DNC: 'Nonprofit', DLP: 'LP', DLLP: 'LLP', DPBC: 'Benefit corp.', LLC: 'LLC' };
  function forme(f) { f = String(f || '').trim(); if (FORMES[f]) return FORMES[f]; f = f.replace(/^DOMESTIC\s+/i, '').toLowerCase(); return /limited liability company/.test(f) ? 'LLC' : /corporation/.test(f) ? 'Corporation' : f; }
  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function neutre(s) { return /^[=+@\t\r]/.test(s) || /^-(?!\d+([.,]\d+)?$)/.test(s) ? "'" + s : s; }  // 30/11/2026 : une cellule « =… » venue d'une API ne devient pas une formule dans Excel
  function tc(s) { s = String(s || '').trim(); return s === s.toUpperCase() ? s.toLowerCase().replace(/(^|[\s\-])([a-z])/g, function (m, a, b) { return a + b.toUpperCase(); }) : s; }
  function sig(s) { return tc(s).replace(/\b(llc|pllc|lp|llp|lllp|ii|iii)\b/gi, function (m) { return m.toUpperCase(); }); }
  function us(d) { return d ? new Date(String(d).slice(0, 10) + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : ''; }
  // 30/11/2026 : « lesquelles n'ont pas encore de site ? » — mêmes règles que le robot no-website-leads
  // (acteurs/no-website-leads/src/filtres.js et domaine.js domainesUS) ; DNS public en DNS over HTTPS (Google, sinon Cloudflare), depuis le navigateur.
  var NWL = 'https://apify.com/euroscrape/no-website-leads';
  var NWL_ETATS = { NY: 1, TX: 1, CO: 1, CT: 1, OR: 1 };
  var NOM_US = /\b(holdings?|holdco|propco|properties|realty|real estate|investments?|investors?|equity|assets|trust|family (llc|lp|limited partnership))\b|\bcapital\b(?=\W*(l\.?l\.?c|inc|l\.?p|corp)?\W*$)/i;
  var COPRO_US = /\b(condominium|condo|homeowners?|owners'?|townhomes?)\s+(association|assn)\b|\bhoa\b/i;
  var ADRESSE_US = /^\d+[a-z]?\s+(?:(?:north|south|east|west|[nsew])\.?\s+\d+\w*\b|(?:(?:north|south|east|west|[nsew])\.?\s+)?(?:[\w'.-]+\s+){0,3}(?:st|street|ave|avenue|rd|road|ln|lane|dr|drive|blvd|boulevard|pl|place|ct|court|ter|terrace|pike|hwy|highway|cir|circle|pkwy|parkway)\b\.?)/i;
  var SUFFIXES_US = /\b(l\s?l\s?c|l\s?l\s?p|p\s?l\s?l\s?c|l\s?p|p\s?c|p\s?a|inc|incorporated|corp|corporation|co|company|ltd|limited|the)\b/g;
  function domainesUS(nom) {
    var base = String(nom || '').toLowerCase().replace(/&/g, ' and ').normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/\./g, '').replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
    var sans = base.replace(SUFFIXES_US, ' ').replace(/\s+/g, ' ').trim(), v = [];
    [sans, sans.replace(/\band\b/g, ' ').replace(/\s+/g, ' ').trim()].forEach(function (x) {
      var mots = x.split(' ').filter(Boolean); if (!mots.length) return;
      if (v.indexOf(mots.join('')) < 0) v.push(mots.join('')); if (mots.length > 1 && v.indexOf(mots.join('-')) < 0) v.push(mots.join('-'));
    });
    var out = []; v.filter(function (x) { return x.length >= 4 && x.length <= 40; }).forEach(function (x) { out.push(x + '.com'); out.push(x + '.net'); });
    return out.slice(0, 8);
  }
  function doh(nom) {
    return fetch('https://dns.google/resolve?name=' + encodeURIComponent(nom) + '&type=A').then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .catch(function () { return fetch('https://cloudflare-dns.com/dns-query?name=' + encodeURIComponent(nom) + '&type=A', { headers: { accept: 'application/dns-json' } })
        .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); }).catch(function () { return null; }); });
  }
  function repond(r) { return r && r.Status === 0 && (r.Answer || []).some(function (a) { return a.type === 1 || a.type === 5; }); }
  function etatDns(d) { return doh(d).then(function (r) { if (!r) return 'unknown'; if (r.Status === 3) return null; if (repond(r)) return 'live'; return doh('www.' + d).then(function (w) { return repond(w) ? 'live' : 'parked'; }); }); }
  function pool(taches, n, progres) {
    var i = 0, faites = 0;
    function suivant() { if (i >= taches.length) return Promise.resolve(); var k = i++; return taches[k]().then(function () { faites++; if (progres) progres(faites, taches.length); return suivant(); }); }
    var w = []; for (var j = 0; j < Math.min(n, taches.length); j++) w.push(suivant()); return Promise.all(w);
  }
  // 30/11/2026 : même phrase d'accroche que le robot no-website-leads (src/accroche.js, format US), dans le CSV des sociétés sans site
  var PETITS_EN = { of: 1, the: 1, and: 1, 'for': 1, 'in': 1, on: 1, at: 1, to: 1, a: 1, an: 1 };
  var SIGLES_EN = /^(llc|lp|llp|pllc|inc|ltd|plc|ii|iii|iv|usa|uk|us|it|ai|3d)[.,]?$/i;
  var MOIS_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  function nomLisible(n) {
    n = String(n || '').trim(); if (!n || n !== n.toUpperCase()) return n;
    return n.toLowerCase().split(/(\s+|-)/).map(function (m, i) {
      if (!m.trim() || m === '-') return m;
      if (SIGLES_EN.test(m)) { var b = m.replace(/[.,]$/, ''), f = m.slice(b.length); return ({ ltd: 'Ltd', inc: 'Inc' }[b] || b.toUpperCase()) + f; }
      if (i > 0 && PETITS_EN[m]) return m;
      return m.charAt(0).toUpperCase() + m.slice(1);
    }).join('');
  }
  function accroche(x, domaine) {
    var d = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(x.date || '')), quand = d ? MOIS_EN[+d[2] - 1] + ' ' + (+d[3]) + ', ' + d[1] : null;
    var debut = quand ? 'Congratulations on registering ' + nomLisible(x.name) + ' on ' + quand : 'Congratulations on starting ' + nomLisible(x.name);
    return domaine ? debut + ': you own ' + domaine + ', but there is no site on it yet.' : debut + ': I could not find a website under its name yet.';
  }
  function verifier(rows, st, jours, lieu) {
    var zone = $('us-dom'); if (!zone) return;
    var ecartees = rows.filter(function (x) { return NOM_US.test(x.name) || COPRO_US.test(x.name) || ADRESSE_US.test(x.name); }).length;
    var L = rows.filter(function (x) { return !(NOM_US.test(x.name) || COPRO_US.test(x.name) || ADRESSE_US.test(x.name)); }).slice(0, 150);
    L.forEach(function (x) { x.domaines = domainesUS(x.name); x.etats = {}; });
    var taches = [];
    L.forEach(function (x) { x.domaines.forEach(function (d) { taches.push(function () { return etatDns(d).then(function (s) { x.etats[d] = s; }); }); }); });
    zone.innerHTML = '<p class="quoi" id="us-dom-p">Checking domain names: 0 / ' + taches.length + '</p>';
    pool(taches, 8, function (f, n) { var p = $('us-dom-p'); if (p) p.textContent = 'Checking domain names: ' + f + ' / ' + n; }).then(function () {
      L.forEach(function (x) { var v = x.domaines.map(function (d) { return x.etats[d]; }); x.verdict = v.indexOf('live') >= 0 ? 'live' : (v.indexOf('parked') >= 0 ? 'parked' : (v.indexOf('unknown') >= 0 || !v.length ? 'unknown' : 'none')); });
      var ordre = { none: 0, parked: 1, unknown: 2, live: 3 };
      L.sort(function (a, b) { return ordre[a.verdict] - ordre[b.verdict] || String(b.date).localeCompare(String(a.date)); });
      var n = function (k) { return L.filter(function (x) { return x.verdict === k; }).length; };
      var h = '<h3>' + n('none') + ' of ' + L.length + ' have no domain name at their name</h3><p class="quoi">' + n('parked') + ' have a domain where nothing answers, ' + n('live') +
        ' an active domain (their site, or a namesake’s: the check does not read the page). Set aside: ' + ecartees + ' holding, property, condo-association or street-address companies.' +
        (rows.length - ecartees > 150 ? ' The 150 most recent are checked.' : '') + '</p>';
      h += '<div style="overflow-x:auto"><table><thead><tr><th>Filed</th><th>Company</th><th>City</th><th>Domains checked</th></tr></thead><tbody>';
      L.forEach(function (x) {
        var dom = x.domaines.map(function (d) { var s = x.etats[d]; return ({ live: '●', parked: '○', unknown: '?' }[s] || '✕') + ' ' + esc(d); }).join('<br>');
        h += '<tr><td>' + us(x.date) + '</td><td>' + esc(x.name) + '<br><span class="petit">' + esc({ none: 'no domain', parked: 'domain, no site', unknown: 'unclear', live: 'active domain' }[x.verdict]) + '</span></td><td>' + esc(x.city) + '</td><td class="petit">' + dom + '</td></tr>';
      });
      h += '</tbody></table></div><p class="petit">✕ the domain does not exist · ○ it exists, nothing answers · ● a server answers.</p>';
      var sans = L.filter(function (x) { return x.verdict === 'none' || x.verdict === 'parked'; });
      if (sans.length) {
        var c3 = [['filed', 'company', 'city', 'zip', 'state', 'website_status', 'domain', 'opening_line']].concat(sans.map(function (x) {
          var dom = x.verdict === 'parked' ? x.domaines.filter(function (d) { return x.etats[d] === 'parked'; })[0] : '';
          return [x.date, x.name, x.city, x.zip, st, x.verdict === 'none' ? 'no_domain' : 'domain_no_site', dom, accroche(x, dom)];
        })).map(function (l) { return l.map(function (v) { v = neutre(String(v == null ? '' : v)); return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }).join(','); }).join('\n');
        h += '<p class="ligne"><a class="copier" download="no-website-' + st.toLowerCase() + '.csv" href="data:text/csv;charset=utf-8,' + encodeURIComponent('﻿' + c3) + '">Download the ' + sans.length +
          ' without a website (CSV, with an opening line for each)</a></p><p class="petit">Example: “' + esc(accroche(sans[0], sans[0].verdict === 'parked' ? sans[0].domaines.filter(function (d) { return sans[0].etats[d] === 'parked'; })[0] : '')) + '”</p>';
      }
      if (NWL_ETATS[st]) {
        var s2 = { countries: ['US'], usStates: [st], registeredInLastDays: Math.max(jours, 7), maxItems: 100, monitorName: 'new-no-website-' + st.toLowerCase() };
        if (lieu) s2.usLocations = [tc(lieu)];
        var j2 = JSON.stringify(s2, null, 2);
        h += '<p>The <a href="' + NWL + '">No-Website Leads</a> Actor does this on every new company of the register, then reads the page that answers (under construction, for sale, a namesake) and compares the domain’s creation date with the filing date; scheduled weekly, it returns only the new ones. $0.005 per company without a website; companies set aside cost nothing. Input ready to paste:</p>' +
          '<pre><code>' + esc(j2) + '</code></pre><p class="ligne"><button type="button" class="copier" id="us-copie2">Copy this input</button> <a class="lien-fort" href="' + NWL + '">Open No-Website Leads on Apify →</a></p>';
        zone.innerHTML = h;
        var c2 = $('us-copie2'); if (c2) c2.addEventListener('click', function () { if (navigator.clipboard) navigator.clipboard.writeText(j2); c2.textContent = 'Copied'; });
      } else { zone.innerHTML = h; }
    });
  }
  function lancer(ev) {
    if (ev) ev.preventDefault();
    var st = $('us-state').value, s = S[st], jours = +$('us-days').value, lieu = up($('us-city').value.trim()), mot = up($('us-kw').value.trim());
    var depuis = new Date(Date.now() - jours * 86400e3).toISOString().slice(0, 10);
    var w = s.filtre.concat([s.date + ">='" + depuis + "T00:00:00'", s.date + "<='" + new Date().toISOString().slice(0, 10) + "T23:59:59'"]);
    if (lieu) w.push(s.lieu(lieu));
    if (mot) w.push('upper(' + s.name + ") like '%" + mot + "%'");
    var where = w.join(' and ');
    var sortie = $('us-res'), bouton = $('us-go');
    bouton.disabled = true;
    sortie.innerHTML = '<div class="resultat"><p class="quoi">Reading the ' + esc(s.nom) + ' register…</p></div>';
    var qc = new URLSearchParams({ $select: 'count(*) as n', $where: where });
    var ql = new URLSearchParams({ $select: s.cols, $where: where, $order: s.date + ' DESC', $limit: String(MAX) });
    Promise.all([fetch(s.base + '?' + qc).then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); }),
                 fetch(s.base + '?' + ql).then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })]).then(function (res) {
      var tot = +((res[0][0] || {}).n || 0), L = res[1];
      var h = '<div class="resultat"><p class="grand"><strong>' + tot.toLocaleString('en-US') + '</strong> new ' + (tot === 1 ? 'company' : 'companies') + ' in ' + esc(s.nom) + '</p>';
      h += '<p class="quoi">Formed since ' + us(depuis) + (lieu ? ' in ' + esc(tc(lieu)) : '') + (mot ? ', name containing “' + esc(mot) + '”' : '') + ', read live from the state’s open data on ' +
        new Date().toLocaleString('en-US', { dateStyle: 'long', timeStyle: 'short' }) + '.' + (tot > L.length ? ' The ' + L.length.toLocaleString('en-US') + ' most recent are listed.' : '') +
        (s.retard && jours < s.retard ? ' ' + esc(s.nom) + ' publishes with a delay: choose ' + s.retard + ' days or more to see its latest filings.' : '') + '</p>';
      if (!L.length) { sortie.innerHTML = h + '<p>No company for these filters. Try a longer period or remove the city.</p></div>'; return; }
      var rows = L.map(function (r) { var x = s.lire(r); return { name: sig(r[s.name]), form: forme(r[s.form]), date: String(r[s.date] || '').slice(0, 10), city: tc(x.city), zip: String(x.zip || '').slice(0, 5), county: tc(x.county || ''), activity: x.activity || '' }; });
      h += '<div style="overflow-x:auto"><table><thead><tr><th>Filed</th><th>Company</th><th>Type</th><th>City</th><th>ZIP</th>' + (st === 'NY' ? '<th>County</th>' : '') + (st === 'CT' ? '<th>Activity</th>' : '') + '</tr></thead><tbody>';
      rows.slice(0, 300).forEach(function (x) {
        h += '<tr><td>' + us(x.date) + '</td><td>' + esc(x.name) + '</td><td>' + esc(x.form) + '</td><td>' + esc(x.city) + '</td><td>' + esc(x.zip) + '</td>' + (st === 'NY' ? '<td>' + esc(x.county) + '</td>' : '') + (st === 'CT' ? '<td>' + esc(x.activity) + '</td>' : '') + '</tr>';
      });
      h += '</tbody></table></div>' + (rows.length > 300 ? '<p class="petit">300 shown here, all ' + rows.length.toLocaleString('en-US') + ' in the CSV.</p>' : '');
      var csv = [['filed', 'company', 'type', 'city', 'zip', 'county', 'activity', 'state']].concat(rows.map(function (x) { return [x.date, x.name, x.form, x.city, x.zip, x.county, x.activity, st]; }))
        .map(function (l) { return l.map(function (v) { v = neutre(String(v == null ? '' : v)); return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }).join(','); }).join('\n');
      h += '<p class="ligne"><a class="copier" download="new-companies-' + st.toLowerCase() + '.csv" href="data:text/csv;charset=utf-8,' + encodeURIComponent('﻿' + csv) + '">Download ' + rows.length.toLocaleString('en-US') + ' companies (CSV)</a></p>';
      var saisie = { states: [st], daysBack: Math.max(jours, s.retard || 0, 7), maxItems: 500, monitorName: 'new-companies-' + st.toLowerCase() + (lieu ? '-' + lieu.toLowerCase().replace(/[^a-z0-9]+/g, '-') : '') };
      if (lieu) saisie.locations = [tc(lieu)];
      if (mot) saisie.keywords = [mot.toLowerCase()];
      var j = JSON.stringify(saisie, null, 2);
      h += '<div id="us-dom"><p class="ligne"><button type="button" class="action" id="us-check">Which of these have no website yet? Check their domain names</button></p>' +
        '<p class="petit">Checks the .com and .net names built from each company’s name (the 150 most recent, holdings and property companies set aside) in the public DNS, from your browser.</p></div>';
      h += '<h3>Get them every morning</h3><p>The <a href="' + ROBOT + '">US New Business Leads</a> Actor reads the same registers plus Pennsylvania and the business licenses of Chicago, Seattle, Los Angeles and San Francisco, ' +
        'adds the street address where the company published its own, and in monitor mode returns only the companies filed since the last run, by Slack, Telegram, Discord or webhook. ' +
        '$3 per 1,000 companies, the first 20 of every run free, no subscription. Input ready to paste (schedule it daily):</p>';
      h += '<pre><code>' + esc(j) + '</code></pre><p class="ligne"><button type="button" class="copier" id="us-copie">Copy this input</button> <a class="lien-fort" href="' + ROBOT + '">Open the Actor on Apify →</a></p>';
      sortie.innerHTML = h + '</div>';
      var c = $('us-copie');
      if (c) c.addEventListener('click', function () { if (navigator.clipboard) navigator.clipboard.writeText(j); c.textContent = 'Copied'; });
      var b2 = $('us-check'); if (b2) b2.addEventListener('click', function () { b2.disabled = true; verifier(rows, st, jours, lieu); });
    }).catch(function (e) {
      sortie.innerHTML = '<div class="resultat"><p class="erreur">The ' + esc(s.nom) + ' open-data portal did not answer (' + esc(e.message) + '). Try again in a few seconds.</p></div>';
    }).then(function () { bouton.disabled = false; });
  }
  document.addEventListener('DOMContentLoaded', function () {
    var f = $('us'); if (!f) return;
    var q = new URLSearchParams(location.search);
    if (q.get('state') && S[q.get('state').toUpperCase()]) $('us-state').value = q.get('state').toUpperCase();
    if (q.get('city')) $('us-city').value = q.get('city');
    f.addEventListener('submit', lancer);
    if (q.get('state')) lancer();
  });
})();
