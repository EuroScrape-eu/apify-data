/* US building permits of the last days in one of six big cities (13/11/2026). Browser module: imports the
   us-building-permits Actor's own pure normalisation module (copied at build time to /assets/tools/us-permits-villes.js),
   reads the cities' Socrata portals (CORS *) directly; nothing goes through EuroScrape. People's names are never shown
   (the module keeps only company names); the tool shows the ZIP code, not the street address. */
import { VILLES, clauseDates, periode, garder, resumer } from './us-permits-villes.js';
let ROBOT = 'https://apify.com/euroscrape/us-building-permits';
// 13/11/2026 : tant que le robot n'est pas public sur le Store, sa fiche Apify répond 404 : on renvoie vers sa page d'exemple
// (encadré « Coming soon »). Le jour de la publication, le vrai lien revient seul.
fetch('https://api.apify.com/v2/store?username=euroscrape&limit=100').then(function (r) { return r.json(); }).then(function (d) {
  if ((d.data && d.data.items || []).some(function (x) { return x.name === 'us-building-permits'; })) return;
  ROBOT = '/examples/us-building-permits/';
  document.querySelectorAll('a[href="https://apify.com/euroscrape/us-building-permits"]').forEach(function (a) { a.href = ROBOT; if (/Open the Actor on Apify/.test(a.textContent)) a.textContent = 'See the Actor (Apify Store launch soon) →'; });
}).catch(function () {});
const MAX = 1000;
const CAT = { new_building: 'New building', addition_alteration: 'Addition / alteration', demolition: 'Demolition', electrical: 'Electrical', plumbing: 'Plumbing', mechanical: 'Mechanical', sign: 'Sign', pool: 'Pool', grading: 'Grading', other: 'Other' };
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function neutre(s) { return /^[=+@\t\r]/.test(s) || /^-(?!\d+([.,]\d+)?$)/.test(s) ? "'" + s : s; }  // 30/11/2026 : une cellule « =… » venue d'une API ne devient pas une formule dans Excel
function sur(u) { u = String(u == null ? '' : u).trim(); return /^(https?:\/\/|\/(?!\/))/i.test(u) ? u : '#'; }  // 30/11/2026 : seuls les liens http(s) ou internes (pas de « javascript: » venu d'une API)
const usd = (n) => (typeof n === 'number' && n > 0 ? '$' + Math.round(n).toLocaleString('en-US') : '');
const us = (d) => (d ? new Date(d + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '');
async function json(url) { const r = await fetch(url, { headers: { Accept: 'application/json' } }); if (!r.ok) throw new Error('HTTP ' + r.status); const j = await r.json(); if (j && !Array.isArray(j) && j.errorCode) throw new Error(j.errorCode); return j; }
async function lancer(ev) {
  if (ev) ev.preventDefault();
  const v = VILLES[$('up-city').value], jours = +$('up-days').value, cat = $('up-cat').value, min = +$('up-min').value || 0, avec = $('up-ctr').checked, mot = $('up-kw').value.trim();
  const p = periode({ daysBack: jours });
  const ou = clauseDates(v, p);
  const f = { categories: cat ? [cat] : [], minEstimatedCost: min || null, withContractorOnly: avec, keywords: mot ? [mot] : [] };
  const sortie = $('up-res'), bouton = $('up-go');
  bouton.disabled = true;
  sortie.innerHTML = '<div class="resultat"><p class="quoi">Reading the ' + esc(v.libelle) + ' open-data portal…</p></div>';
  try {
    const base = `https://${v.hote}/resource/${v.jeu}.json?`;
    const [c, lignes] = await Promise.all([json(base + new URLSearchParams({ $select: 'count(*) as n', $where: ou })), json(base + new URLSearchParams({ $where: ou, $order: v.champDate + ' DESC', $limit: String(MAX) }))]);
    const total = +(c?.[0]?.n ?? 0);
    const tous = lignes.map((x) => v.normaliser(x)).filter((x) => x.issueDate && x.issueDate >= p.dateFrom && x.issueDate <= p.dateTo);
    const L = tous.filter((x) => garder(x, f));
    const r = resumer(L, { city: v.nom, ...p });
    let h = '<div class="resultat"><p class="grand"><strong>' + L.length.toLocaleString('en-US') + '</strong> building permits in ' + esc(v.libelle) + '</p>';
    h += '<p class="quoi">Issued from ' + us(p.dateFrom) + ' to ' + us(p.dateTo) + (cat ? ', ' + esc(CAT[cat]) : '') + (min ? ', estimated cost $' + min.toLocaleString('en-US') + ' or more' : '') + (avec ? ', with a contractor company' : '') + (mot ? ', “' + esc(mot) + '”' : '') +
      '. Read live from the city’s open data on ' + new Date().toLocaleString('en-US', { dateStyle: 'long', timeStyle: 'short' }) + '. ' + total.toLocaleString('en-US') + ' permits were issued in the period' + (total > MAX ? '; the ' + MAX.toLocaleString('en-US') + ' most recent were read and filtered here (the Actor reads them all)' : '') + '.</p>';
    if (r.totalEstimatedCost) h += '<p>Total estimated cost <strong>' + usd(r.totalEstimatedCost) + '</strong>' + (r.housingUnits ? ', ' + r.housingUnits.toLocaleString('en-US') + ' housing units' : '') + ', ' + r.withContractor.toLocaleString('en-US') + ' with a named contractor company.</p>';
    if (r.topContractors.length) h += '<p><strong>Most active contractors:</strong> ' + r.topContractors.slice(0, 8).map((t) => esc(t.name) + ' (' + t.permits + ')').join(', ') + '.</p>';
    if (!L.length) { sortie.innerHTML = h + '<p>No permit for these filters. Try a longer period or remove a filter.</p></div>'; return; }
    h += '<div style="overflow-x:auto"><table><thead><tr><th>Issued</th><th>Type</th><th>Work</th><th>ZIP</th><th>Est. cost</th><th>Contractor</th></tr></thead><tbody>';
    for (const x of L.slice(0, 300)) {
      h += '<tr><td>' + us(x.issueDate) + '</td><td>' + esc(CAT[x.category]) + '</td><td>' + (x.sourceUrl ? '<a href="' + esc(sur(x.sourceUrl)) + '" rel="noopener" target="_blank">' : '') + esc(String(x.description || x.workType || x.permitType || '').slice(0, 140)) + (x.sourceUrl ? '</a>' : '') +
        '</td><td>' + esc(String(x.zip || '').slice(0, 5)) + '</td><td class="n">' + usd(x.estimatedCost) + '</td><td>' + esc(x.contractor || '') + '</td></tr>';
    }
    h += '</tbody></table></div>' + (L.length > 300 ? '<p class="petit">300 shown here, all ' + L.length.toLocaleString('en-US') + ' in the CSV.</p>' : '');
    const csv = [['issued', 'category', 'description', 'zip', 'estimated_cost', 'housing_units', 'contractor', 'permit_number', 'source_url']].concat(L.map((x) => [x.issueDate, x.category, x.description, String(x.zip || '').slice(0, 5), x.estimatedCost, x.housingUnits, x.contractor, x.permitNumber, x.sourceUrl]))
      .map((l) => l.map((s) => { s = neutre(String(s ?? '')); return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; }).join(',')).join('\n');
    h += '<p class="ligne"><a class="copier" download="permits-' + v.nom + '.csv" href="data:text/csv;charset=utf-8,' + encodeURIComponent('﻿' + csv) + '">Download ' + L.length.toLocaleString('en-US') + ' permits (CSV)</a></p>';
    const saisie = { cities: [v.nom], daysBack: Math.max(jours, 7), monitorName: 'permits-' + v.nom };
    if (cat) saisie.categories = [cat];
    if (min) saisie.minEstimatedCost = min;
    if (avec) saisie.withContractorOnly = true;
    if (mot) saisie.keywords = [mot];
    const s = JSON.stringify(saisie, null, 2);
    h += '<h3>Get the new permits every morning</h3><p>The <a href="' + ROBOT + '">US Building Permits</a> Actor reads all the permits of the period (no 1,000 cap), adds the street address, coordinates, contractor license and trade, architect and owner company, ' +
      'and in monitor mode returns only the permits issued since its last run, by Slack, Telegram, Discord or webhook. $2 per 1,000 permits, the first 20 of every run free, no subscription. Input ready to paste (schedule it daily):</p>';
    h += '<pre><code>' + esc(s) + '</code></pre><p class="ligne"><button type="button" class="copier" id="up-copie">Copy this input</button> <a class="lien-fort" href="' + ROBOT + '">' + (ROBOT.indexOf('/examples/') === 0 ? 'See the Actor (Apify Store launch soon) →' : 'Open the Actor on Apify →') + '</a></p>';
    sortie.innerHTML = h + '</div>';
    const b = $('up-copie'); if (b) b.addEventListener('click', () => { if (navigator.clipboard) navigator.clipboard.writeText(s); b.textContent = 'Copied'; });
  } catch (e) {
    sortie.innerHTML = '<div class="resultat"><p class="erreur">The ' + esc(v.libelle) + ' open-data portal did not answer (' + esc(e.message) + '). Try again in a few seconds.</p></div>';
  } finally { bouton.disabled = false; }
}
const f = $('up');
if (f) {
  const q = new URLSearchParams(location.search);
  if (q.get('city') && VILLES[q.get('city')]) $('up-city').value = q.get('city');
  f.addEventListener('submit', lancer);
  if (q.get('city')) lancer();
}
