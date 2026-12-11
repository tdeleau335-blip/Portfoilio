// Ajoute à projets.html une carte par dépôt GitHub contenant perso_portfolio.md ou scolaire_portfolio.md.
// Les cartes sont réécrites entre les marqueurs <!-- auto:perso --> / <!-- auto:scolaire -->.
// Usage : node scripts/projets.mjs   (GITHUB_TOKEN optionnel, évite la limite de 60 requêtes/heure)
import { readFile, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

const USER = 'tdeleau335-blip';
const PAGE = new URL('../www/public/projets.html', import.meta.url);
const FICHIERS = { perso: 'perso_portfolio.md', scolaire: 'scolaire_portfolio.md' };

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

// En-tête facultatif entre --- : titre, date, langages, resume
export function parseMd(texte) {
    const m = texte.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
    const meta = {};
    if (!m) return { meta, corps: texte.trim() };
    for (const ligne of m[1].split(/\r?\n/)) {
        const i = ligne.indexOf(':');
        if (i > 0) meta[ligne.slice(0, i).trim().toLowerCase()] = ligne.slice(i + 1).trim();
    }
    return { meta, corps: m[2].trim() };
}

const inline = (s) => esc(s)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/`(.+?)`/g, '<code>$1</code>')
    .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2">$1</a>');

// shortcut: markdown minimal (titres, listes, paragraphes, gras, code, liens), passer à `marked` s'il en faut plus
export function mdVersHtml(md) {
    return md.split(/\r?\n\s*\r?\n/).filter((b) => b.trim()).map((bloc) => {
        const lignes = bloc.trim().split(/\r?\n/);
        if (lignes.every((l) => /^\s*[-*] /.test(l)))
            return `<ul>${lignes.map((l) => `<li>${inline(l.replace(/^\s*[-*] /, ''))}</li>`).join('')}</ul>`;
        const titre = lignes[0].match(/^#{1,6} (.*)$/);
        if (titre && lignes.length === 1) return `<h3>${inline(titre[1])}</h3>`;
        return `<p>${inline(lignes.join(' '))}</p>`;
    }).join('');
}

const dateFr = (iso) => {
    const d = new Date(iso).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' });
    return d.charAt(0).toUpperCase() + d.slice(1);
};

export function carte({ meta, corps }, repo) {
    const date = meta.date || dateFr(repo.created_at);
    const langages = (meta.langages || repo.language || '').split(',').map((l) => l.trim()).filter(Boolean);
    const resume = meta.resume || repo.description || '';
    const i = ' '.repeat(12);
    return [
        `${i}<li class="card"><details>`,
        `${i}    <summary>`,
        `${i}        <span class="card-date${/en cours/i.test(date) ? ' date-encours' : ''}">${esc(date)}</span>`,
        `${i}        <h2>${esc(meta.titre || repo.name)}</h2>`,
        resume && `${i}        <span class="card-resume">${esc(resume)}</span>`,
        langages.length && `${i}        <span class="tags">${langages.map((l) => `<span>${esc(l)}</span>`).join('')}</span>`,
        `${i}    </summary>`,
        corps && `${i}    <div class="card-detail">${mdVersHtml(corps)}</div>`,
        `${i}    <p class="card-links"><a href="${esc(repo.html_url)}">Voir le dépôt</a></p>`,
        `${i}</details></li>`,
    ].filter(Boolean).join('\n');
}

export function remplacer(html, groupe, cartes) {
    const re = new RegExp(`(<!-- auto:${groupe} -->)[\\s\\S]*?(\\n[ \\t]*<!-- /auto:${groupe} -->)`);
    if (!re.test(html)) throw new Error(`Marqueurs auto:${groupe} introuvables dans projets.html`);
    return html.replace(re, (_, debut, fin) => debut + cartes.map((c) => '\n' + c).join('') + fin);
}

async function main() {
    const headers = { 'User-Agent': 'portfolio-projets' };
    if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    const res = await fetch(`https://api.github.com/users/${USER}/repos?per_page=100&sort=pushed`, { headers });
    if (!res.ok) throw new Error(`API GitHub : ${res.status} ${await res.text()}`);

    const cartes = { perso: [], scolaire: [] };
    for (const repo of (await res.json()).filter((r) => !r.fork)) {
        for (const [groupe, fichier] of Object.entries(FICHIERS)) {
            const r = await fetch(`https://raw.githubusercontent.com/${repo.full_name}/${repo.default_branch}/${fichier}`);
            if (r.status === 404) continue;
            // Échec réseau : on s'arrête avant d'écrire pour ne pas effacer les cartes existantes
            if (!r.ok) throw new Error(`${repo.name}/${fichier} : ${r.status}`);
            cartes[groupe].push(carte(parseMd(await r.text()), repo));
        }
    }

    let html = await readFile(PAGE, 'utf8');
    for (const [groupe, liste] of Object.entries(cartes)) html = remplacer(html, groupe, liste);
    await writeFile(PAGE, html);
    console.log(`projets.html : ${cartes.perso.length} perso, ${cartes.scolaire.length} scolaire(s)`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
    main().catch((e) => { console.error(e.message); process.exit(1); });
}
