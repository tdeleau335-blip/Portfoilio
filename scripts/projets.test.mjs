import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseMd, mdVersHtml, carte, remplacer } from './projets.mjs';

const repo = { name: 'Pacman', html_url: 'https://github.com/x/Pacman', language: 'HTML', description: null, created_at: '2026-05-03T10:00:00Z' };

test('en-tête et corps', () => {
    const { meta, corps } = parseMd('---\ntitre: Pac-Man\nlangages: Java, JavaFX\n---\nUn **jeu**.');
    assert.equal(meta.titre, 'Pac-Man');
    assert.equal(meta.langages, 'Java, JavaFX');
    assert.equal(corps, 'Un **jeu**.');
    assert.deepEqual(parseMd('Sans en-tête').meta, {});
});

test('markdown échappé', () => {
    assert.equal(mdVersHtml('# Titre\n\n- a\n- <b>\n\n[lien](https://x.fr) **g**'),
        '<h3>Titre</h3><ul><li>a</li><li>&lt;b&gt;</li></ul><p><a href="https://x.fr">lien</a> <strong>g</strong></p>');
});

test('carte : replis sur le dépôt et « En cours »', () => {
    const html = carte(parseMd('Texte'), repo);
    assert.match(html, /<h2>Pacman<\/h2>/);
    assert.match(html, />Mai 2026</);
    assert.match(html, /<span>HTML<\/span>/);
    assert.match(carte(parseMd('---\ndate: En cours\n---\n'), repo), /date-encours/);
});

test('remplacement idempotent entre les marqueurs', () => {
    const page = '<ul>\n    <!-- auto:perso -->\n    <!-- /auto:perso -->\n</ul>';
    const une = remplacer(page, 'perso', ['A']);
    assert.equal(remplacer(une, 'perso', ['A']), une);
    assert.equal(remplacer(une, 'perso', []), page);
    assert.throws(() => remplacer('<ul></ul>', 'perso', []));
});
