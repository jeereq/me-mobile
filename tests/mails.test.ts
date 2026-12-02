import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { aImagesDistantes, lireRecherche, estImageDistante, partiesAdresse, etiquettesVisibles, sansPrenomFinal, adressesSaisies, completerSaisie, fusionPersonnes, saisieEnCours, annonceMails, nouveauxMails, verifierNouveautes, adresseSaisie, choixDest, etatDepuisChoix, suggestionsPersonnes, adresseDictee, adresseEmail, boitesDeMails, comptesDeMails, decouperCitation, libellesDeMails, morceauxTexte, nomBoite, premiereLigne, destinataire, filtrerMails, grouperMails, nonLus, initiales, objetDepuisTexte, quandCourt, resumeMails, teinteContact, texteAVoix, lectureMail, personnesChoisies, resumePersonnes, sansRetires, titreJourMail, trouverMail, type Mail } from '../src/lib/mails.ts';

const J = '2026-10-27';
const m = (id: string, x: Partial<Mail> = {}): Mail => ({ id, sujet: `Objet ${id}`, contact: 'Marie Dupont', date: J, heure: '10:00', sens: 'recu', source: 'gmail', ctx: 'perso', compte: 'moi@gmail.com', ...x });
const ids = (l: Mail[]) => l.map((x) => x.id);

describe('filtrer les mails', () => {
  it('filtre les boîtes principales, les partagées, les pièces jointes et les mails automatiques', () => {
    const l = [{ id: 'a', sujet: 's', contact: 'Paul', adresse: 'paul@x.com', compte: 'moi@x.com', ctx: 'pro' }, { id: 'b', sujet: 's', contact: 'Ana', adresse: 'ana@x.com', compte: 'moi@x.com', boite: 'ventes@x.com', ctx: 'pro', pj: true }, { id: 'c', sujet: 's', contact: 'vercel[bot]', adresse: 'notifications@github.com', compte: 'moi@x.com', ctx: 'pro' }] as never[];
    const r = (f: object) => (filtrerMails(l, f) as { id: string }[]).map((m) => m.id);
    assert.deepEqual(r({ portee: 'principales' }), ['a', 'c']);
    assert.deepEqual(r({ portee: 'partagees' }), ['b']);
    assert.deepEqual(r({ pj: true }), ['b']);
    assert.deepEqual(r({ sansAuto: true }), ['a', 'b']);
    assert.deepEqual(r({ portee: 'principales', sansAuto: true }), ['a']);
  });
  const liste = [
    m('a', { ctx: 'perso', nonLu: true }),
    m('b', { ctx: 'pro', compte: 'moi@boite.com', sujet: 'Devis toiture' }),
    m('c', { ctx: 'pro', compte: 'moi@boite.com', contact: 'Paul Martin' }),
  ];
  it('par boîte', () => {
    assert.deepEqual(ids(filtrerMails(liste, { boite: 'pro' })), ['b', 'c']);
    assert.deepEqual(filtrerMails([{ id: 'a', sujet: 'Démo Me 1', contact: 'Zoé' }] as never, { q: 'demo' }).length, 1);
    assert.deepEqual(filtrerMails([{ id: 'a', sujet: 'Demo Me 1', contact: 'Zoe' }] as never, { q: 'Zoé' }).length, 1);
    assert.deepEqual(ids(filtrerMails(liste, { boite: 'toutes' })), ['a', 'b', 'c']);
    assert.deepEqual(ids(filtrerMails(liste, {})), ['a', 'b', 'c']);
  });
  it('par compte et par non lus', () => {
    assert.deepEqual(ids(filtrerMails(liste, { compte: 'moi@gmail.com' })), ['a']);
    assert.deepEqual(ids(filtrerMails(liste, { nonLus: true })), ['a']);
  });
  it('par recherche sur l’objet, le contact ou le compte, sans casse', () => {
    assert.deepEqual(ids(filtrerMails(liste, { q: 'DEVIS' })), ['b']);
    assert.deepEqual(ids(filtrerMails(liste, { q: 'paul' })), ['c']);
    assert.deepEqual(ids(filtrerMails(liste, { q: 'boite.com' })), ['b', 'c']);
    assert.deepEqual(ids(filtrerMails(liste, { q: '  ' })), ['a', 'b', 'c']);
  });
  it('combine les filtres', () => {
    assert.deepEqual(ids(filtrerMails(liste, { boite: 'pro', q: 'paul' })), ['c']);
    assert.deepEqual(ids(filtrerMails(liste, { boite: 'perso', nonLus: true, q: 'marie' })), ['a']);
  });
});

describe('comptes et non lus', () => {
  it('liste les comptes avec leur nombre, par ordre alphabétique', () => {
    const r = comptesDeMails([m('a'), m('b', { compte: 'moi@boite.com' }), m('c'), m('d', { compte: undefined })]);
    assert.deepEqual(r, [{ compte: 'moi@boite.com', nombre: 1 }, { compte: 'moi@gmail.com', nombre: 2 }]);
  });
  it('compte les fils non lus', () => {
    assert.equal(nonLus([m('a', { nonLu: true }), m('b'), m('c', { nonLu: true })]), 2);
    assert.equal(nonLus([]), 0);
  });
});

describe('titre d’un jour', () => {
  it('aujourd’hui, hier, sinon la date en toutes lettres', () => {
    assert.equal(titreJourMail(J, J), "Aujourd'hui");
    assert.equal(titreJourMail('2026-10-26', J), 'Hier');
    assert.equal(titreJourMail('2026-10-20', J), 'Mardi 20 octobre');
  });
});

describe('grouper par jour', () => {
  it('du plus récent au plus ancien, heure décroissante dans la journée', () => {
    const g = grouperMails([m('vieux', { date: '2026-10-20', heure: '08:00' }), m('tot', { heure: '07:30' }), m('tard', { heure: '18:00' })], J);
    assert.deepEqual(g.map((x) => x.titre), ["Aujourd'hui", 'Mardi 20 octobre']);
    assert.deepEqual(ids(g[0].mails), ['tard', 'tot']);
  });
  it('met les mails sans date dans leur propre groupe, en dernier', () => {
    const g = grouperMails([m('sans', { date: '' }), m('a')], J);
    assert.deepEqual(g.map((x) => x.cle), [J, 'sans-date']);
    assert.equal(g[1].titre, 'Sans date');
  });
  it('sans mail, aucun groupe', () => {
    assert.deepEqual(grouperMails([], J), []);
  });
});

describe('retrouver un contact et dicter une adresse', () => {
  const liste = [
    m('a', { contact: 'Paul Martin', adresse: 'Paul Martin <paul@boite.com>', heure: '09:00' }),
    m('b', { contact: 'Paul Martin', adresse: 'Paul Martin <paul@boite.com>', heure: '11:00', sujet: 'Réunion' }),
    m('c', { contact: 'Élodie', adresse: 'elodie@ex.fr', sujet: 'Facture octobre' }),
  ];
  it('le mail le plus récent du contact, sinon par l’objet', () => {
    assert.equal(trouverMail(liste, 'paul')?.id, 'b');
    assert.equal(trouverMail(liste, 'elodie')?.id, 'c');
    assert.equal(trouverMail(liste, 'la facture')?.id, 'c');
    assert.equal(trouverMail(liste, 'Jacques'), null);
  });
  it('l’adresse d’un contact, dite ou tapée', () => {
    assert.deepEqual(destinataire(liste, 'Paul'), { nom: 'Paul Martin', adresse: 'paul@boite.com' });
    assert.deepEqual(destinataire(liste, 'Bob <BOB@ex.fr>'), { nom: 'BOB@ex.fr', adresse: 'bob@ex.fr' });
    assert.equal(destinataire(liste, 'facture'), null);
    assert.equal(adresseDictee('paul tiret martin arobase gmail point com'), 'paul-martin@gmail.com');
    assert.equal(adresseDictee('Paul'), null);
    assert.equal(adresseEmail('Paul <p@x.fr>'), 'p@x.fr');
  });
  it('résume les non lus pour la voix', () => {
    assert.match(resumeMails([m('x', { nonLu: true }), m('y', { nonLu: true, contact: 'Paul' })]), /^2 mails non lus\./);
    assert.match(resumeMails([m('x')]), /^Aucun mail non lu\. Les derniers : Marie Dupont : Objet x\.$/);
    assert.match(resumeMails([]), /Aucun mail récent/);
  });
  it('tire un objet court du message', () => {
    assert.equal(objetDepuisTexte('la réunion est décalée. Merci'), 'La réunion est décalée');
    assert.ok(objetDepuisTexte('a'.repeat(30) + ' ' + 'b'.repeat(40)).endsWith('…'));
  });
});

describe('affichage façon Outlook', () => {
  it('l’heure aujourd’hui, « Hier », le jour sur une semaine, sinon la date', () => {
    assert.equal(quandCourt({ date: J, heure: '15:42' }, J), '15:42');
    assert.equal(quandCourt({ date: '2026-10-26' }, J), 'Hier');
    assert.equal(quandCourt({ date: '2026-10-23' }, J), 'Ven');
    assert.match(quandCourt({ date: '2026-09-02' }, J), /^2 sept/);
    assert.equal(quandCourt({ date: '' }, J), '');
  });
  it('initiales et couleur stable', () => {
    assert.equal(initiales('Marie Dupont'), 'MD');
    assert.equal(initiales('Élodie Kabasele'), 'ÉK');
    assert.equal(initiales('canal+'), 'C');
    assert.equal(initiales('paul.martin@boite.com'), 'PM');
    assert.equal(initiales(''), '?');
    assert.equal(teinteContact('Marie', 6), teinteContact('marie', 6));
    assert.ok(teinteContact('Paul', 6) < 6);
  });
});

describe('boîtes partagées et étiquettes', () => {
  const liste = [
    m('a', { nonLu: true, libelles: ['Facture'] }),
    m('b', { compte: 'moi@boite.com', boite: 'ventes@boite.com', nonLu: true, libelles: ['Client', 'facture'] }),
    m('c', { compte: 'moi@boite.com', boite: 'ventes@boite.com', extrait: 'Voici le bon de commande' }),
    m('d', { compte: 'moi@boite.com' }),
  ];
  it('filtre par boîte : la partagée ne se mêle pas à celle du compte', () => {
    assert.deepEqual(ids(filtrerMails(liste, { compte: 'ventes@boite.com' })), ['b', 'c']);
    assert.deepEqual(ids(filtrerMails(liste, { compte: 'moi@boite.com' })), ['d']);
  });
  it('filtre par étiquette, sans casse', () => {
    assert.deepEqual(ids(filtrerMails(liste, { libelle: 'FACTURE' })), ['a', 'b']);
  });
  it('cherche aussi dans l’extrait et les étiquettes', () => {
    assert.deepEqual(ids(filtrerMails(liste, { q: 'bon de commande' })), ['c']);
    assert.deepEqual(ids(filtrerMails(liste, { q: 'client' })), ['b']);
  });
  it('liste les boîtes des comptes, puis les partagées, avec leurs non lus', () => {
    assert.deepEqual(
      boitesDeMails(liste).map((b) => [b.adresse, b.partagee, b.nombre, b.nonLus]),
      [
        ['moi@boite.com', false, 1, 0],
        ['moi@gmail.com', false, 1, 1],
        ['ventes@boite.com', true, 2, 1],
      ],
    );
  });
  it('compte les étiquettes, les plus utilisées d’abord', () => {
    assert.deepEqual(libellesDeMails(liste), [{ nom: 'Facture', nombre: 2 }, { nom: 'Client', nombre: 1 }]);
  });
  it('nomme une boîte partagée par son adresse', () => {
    assert.equal(nomBoite('service-client@boite.com'), 'Service client');
  });
});

describe('affichage d’un message', () => {
  it('replie la réponse citée de Gmail', () => {
    const r = decouperCitation("C'est d'accord.\n\nLe lun. 27 oct. 2026 à 10:02, Paul Martin <paul@ex.fr> a écrit :\n> Tu valides ?");
    assert.equal(r.corps, "C'est d'accord.");
    assert.match(r.cite, /^Le lun\./);
  });
  it('replie le bloc De / Envoyé d’Outlook et le « wrote » anglais', () => {
    assert.equal(decouperCitation('Merci !\nDe : Paul <paul@ex.fr>\nEnvoyé : lundi\nObjet : Devis').corps, 'Merci !');
    assert.equal(decouperCitation('Thanks\nOn Mon, Oct 27, 2026 at 10:02 Paul wrote:\n> ok').corps, 'Thanks');
  });
  it('replie une suite de lignes « > », mais pas une ligne isolée', () => {
    assert.equal(decouperCitation('Oui\n> a\n> b').corps, 'Oui');
    assert.equal(decouperCitation('Voir :\n> une note\nEt la suite de mon texte\nencore\net encore').cite, '');
  });
  it('ne vide jamais un mail qui n’est qu’une citation', () => {
    const t = '> tout est cité';
    assert.deepEqual(decouperCitation(t), { corps: t, cite: '' });
  });
  it('rend touchables liens, adresses et numéros', () => {
    const r = morceauxTexte('Voir https://ex.fr/devis. Écris à paul@ex.fr ou appelle le +243 81 234 5678, le 2026-10-27.');
    assert.deepEqual(
      r.filter((x) => x.t !== 'texte'),
      [
        { t: 'lien', v: 'https://ex.fr/devis' },
        { t: 'mail', v: 'paul@ex.fr' },
        { t: 'tel', v: '+243 81 234 5678' },
      ],
    );
    assert.equal(r.map((x) => x.v).join(''), 'Voir https://ex.fr/devis. Écris à paul@ex.fr ou appelle le +243 81 234 5678, le 2026-10-27.');
  });
  it('la première ligne utile, sans la citation', () => {
    assert.equal(premiereLigne('\n  Bonjour Paul,\nsuite\nLe 3 oct., Marie a écrit :\n> x'), 'Bonjour Paul,');
  });
});

describe('lire un mail à voix haute', () => {
  it('saute la signature et le message cité', () => {
    assert.equal(texteAVoix({ texte: 'Le devis est joint.\n\nCordialement,\nAwa Diallo\nDirectrice\n\nLe lun. 27 oct. 2026, Paul a écrit :\n> Bonjour' }), 'Le devis est joint.\n\nCordialement,');
  });
  it('annonce qui écrit, dans la langue du mail, et coupe les très longs mails', () => {
    assert.deepEqual(lectureMail({ de: 'Paul', sujet: 'Devis', texte: 'Ok.' }), { texte: 'Mail de Paul. Objet : Devis. Ok.', langue: 'fr-FR' });
    assert.equal(lectureMail({ de: '', sujet: 'Devis', texte: '' }).texte, 'Mail de quelqu’un. Objet : Devis. Ce mail ne contient pas de texte.');
    const en = lectureMail({ de: 'Sam', sujet: 'Invoice', texte: 'Thanks for the update, we will send the invoice to you this week and you can pay at the end of the month.' });
    assert.equal(en.langue, 'en-US');
    assert.ok(en.texte.startsWith('Email from Sam. Subject : Invoice.'));
    assert.ok(lectureMail({ de: 'Paul', sujet: 'Devis', texte: 'le mot '.repeat(2000) }).texte.endsWith("La suite est à l'écran."));
  });
  it('prend le texte préparé par le serveur quand le mail est en HTML', () => {
    assert.equal(texteAVoix({ texte: 'Tout, avec la signature', riche: { blocs: [], signature: [], cite: [], aLire: ' Le message seul ' } }), 'Le message seul');
  });
});

describe('les destinataires d’une réponse', () => {
  const P = (adresse: string, nom?: string) => ({ adresse, ...(nom ? { nom } : {}) });
  const d = { a: [P('p@x.fr', 'Paul'), P('a@x.fr', 'Ana')], cc: [P('l@x.fr', 'Léa'), P('z@x.fr')] };
  it('résume en peu de mots', () => {
    assert.equal(resumePersonnes([P('p@x.fr', 'Paul')]), 'Paul');
    assert.equal(resumePersonnes([P('p@x.fr', 'Paul'), P('a@x.fr')]), 'Paul et a@x.fr');
    assert.equal(resumePersonnes([...d.a, d.cc[0]]), 'Paul, Ana et Léa');
    assert.equal(resumePersonnes([...d.a, ...d.cc]), 'Paul, Ana et 2 autres');
    assert.equal(resumePersonnes([]), '');
  });
  it('sans retrait, aucun choix : la réponse va à tous', () => {
    assert.equal(sansRetires(d, []), null);
    assert.deepEqual(personnesChoisies(d, null).map((p) => p.adresse), ['p@x.fr', 'a@x.fr', 'l@x.fr', 'z@x.fr']);
  });
  it('retire une personne, garde les autres', () => {
    assert.deepEqual(sansRetires(d, ['a@x.fr']), { a: ['p@x.fr'], cc: ['l@x.fr', 'z@x.fr'] });
    assert.deepEqual(sansRetires(d, ['l@x.fr']), { a: ['p@x.fr', 'a@x.fr'], cc: ['z@x.fr'] });
  });
  it('garde toujours un destinataire', () => {
    assert.deepEqual(sansRetires(d, ['p@x.fr', 'a@x.fr']), { a: ['l@x.fr'], cc: ['z@x.fr'] });
  });
  it('dit qui reçoit', () => {
    assert.deepEqual(personnesChoisies(d, { a: ['A@x.fr'], cc: [] }), [P('a@x.fr', 'Ana')]);
    assert.deepEqual(personnesChoisies(d, { a: ['autre@x.fr'], cc: [] }), [P('autre@x.fr')]);
  });
});

describe('ajouter quelqu’un à la boucle', () => {
  const d = { a: [{ nom: 'Paul', adresse: 'p@x.fr' }], cc: [{ nom: 'Awa', adresse: 'a@x.fr' }] };
  const vide = { retires: [], une: null, ajoutes: [] };
  it('sans changement, la réponse reste à tous', () => {
    assert.equal(choixDest(d, vide), null);
  });
  it('ajoute sans perdre les personnes du mail', () => {
    assert.deepEqual(choixDest(d, { ...vide, ajoutes: [{ adresse: 'n@x.fr', copie: false }] }), { a: ['p@x.fr', 'n@x.fr'], cc: ['a@x.fr'] });
    assert.deepEqual(choixDest(d, { ...vide, ajoutes: [{ adresse: 'n@x.fr', copie: true }] }), { a: ['p@x.fr'], cc: ['a@x.fr', 'n@x.fr'] });
  });
  it('à une seule personne, garde quand même les ajouts', () => {
    assert.deepEqual(choixDest(d, { retires: [], une: 'a@x.fr', ajoutes: [{ adresse: 'n@x.fr', copie: true }] }), { a: ['a@x.fr'], cc: ['n@x.fr'] });
  });
  it('tout le monde retiré sauf une personne ajoutée en copie : elle passe destinataire', () => {
    assert.deepEqual(choixDest(d, { retires: ['p@x.fr', 'a@x.fr'], une: null, ajoutes: [{ adresse: 'n@x.fr', copie: true }] }), { a: ['n@x.fr'], cc: [] });
  });
  it('retrouve l’écran depuis un choix déjà fait', () => {
    assert.deepEqual(etatDepuisChoix(d, null), vide);
    assert.deepEqual(etatDepuisChoix(d, { a: ['P@x.fr', 'n@x.fr'], cc: ['z@x.fr'] }), { retires: ['a@x.fr'], une: null, ajoutes: [{ adresse: 'n@x.fr', copie: false }, { adresse: 'z@x.fr', copie: true }] });
  });
  it('reconnaît une adresse', () => {
    assert.equal(adresseSaisie(' Nina <n@x.fr> '), 'n@x.fr');
    assert.equal(adresseSaisie('n@x.fr'), 'n@x.fr');
    assert.equal(adresseSaisie('Nina'), null);
    assert.equal(adresseSaisie('n@x'), null);
  });
  it('propose les personnes croisées, une seule fois, sans celles déjà là', () => {
    const mails = [{ contact: 'Nina Kabila', adresse: 'Nina Kabila <nina@x.fr>' }, { contact: 'Nina Kabila', adresse: 'nina@x.fr' }, { contact: 'Paul', adresse: 'p@x.fr' }, { contact: 'Ninon', adresse: 'pas-une-adresse' }];
    assert.deepEqual(suggestionsPersonnes(mails, 'nin', []), [{ adresse: 'nina@x.fr', nom: 'Nina Kabila' }]);
    assert.deepEqual(suggestionsPersonnes(mails, 'p@', ['P@x.fr']), []);
    assert.deepEqual(suggestionsPersonnes(mails, 'n', []), []);
  });
  it('complète une adresse : début de mot d’abord, sans accent ni robot', () => {
    const l = [{ contact: 'Martin', adresse: 'martin@x.fr' }, { contact: 'Éric Tin', adresse: 'eric@x.fr' }, { contact: 'Alertes', adresse: 'no-reply@tin.fr' }];
    assert.deepEqual(suggestionsPersonnes(l, 'tin', []).map((p) => p.adresse), ['eric@x.fr', 'martin@x.fr']);
    assert.deepEqual(suggestionsPersonnes(l, 'eri', []).map((p) => p.adresse), ['eric@x.fr']);
  });
  it('complète la dernière adresse du champ', () => {
    assert.equal(saisieEnCours('paul@x.fr, ni'), 'ni');
    assert.equal(saisieEnCours('paul@x.fr, '), '');
    assert.deepEqual(adressesSaisies('Paul <paul@x.fr>; ni'), ['paul@x.fr']);
    assert.equal(completerSaisie('paul@x.fr, ni', 'nina@x.fr'), 'paul@x.fr, nina@x.fr, ');
    assert.equal(completerSaisie('ni', 'nina@x.fr'), 'nina@x.fr, ');
  });
  it('retire le repère de prénom des anciennes analyses', () => {
    assert.equal(sansPrenomFinal('Merci.\n\nCordialement,\n[Ton prénom]'), 'Merci.\n\nCordialement,');
    assert.equal(sansPrenomFinal('Merci.'), 'Merci.');
  });
  it('réunit les personnes sans doublon', () => {
    const p = fusionPersonnes([{ adresse: 'a@x.fr' }], [{ adresse: 'A@x.fr' }, { adresse: 'b@x.fr' }, { adresse: 'moi@x.fr' }], ['moi@x.fr'], 5);
    assert.deepEqual(p.map((x) => x.adresse), ['a@x.fr', 'b@x.fr']);
  });
});

describe('annoncer les nouveaux mails', () => {
  const m = (id: string, x: object = {}) => ({ id, sens: 'recu', nonLu: true, contact: 'Paul', ...x }) as never;
  it('ne compte que les mails reçus, non lus, pas encore vus', () => {
    const r = nouveauxMails([m('a')], [m('a'), m('b'), m('c', { nonLu: false }), m('d', { sens: 'envoye' })]);
    assert.deepEqual(r.map((x: { id: string }) => x.id), ['b']);
  });
  it('le dit simplement', () => {
    assert.equal(annonceMails([{ contact: 'Paul' }]), 'Nouveau mail de Paul');
    assert.equal(annonceMails([{ contact: 'Paul' }, { contact: 'Ana' }, { contact: 'Awa' }]), '3 nouveaux mails');
    assert.equal(annonceMails([{ contact: '' }]), 'Nouveau mail');
  });
});

describe('voir arriver les mails', () => {
  const m = (id: string) => ({ id, sens: 'recu', nonLu: true, contact: 'Paul' }) as never;
  const banc = (versions: (string | null)[], lectures: never[][]) => {
    const version = { current: null as string | null };
    let connus: never[] = [];
    let relectures = 0;
    const annonces: string[] = [];
    const passer = () =>
      verifierNouveautes(version, {
        lire: async () => versions.shift() ?? null,
        relire: async () => {
          connus = lectures[relectures++] ?? connus;
        },
        connus: () => connus,
        annoncer: (t) => annonces.push(t),
      });
    return { passer, annonces, relectures: () => relectures };
  };
  it('ne relit pas tant que rien n’a changé', async () => {
    const b = banc(['1', '1', '1'], [[m('a')]]);
    await b.passer();
    await b.passer();
    await b.passer();
    assert.equal(b.relectures(), 1);
  });
  it('n’annonce rien au premier passage, puis dit ce qui est nouveau', async () => {
    const b = banc(['1', '2', '3'], [[m('a')], [m('a'), m('b')], [m('a'), m('b')]]);
    await b.passer();
    assert.deepEqual(b.annonces, []);
    await b.passer();
    assert.deepEqual(b.annonces, ['Nouveau mail de Paul']);
    await b.passer();
    assert.equal(b.annonces.length, 1);
  });
  it('sans version, ne fait rien', async () => {
    const b = banc([null], []);
    await b.passer();
    assert.equal(b.relectures(), 0);
  });
});

describe('volet des boîtes', () => {
  it('sépare le nom et le domaine', () => {
    assert.deepEqual(partiesAdresse('jeereq.minganda@itm.africa'), { nom: 'jeereq.minganda', domaine: 'itm.africa' });
    assert.deepEqual(partiesAdresse('sans-arobase'), { nom: 'sans-arobase', domaine: '' });
  });
  it('garde les étiquettes les plus utilisées, et celle choisie', () => {
    const l = ['a', 'b', 'c', 'd', 'e', 'f', 'g'].map((nom) => ({ nom }));
    assert.deepEqual(etiquettesVisibles(l, '').map((x) => x.nom), ['a', 'b', 'c', 'd', 'e']);
    assert.deepEqual(etiquettesVisibles(l, 'g').map((x) => x.nom), ['a', 'b', 'c', 'd', 'e', 'g']);
    assert.deepEqual(etiquettesVisibles(l, 'b').map((x) => x.nom), ['a', 'b', 'c', 'd', 'e']);
  });
});

describe('images des mails', () => {
  const vide = { blocs: [], signature: [], cite: [], aLire: '' };
  it('ne masque que ce qui vient d’ailleurs', () => {
    assert.equal(estImageDistante('https://x.io/p.gif'), true);
    assert.equal(estImageDistante('data:image/png;base64,AA'), false);
    assert.equal(estImageDistante('cid:logo'), false);
  });
  it('trouve une image distante où qu’elle soit', () => {
    const images = { t: 'images' as const, items: [{ src: 'https://x.io/p.gif' }] };
    assert.equal(aImagesDistantes(vide), false);
    assert.equal(aImagesDistantes({ ...vide, signature: [images] }), true);
    assert.equal(aImagesDistantes({ ...vide, blocs: [{ t: 'rangee', cellules: [[images]] }] }), true);
    assert.equal(aImagesDistantes({ ...vide, cite: [{ t: 'citation', blocs: [images] }] }), true);
    assert.equal(aImagesDistantes({ ...vide, blocs: [{ t: 'images', items: [{ src: 'cid:a' }] }] }), false);
  });
});

describe('recherche des mails : mots, opérateurs et filtres de date', () => {
  const l = [
    { id: 'a', sujet: 'Devis toiture', contact: 'Paul Mbuyi', adresse: 'paul@toit.com', compte: 'moi@x.com', ctx: 'pro', date: '2026-12-02', sens: 'recu', libelles: ['Facture'] },
    { id: 'b', sujet: 'Rendez-vous mardi', contact: 'Sophie', adresse: 'sophie@x.com', compte: 'moi@x.com', ctx: 'pro', date: '2026-11-20', sens: 'envoye', extrait: 'Le devis est prêt' },
    { id: 'c', sujet: 'Bon de commande', contact: 'Paul Ilunga', adresse: 'p.ilunga@y.com', compte: 'moi@x.com', ctx: 'perso', date: '2026-10-01', sens: 'recu' },
  ] as unknown as Mail[];
  const r = (q: string, f: object = {}) => ids(filtrerMails(l, { q, ...f }));
  it('exige tous les mots, dans n’importe quel ordre', () => {
    assert.deepEqual(r('toiture devis'), ['a']);
    assert.deepEqual(r('paul commande'), ['c']);
    assert.deepEqual(r('devis sophie'), ['b']);
    assert.deepEqual(r('devis zzz'), []);
  });
  it('cherche aussi l’adresse du contact', () => {
    assert.deepEqual(r('p.ilunga'), ['c']);
    assert.deepEqual(r('toit.com'), ['a']);
  });
  it('de: cherche l’expéditeur, objet: le sujet, etiquette: les étiquettes', () => {
    assert.deepEqual(r('de:paul'), ['a', 'c']);
    assert.deepEqual(r('de:paul devis'), ['a']);
    assert.deepEqual(r('objet:devis'), ['a']);
    assert.deepEqual(r('etiquette:facture'), ['a']);
    assert.deepEqual(r('devis'), ['a', 'b']);
  });
  it('une phrase entre guillemets garde ses mots côte à côte', () => {
    assert.deepEqual(r('"bon de commande"'), ['c']);
    assert.deepEqual(r('"commande bon"'), []);
  });
  it('-mot écarte, et un critère en cours de frappe ne vide pas la liste', () => {
    assert.deepEqual(r('paul -toiture'), ['c']);
    assert.deepEqual(r('-de:paul'), ['b']);
    assert.deepEqual(r('de:'), ['a', 'b', 'c']);
    assert.deepEqual(r('-'), ['a', 'b', 'c']);
    assert.deepEqual(r('  '), ['a', 'b', 'c']);
  });
  it('un opérateur inconnu reste un mot comme un autre', () => {
    assert.deepEqual(lireRecherche('foo:bar'), [{ champ: 'tout', valeur: 'foo:bar', non: false }]);
  });
  it('filtre par période et par sens', () => {
    assert.deepEqual(r('', { depuis: '2026-11-25' }), ['a']);
    assert.deepEqual(r('', { depuis: '2026-11-01' }), ['a', 'b']);
    assert.deepEqual(r('', { sens: 'envoye' }), ['b']);
    assert.deepEqual(r('devis', { sens: 'recu', depuis: '2026-11-01' }), ['a']);
  });
});
