import { router, type Href } from 'expo-router';
import { type ReactNode, useEffect, useMemo, useRef, useState } from 'react';
import { Pressable, View } from 'react-native';
import { Text } from '@/components/texte';

import { analyserCompteRendu, parler, taire } from '@/lib/assistant';
import { tRelance, tTache, useActions } from '@/lib/actions';
import { celebrer } from '@/lib/celebration';
import {
  annulerOuverture,
  appliquerSuggestion,
  brouillonMailCR,
  candidatsCloture,
  clotureParCR,
  comptesRendusDe,
  comptesRendusLies,
  deRef,
  etatCompteRendu,
  fusionnerActions,
  genreCR,
  GENRES_CR,
  lireAction,
  majCompteRendu,
  noterClotures,
  ouvrirActions,
  suggestionsCompteRendu,
  supprimerCompteRendu,
  texteCompteRendu,
  titreParDefaut,
  type Candidat,
  type SuggestionCR,
} from '@/lib/comptes-rendus';
import { cle } from '@/lib/copilote';
import { fmtCourt, today, uid } from '@/lib/dates';
import { resumes } from '@/lib/planning';
import { useStore } from '@/lib/store';
import { alpha, C, F } from '@/lib/theme';
import type { ActionCompteRendu, CompteRendu, Espace } from '@/lib/types';

import { peutReunions } from '@/lib/abonnement';
import { ChoixCategories } from './categories';
import { EcrireMail } from './ecrire-mail';
import { EnregistrerReunion } from './enregistrer-reunion';
import { BadgePro, Case, teinteCopilote, useCopiloteVisible } from './copilote';
import { Puce } from './finances-plus';
import { DatePick } from './forms';
import { Icone } from './icones';
import { SousOnglets } from './onglets';
import { SqueletteReponse } from './squelettes';
import { Btn, Colonnes, Dialogue, Empty, IconBtn, Input, Panel, Sep, T } from './ui';

/** Où ouvrir une tâche, une relance ou un projet depuis un compte rendu. */
export function lienVers(e: Pick<Espace, 'taches'>, genre: 'tache' | 'relance' | 'projet', id: string): Href {
  if (genre === 'projet') return { pathname: '/projets', params: { id } } as Href;
  if (genre === 'relance') return '/relances';
  const t = e.taches.find((x) => x.id === id);
  return (t?.projet ? { pathname: '/projets', params: { id: t.projet } } : '/taches') as Href;
}

export const ouvrirCR = (id: string) => router.push({ pathname: '/comptes-rendus', params: { id } } as Href);
/** Un nouveau compte rendu déjà rattaché à un projet, une tâche ou une relance. */
export const nouveauCR = (lien?: { projet?: string; tache?: string; relance?: string }) => router.push({ pathname: '/comptes-rendus', params: { nouveau: '1', ...lien } } as Href);

const titreCR = (cr: CompteRendu, e: Espace) => cr.titre.trim() || titreParDefaut(cr, e);

/* ——— Le lien, vu depuis une tâche ou une relance ——— */

/** « 📝 Réunion · Site » sous une tâche ou une relance née d'un compte rendu (ou clôturée par lui) : ouvre le compte rendu. */
export function EtiquetteCR({ genre, id, origine }: { genre: 'tache' | 'relance'; id: string; origine?: string }) {
  const { espace } = useStore();
  const cr = (origine && comptesRendusDe(espace).find((x) => x.id === origine)) || clotureParCR(espace, genre, id);
  if (!cr) return null;
  const clos = !(origine && cr.id === origine);
  return (
    <Pressable accessibilityRole="link" accessibilityLabel={`${clos ? 'Clôturée par' : 'Issue de'} ${titreCR(cr, espace)}`} onPress={() => ouvrirCR(cr.id)} hitSlop={6} style={({ pressed }) => ({ flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 7, paddingVertical: 2, borderRadius: 6, backgroundColor: alpha(C.normal, 0.12), opacity: pressed ? 0.7 : 1 })}>
      <Text style={{ fontSize: 12 }}>📝</Text>
      <Text numberOfLines={1} style={{ maxWidth: 180, color: C.normal, fontFamily: F.texteM, fontSize: 12 }}>
        {clos ? 'Clos · ' : ''}
        {titreCR(cr, espace)}
      </Text>
    </Pressable>
  );
}

/** Le résumé d'un compte rendu en une ligne : « 2 à ouvrir · 3 en cours · 1 clôturé ». */
export function suiviCR(cr: CompteRendu, e: Espace) {
  const s = etatCompteRendu(cr, e);
  return [s.aConvertir ? `${s.aConvertir} à ouvrir` : '', s.enCours ? `${s.enCours} en cours` : '', s.terminees ? `${s.terminees} terminé${s.terminees > 1 ? 's' : ''}` : '', s.clos ? `${s.clos} clôturé${s.clos > 1 ? 's' : ''}` : ''].filter(Boolean).join(' · ');
}

/** Une ligne de liste : genre, titre, date, rattachements et suivi. */
export function LigneCR({ cr, onPress }: { cr: CompteRendu; onPress?: () => void }) {
  const { espace } = useStore();
  const g = genreCR(cr.genre);
  const suivi = suiviCR(cr, espace);
  const s = etatCompteRendu(cr, espace);
  const liens = [...(cr.projets ?? []).map((id) => espace.projets?.find((p) => p.id === id)).filter(Boolean).map((p) => `${p!.emoji} ${p!.nom}`), ...(cr.relances ?? []).map((id) => espace.relances.find((r) => r.id === id)?.contact).filter(Boolean)];
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={`Ouvrir ${titreCR(cr, espace)}`} onPress={onPress ?? (() => ouvrirCR(cr.id))} style={({ pressed }) => ({ flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 10, opacity: pressed ? 0.75 : 1 })}>
      <View style={{ width: 40, height: 40, borderRadius: 12, backgroundColor: C.sunk, alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ fontSize: 20 }}>{g.emoji}</Text>
      </View>
      <View style={{ flex: 1, gap: 2 }}>
        <Text numberOfLines={1} style={{ color: C.ink, fontFamily: F.texteM, fontSize: 15 }}>
          {titreCR(cr, espace)}
        </Text>
        <Text numberOfLines={1} style={{ color: C.muted, fontFamily: F.texte, fontSize: 13 }}>
          {fmtCourt(cr.date)}
          {liens.length ? ` · ${liens.slice(0, 2).join(', ')}` : ''}
        </Text>
        {suivi ? <Text style={{ color: s.aConvertir ? C.hebdo : C.muted, fontFamily: F.texteM, fontSize: 13 }}>{suivi}</Text> : null}
      </View>
      <Text style={{ color: C.accent, fontSize: 20 }}>›</Text>
    </Pressable>
  );
}

/** Le panneau « Comptes rendus » d'un projet : les derniers, et « + Compte rendu » déjà rattaché. */
export function ComptesRendusProjet({ projet }: { projet: string }) {
  const { espace } = useStore();
  const liste = comptesRendusLies(espace, 'projet', projet);
  return (
    <Panel title="Comptes rendus" count={liste.length || undefined} right={<Btn small kind="sec" label="+ Compte rendu" onPress={() => nouveauCR({ projet })} />}>
      {liste.length ? (
        liste.slice(0, 5).map((cr, i) => (
          <View key={cr.id}>
            {i ? <Sep /> : null}
            <LigneCR cr={cr} />
          </View>
        ))
      ) : (
        <Empty icone="livre">Note ici tes réunions et points d’avancement.</Empty>
      )}
      {liste.length > 5 ? (
        <Pressable accessibilityRole="link" onPress={() => router.push('/comptes-rendus')}>
          <Text style={{ color: C.accent, fontFamily: F.texteM, fontSize: 13 }}>Voir les {liste.length} comptes rendus ›</Text>
        </Pressable>
      ) : null}
    </Panel>
  );
}

/** Dans la fiche d'une tâche ou d'une relance : ses comptes rendus, et « + Compte rendu » déjà rattaché à elle. */
export function ComptesRendusElement({ genre, id, origine, onOuvrir }: { genre: 'tache' | 'relance'; id: string; origine?: string; /** Ferme la fiche avant d'aller au compte rendu. */ onOuvrir: () => void }) {
  const { espace } = useStore();
  const liste = comptesRendusLies(espace, genre, id, origine);
  return (
    <View style={{ gap: 6 }}>
      <T small muted>
        Comptes rendus
      </T>
      {liste.slice(0, 3).map((cr) => (
        <LigneCR key={cr.id} cr={cr} onPress={() => (onOuvrir(), ouvrirCR(cr.id))} />
      ))}
      <View style={{ flexDirection: 'row' }}>
        <Btn small kind="sec" label="+ Compte rendu" onPress={() => (onOuvrir(), nouveauCR(genre === 'tache' ? { tache: id } : { relance: id }))} />
      </View>
    </View>
  );
}

/* ——— Rattacher à des projets, tâches et relances ——— */

type Onglet = 'projets' | 'taches' | 'relances';

function ChoisirLiens({ cr, onFermer }: { cr: CompteRendu; onFermer: () => void }) {
  const { espace, update } = useStore();
  const [onglet, setOnglet] = useState<Onglet>('projets');
  const [q, setQ] = useState('');
  const ok = (s: string) => cle(s).includes(cle(q));
  const parents = resumes(espace.taches);
  const lignes: { id: string; titre: string; detail?: string }[] =
    onglet === 'projets'
      ? (espace.projets ?? []).filter((p) => !p.archive && ok(p.nom)).map((p) => ({ id: p.id, titre: `${p.emoji} ${p.nom}` }))
      : onglet === 'taches'
        ? espace.taches
            .filter((t) => (t.statut !== 'fait' || cr.taches?.includes(t.id)) && !parents.has(t.id) && ok(t.titre))
            .slice(0, 60)
            .map((t) => ({ id: t.id, titre: t.titre, detail: t.projet ? espace.projets?.find((p) => p.id === t.projet)?.nom : t.echeance ? `Pour le ${fmtCourt(t.echeance)}` : undefined }))
        : espace.relances.filter((r) => (r.statut !== 'repondu' || cr.relances?.includes(r.id)) && ok(`${r.contact} ${r.sujet}`)).slice(0, 60).map((r) => ({ id: r.id, titre: `${r.contact} · ${r.sujet}`, detail: `Le ${fmtCourt(r.date)}` }));
  const choisis = new Set(cr[onglet] ?? []);
  const basculer = (id: string) =>
    update((e) =>
      majCompteRendu(e, cr.id, (x) => {
        const s = new Set(x[onglet] ?? []);
        if (s.has(id)) s.delete(id);
        else s.add(id);
        return { ...x, [onglet]: [...s] };
      }),
    );
  return (
    <Dialogue titre="Rattacher le compte rendu" onFermer={onFermer}>
      <SousOnglets label="Rattacher à" options={[{ key: 'projets', label: 'Projets' }, { key: 'taches', label: 'Tâches' }, { key: 'relances', label: 'Relances' }]} value={onglet} onChange={setOnglet} />
      <Input value={q} onChangeText={(v: string) => setQ(v)} placeholder="Chercher" accessibilityLabel="Chercher" />
      {lignes.length ? (
        <View style={{ gap: 6 }}>
          {lignes.map((l) => {
            const on = choisis.has(l.id);
            return (
              <Pressable key={l.id} accessibilityRole="checkbox" aria-checked={on} accessibilityState={{ checked: on }} onPress={() => basculer(l.id)} style={({ pressed }) => ({ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 10, borderRadius: 12, backgroundColor: on ? alpha(C.accent, 0.1) : C.sunk, opacity: pressed ? 0.85 : 1 })}>
                <Case on={on} />
                <View style={{ flex: 1 }}>
                  <Text numberOfLines={2} style={{ color: C.ink, fontFamily: F.texteM, fontSize: 15 }}>
                    {l.titre}
                  </Text>
                  {l.detail ? <Text style={{ color: C.muted, fontFamily: F.texte, fontSize: 13 }}>{l.detail}</Text> : null}
                </View>
              </Pressable>
            );
          })}
        </View>
      ) : (
        <Empty>{q ? 'Rien ne correspond.' : onglet === 'projets' ? 'Aucun projet en cours.' : onglet === 'taches' ? 'Aucune tâche ouverte.' : 'Aucune relance ouverte.'}</Empty>
      )}
      <Btn label="Terminé" onPress={onFermer} />
    </Dialogue>
  );
}

function Rattachements({ cr }: { cr: CompteRendu }) {
  const { espace, update } = useStore();
  const [choisir, setChoisir] = useState(false);
  const puces = [
    ...(cr.projets ?? []).map((id) => ({ genre: 'projets' as const, id, label: (() => { const p = espace.projets?.find((x) => x.id === id); return p ? `${p.emoji} ${p.nom}` : null; })(), href: lienVers(espace, 'projet', id) })),
    ...(cr.taches ?? []).map((id) => ({ genre: 'taches' as const, id, label: espace.taches.find((x) => x.id === id)?.titre ?? null, href: lienVers(espace, 'tache', id) })),
    ...(cr.relances ?? []).map((id) => ({ genre: 'relances' as const, id, label: (() => { const r = espace.relances.find((x) => x.id === id); return r ? `↻ ${r.contact} · ${r.sujet}` : null; })(), href: lienVers(espace, 'relance', id) })),
  ].filter((p) => p.label);
  const retirer = (genre: Onglet, id: string) => update((e) => majCompteRendu(e, cr.id, (x) => ({ ...x, [genre]: (x[genre] ?? []).filter((y) => y !== id) })));
  return (
    <View style={{ gap: 6 }}>
      <T small muted>
        Rattaché à
      </T>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, alignItems: 'center' }}>
        {puces.map((p) => (
          <View key={`${p.genre}:${p.id}`} style={{ flexDirection: 'row', alignItems: 'center', gap: 2, paddingLeft: 10, paddingRight: 4, paddingVertical: 4, borderRadius: 999, borderWidth: 1, borderColor: C.line, backgroundColor: C.sunk }}>
            <Pressable accessibilityRole="link" onPress={() => router.push(p.href)}>
              <Text numberOfLines={1} style={{ maxWidth: 220, color: C.ink, fontFamily: F.texteM, fontSize: 13 }}>
                {p.label}
              </Text>
            </Pressable>
            <Pressable accessibilityRole="button" accessibilityLabel={`Détacher ${p.label}`} onPress={() => retirer(p.genre, p.id)} hitSlop={8} style={{ paddingHorizontal: 5 }}>
              <Text style={{ color: C.muted, fontSize: 15 }}>×</Text>
            </Pressable>
          </View>
        ))}
        <Puce label="+ Projet, tâche ou relance" on={false} onPress={() => setChoisir(true)} />
      </View>
      {choisir ? <ChoisirLiens cr={cr} onFermer={() => setChoisir(false)} /> : null}
    </View>
  );
}

/* ——— Le compte rendu ——— */

const AIDE_NOTES = `Décisions
- On garde la date du 15 novembre
Actions
- @Paul envoyer le devis vendredi
- Relancer Marie lundi pour la facture
Fait
- ✓ Maquette validée`;

/** Une case dans le style du copilote, avec son texte et ses détails. */
function LigneCase({ on, off, onPress, titre, details, barre, droite, label }: { on: boolean; off?: boolean; onPress?: () => void; titre: string; details?: (string | false | null | undefined)[]; barre?: boolean; droite?: ReactNode; label?: string }) {
  const t = teinteCopilote();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
      <Pressable
        accessibilityRole="checkbox"
        aria-checked={on}
        accessibilityState={{ checked: on, disabled: off }}
        accessibilityLabel={label ?? titre}
        disabled={off || !onPress}
        onPress={onPress}
        style={({ pressed }) => ({ flex: 1, flexDirection: 'row', alignItems: 'flex-start', gap: 12, padding: 12, borderRadius: 14, borderWidth: 1, borderColor: on && !off ? t.ligne : C.line, backgroundColor: on && !off ? t.douce : C.sunk, opacity: pressed ? 0.85 : 1 })}>
        <View style={{ paddingTop: 1 }}>
          <Case on={on} off={off} />
        </View>
        <View style={{ flex: 1, gap: 3 }}>
          <Text style={{ color: off ? C.muted : C.ink, fontFamily: F.texteM, fontSize: 15, textDecorationLine: barre ? 'line-through' : 'none' }}>{titre}</Text>
          {details?.filter(Boolean).length ? <Text style={{ color: C.muted, fontFamily: F.texte, fontSize: 13 }}>{details.filter(Boolean).join(' · ')}</Text> : null}
        </View>
      </Pressable>
      {droite}
    </View>
  );
}

const JOURS_SEMAINE = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
const rythme = (a: Pick<ActionCompteRendu, 'frequence' | 'jour' | 'heure'>) =>
  `${a.frequence === 'quotidien' ? 'chaque jour' : a.frequence === 'mensuel' ? `le ${a.jour ?? 1} du mois` : `chaque ${JOURS_SEMAINE[a.jour ?? 1]}`}${a.heure ? ` à ${a.heure}` : ''}`;
const dateCourte = (d?: string | null) => (d ? `${d.slice(8, 10)}/${d.slice(5, 7)}` : '');

function PointsAction({ cr }: { cr: CompteRendu }) {
  const { espace, update, config, equipeActive } = useStore();
  const t = teinteCopilote();
  const [exclus, setExclus] = useState<Set<string>>(new Set());
  const [nouveau, setNouveau] = useState('');
  const [dansProjet, setDansProjet] = useState(true);
  const [mailOuvert, setMailOuvert] = useState<ActionCompteRendu | null>(null);
  const [annuler, setAnnuler] = useState<{ genre: 'tache' | 'relance' | 'habitude'; id: string }[]>([]);
  useEffect(() => {
    if (!annuler.length) return;
    const x = setTimeout(() => setAnnuler([]), 8000);
    return () => clearTimeout(x);
  }, [annuler]);
  // Un mail ne s'ouvre pas d'un geste : il s'écrit et se relit, un par un.
  const libres = cr.actions.filter((a) => !a.cree && a.genre !== 'mail');
  const coches = libres.filter((a) => !exclus.has(a.id));
  const projet = cr.projets?.length === 1 ? espace.projets?.find((p) => p.id === cr.projets![0]) : undefined;
  const etat = (a: ActionCompteRendu) => {
    if (a.genre === 'mail') return null;
    const x = a.genre === 'tache' ? espace.taches.find((y) => y.id === a.cree) : a.genre === 'habitude' ? espace.habitudes.find((y) => y.id === a.cree) : espace.relances.find((y) => y.id === a.cree);
    if (!x) return null;
    return 'statut' in x && (x.statut === 'fait' || x.statut === 'repondu') ? 'fait' : 'ouvert';
  };

  const ouvrir = (ids: string[]) => {
    const d = today();
    // Les identifiants sont tirés avant : la mise à jour peut être rejouée, elle crée alors les mêmes éléments.
    const reserve = ids.map(() => uid());
    const opts = (i = { n: 0 }) => ({ id: () => reserve[i.n++] ?? uid(), maintenant: new Date().toISOString(), d, modeTache: config.defauts.tache, modeRelance: config.defauts.relance, modeHabitude: config.defauts.perso, boite: 'pro' as const, projet: dansProjet ? projet?.id : undefined, membres: (equipeActive?.membres ?? []).map((m) => ({ id: m.id, nom: m.nom || m.email })) });
    const { crees } = ouvrirActions(espace, cr.id, ids, opts());
    update((e) => ouvrirActions(e, cr.id, ids, opts()).espace);
    if (!crees.length) return;
    setAnnuler(crees);
    const nt = crees.filter((c) => c.genre === 'tache').length;
    const nh = crees.filter((c) => c.genre === 'habitude').length;
    const nr = crees.length - nt - nh;
    celebrer({ type: 'message', emoji: '✅', texte: [nt ? `${nt} tâche${nt > 1 ? 's' : ''}` : '', nr ? `${nr} relance${nr > 1 ? 's' : ''}` : '', nh ? `${nh} habitude${nh > 1 ? 's' : ''}` : ''].filter(Boolean).join(' et ') + (crees.length > 1 ? ' ouvertes' : ' ouverte') });
  };
  const ajouter = () => {
    const a = lireAction(nouveau, today());
    if (!a) return;
    update((e) => majCompteRendu(e, cr.id, (x) => ({ ...x, actions: fusionnerActions(x, [a], uid) })));
    setNouveau('');
  };
  const retirer = (id: string) => update((e) => majCompteRendu(e, cr.id, (x) => ({ ...x, actions: x.actions.filter((a) => a.id !== id) })));
  const basculer = (id: string) =>
    setExclus((s) => {
      const n = new Set(s);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });

  return (
    <Panel title="À faire" count={cr.actions.length || undefined}>
      {cr.actions.length ? (
        <View style={{ gap: 6 }}>
          {cr.actions.map((a) => {
            const e = a.cree ? etat(a) : null;
            const quoi = a.genre === 'relance' ? `Relance · ${a.contact}` : a.genre === 'mail' ? `Mail · ${a.contact}` : a.genre === 'habitude' ? `Habitude · ${rythme(a)}` : 'Tâche';
            return (
              <LigneCase
                key={a.id}
                on={a.cree ? true : a.genre === 'mail' ? false : !exclus.has(a.id)}
                off={!!a.cree || a.genre === 'mail'}
                barre={e === 'fait'}
                onPress={a.cree || a.genre === 'mail' ? undefined : () => basculer(a.id)}
                titre={a.titre}
                label={`${quoi} : ${a.titre}`}
                details={[quoi, a.genre === 'mail' && a.cree ? 'écrit' : a.genre === 'mail' && a.corps ? 'brouillon prêt' : undefined, a.responsable && `@${a.responsable}`, a.projet && espace.projets?.find((p) => p.id === a.projet) && `projet ${espace.projets.find((p) => p.id === a.projet)!.emoji} ${espace.projets.find((p) => p.id === a.projet)!.nom}`, a.echeance && `pour le ${dateCourte(a.echeance)}`, a.priorite === 'haute' && 'urgent', e === 'fait' ? 'terminée' : e === 'ouvert' ? 'ouverte' : a.cree ? 'supprimée depuis' : undefined]}
                droite={
                  a.genre === 'mail' ? (
                    <View style={{ flexDirection: 'row', gap: 4 }}>
                      {!a.cree ? <Btn small kind="sec" label="Écrire" onPress={() => setMailOuvert(a)} /> : null}
                      <IconBtn label={`Retirer ${a.titre}`} glyph="×" onPress={() => retirer(a.id)} />
                    </View>
                  ) : a.cree && e && a.genre === 'habitude' ? (
                    <IconBtn label="Voir" glyph="↗" onPress={() => router.push('/habitudes' as Href)} />
                  ) : a.cree && e ? (
                    <IconBtn label="Voir" glyph="↗" onPress={() => router.push(lienVers(espace, a.genre as 'tache' | 'relance', a.cree!))} />
                  ) : !a.cree ? (
                    <IconBtn label={`Retirer ${a.titre}`} glyph="×" onPress={() => retirer(a.id)} />
                  ) : null
                }
              />
            );
          })}
        </View>
      ) : (
        <Empty icone="taches">Aucun point d’action pour l’instant.</Empty>
      )}
      <View style={{ flexDirection: 'row', alignItems: 'flex-end', gap: 8 }}>
        <View style={{ flex: 1 }}>
          <Input value={nouveau} onChangeText={(v: string) => setNouveau(v)} placeholder="Envoyer le devis vendredi, Relancer Marie lundi…" returnKeyType="done" onSubmitEditing={ajouter} accessibilityLabel="Nouveau point d’action" />
        </View>
        <Btn kind="sec" label="Ajouter" onPress={ajouter} disabled={!nouveau.trim()} />
      </View>
      {projet && libres.some((a) => a.genre === 'tache') ? (
        <Pressable accessibilityRole="checkbox" aria-checked={dansProjet} onPress={() => setDansProjet(!dansProjet)} style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <Case on={dansProjet} />
          <T small>{`Mettre les tâches dans le projet ${projet.emoji} ${projet.nom}`}</T>
        </Pressable>
      ) : null}
      {annuler.length ? (
        <View accessibilityLiveRegion="polite" style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 12, padding: 12, borderRadius: 12, backgroundColor: alpha(C.coach, 0.12) }}>
          <Text style={{ flex: 1, minWidth: 150, color: C.ink, fontFamily: F.texteM, fontSize: 15 }}>{annuler.length > 1 ? `${annuler.length} éléments ouverts` : 'Élément ouvert'}</Text>
          <Pressable accessibilityRole="button" onPress={() => (update((e) => annulerOuverture(e, cr.id, annuler)), setAnnuler([]))} hitSlop={8}>
            <Text style={{ color: C.ink, fontFamily: F.texteF, fontSize: 13 }}>Annuler</Text>
          </Pressable>
        </View>
      ) : libres.length ? (
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          <Btn couleur={t.c} label={`Tout ouvrir (${libres.length})`} onPress={() => ouvrir(libres.map((a) => a.id))} />
          {coches.length && coches.length < libres.length ? <Btn couleur={t.c} kind="sec" label={`Ouvrir la sélection (${coches.length})`} onPress={() => ouvrir(coches.map((a) => a.id))} /> : null}
        </View>
      ) : null}
      {mailOuvert ? (
        <EcrireMail
          brouillon={{ nom: mailOuvert.contact, sujet: mailOuvert.titre, texte: mailOuvert.corps }}
          onFermer={() => {
            // Le mail est écrit (ou abandonné) : on le marque fait pour ne plus le proposer.
            const id = mailOuvert.id;
            setMailOuvert(null);
            update((e) => majCompteRendu(e, cr.id, (x) => ({ ...x, actions: x.actions.map((a) => (a.id === id ? { ...a, cree: 'mail' } : a)) })));
          }}
        />
      ) : null}
    </Panel>
  );
}

/** Clôture des tâches et des relances depuis le compte rendu, et note d'où ça vient. */
function useClore(cr: CompteRendu) {
  const { enLot } = useActions();
  return (refs: string[]) =>
    enLot((e, d, h) => {
      const n = refs.reduce((acc, ref) => {
        const x = deRef(ref);
        if (!x) return acc;
        if (x.genre === 'tache') return acc.taches.find((y) => y.id === x.id && y.statut !== 'fait') ? tTache(acc, x.id, d, h) : acc;
        return acc.relances.find((y) => y.id === x.id && y.statut !== 'repondu') ? tRelance(acc, x.id, 'repondu', d, h) : acc;
      }, e);
      return noterClotures(n, cr.id, refs, d);
    });
}

function AClore({ cr, proposes, choix, setChoix }: { cr: CompteRendu; proposes: Set<string>; choix: Set<string>; setChoix: (f: (s: Set<string>) => Set<string>) => void }) {
  const { espace } = useStore();
  const { enLot } = useActions();
  const cloreRefs = useClore(cr);
  const t = teinteCopilote();
  const candidats = useMemo(() => candidatsCloture(espace, cr), [espace, cr]);
  const ouverts = candidats.filter((c) => !c.fait);
  const coches = ouverts.filter((c) => choix.has(c.ref));

  const clore = (refs: string[]) => {
    cloreRefs(refs);
    setChoix(() => new Set());
  };
  const rouvrir = (c: Candidat) =>
    enLot((e, d, h) => {
      const n = c.genre === 'tache' ? (e.taches.find((y) => y.id === c.id)?.statut === 'fait' ? tTache(e, c.id, d, h) : e) : tRelance(e, c.id, 'a_faire', d, h);
      return noterClotures(n, cr.id, [c.ref], d, true);
    });
  const basculer = (ref: string) =>
    setChoix((s) => {
      const n = new Set(s);
      if (n.has(ref)) n.delete(ref);
      else n.add(ref);
      return n;
    });

  return (
    <Panel title="À clôturer" count={ouverts.length || undefined}>
      {candidats.length ? (
        <View style={{ gap: 6 }}>
          {candidats.map((c) => (
            <LigneCase
              key={c.ref}
              on={c.fait || choix.has(c.ref)}
              off={c.fait}
              barre={c.fait}
              onPress={c.fait ? undefined : () => basculer(c.ref)}
              titre={c.titre}
              label={`${c.genre === 'tache' ? 'Tâche' : 'Relance'} : ${c.titre}`}
              details={[c.genre === 'tache' ? 'Tâche' : 'Relance', c.detail, c.parCe ? 'clôturée ici' : c.fait ? 'déjà faite' : proposes.has(c.ref) ? 'réglée d’après les notes' : undefined]}
              droite={c.parCe ? <Btn small kind="sec" label="Rouvrir" onPress={() => rouvrir(c)} /> : null}
            />
          ))}
        </View>
      ) : (
        <Empty icone="taches">Rattache un projet, une tâche ou une relance.</Empty>
      )}
      {coches.length ? (
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          <Btn couleur={t.c} label={`Clôturer la sélection (${coches.length})`} onPress={() => clore(coches.map((c) => c.ref))} />
        </View>
      ) : null}
    </Panel>
  );
}

/** Le texte de la réunion enregistrée : relisible, jamais envoyé ailleurs que pour l'analyse. L'audio, lui, n'est pas gardé. */
function Transcription({ cr }: { cr: CompteRendu }) {
  const { update } = useStore();
  const [ouvert, setOuvert] = useState(false);
  const mots = cr.transcription!.split(/\s+/).filter(Boolean).length;
  return (
    <Panel title="Transcription" count={mots}>
      <T small muted>{`${mots} mots transcrits depuis l’enregistrement. L’audio n’est pas conservé.`}</T>
      {ouvert ? <T>{cr.transcription}</T> : <T small>{`${cr.transcription!.slice(0, 220)}${cr.transcription!.length > 220 ? '…' : ''}`}</T>}
      <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
        <Btn small kind="sec" label={ouvert ? 'Réduire' : 'Tout lire'} onPress={() => setOuvert(!ouvert)} />
        <Btn small kind="danger" label="Effacer la transcription" onPress={() => update((e) => majCompteRendu(e, cr.id, ({ transcription: _, ...x }) => x))} />
      </View>
    </Panel>
  );
}

function Decisions({ cr }: { cr: CompteRendu }) {
  const { update } = useStore();
  const [nouvelle, setNouvelle] = useState('');
  const maj = (decisions: string[]) => update((e) => majCompteRendu(e, cr.id, (x) => ({ ...x, decisions })));
  const ajouter = () => {
    if (!nouvelle.trim()) return;
    maj([...(cr.decisions ?? []), nouvelle.trim()]);
    setNouvelle('');
  };
  return (
    <Panel title="Décisions" count={cr.decisions?.length || undefined}>
      {cr.decisions?.length ? (
        cr.decisions.map((x, i) => (
          <View key={`${i}:${x}`} style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: C.coach }} />
            <T style={{ flex: 1 }}>{x}</T>
            <IconBtn label={`Retirer ${x}`} glyph="×" onPress={() => maj(cr.decisions!.filter((_, j) => j !== i))} />
          </View>
        ))
      ) : (
        <T small muted>
          Aucune décision notée.
        </T>
      )}
      <View style={{ flexDirection: 'row', alignItems: 'flex-end', gap: 8 }}>
        <View style={{ flex: 1 }}>
          <Input value={nouvelle} onChangeText={(v: string) => setNouvelle(v)} placeholder="Ajouter une décision" returnKeyType="done" onSubmitEditing={ajouter} accessibilityLabel="Nouvelle décision" />
        </View>
        <Btn kind="sec" label="Ajouter" onPress={ajouter} disabled={!nouvelle.trim()} />
      </View>
    </Panel>
  );
}

/** Lit le compte rendu à haute voix. */
export function EcouterCR({ cr }: { cr: CompteRendu }) {
  const { espace } = useStore();
  const t = teinteCopilote();
  const [parle, setParle] = useState(false);
  // Quitter l'écran coupe la voix.
  useEffect(() => () => void taire(), []);
  const vide = !(cr.notes.trim() || cr.resume?.trim() || cr.actions.length || cr.decisions?.length);
  const ecouter = () => {
    setParle(true);
    parler(texteCompteRendu(cr, espace), espace.audio, { titre: 'Compte rendu', onDone: () => setParle(false) });
  };
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={parle ? 'Arrêter la lecture' : 'Écouter le compte rendu'}
      disabled={vide}
      onPress={parle ? () => void taire() : ecouter}
      style={({ pressed }) => ({ flexDirection: 'row', alignItems: 'center', gap: 8, minHeight: 40, paddingHorizontal: 14, borderRadius: 14, backgroundColor: parle ? t.c : t.douce, opacity: vide ? 0.45 : pressed ? 0.8 : 1 })}>
      <Icone nom="onde" color={parle ? t.encre : t.c} size={18} />
      <Text style={{ color: parle ? t.encre : t.c, fontFamily: F.texteF, fontSize: 15 }}>{parle ? 'Arrêter' : 'Écouter'}</Text>
    </Pressable>
  );
}

/** Ce que Me a repéré dans les notes : un geste pour l'ajouter, un pour l'écarter. Le copilote va plus loin, sur demande. */
function Suggestions({ cr, notes, busy, onCopilote, onParticipant }: { cr: CompteRendu; notes: string; busy: boolean; onCopilote: () => void; /** Le champ « Participants » suit ce qui est ajouté ici. */ onParticipant: (nom: string) => void }) {
  const { espace, update, pro } = useStore();
  const ia = useCopiloteVisible();
  const t = teinteCopilote();
  const clore = useClore(cr);
  const liste = useMemo(() => suggestionsCompteRendu({ ...cr, notes }, espace, today()), [cr, notes, espace]);
  const peutDemander = ia && !!(notes.trim() || cr.transcription);
  if (!liste.length && !peutDemander) return null;

  const appliquer = (s: SuggestionCR[]) => {
    const refs = s.flatMap((x) => (x.genre === 'cloture' ? [x.ref] : []));
    if (refs.length) clore(refs);
    for (const x of s) if (x.genre === 'participant') onParticipant(x.nom);
    update((e) => majCompteRendu(e, cr.id, (x) => s.reduce((acc, y) => appliquerSuggestion(acc, y, uid), x)));
  };
  // Clôturer change la tâche ou la relance elle-même : ça se décide une par une.
  const sansCloture = liste.filter((s) => s.genre !== 'cloture');
  const ecarter = (s: SuggestionCR) => update((e) => majCompteRendu(e, cr.id, (x) => ({ ...x, ecartees: [...(x.ecartees ?? []), s.cle] })));

  return (
    <Panel title="Suggestions" count={liste.length || undefined} right={sansCloture.length > 1 ? <Btn small kind="sec" label="Tout ajouter" onPress={() => appliquer(sansCloture)} /> : undefined}>
      {liste.map((s) => (
        <View key={s.cle} style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <View style={{ flex: 1, gap: 1 }}>
            <T>{s.titre}</T>
            <T small muted>
              {s.detail}
            </T>
          </View>
          <Btn small kind="sec" label={s.bouton} onPress={() => appliquer([s])} />
          <IconBtn label={`Écarter ${s.titre}`} glyph="×" onPress={() => ecarter(s)} />
        </View>
      ))}
      {peutDemander ? (
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          <Btn couleur={t.c} kind="sec" label={busy ? 'Le copilote lit…' : 'Demander au copilote'} onPress={onCopilote} disabled={busy} />
          {!pro ? <BadgePro /> : null}
        </View>
      ) : null}
    </Panel>
  );
}

/** Un compte rendu : écrire d'abord, le reste apparaît quand il y a quelque chose à montrer. */
export function CompteRenduDetail({ cr, retour }: { cr: CompteRendu; retour: () => void }) {
  const { espace, update, pro, abonnement, equipeActive } = useStore();
  const ia = useCopiloteVisible();
  const reunions = peutReunions(abonnement);
  const membres = (equipeActive?.membres ?? []).map((m) => ({ id: m.id, nom: m.nom || m.email }));
  const t = teinteCopilote();
  const [titre, setTitre] = useState(cr.titre);
  const [notes, setNotes] = useState(cr.notes);
  const [participants, setParticipants] = useState((cr.participants ?? []).join(', '));
  const [details, setDetails] = useState(false);
  const [proposes, setProposes] = useState<Set<string>>(new Set());
  // Ce que le copilote dit réglé est coché d'avance ; le reste, à la main.
  const [choix, setChoix] = useState<Set<string>>(new Set());
  const proposer = (refs: string[]) => {
    setProposes(new Set(refs));
    setChoix((s) => new Set([...s, ...refs]));
  };
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [suppr, setSuppr] = useState(false);
  const [envoi, setEnvoi] = useState<ReturnType<typeof brouillonMailCR> | null>(null);
  const maj = (patch: Partial<CompteRendu>) => update((e) => majCompteRendu(e, cr.id, (x) => ({ ...x, ...patch })));

  // Les champs de texte s'enregistrent une demi-seconde après la dernière frappe.
  const dernier = useRef({ titre: cr.titre, notes: cr.notes, participants: (cr.participants ?? []).join(', ') });
  useEffect(() => {
    const x = setTimeout(() => {
      const d = dernier.current;
      if (d.titre === titre && d.notes === notes && d.participants === participants) return;
      dernier.current = { titre, notes, participants };
      const p = participants.split(/[,;]/).map((s) => s.trim()).filter(Boolean);
      maj({ titre: titre.trim(), notes, participants: p.length ? p : undefined });
    }, 500);
    return () => clearTimeout(x);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [titre, notes, participants]);
  const crCourant = (): CompteRendu => {
    const p = participants.split(/[,;]/).map((s) => s.trim()).filter(Boolean);
    return { ...cr, titre: titre.trim(), notes, participants: p.length ? p : undefined };
  };

  const analyser = async (transcription?: string) => {
    if (!pro) return router.push('/copilote' as Href);
    setBusy(true);
    setMessage('');
    try {
      const c = { ...crCourant(), ...(transcription ? { transcription } : {}) };
      const r = await analyserCompteRendu(c, espace, today(), { transcription: reunions, membres });
      update((e) =>
        majCompteRendu(e, cr.id, (x) => ({
          ...x,
          ...c,
          ...(r.resume ? { resume: r.resume } : {}),
          decisions: [...new Set([...(x.decisions ?? []), ...r.decisions])],
          actions: fusionnerActions(x, r.actions, uid),
        })),
      );
      proposer(r.clotures);
      setMessage(r.actions.length || r.clotures.length ? '' : 'Rien de plus à proposer.');
    } catch (e) {
      setMessage((e as Error).message || 'Le copilote n’a pas pu lire ce compte rendu.');
    } finally {
      setBusy(false);
    }
  };

  const supprimer = () => {
    update((e) => supprimerCompteRendu(e, cr.id));
    retour();
  };

  const g = genreCR(cr.genre);
  const resumeDetails = [`${g.emoji} ${g.label}`, fmtCourt(cr.date), participants.trim()].filter(Boolean).join(' · ');

  const gauche = (
    <>
      <Panel accent>
        <Input accessibilityLabel="Titre" value={titre} onChangeText={(v: string) => setTitre(v)} placeholder={`Titre : ${titreParDefaut(cr, espace)}`} />
        <Input
          accessibilityLabel="Notes"
          value={notes}
          onChangeText={(v: string) => setNotes(v)}
          placeholder={AIDE_NOTES}
          multiline
          aide="« Décision : », « → » pour une action, « ✓ » pour ce qui est réglé."
          style={{ minHeight: 220, textAlignVertical: 'top' }}
        />
        {ia && reunions ? (
          <EnregistrerReunion
            desactive={busy}
            contexte={[titre.trim() || undefined, participants.trim() || undefined, ...(cr.projets ?? []).map((id) => espace.projets?.find((p) => p.id === id)?.nom)]}
            onTexte={async (texte) => {
              const total = cr.transcription?.trim() ? `${cr.transcription.trim()}\n\n${texte}` : texte;
              maj({ transcription: total });
              await analyser(total);
            }}
          />
        ) : null}
        {ia && !reunions ? (
          // Pro 0 et en dessous : l'enregistrement est dans Pro 1, 2 et 3.
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <Btn small kind="sec" label="🎙 Enregistrer la réunion" onPress={() => router.push('/abonnement' as Href)} />
            <BadgePro />
          </View>
        ) : null}
        {busy ? <SqueletteReponse /> : null}
        {message ? <T small style={{ color: t.c }}>{message}</T> : null}
        {notes.trim() || cr.resume || cr.actions.length || cr.decisions?.length ? (
          <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
            <Btn small kind="sec" label="Envoyer par mail" onPress={() => setEnvoi(brouillonMailCR(crCourant(), espace, (equipeActive?.membres ?? []).map((m) => ({ nom: m.nom || '', email: m.email }))))} />
          </View>
        ) : null}
        {envoi ? <EcrireMail brouillon={envoi} onFermer={() => setEnvoi(null)} /> : null}
        <Pressable accessibilityRole="button" accessibilityState={{ expanded: details }} accessibilityLabel="Détails du compte rendu" onPress={() => setDetails((v) => !v)} hitSlop={6} style={({ pressed }) => ({ flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 4, opacity: pressed ? 0.6 : 1 })}>
          <Text numberOfLines={1} style={{ flex: 1, color: C.muted, fontFamily: F.texte, fontSize: 15 }}>
            {resumeDetails}
          </Text>
          <Text style={{ color: C.accent, fontFamily: F.texteM, fontSize: 15 }}>{details ? 'Fermer' : 'Détails'}</Text>
        </Pressable>
        {details ? (
          <>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
              {GENRES_CR.map((x) => (
                <Puce key={x.key} label={`${x.emoji} ${x.label}`} on={cr.genre === x.key} onPress={() => maj({ genre: x.key })} />
              ))}
            </View>
            <DatePick label="Date" value={cr.date} onChange={(d) => d && maj({ date: d })} />
            <Input label="Participants" value={participants} onChangeText={(v: string) => setParticipants(v)} placeholder="Paul, Sophie" />
            <Rattachements cr={cr} />
            <ChoixCategories value={cr.categories} onChange={(ids) => maj({ categories: ids })} />
            <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
              {suppr ? (
                <>
                  <Btn small kind="danger" label="Supprimer le compte rendu" onPress={supprimer} />
                  <Btn small kind="sec" label="Garder" onPress={() => setSuppr(false)} />
                </>
              ) : (
                <Btn small kind="danger" label="Supprimer" onPress={() => setSuppr(true)} />
              )}
            </View>
            {suppr ? <T small muted>Les tâches et relances ouvertes depuis ce compte rendu restent, sans le lien.</T> : null}
          </>
        ) : null}
      </Panel>
      {cr.resume ? (
        <Panel title="Résumé">
          <T>{cr.resume}</T>
        </Panel>
      ) : null}
      {cr.transcription ? <Transcription cr={cr} /> : null}
    </>
  );

  // Ce qui est vide reste caché : l'écran grandit avec le compte rendu.
  const aClore = candidatsCloture(espace, cr).length > 0;
  const droite = (
    <>
      <Suggestions cr={cr} notes={notes} busy={busy} onCopilote={() => analyser()} onParticipant={(nom) => setParticipants((p) => (p.trim() ? `${p.trim()}, ${nom}` : nom))} />
      {cr.actions.length ? <PointsAction cr={cr} /> : null}
      {cr.decisions?.length ? <Decisions cr={cr} /> : null}
      {aClore ? <AClore cr={cr} proposes={proposes} choix={choix} setChoix={setChoix} /> : null}
    </>
  );

  return <Colonnes gauche={gauche} droite={droite} />;
}
