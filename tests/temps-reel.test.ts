import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { aDuNeuf, delaiReprise, espaceAChanger, lireEvenements, ouvrirFlux, type ReponseFlux, type Repere } from '../src/lib/temps-reel.ts';

describe('lire ce que le serveur annonce', () => {
  it('range mails, notifications, espace et équipes', () => {
    const e = lireEvenements(['mails', 'notifs', 'espace:4', 'espace:7', 'equipe:abc:3', 'equipe:abc:5', 'equipe:def:1']);
    assert.deepEqual(e, { tout: false, mails: true, notifs: true, espace: 7, equipes: { abc: 5, def: 1 } });
    assert.equal(aDuNeuf(e), true);
  });
  it('ignore ce qu’il ne connaît pas, et rien n’est du neuf', () => {
    const e = lireEvenements(['inconnu', 'espace:', 'equipe:']);
    assert.equal(e.mails, false);
    assert.equal(lireEvenements([]).tout, false);
    assert.equal(aDuNeuf(lireEvenements([])), false);
    assert.equal(aDuNeuf(lireEvenements(['tout'])), true);
  });
});

describe('relire l’espace', () => {
  it('pas quand l’événement vient de cet appareil (révision déjà connue)', () => {
    assert.equal(espaceAChanger(lireEvenements(['espace:7']), null, 7), false);
    assert.equal(espaceAChanger(lireEvenements(['espace:6']), null, 7), false);
  });
  it('oui quand un autre appareil a écrit plus récent, ou quand on ne connaît encore rien', () => {
    assert.equal(espaceAChanger(lireEvenements(['espace:8']), null, 7), true);
    assert.equal(espaceAChanger(lireEvenements(['espace:1']), null, null), true);
  });
  it('chaque espace écoute le sien : mon espace ignore l’équipe, l’équipe ignore le mien', () => {
    assert.equal(espaceAChanger(lireEvenements(['equipe:abc:9']), null, 1), false);
    assert.equal(espaceAChanger(lireEvenements(['espace:9']), 'abc', 1), false);
    assert.equal(espaceAChanger(lireEvenements(['equipe:abc:9']), 'abc', 1), true);
    assert.equal(espaceAChanger(lireEvenements(['equipe:def:9']), 'abc', 1), false);
  });
  it('« tout relire » relit toujours', () => {
    assert.equal(espaceAChanger(lireEvenements(['tout']), null, 99), true);
  });
});

describe('reprise après échec', () => {
  it('double à chaque échec, de 2 s à 60 s', () => {
    assert.deepEqual([1, 2, 3, 4, 5, 6, 7, 20].map(delaiReprise), [2000, 4000, 8000, 16000, 32000, 60000, 60000, 60000]);
  });
});

/** Une boucle de test : chaque demande rend la réponse suivante de la liste (ou un échec), puis on ferme. */
function essai(reponses: (ReponseFlux | Error | 'attendre')[], o: { actif?: () => boolean; estAbsent?: (e: unknown) => boolean } = {}) {
  const vues: (Repere | null)[] = [];
  const evenements: string[][] = [];
  const dormis: number[] = [];
  let i = 0;
  let fin!: () => void;
  const fini = new Promise<void>((r) => (fin = r));
  let fermer = () => {};
  let absent = false;
  fermer = ouvrirFlux({
    lire: async (repere, signal) => {
      vues.push(repere);
      const r = reponses[i++];
      if (r === undefined || r === 'attendre') {
        fin();
        await new Promise((_, rej) => signal.addEventListener('abort', () => rej(new Error('coupé'))));
      }
      if (r instanceof Error) throw r;
      return r as ReponseFlux;
    },
    surEvenements: (e) => evenements.push(Object.entries(e).flatMap(([k, v]) => (v === true ? [k] : k === 'espace' && (v as number) >= 0 ? [`espace:${v}`] : []))),
    actif: o.actif ?? (() => true),
    surAbsent: () => {
      absent = true;
      fin();
    },
    dormir: async (ms) => {
      dormis.push(ms);
      await new Promise((r) => setTimeout(r, 1));
    },
    estAbsent: o.estAbsent,
  });
  return { vues, evenements, dormis, fini, fermer: () => fermer(), absent: () => absent };
}

describe('la boucle du canal', () => {
  it('redonne à chaque demande le repère reçu, et signale ce qui est nouveau', async () => {
    const t = essai([{ boot: 'b', n: 5, quoi: [] }, { boot: 'b', n: 9, quoi: ['mails'] }, 'attendre']);
    await t.fini;
    t.fermer();
    assert.deepEqual(t.vues, [null, { boot: 'b', n: 5 }, { boot: 'b', n: 9 }]);
    assert.deepEqual(t.evenements, [['mails']]);
  });
  it('un échec attend de plus en plus longtemps, puis reprend avec le même repère', async () => {
    const t = essai([{ boot: 'b', n: 1, quoi: [] }, new Error('x'), new Error('x'), { boot: 'b', n: 2, quoi: ['notifs'] }, 'attendre']);
    await t.fini;
    t.fermer();
    assert.deepEqual(t.dormis, [2000, 4000]);
    assert.deepEqual(t.vues.slice(1, 4), [{ boot: 'b', n: 1 }, { boot: 'b', n: 1 }, { boot: 'b', n: 1 }]);
    assert.deepEqual(t.evenements, [['notifs']]);
  });
  it('un serveur sans ce canal arrête la boucle, sans insister', async () => {
    const t = essai([new Error('404')], { estAbsent: () => true });
    await t.fini;
    assert.equal(t.absent(), true);
    assert.equal(t.vues.length, 1);
  });
  it('en arrière-plan, aucune demande n’est ouverte', async () => {
    let actif = false;
    const t = essai([{ boot: 'b', n: 1, quoi: [] }, 'attendre'], { actif: () => actif });
    await new Promise((r) => setTimeout(r, 20));
    assert.equal(t.vues.length, 0);
    actif = true;
    await t.fini;
    t.fermer();
    assert.equal(t.vues.length, 2);
  });
});
