import { router, useLocalSearchParams } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { Pressable, ScrollView, useWindowDimensions, View } from 'react-native';
import { Text } from '@/components/texte';

import { couleursDe } from '@/components/corps-mail';
import { memeVue, oublierDossiers, useMailsDossier, VoletDossiers, type VueMails } from '@/components/dossiers-mail';
import { EcrireMail, type Brouillon } from '@/components/ecrire-mail';
import { EtiqueterEnLot } from '@/components/etiqueter-lot';
import { Icone } from '@/components/icones';
import { useMailDuFil } from '@/components/lien-mail';
import { LireMail, VueMail } from '@/components/lire-mail';
import { ChampRecherche, couleurLibelle, LigneMail, Outil, type CouleursLibelles } from '@/components/mail-ui';
import { Repondre, type ResumeDeBoucle } from '@/components/repondre';
import { BarreSelection, Selectionnable, useSelection } from '@/components/selection';
import { AnalyseMails } from '@/components/analyse-mails';
import { BoucleMail } from '@/components/boucle-mail';
import { useCopiloteVisible } from '@/components/copilote';
import { Btn, Dialogue, Empty, Header, Screen, T, couleur, tap } from '@/components/ui';
import { ReservePro } from '@/components/reserve-pro';
import { Bloc, ZoneSquelette } from '@/components/squelettes';
import { addDays, today } from '@/lib/dates';
import { SOURCE_DEFS } from '@/lib/defaults';
import { type Perimetre } from '@/lib/copilote';
import { MainsLibres } from '@/components/mains-libres';
import { PerimetreAnalyse } from '@/components/perimetre-analyse';
import { filtrerParEtat, type EtatMail, type FiltreEtat } from '@/lib/tri-analyses';
import { api } from '@/lib/api';
import type { RepriseAnalyse } from '@/lib/reprise-analyse';
import { liesAuMail, mailDuLien, relanceDepuisMail } from '@/lib/liens-mail';
import { adresseEmail, boitesDeMails, filtrerMails, grouperMails, libellesDeMails, nomBoite, type BoiteMail, type Mail } from '@/lib/mails';
import { useBarreOnglets } from '@/lib/mise-en-page';
import { useStore } from '@/lib/store';
import { alpha, C, F, ombre, S } from '@/lib/theme';
import type { Boite, SourceKey } from '@/lib/types';

/**
 * Ce que la commande vocale passe à l'écran : lire un mail (et le dire), y répondre, ou en écrire un nouveau.
 * `fil` ouvre le mail d'origine d'une relance ou d'une tâche (`compte:fil`), relu chez le service s'il n'est plus dans la boîte.
 */
/** `analyser` : « 1 » ouvre l'analyse des non lus (après le choix de la boîte), « choisir » le choix des mails à analyser (personne, domaine, dossier…). */
type Params = { lire?: string; fil?: string; voix?: string; repondre?: string; texte?: string; ecrire?: string; a?: string; sujet?: string; nom?: string; analyser?: string; mainsLibres?: string; t?: string };

/** Largeur de la liste quand le volet de lecture s'ouvre à côté (ordinateur). */
const LARGEUR_LISTE = 400;
/** Le volet de lecture s'ouvre dès qu'il reste de la place pour lire à côté de la liste : un portable y arrive. */
const SEUIL_VOLET = 1000;
/** Au-delà, les boîtes et les étiquettes ont leur colonne à gauche, comme le volet des dossiers d'Outlook. */
const SEUIL_DOSSIERS = 1400;
const LARGEUR_DOSSIERS = 250;
const CLE_FILTRES = 'me.mails.filtres';
const PERIODES = [
  { jours: 0, label: 'Aujourd’hui' },
  { jours: 7, label: '7 jours' },
  { jours: 30, label: '30 jours' },
];

/**
 * La boîte mail de Me, dans l'esprit d'Outlook : une liste de fils (avatar, expéditeur, objet, heure) et,
 * sur ordinateur, le volet de lecture à droite ; sur téléphone, le mail s'ouvre en fenêtre et un bouton
 * flottant écrit un nouveau mail. Le texte d'un mail est demandé au serveur à l'ouverture, jamais gardé.
 */
export default function Messages() {
  const { espace, mails, externes, etatComptes, synchroniser, update, config, pro, session } = useStore();
  const token = session?.token;
  const largeur = useWindowDimensions().width;
  const deuxVolets = largeur >= SEUIL_VOLET;
  const avecDossiers = largeur >= SEUIL_DOSSIERS;
  const { bureau } = useBarreOnglets();
  const d = today();
  const [boite, setBoite] = useState<Boite | 'toutes'>('toutes');
  const [compte, setCompte] = useState<string>('tous');
  const [nonLusSeuls, setNonLusSeuls] = useState(false);
  const [libelle, setLibelle] = useState<string>('');
  // Retenus sur cet appareil : on retrouve sa boîte telle qu'on l'a laissée.
  const [portee, setPortee] = useState<'principales' | 'partagees' | undefined>();
  const [pj, setPj] = useState(false);
  const [sansAuto, setSansAuto] = useState(false);
  /** Depuis quand (en jours : 0 = aujourd'hui) et seulement les mails envoyés : retenus eux aussi. */
  const [periode, setPeriode] = useState<number | undefined>();
  const [envoyes, setEnvoyes] = useState(false);
  useEffect(() => {
    AsyncStorage.getItem(CLE_FILTRES)
      .then((brut) => {
        const f = brut ? (JSON.parse(brut) as { portee?: 'principales' | 'partagees'; pj?: boolean; sansAuto?: boolean; periode?: number; envoyes?: boolean }) : null;
        if (!f) return;
        setPortee(f.portee);
        setPj(!!f.pj);
        setSansAuto(!!f.sansAuto);
        setPeriode(PERIODES.some((p) => p.jours === f.periode) ? f.periode : undefined);
        setEnvoyes(!!f.envoyes);
      })
      .catch(() => {});
  }, []);
  /** Change un ou plusieurs filtres retenus (les autres gardent leur valeur). */
  const garderFiltres = (patch: Partial<{ portee: 'principales' | 'partagees' | undefined; pj: boolean; sansAuto: boolean; periode: number | undefined; envoyes: boolean }>) => {
    const f = { portee, pj, sansAuto, periode, envoyes, ...patch };
    setPortee(f.portee);
    setPj(f.pj);
    setSansAuto(f.sansAuto);
    setPeriode(f.periode);
    setEnvoyes(f.envoyes);
    AsyncStorage.setItem(CLE_FILTRES, JSON.stringify(f)).catch(() => {});
  };
  const [q, setQ] = useState('');
  const [busy, setBusy] = useState(false);
  const [repondre, setRepondre] = useState<{ mail: Mail; texte?: string; boucle?: ResumeDeBoucle } | null>(null);
  const [lire, setLire] = useState<{ mail: Mail; aVoix?: boolean } | null>(null);
  const [ecrire, setEcrire] = useState<Brouillon | null>(null);
  // La liste montre la réception de toutes les boîtes, ou un dossier ouvert depuis le volet (lu page par page).
  const [vue, setVue] = useState<VueMails>({ type: 'tout' });
  const [version, setVersion] = useState(0);
  const [voirDossiers, setVoirDossiers] = useState(false);
  const dossier = useMailsDossier(vue, version);
  const params = useLocalSearchParams<Params>();
  const copilote = useCopiloteVisible();
  const sel = useSelection();
  const [analyse, setAnalyse] = useState<{ mails: Mail[]; perimetre?: string; consignes?: string; reprise?: RepriseAnalyse } | null>(null);
  // Les mails cochés qu'on étiquette d'un coup.
  const [etiqueter, setEtiqueter] = useState<Mail[] | null>(null);
  const reprendre = (reprise: RepriseAnalyse) => {
    setChoixLot(null);
    setAnalyse({ mails: reprise.mails, perimetre: reprise.perimetre, consignes: reprise.consignes, reprise });
  };
  // Le choix du lot à analyser, prérempli depuis le mail ouvert ou le dossier affiché.
  const [choixLot, setChoixLot] = useState<Partial<Perimetre> | null>(null);
  // « Analyser mes mails » : d'abord la boîte dont on analyse les non lus.
  // La boucle du mail ouvert : comprendre de quoi il s'agit, et y répondre si besoin.
  const [boucle, setBoucle] = useState<Mail | null>(null);

  // Une demande venue de la voix s'affiche dès que le mail visé est dans la liste, jusqu'à ce qu'on ferme la fenêtre.
  const cle = JSON.stringify(params);
  const [fermee, setFermee] = useState('');
  const duFil = useMailDuFil(params.fil, mails);
  const voix = useMemo(() => {
    if (params.fil) {
      const m = mailDuLien({ fil: params.fil, sujet: '' }, mails) ?? duFil.mail;
      return m ? { lire: { mail: m } } : null;
    }
    if (params.ecrire) return { ecrire: { a: params.a, sujet: params.sujet, texte: params.texte, nom: params.nom } as Brouillon };
    const id = params.lire || params.repondre;
    const m = id ? mails.find((x) => x.id === id) : undefined;
    if (!m) return null;
    return params.lire ? { lire: { mail: m, aVoix: params.voix === '1' } } : { repondre: { mail: m, texte: params.texte } };
  }, [params, mails, duFil.mail]);
  const demande = fermee !== cle ? voix : null;
  // Venu de Mon copilote : le choix de la boîte dont analyser les non lus, ou la sélection des mails à analyser.
  const [analyseVue, setAnalyseVue] = useState('');
  if (params.analyser && analyseVue !== cle && mails.length) {
    setAnalyseVue(cle);
    if (params.analyser === 'choisir') setChoixLot({});
    else setChoixLot({});
  }
  // Traiter ses mails à la voix, depuis le bouton ou la commande « Mains libres ».
  const [mainsLibres, setMainsLibres] = useState(false);
  const [mainsLibresVu, setMainsLibresVu] = useState('');
  if (params.mainsLibres && mainsLibresVu !== cle && mails.length) {
    setMainsLibresVu(cle);
    setMainsLibres(true);
  }
  const lireAff = lire ?? demande?.lire ?? null;
  const repondreAff = repondre ?? demande?.repondre ?? null;
  const ecrireAff = ecrire ?? demande?.ecrire ?? null;
  const fermer = (f: () => void) => () => {
    f();
    setFermee(cle);
  };

  const boites = useMemo(() => boitesDeMails(mails), [mails]);
  const libelles = useMemo(() => libellesDeMails(mails), [mails]);
  const couleurs: CouleursLibelles = useMemo(() => couleursDe(externes.flatMap((x) => x.libelles ?? [])), [externes]);
  // Une boîte partagée demandée mais refusée se dit dans la liste des boîtes, avec la raison.
  const boitesEnErreur = useMemo(() => externes.flatMap((x) => (x.boites ?? []).filter((b) => b.erreur).map((b) => ({ ...b, compte: x.compte }))), [externes]);
  const enDossier = vue.type === 'dossier' ? vue : null;
  const listeFiltree = useMemo(
    () => (enDossier ? filtrerMails(dossier.mails, { q }) : filtrerMails(mails, { boite, compte: compte === 'tous' ? undefined : compte, nonLus: nonLusSeuls, q, libelle: libelle || undefined, portee, pj, sansAuto, depuis: periode === undefined ? undefined : addDays(d, -periode), sens: envoyes ? 'envoye' : undefined })),
    [enDossier, dossier.mails, mails, boite, compte, nonLusSeuls, q, libelle, portee, pj, sansAuto, periode, envoyes, d],
  );
  // Ce que le copilote a déjà analysé : montré sur les mails non lus, sans nouvelle demande à l'IA.
  const [etats, setEtats] = useState<Map<string, EtatMail>>(new Map());
  const [filtreEtat, setFiltreEtat] = useState<FiltreEtat | null>(null);
  const aSuivre = useMemo(() => listeFiltree.filter((m) => m.nonLu).map((m) => m.id).slice(0, 300).join('|'), [listeFiltree]);
  const analyseOuverte = !!analyse;
  useEffect(() => {
    if (!pro || !copilote || !token || !aSuivre || analyseOuverte || mainsLibres) return;
    let vivant = true;
    api<{ etats: EtatMail[] }>('/assistant/mails/etats', { method: 'POST', token, body: { mails: aSuivre.split('|') } })
      .then((r) => vivant && setEtats(new Map(r.etats.map((x) => [x.id, x]))))
      .catch(() => {});
    return () => {
      vivant = false;
    };
  }, [pro, copilote, token, aSuivre, analyseOuverte, mainsLibres]);
  const liste = useMemo(() => (filtreEtat ? filtrerParEtat(listeFiltree, etats, filtreEtat) : listeFiltree), [listeFiltree, etats, filtreEtat]);
  const nbEtat = (x: FiltreEtat) => filtrerParEtat(listeFiltree, etats, x).length;
  const reponsePrete = (m: Mail) => (m.nonLu ? etats.get(m.id)?.reponse || undefined : undefined);
  const avecVolet = externes.some((x) => x.dossiers);
  const couleurSource = (s: SourceKey) => couleur(espace.sources[s]?.couleur || SOURCE_DEFS[s]?.couleur);
  const choisirVue = (v: VueMails) => {
    if (!memeVue(v, vue)) {
      setVue(v);
      setLire(null);
    }
    setVoirDossiers(false);
  };
  const groupes = useMemo(() => grouperMails(liste, d), [liste, d]);
  const parBoite = (b: Boite) => mails.filter((m) => m.ctx === b).length;
  const nbNonLus = mails.filter((m) => m.nonLu).length;
  const peutEcrire = externes.some((x) => x.fournisseur === 'google' || x.fournisseur === 'microsoft');

  // « Relancer » rédige la relance rattachée à ce fil ; sans relance liée, il en crée une (elle apparaît dans le Suivi du mail).
  const relancer = (m: Mail) => {
    const liee = liesAuMail(m, espace).find((x) => x.genre === 'relance' && !x.fait);
    if (liee) return router.push({ pathname: '/brouillon', params: { id: liee.id } } as never);
    update((e) => ({ ...e, relances: [...e.relances, relanceDepuisMail(m, config)] }));
  };
  const actualiser = async () => {
    setBusy(true);
    try {
      oublierDossiers();
      setVersion((v) => v + 1);
      await synchroniser(true);
    } finally {
      setBusy(false);
    }
  };
  // Un mail rangé quitte le dossier ouvert, et la réception se relit.
  const deplace = (m: Mail) => {
    dossier.retirer(m.id);
    setLire(null);
  };
  // Rangé depuis l'analyse ou Mains libres : la liste suit, et un mail archivé ne reste pas ouvert à côté.
  const apresRangement = (ids: string[], action: 'lu' | 'archiver') => {
    ids.forEach((id) => (action === 'archiver' ? dossier.retirer(id) : dossier.marquerLu(id)));
    if (action === 'archiver') setLire((x) => (x && ids.includes(x.mail.id) ? null : x));
  };
  // « Analyser » part du contexte : le dossier affiché, sinon la personne du mail ouvert.
  const lotInitial = (): Partial<Perimetre> =>
    enDossier ? { genre: 'dossier', compte: enDossier.compte, ...(enDossier.boite ? { boite: enDossier.boite } : {}), dossier: { id: enDossier.dossier.id, nom: enDossier.dossier.nom } } : lu ? { genre: 'personne', qui: lu.mail.adresse ? adresseEmail(lu.mail.adresse) : lu.mail.contact } : {};
  const ouvrirMail = (m: Mail) => {
    tap();
    // Ouvert = lu, dans la liste du dossier aussi (la réception suit à l'ouverture du mail).
    if (m.nonLu) dossier.marquerLu(m.id);
    setLire({ mail: m });
  };
  // Le mail lu suit la liste : après une relecture, on garde la version à jour (état « lu »).
  const lu = lireAff ? { ...lireAff, mail: mails.find((x) => x.id === lireAff.mail.id) ?? lireAff.mail } : null;
  const titreVue = enDossier ? enDossier.dossier.nom : 'Mails';
  const sousVue = enDossier ? `${enDossier.boite ? `${nomBoite(enDossier.boite)} · partagée` : enDossier.adresse}` : nbNonLus ? `${nbNonLus} non lu${nbNonLus > 1 ? 's' : ''}` : 'Boîtes connectées';

  const choisirBoite = (a: string) => {
    tap();
    setCompte((x) => (x === a ? 'tous' : a));
    setVoirDossiers(false);
  };
  const choisirLibelle = (n: string) => {
    tap();
    setLibelle((x) => (x === n ? '' : n));
    setVoirDossiers(false);
  };
  // Ce que montre la liste, dit dans le bouton « Où regarder ? » : la boîte, l'étiquette ou toutes les boîtes.
  const boiteChoisie = boites.find((b) => b.adresse === compte);
  const ouRegarder = [compte !== 'tous' ? (boiteChoisie?.partagee ? nomBoite(compte) : compte) : 'Toutes les boîtes', libelle].filter(Boolean).join(' · ');

  // Le volet des dossiers : chaque compte et ses boîtes partagées avec leur arbre, comme Outlook.
  const volet = <VoletDossiers vue={vue} onChoisir={choisirVue} nbNonLus={nbNonLus} libelles={libelles} libelle={libelle} onLibelle={(n) => (choisirLibelle(n), setVoirDossiers(false))} couleurs={couleurs} couleurSource={couleurSource} />;
  // Sans dossiers côté serveur (ancienne version) : les boîtes et les étiquettes seulement.
  const ancienVolet = (
    <ScrollView contentContainerStyle={{ padding: 10, gap: 2 }}>
      <TitreDossiers>Boîtes</TitreDossiers>
      <Dossier label="Toutes les boîtes" nombre={nbNonLus} on={compte === 'tous'} icone="mail" onPress={() => (setCompte('tous'), setVoirDossiers(false))} />
      {boites
        .filter((b) => !b.partagee)
        .map((b) => (
          <Dossier key={b.adresse} label={b.adresse} nombre={b.nonLus} on={compte === b.adresse} icone="mail" onPress={() => choisirBoite(b.adresse)} />
        ))}
      {boites.some((b) => b.partagee) || boitesEnErreur.length ? <TitreDossiers>Boîtes partagées</TitreDossiers> : null}
      {boites
        .filter((b) => b.partagee)
        .map((b: BoiteMail) => (
          <Dossier key={b.adresse} label={nomBoite(b.adresse)} sous={b.adresse} nombre={b.nonLus} on={compte === b.adresse} icone="equipe" onPress={() => choisirBoite(b.adresse)} />
        ))}
      {boitesEnErreur.length ? <BoitesEnErreur boites={boitesEnErreur} /> : null}
      {libelles.length ? <TitreDossiers>Étiquettes</TitreDossiers> : null}
      {libelles.map((l) => (
        <Dossier key={l.nom} label={l.nom} nombre={l.nombre} on={libelle === l.nom} pastille={couleurLibelle(l.nom, couleurs)} onPress={() => choisirLibelle(l.nom)} />
      ))}
    </ScrollView>
  );

  const fenetres = (
    <>
      {lu && !deuxVolets ? (
        <LireMail
          key={lu.mail.id}
          mail={lu.mail}
          aVoix={lu.aVoix}
          onFermer={fermer(() => setLire(null))}
          onRelancer={() => relancer(lu.mail)}
          onDeplace={() => deplace(lu.mail)}
          onAnalyser={copilote ? () => (setLire(null), setBoucle(lu.mail)) : undefined}
          onRepondre={fermer(() => {
            setRepondre({ mail: lu.mail, texte: reponsePrete(lu.mail) });
            setLire(null);
          })}
        />
      ) : null}
      {boucle ? (
        <BoucleMail
          key={boucle.id}
          mail={boucle}
          onFermer={() => {
            setBoucle(null);
            // Sur téléphone, on revient au mail qu'on lisait.
            if (!deuxVolets) setLire({ mail: boucle });
          }}
          onRepondre={(texte, resume) => {
            setBoucle(null);
            setRepondre({ mail: boucle, texte, boucle: resume });
          }}
          onTaches={() => {
            setBoucle(null);
            setAnalyse({ mails: [boucle] });
          }}
        />
      ) : null}
      {choixLot ? (
        <PerimetreAnalyse
          initial={choixLot}
          onReprendre={reprendre}
          onFermer={() => setChoixLot(null)}
          onCocher={() => {
            setChoixLot(null);
            sel.demarrer();
          }}
          onAnalyser={(l, perimetre, consignes) => {
            setChoixLot(null);
            setAnalyse({ mails: l, perimetre, consignes });
          }}
        />
      ) : null}
      {mainsLibres ? <MainsLibres onFermer={() => setMainsLibres(false)} onRange={apresRangement} /> : null}
      {analyse ? (
        <AnalyseMails
          mails={analyse.mails}
          perimetre={analyse.perimetre}
          consignes={analyse.consignes}
          reprise={analyse.reprise}
          onFermer={() => setAnalyse(null)}
          onRange={apresRangement}
        />
      ) : null}
      {etiqueter?.length ? <EtiqueterEnLot mails={etiqueter} onFini={() => (setEtiqueter(null), sel.fermer())} /> : null}
      {repondreAff ? <Repondre key={repondreAff.mail.id} mail={repondreAff.mail} texteInitial={repondreAff.texte} boucle={repondre?.boucle} onFermer={fermer(() => setRepondre(null))} /> : null}
      {ecrireAff ? <EcrireMail brouillon={ecrireAff} onFermer={fermer(() => setEcrire(null))} /> : null}
      {voirDossiers ? (
        <Dialogue titre="Où regarder ?" onFermer={() => setVoirDossiers(false)}>
          <View style={{ marginHorizontal: -8 }}>{avecVolet ? volet : ancienVolet}</View>
        </Dialogue>
      ) : null}
    </>
  );

  const entete = (
    <Header
      eyebrow={sousVue}
      title={titreVue}
      right={
        <View style={{ flexDirection: 'row', gap: 8 }}>
          {nbNonLus ? <Outil icone="onde" label="Mains libres" onPress={() => setMainsLibres(true)} masquerLabel={!deuxVolets} /> : null}
          {copilote && (mails.length || externes.length) ? <Outil icone="copilote" label="Analyser" onPress={() => (sel.actif ? sel.fermer() : setChoixLot(lotInitial()))} masquerLabel={!deuxVolets} /> : null}
          {peutEcrire && deuxVolets ? <Outil principal icone="crayon" label="Nouveau mail" onPress={() => setEcrire({})} /> : null}
          {externes.length ? <Outil icone="actualiser" label={busy ? 'Relecture…' : 'Actualiser'} disabled={busy} onPress={actualiser} masquerLabel={!deuxVolets} /> : null}
        </View>
      }
    />
  );

  const filtres = enDossier ? (
    <View style={{ gap: 10 }}>
      <ChampRecherche value={q} onChangeText={setQ} placeholder={`Rechercher dans ${enDossier.dossier.nom}`} label="Rechercher dans ce dossier" />
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
        <Puce on={false} onPress={() => choisirVue({ type: 'tout' })}>
          ← Toutes les boîtes
        </Puce>
        <Text style={{ color: C.muted, fontFamily: F.texte, fontSize: 13 }}>
          {dossier.mails.length} chargé{dossier.mails.length > 1 ? 's' : ''}
          {enDossier.dossier.total ? ` sur ${enDossier.dossier.total}` : ''}
        </Text>
      </View>
    </View>
  ) : (
    <View style={{ gap: 10 }}>
      {/* Un champ de recherche, pas une bannière : sur large écran il garde une largeur de lecture. */}
      <View style={{ maxWidth: deuxVolets ? undefined : 520 }}>
        <ChampRecherche value={q} onChangeText={setQ} placeholder="Rechercher : devis, de:paul, objet:facture" label="Rechercher un mail. Astuce : de:nom, objet:mot, etiquette:nom, -mot pour écarter" />
      </View>
      {/* Une rangée qui défile : la boîte, le dossier ou l'étiquette d'abord ; sur grand écran, ils ont leur colonne. */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} keyboardShouldPersistTaps="handled" style={{ flexGrow: 0, marginHorizontal: deuxVolets ? 0 : -S.lg }} contentContainerStyle={{ alignItems: 'center', gap: 6, paddingHorizontal: deuxVolets ? 0 : S.lg }}>
        {!avecDossiers && (boites.length > 1 || libelles.length || avecVolet) ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Où regarder : ${ouRegarder}. Changer de boîte, de dossier ou d'étiquette`}
            onPress={() => (tap(), setVoirDossiers(true))}
            style={({ pressed }) => ({ flexDirection: 'row', alignItems: 'center', gap: 6, maxWidth: 200, minHeight: 34, paddingHorizontal: 11, borderRadius: 999, borderWidth: 1, borderColor: compte !== 'tous' || libelle ? C.accent : C.line, backgroundColor: pressed ? alpha(C.ink, 0.06) : C.surface })}>
            <Icone nom={compte !== 'tous' && boiteChoisie?.partagee ? 'equipe' : 'mail'} color={C.muted} size={14} />
            <Text numberOfLines={1} style={{ flexShrink: 1, color: C.ink, fontFamily: F.texteM, fontSize: 13 }}>
              {ouRegarder}
            </Text>
            <Text accessibilityElementsHidden style={{ color: C.muted, fontSize: 12 }}>
              ▾
            </Text>
          </Pressable>
        ) : null}
        <Puce
          on={boite === 'toutes' && !nonLusSeuls && !portee && !pj && !sansAuto && !filtreEtat && periode === undefined && !envoyes}
          onPress={() => {
            setBoite('toutes');
            setNonLusSeuls(false);
            garderFiltres({ portee: undefined, pj: false, sansAuto: false, periode: undefined, envoyes: false });
            setFiltreEtat(null);
          }}>
          Tous
        </Puce>
        <Puce on={nonLusSeuls} onPress={() => setNonLusSeuls((v) => !v)}>
          {nbNonLus ? `Non lus · ${nbNonLus}` : 'Non lus'}
        </Puce>
        {nbEtat('urgent') || filtreEtat === 'urgent' ? (
          <Puce on={filtreEtat === 'urgent'} onPress={() => setFiltreEtat((x) => (x === 'urgent' ? null : 'urgent'))}>
            {`Urgent · ${nbEtat('urgent')}`}
          </Puce>
        ) : null}
        {nbEtat('pret') || filtreEtat === 'pret' ? (
          <Puce on={filtreEtat === 'pret'} onPress={() => setFiltreEtat((x) => (x === 'pret' ? null : 'pret'))}>
            {`Réponse prête · ${nbEtat('pret')}`}
          </Puce>
        ) : null}
        {boites.some((b) => b.partagee) ? (
          <>
            <Puce on={portee === 'principales'} onPress={() => garderFiltres({ portee: portee === 'principales' ? undefined : 'principales' })}>
              Boîtes principales
            </Puce>
            <Puce on={portee === 'partagees'} partagee onPress={() => garderFiltres({ portee: portee === 'partagees' ? undefined : 'partagees' })}>
              Partagées
            </Puce>
          </>
        ) : null}
        <Puce on={pj} onPress={() => garderFiltres({ pj: !pj })}>
          Pièce jointe
        </Puce>
        <Puce on={sansAuto} onPress={() => garderFiltres({ sansAuto: !sansAuto })}>
          Sans automatiques
        </Puce>
        {PERIODES.map((p) => (
          <Puce key={p.jours} on={periode === p.jours} onPress={() => garderFiltres({ periode: periode === p.jours ? undefined : p.jours })}>
            {p.label}
          </Puce>
        ))}
        <Puce on={envoyes} onPress={() => garderFiltres({ envoyes: !envoyes })}>
          Envoyés
        </Puce>
        {parBoite('pro') && parBoite('perso') ? (
          <>
            <Puce on={boite === 'pro'} onPress={() => setBoite((b) => (b === 'pro' ? 'toutes' : 'pro'))}>
              Pro · {parBoite('pro')}
            </Puce>
            <Puce on={boite === 'perso'} onPress={() => setBoite((b) => (b === 'perso' ? 'toutes' : 'perso'))}>
              Perso · {parBoite('perso')}
            </Puce>
          </>
        ) : null}
      </ScrollView>
      {!avecDossiers && boitesEnErreur.length ? <BoitesEnErreur boites={boitesEnErreur} /> : null}
    </View>
  );

  // Analyser ou étiqueter des mails choisis : la barre du bas agit sur ceux qui sont cochés dans la liste affichée.
  const barreAnalyse = (
    <BarreSelection
      sel={sel}
      tous={liste.map((m) => m.id)}
      actions={[
        {
          label: 'Analyser avec le copilote',
          onPress: (ids) => setAnalyse({ mails: liste.filter((m) => ids.includes(m.id)) }),
        },
        {
          label: 'Étiqueter',
          onPress: (ids) => setEtiqueter(liste.filter((m) => ids.includes(m.id) && m.id.startsWith('ext:'))),
        },
      ]}
    />
  );

  const lignes = (
    <View>
      {groupes.map((g) => (
        <View key={g.cle} style={{ marginBottom: 8 }}>
          <Text style={{ color: C.muted, fontFamily: F.texteF, fontSize: 15, paddingHorizontal: 8, paddingTop: 10, paddingBottom: 2 }}>{g.titre}</Text>
          {g.mails.map((m, i) => (
            <View key={m.id}>
              {i ? <View style={{ height: 1, marginLeft: 62, backgroundColor: C.line }} /> : null}
              <Selectionnable sel={sel} id={m.id} label={`${m.contact}, ${m.sujet}`}>
                <LigneMail etat={m.nonLu ? etats.get(m.id) : undefined} m={m} aujourdhui={d} couleurs={couleurs} plusieursBoites={boites.length > 1} choisi={deuxVolets && lu?.mail.id === m.id} couleurSource={couleur(espace.sources[m.source as SourceKey]?.couleur || SOURCE_DEFS[m.source as SourceKey]?.couleur)} onPress={() => ouvrirMail(m)} />
              </Selectionnable>
            </View>
          ))}
        </View>
      ))}
      {!enDossier && mails.length && !liste.length ? <Empty>Aucun mail ne correspond à ces filtres.</Empty> : null}
      {enDossier && !dossier.charge && !dossier.msg && !liste.length ? <Empty icone="dossier">{q ? 'Rien de tel dans les mails chargés.' : 'Ce dossier est vide.'}</Empty> : null}
      {enDossier && dossier.msg ? <T small style={{ color: C.agressif, padding: 12 }}>{dossier.msg}</T> : null}
      {enDossier && dossier.charge ? (
        <ZoneSquelette label="Chargement du dossier">
          {[0, 1, 2, 3].map((i) => (
            <Bloc key={i} h={64} r={10} />
          ))}
        </ZoneSquelette>
      ) : null}
      {enDossier && dossier.suivant && !dossier.charge ? (
        <View style={{ padding: 10 }}>
          <Btn kind="sec" label="Charger plus" onPress={() => dossier.chargerPlus()} />
        </View>
      ) : null}
    </View>
  );

  // Tant que le serveur n'a pas répondu, on ne sait pas s'il y a des comptes : pas de bouton à la place des mails qui arrivent.
  const vide = enDossier ? null : mails.length ? null : etatComptes === 'chargement' ? (
    <LignesEnAttente />
  ) : etatComptes === 'echec' ? (
    <View style={{ gap: 12, alignItems: 'flex-start' }}>
      <Empty icone="mail">Tes mails n’ont pas pu être lus.</Empty>
      <Btn small kind="sec" label={busy ? 'Relecture…' : 'Réessayer'} disabled={busy} onPress={actualiser} />
    </View>
  ) : (
    <View style={{ gap: 12, alignItems: 'flex-start' }}>
      <Empty icone="mail">{externes.length ? 'Rien à afficher. Vérifie « Mails » dans Agendas & outils.' : 'Connecte Gmail ou Outlook dans Agendas & outils.'}</Empty>
      <Btn small kind="sec" label="Agendas & outils" onPress={() => router.push('/sources')} />
    </View>
  );

  // Le mail d'origine d'une relance, relu chez le service : on dit qu'il arrive, ou pourquoi il n'a pas pu s'ouvrir.
  const avisFil = params.fil && fermee !== cle && (duFil.charge || duFil.msg) ? (
    <View accessibilityLiveRegion="polite" style={{ flexDirection: 'row', alignItems: 'center', gap: 8, padding: 10, borderRadius: 12, borderWidth: 1, borderColor: duFil.msg ? alpha(C.agressif, 0.5) : C.line, backgroundColor: C.sunk }}>
      <Icone nom="mail" color={duFil.msg ? C.agressif : C.accent} size={16} />
      <T small style={{ flex: 1, color: duFil.msg ? C.agressif : C.muted }}>
        {duFil.msg ? `Le mail d'origine n'a pas pu s'ouvrir : ${duFil.msg}` : "Ouverture du mail d'origine…"}
      </T>
    </View>
  ) : null;

  // Ordinateur : la liste à gauche, le mail ouvert à droite, chacun avec son propre défilement.
  if (deuxVolets)
    return (
      <Screen scroll={false} pied={barreAnalyse}>
        {fenetres}
        {entete}
        <ReservePro fonction="integrations" />
        {avisFil}
        <View style={{ flex: 1, flexDirection: 'row', gap: 16, minHeight: 0 }}>
          {avecDossiers && (avecVolet || mails.length) ? <Volet style={{ width: LARGEUR_DOSSIERS }}>{avecVolet ? volet : ancienVolet}</Volet> : null}
          <Volet style={{ width: LARGEUR_LISTE }}>
            <View style={{ padding: 12, paddingBottom: 6 }}>{filtres}</View>
            <ScrollView contentContainerStyle={{ padding: 6, paddingTop: 0 }}>{vide ?? lignes}</ScrollView>
          </Volet>
          <Volet style={{ flex: 1 }}>
            {lu ? (
              <ScrollView contentContainerStyle={{ padding: 24 }}>
                <VueMail
                  key={lu.mail.id}
                  mail={lu.mail}
                  aVoix={lu.aVoix}
                  onRelancer={() => relancer(lu.mail)}
                  onDeplace={() => deplace(lu.mail)}
                  onAnalyser={copilote ? () => setBoucle(lu.mail) : undefined}
                  onRepondre={() => setRepondre({ mail: lu.mail, texte: reponsePrete(lu.mail) })}
                />
              </ScrollView>
            ) : (
              <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12, padding: 24 }}>
                <View style={{ width: 64, height: 64, borderRadius: 32, alignItems: 'center', justifyContent: 'center', backgroundColor: alpha(C.accent, 0.12) }}>
                  <Icone nom="mail" color={C.accent} size={28} />
                </View>
                <Text style={{ color: C.ink, fontFamily: F.titreM, fontSize: 17 }}>Choisis un mail pour le lire</Text>
                <T small muted>
                  Ou dis « Lis le mail de Paul ».
                </T>
              </View>
            )}
          </Volet>
        </View>
      </Screen>
    );

  // Téléphone : une seule colonne, le mail s'ouvre en fenêtre, « Nouveau mail » flotte en bas à droite.
  return (
    <Screen
      pied={
        sel.actif ? (
          barreAnalyse
        ) : bureau && peutEcrire ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Nouveau mail"
            onPress={() => setEcrire({})}
            style={({ pressed }) => ({ position: 'absolute', right: 20, bottom: 28, width: 56, height: 56, borderRadius: 28, alignItems: 'center', justifyContent: 'center', backgroundColor: C.accent, opacity: pressed ? 0.85 : 1, shadowColor: '#000', shadowOpacity: 0.3, shadowRadius: 12, shadowOffset: { width: 0, height: 4 }, elevation: 13 })}>
            <Icone nom="crayon" color={C.accentInk} size={23} />
          </Pressable>
        ) : undefined
      }>
      {fenetres}
      {entete}
      <ReservePro fonction="integrations" />
      {avisFil}
      {mails.length || enDossier ? filtres : null}
      {vide ?? <View style={{ marginTop: -S.sm, marginHorizontal: -8 }}>{lignes}</View>}
    </Screen>
  );
}

/** La place des mails pendant leur lecture : rien à toucher, et la liste ne saute pas quand ils arrivent. */
function LignesEnAttente() {
  return (
    <View accessibilityLabel="Lecture de tes mails" style={{ gap: 10 }}>
      {[0, 1, 2, 3].map((i) => (
        <View key={i} style={{ height: 64, borderRadius: 14, backgroundColor: C.sunk, opacity: 1 - i * 0.2 }} />
      ))}
    </View>
  );
}

/** Une puce de filtre (Non lus, une boîte, une étiquette) : allumée quand le filtre s'applique. */
function Puce({ on, onPress, children, pastille, partagee }: { on: boolean; onPress: () => void; children: ReactNode; /** Couleur de l'étiquette. */ pastille?: string; /** Boîte partagée : l'icône d'équipe la distingue. */ partagee?: boolean }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: on }}
      onPress={onPress}
      style={({ pressed }) => ({ flexDirection: 'row', alignItems: 'center', gap: 6, minHeight: 34, paddingHorizontal: 12, borderRadius: 999, borderWidth: 1, borderColor: on ? C.accent : C.line, backgroundColor: on ? alpha(C.accent, 0.16) : pressed ? alpha(C.ink, 0.06) : 'transparent' })}>
      {pastille ? <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: pastille }} /> : null}
      {partagee ? <Icone nom="equipe" color={on ? C.ink : C.muted} size={13} /> : null}
      <Text numberOfLines={1} style={{ color: on ? C.ink : C.muted, fontFamily: on ? F.texteM : F.texte, fontSize: 13 }}>
        {children}
      </Text>
    </Pressable>
  );
}

function TitreDossiers({ children }: { children: ReactNode }) {
  return <Text style={{ color: C.muted, fontFamily: F.texteF, fontSize: 15, paddingHorizontal: 10, paddingTop: 12, paddingBottom: 4 }}>{children}</Text>;
}

/** Une ligne du volet des dossiers : icône ou pastille, nom (et adresse d'une boîte partagée), nombre à droite. */
function Dossier({ label, sous, nombre, on, icone, pastille, onPress }: { label: string; sous?: string; nombre?: number; on: boolean; icone?: 'mail' | 'equipe'; pastille?: string; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: on }}
      accessibilityLabel={`${label}${nombre ? `, ${nombre}` : ''}`}
      onPress={onPress}
      style={(e) => {
        const survol = (e as { hovered?: boolean }).hovered;
        return { flexDirection: 'row', alignItems: 'center', gap: 9, paddingHorizontal: 10, paddingVertical: 7, borderRadius: 9, backgroundColor: on ? alpha(C.accent, 0.16) : e.pressed || survol ? alpha(C.ink, 0.05) : 'transparent' };
      }}>
      {pastille ? <View style={{ width: 10, height: 10, borderRadius: 5, marginHorizontal: 3, backgroundColor: pastille }} /> : icone ? <Icone nom={icone} color={on ? C.accent : C.muted} size={16} /> : null}
      <View style={{ flex: 1, minWidth: 0 }}>
        <Text numberOfLines={1} style={{ color: C.ink, fontFamily: on ? F.texteF : F.texteM, fontSize: 15 }}>
          {label}
        </Text>
        {sous ? (
          <Text numberOfLines={1} style={{ color: C.muted, fontFamily: F.texte, fontSize: 12 }}>
            {sous}
          </Text>
        ) : null}
      </View>
      {nombre ? <Text style={{ color: on ? C.accent : C.muted, fontFamily: F.texteF, fontSize: 12 }}>{nombre}</Text> : null}
    </Pressable>
  );
}

/** Les boîtes partagées que le serveur n'a pas pu lire, et pourquoi (accès refusé, adresse inconnue). */
function BoitesEnErreur({ boites }: { boites: { adresse: string; erreur?: string }[] }) {
  return (
    <View style={{ gap: 4, padding: 10, borderRadius: 10, backgroundColor: alpha(C.agressif, 0.1) }}>
      {boites.map((b) => (
        <Text key={b.adresse} style={{ color: C.agressif, fontFamily: F.texte, fontSize: 13 }}>
          {b.adresse} : {b.erreur}
        </Text>
      ))}
    </View>
  );
}

/** Le cadre d'un volet (liste, lecture) : surface arrondie, comme les panneaux du reste de l'app. */
function Volet({ children, style }: { children: ReactNode; style?: object }) {
  return <View style={[{ backgroundColor: C.surface, borderWidth: 1, borderColor: C.line, borderRadius: 18, overflow: 'hidden', minHeight: 0 }, ombre(), style]}>{children}</View>;
}
