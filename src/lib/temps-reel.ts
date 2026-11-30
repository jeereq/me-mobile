/**
 * Le temps réel côté app : une requête GET reste ouverte sur le serveur (`/sync/flux`, 25 s au plus) et revient dès qu'il y a du neuf.
 * On la relance aussitôt. Si elle échoue (hors ligne, serveur qui dort, ancien serveur), le polling habituel de l'app prend le relais.
 */

export type Repere = { boot: string; n: number };
export type ReponseFlux = Repere & { quoi: string[] };

/** Ce que le serveur dit d'avoir changé, lu pour savoir quoi relire. `espace` : la plus haute révision annoncée (−1 : rien). */
export type Evenements = { tout: boolean; mails: boolean; notifs: boolean; espace: number; equipes: Record<string, number> };

export const AUCUN: Evenements = { tout: false, mails: false, notifs: false, espace: -1, equipes: {} };

export function lireEvenements(quoi: string[]): Evenements {
  const e: Evenements = { tout: false, mails: false, notifs: false, espace: -1, equipes: {} };
  for (const q of quoi) {
    if (q === 'tout') e.tout = true;
    else if (q === 'mails') e.mails = true;
    else if (q === 'notifs') e.notifs = true;
    else if (q.startsWith('espace:')) e.espace = Math.max(e.espace, Number(q.slice(7)) || 0);
    else if (q.startsWith('equipe:')) {
      const [id, rev] = q.slice(7).split(':');
      if (id) e.equipes[id] = Math.max(e.equipes[id] ?? -1, Number(rev) || 0);
    }
  }
  return e;
}

export const aDuNeuf = (e: Evenements) => e.tout || e.mails || e.notifs || e.espace >= 0 || Object.keys(e.equipes).length > 0;

/**
 * Faut-il relire l'espace affiché ? Pas si l'événement vient de cet appareil (la révision annoncée est celle qu'il connaît déjà).
 * `equipe` : l'équipe affichée, ou null pour mon espace.
 */
export function espaceAChanger(e: Evenements, equipe: string | null, revisionConnue: number | null): boolean {
  if (e.tout) return true;
  const annoncee = equipe ? e.equipes[equipe] : e.espace;
  return annoncee !== undefined && annoncee >= 0 && (revisionConnue === null || annoncee > revisionConnue);
}

/** Attente avant de réessayer après un échec : 2 s, 4 s, 8 s… jusqu'à 60 s. */
export const delaiReprise = (echecs: number) => Math.min(60_000, 1000 * 2 ** Math.max(1, echecs));

export type OptionsFlux = {
  /** Une demande au serveur avec le repère reçu la fois d'avant (null au tout début) ; rejette si elle échoue ou est coupée. */
  lire: (repere: Repere | null, signal: AbortSignal) => Promise<ReponseFlux>;
  surEvenements: (e: Evenements) => void;
  /** Faux quand l'app est en arrière-plan : on ne garde pas de requête ouverte pour rien. */
  actif: () => boolean;
  /** Le serveur ne connaît pas ce canal (404) : on arrête, le polling suffit. */
  surAbsent?: () => void;
  surEtat?: (vivant: boolean) => void;
  dormir?: (ms: number) => Promise<void>;
  estAbsent?: (e: unknown) => boolean;
};

const dormirVraiment = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

/** Ouvre le canal et renvoie la fonction qui le ferme. */
export function ouvrirFlux(o: OptionsFlux): () => void {
  const stop = new AbortController();
  const dormir = o.dormir ?? dormirVraiment;
  (async () => {
    let repere: Repere | null = null;
    let echecs = 0;
    while (!stop.signal.aborted) {
      if (!o.actif()) {
        o.surEtat?.(false);
        await dormir(2000);
        continue;
      }
      try {
        const r = await o.lire(repere, stop.signal);
        if (stop.signal.aborted) break;
        echecs = 0;
        repere = { boot: r.boot, n: r.n };
        o.surEtat?.(true);
        const e = lireEvenements(r.quoi);
        if (aDuNeuf(e)) o.surEvenements(e);
      } catch (err) {
        if (stop.signal.aborted) break;
        o.surEtat?.(false);
        if (o.estAbsent?.(err)) {
          o.surAbsent?.();
          break;
        }
        echecs += 1;
        await dormir(delaiReprise(echecs));
      }
    }
  })();
  return () => stop.abort();
}
