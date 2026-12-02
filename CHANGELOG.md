# Journal des changements

Ce fichier décrit ce qui change dans la plateforme **Me** : l'app (ce dépôt, `me-mobile`) et le serveur (`me-api`).
Les plus récents sont en haut. Chaque ligne dit ce que ça change pour l'utilisateur ; le détail technique est dans les commits.

## 2 décembre 2026

### Signatures

- **HTML** : une signature peut être collée en code HTML (onglet « HTML »), avec un aperçu avant d'enregistrer. Elle part mise en forme avec tes mails ; le texte simple reste en repli. Le serveur retire tout ce qui n'est pas sûr (scripts, formulaires, images hors https).

### Comptes rendus

- **Chercher** : un champ de recherche (titre, notes, décisions, personnes, projets, sans tenir compte des accents) et un filtre par type (Réunion, Appel…).
- **Envoyer par mail** : depuis un compte rendu, un mail prêt avec le résumé (ou les notes), les décisions et ce qui reste à faire ; les participants connus de l'équipe sont déjà destinataires. Tu relis avant d'envoyer.

### Mails

- **Recherche** : plusieurs mots dans n'importe quel ordre, l'adresse de l'expéditeur comprise ; `de:paul`, `objet:devis`, `etiquette:facture`, une phrase entre guillemets, `-mot` pour écarter.
- **Filtres** : Aujourd'hui, 7 jours, 30 jours et Envoyés s'ajoutent aux filtres existants ; Me retient ton choix sur l'appareil.

## 30 novembre 2026

### Temps réel

- **Mails** : un mail qui arrive s'affiche en une dizaine de secondes, sans attendre la prochaine vérification, tant que Me est ouvert.
- **Entre appareils** : ce que tu modifies sur un appareil apparaît tout de suite sur les autres (espace perso et espaces d'équipe), sans rouvrir l'app.
- **Notifications** : une nouvelle notification arrive dans la cloche dès qu'elle est créée.
- Si la connexion temps réel coupe, Me revient à la vérification régulière. Demande le serveur à jour.

## 29 novembre 2026

### Le copilote garde le fil quand tu donnes ton avis

- **Conversation** : un avis, une précision ou un « oui, celui-là » n'est plus traité comme une question isolée. Le copilote le lit à la suite de l'échange, retient ce que tu affirmes comme un fait sûr, et sait quels gestes il venait de te proposer. (Demande le serveur à jour.)

### Une visite détaillée et une aide pour chaque page

- **Visite** : chaque page a maintenant plusieurs points (ce qu'on y voit, ce qu'on y fait), avec « Page 5 sur 10 · point 1 sur 3 », un lien « Page suivante » et « Toutes les actions de cette page ».
- **Bouton « ? »** : en haut de chaque page, il ouvre l'aide de cette page : toutes les actions possibles, rangées par groupe, avec une recherche (« Que veux-tu faire ? »).
- **Pas à pas** : choisir une action ouvre une petite carte qui te guide étape par étape (Retour, Suivant, Terminé), pendant que tu fais le geste sur la page.
- **Question libre** : une zone « Une autre question sur cette page ? » répond avec l'IA, à partir du guide de la page (demande le serveur à jour).
- Depuis l'aide, « Visite de cette page » lance la visite à cette page.

## 28 novembre 2026

### Des rappels qui arrivent vraiment

- **Cloche** : à l'ouverture de l'app, les rappels du jour que le serveur n'avait pas pu créer (il dormait) apparaissent maintenant. Avant, un rappel manqué de plus de 45 minutes était perdu, même dans l'app.
- **Serveur éveillé** : sur Render, le serveur s'appelle lui-même toutes les 10 minutes, pour que les rappels partent à l'heure.
- **« Ça fait N jours »** : si tu n'as pas ouvert Me depuis 2 jours, un rappel le matin (cloche et push, quelle que soit ta formule), puis à 5, 10 et 21 jours. Un réglage « Si je n'ouvre plus Me » dans Mon compte › Notifications le coupe.

## 27 novembre 2026

### Tâches sur la timeline, et un texte à l'échelle

- **Timeline** : la flèche à droite du nom d'un projet déplie ses tâches sous sa ligne, chacune avec sa barre (un losange pour un jalon, vert si faite, rouge si en retard). Toucher une tâche l'ouvre en fenêtre. « Voir les tâches » déplie tous les projets d'un coup.
- **Texte** : les tailles se ramènent à une échelle courte (12, 13, 15, 17, 20, 24, 28, 34…) au lieu de vingt valeurs voisines. Les plus petits libellés (10 et 11) passent à 12 : plus lisibles. Un test garde l'échelle.

## 20 novembre 2026

### Détail en fenêtre, Mouvements plus léger, texte plus régulier

- **Projets** : depuis les cartes, l'Ensemble et À compléter, le projet (ou la tâche) s'ouvre dans une fenêtre, comme sur la Timeline et la Feuille de route. Tu gardes ta place dans la liste.
- **Finances, Mouvements, sur téléphone** : la barre « Durée » disparaît de cet onglet et ne laisse qu'une ligne pour la période (flèches, « Aujourd'hui »). La durée se change en touchant la période. Une barre collée en moins, plus de place pour la liste.
- **Texte** : toutes les tailles sont des pixels entiers (10, 11, 12, 13, 14, 15, 16…), les demi-tailles passent à l'entier du dessus. Le texte devient un peu plus régulier d'un écran à l'autre, jamais plus petit.

## 18 novembre 2026

### Relance : un vrai brouillon, et l'étiquetage en lot

- **Lien du mail** : le mail d'une relance se rouvre à chaque appui, même après l'avoir fermé (le second appui ne faisait rien). Il figure aussi sur l'écran « Relancer ».

- **Relancer** : le message proposé se modifie enfin, avec les mêmes outils que n'importe quel mail — ton contexte, d'autres mails à mélanger, plus court, plus formel, refaire, écouter, dicter, fautes de français, traduire. L'objet se retouche aussi. Pour envoyer, « Répondre dans le fil » quand le mail d'origine est là, sinon « Écrire le mail » : c'est dans la boîte que vivent les pièces jointes, le Cc et la signature.
- **Étiqueter plusieurs mails d'un coup** : coche des mails dans la liste, « Étiqueter », et pose (ou retire) une étiquette sur toute la sélection. Les étiquettes déjà posées montrent sur combien de mails elles le sont.
- **Choisir une étiquette** va plus vite : le champ cherche parmi celles du compte et ne propose « Créer » que si le nom est inconnu ; les étiquettes que tu utilises le plus passent devant.

## 17 novembre 2026

### Mails : choisir la boîte quand on mélange, et un annuaire qui va à l'essentiel

- **Mélanger des mails** : la fenêtre de choix propose maintenant un filtre par boîte, boîtes partagées comprises. Tu pioches dans « ventes@… » sans faire défiler toute ta messagerie.
- **Annuaire** : nouveau filtre « Organisateur expérimenté », qui ne garde que les groupes dont l'organisateur a déjà mené un groupe à terme sur Me.
- **Annuaire** : la recherche et les filtres tiennent sur une ligne. Type, rythme, montant, tri et les deux cases passent dans une fenêtre « Filtres », et seules les étiquettes des filtres posés restent visibles.

### Page d'accueil : les captures des cotisations refaites

Les deux téléphones de la section « Cotisez ensemble » montraient un écran à moitié vide, et les trois cartes du dessous coupaient leurs phrases en plein milieu. Elles sont reprises : écran plein pour les téléphones (le groupe, qui reçoit, qui a cotisé, le bouton pour payer), et un bloc entier et net pour chaque carte (l'annuaire, la caution et les rappels, le récapitulatif avec la commission).

### Le thème ne s'arrête plus aux bords de l'app

Sur ordinateur, les ascenseurs, les champs du navigateur et la sélection de texte suivent maintenant le thème choisi : plus de barres grises claires sur un fond sombre. Le survol d'un mail, d'une ligne ou d'un bouton se voit, le texte est plus net, et la touche Tab laisse un anneau bien visible pour ceux qui naviguent au clavier. Qui demande moins d'animations dans son système n'en reçoit plus.

Sur téléphone, le choix « Mensuel / Annuel » de la page des tarifs ne déborde plus de son cadre.

## 16 novembre 2026

### Finances et mails : des listes plus confortables

- **Dépenses** : les rangées de filtres (budget, catégorie, justificatif) passent dans une fenêtre « Filtres », sur la même ligne que la recherche. Seules les étiquettes des filtres posés restent visibles, chacune retirable d'un toucher, avec le nombre de dépenses et leur total. Sur téléphone, la liste commence presque tout de suite.
- **Mails** : sur ordinateur, le volet de lecture s'ouvre dès 1000 px de large (avant : 1150), donc un portable affiche la liste à gauche et le mail à droite. Le champ de recherche garde une largeur de lecture quand la liste occupe toute la page.

### Projets et mails : des vues plus confortables

- **Timeline** : la colonne des noms s'adapte à l'écran (plus étroite sur téléphone pour laisser voir les barres, plus large sur ordinateur pour ne plus couper les noms). Chaque ligne dit où elle en est (« 2/5 faites », « 3 en retard », « Terminé ») même quand sa barre est hors de l'écran, le trait bleu porte l'étiquette « Auj. », les boutons de regroupement tiennent sur une ligne et un mot rappelle que la frise se fait glisser.
- **Feuille de route** : même colonne adaptative, et le champ de recherche ne s'étire plus sur toute la largeur d'un grand écran.
- **Fautes de français** : le bouton a son icône et reste allumé tant que la liste est ouverte (un second toucher la referme) ; au-delà de six fautes, les suivantes se déplient d'un toucher.

### Mails : corriger le français et mélanger plusieurs mails

- **Corriger le français** (réponse et nouveau mail) : le copilote liste chaque faute avec la règle (orthographe, grammaire, accord, conjugaison, ponctuation, typographie). Tu corriges une faute d'un toucher ou « Tout corriger » ; ce que tu as déjà corrigé à la main disparaît de la liste. Ton texte ne change que ce que la liste annonce.
- **Mélanger des mails** : dans le champ de contexte, « Mélanger des mails » te laisse choisir jusqu'à 5 mails que le copilote lit ensemble pour écrire un nouveau mail ou une réponse (faits, dates et montants croisés ; une contradiction entre mails est signalée « [à vérifier] »). Le contexte écrit devient facultatif.
- **Réponses mieux cadrées** : formule d'appel, réponse à chaque question dans l'ordre, suite concrète, pièce jointe mentionnée.

## 13 novembre 2026

### Finances : le rapport du soir part à 23 h 50

Le rapport des dépenses résume maintenant toute la journée : il part à 23 h 50 par défaut (avant : 21 h). Ton choix d'heure dans Finances › Réglages est conservé, et 23 h 50 y est proposée.

## 12 novembre 2026

### Projets : feuille de route dans l'ordre d'exécution

La feuille de route et l'onglet « Ensemble » classent les projets comme la timeline : le premier à démarrer en haut, ceux sans dates en bas. Sur la feuille de route, les projets sont numérotés, et un toucher sur un projet ou sur une tâche de la liste l'ouvre dans une fenêtre, sans quitter la page.

### Projets : filtres de la feuille de route dans une fenêtre

La feuille de route prend beaucoup moins de place : une seule ligne (recherche, « Filtres », « Plein écran »). Statut, période, état, pilier, membre et projets se choisissent dans la fenêtre « Filtres » ; seules les étiquettes des filtres posés restent visibles, avec « Effacer ». Sur la Timeline et « À compléter », le pilier tient dans un seul bouton.

L'onglet « Ensemble » suit le même format : la rangée de projets passe dans la fenêtre « Filtres » (section « Projet »).

### Projets : timeline et ordre d'exécution

La liste des projets suit maintenant l'ordre d'exécution : le projet qui démarre le plus tôt d'abord, ceux sans dates à la fin. Un nouvel onglet « Timeline » les place sur une frise de mois, une barre du début à la fin de chaque planning avec la part faite, un repère « aujourd'hui », et un toucher ouvre le projet dans une fenêtre, sans quitter la frise.

« Regrouper par » : la timeline se découpe par pilier (le pilier principal du projet, celui qui a le plus de tâches), par trimestre ou par mois de début. Chaque groupe a son en-tête et son nombre de projets ; la numérotation reste celle de l'ordre d'exécution.

### Mails : toute la conversation, et analyse par paquets

Un mail ouvert montre maintenant toute sa conversation : les réponses arrivées depuis (« Réponses depuis ce mail ») et les messages plus anciens, mes propres messages marqués « Toi ». « Tout déplier » ouvre tous les messages d'un coup. Une longue conversation ou un très long mail est analysé par paquets : l'analyse ne coupe plus le texte, et l'écran indique en combien de paquets elle a été lue.

## 11 novembre 2026

### Feuille de route : plein écran et filtres

Dans Projets › « Feuille de route », un bouton « Plein écran » ouvre la feuille de route sur toute la page (Échap pour sortir). Les mêmes filtres que dans un projet s'y ajoutent : recherche, statut (à faire, en retard, critiques, jalons, faites), période, état, pilier et membre, plus un choix des projets à montrer. Les cases, les barres et les trimestres se recalculent avec ce qui reste ; « 2 sur 7 tâches » dit ce que montrent les filtres.

### Piliers configurables

Dans Projets, un bouton « Piliers » : donne un nom à chaque pilier (« Finances », « Clients »…), ajoute-en (jusqu'à 20) ou retire ceux dont tu n'as pas besoin ; un pilier retiré est aussi retiré des actions qui le portaient, après confirmation. Les noms apparaissent partout : dans la tâche, dans les filtres, dans la feuille de route et dans le rapport trimestriel (écran, impression et Excel). Sans rien changer, les dix « Pilier 1 » à « Pilier 10 » restent.


### Abonnement « Projets »

Une nouvelle formule, distincte de Finances : Projets, 3,99 $ par mois (43,89 $ par an), ou comprise dans Pro. Elle ouvre les vues d'ensemble (Ensemble, Feuille de route, À compléter), le rapport trimestriel et les piliers, l'IA des projets, et la lecture à voix haute d'un projet. Les projets de base (tâches, planning, import, créer et ajouter par la voix) restent gratuits. Sans la formule, ces écrans montrent un bandeau qui mène à l'offre. L'écran Abonnement passe à quatre cartes, l'admin peut offrir Projets, et les conditions de vente sont à jour (version du 11 novembre 2026).

### Les projets à la voix

Tu peux parler à Me de tes projets : « Où en sont mes projets ? », « Où en est le projet Site web ? », « Lis-moi le projet Cybersécurité » (retards, prochaines tâches, voie critique, tâches sans responsable), « Qu'est-ce qui est en retard dans mes projets ? », « Qui est responsable dans le projet… ? », « Que reste-t-il à faire dans le projet… ? », « Ouvre le projet… », « Crée un projet Rentrée » et « Ajoute la tâche appeler Paul au projet Site web » (« Annule » le défait). Les réponses viennent de tes vrais projets, sans passer par l'IA. Dans la page d'un projet, un bouton « Écouter » le lit à voix haute.

### Vue d'ensemble des projets et mails aux responsables

Dans Projets, un nouvel affichage « Ensemble » montre les tâches de tous les projets d'un coup, regroupées par projet. Les filtres sont ceux d'un projet (recherche, statut, période, état, pilier, membre) et valent pour tous les projets à la fois ; on peut aussi se limiter à un projet. À l'ouverture, seul ce qui reste à faire est montré. Un panneau « Responsables » dit qui a combien de tâches et combien en retard, avec un bouton « Écrire » : le mail s'ouvre depuis un de tes comptes Gmail ou Outlook connectés, adressé au responsable (son adresse d'équipe, sinon celle trouvée dans tes mails), avec la liste de ses tâches en retard puis à venir. Rien ne part sans ta confirmation.

### IA dans les projets

Un nouvel onglet « IA » dans chaque projet. Les risques sont repérés par l'app seule, même sans Pro : tâches en retard, voie critique, tâche critique sans responsable, fin prévue dépassée. Avec Me Pro : un état du projet par l'assistant (résumé, risques expliqués avec quoi faire, actions de la semaine) ; un plan à partir d'un objectif écrit en une phrase (phases, tâches, durées, liens, responsables de l'équipe), où l'on décoche ce qu'on ne veut pas avant de l'ajouter ; et des questions sur le projet (« Qui est en retard ? »). Rien n'est modifié sans ton accord. Demande le serveur à jour (me-api).

### Planning d'un projet : plein écran et plus de filtres

Le planning s'ouvre en plein écran (bouton « Plein écran » ; Échap pour sortir) : le diagramme occupe toute la page, avec l'échelle et les filtres. Les filtres valent maintenant pour la liste des tâches comme pour le planning : recherche, statut (à faire, en retard, critiques, jalons, faites), et sous « Filtres » la période (7, 30 ou 90 jours), l'état, le pilier et le membre de l'équipe. Une phase reste affichée tant qu'une de ses sous-tâches correspond.

### Planning immersif

Le plein écran du planning est devenu immersif : le diagramme prend toute la largeur, une barre fine en haut montre le titre et le nombre de tâches affichées, et les commandes flottent en bas (échelle, « Aujourd'hui » pour recentrer, « Filtres »). Les filtres actifs apparaissent en étiquettes qu'on retire d'un geste.

### Tâches d'équipe : plusieurs responsables et des suivis

Une tâche peut avoir plusieurs personnes pour la faire (« À faire par ») et d'autres pour la suivre (« Suivi par »). Chaque membre choisi est prévenu dans Me, en push et par email. La puce responsable montre tous les exécutants et le nombre de suivis ; les filtres tiennent compte de tous les exécutants, avec un nouveau filtre « Que je suis » ; le mail d'une tâche part à tous ses exécutants. Une tâche à plusieurs exécutants compte dans le travail de chacun.

### Mail : choisir une personne proposée

Sur écran tactile, la liste des personnes se refermait avant la fin du geste et le choix était perdu. Elle ne se ferme plus qu'un instant après avoir quitté le champ : toucher une proposition fonctionne.

### Import du plan : risques et colonnes de suivi

- La colonne « Risques » d'un plan Excel crée un risque au registre pour chaque action (niveau moyen, à ajuster), lié à son projet. Réimporter le fichier ne recrée pas ceux qui existent déjà.
- Les colonnes jusque-là ignorées (résultats spécifiques, mécanismes de suivi, metrics, ramp up, objectifs attendus, justification de la priorité) sont gardées dans la note de l'action, avec leur titre.
- « NA (non applicable) » n'est plus importé comme du texte.

### Registre des risques et décisions de l'Exco

- Dans Projets, « Risques » tient le registre : probabilité × impact (niveau élevé, moyen ou faible), réponse prévue, responsable, projet concerné, état (ouvert, réduit, clos).
- « Décisions Exco » est le journal : ce qui reste à décider, ce qui a été décidé (date et phrase retenue). Les actions « À valider » s'y inscrivent d'un geste ; une décision prise ou refusée les retire de « À valider ».
- Le rapport trimestriel ajoute les risques élevés ouverts et les décisions du trimestre.

### Piliers, indicateurs et critères de succès

- Chaque action peut citer un ou plusieurs piliers du groupe (1 à 10), un indicateur et un critère de succès (fenêtre « Modifier la tâche »).
- Dans Projets, une ligne de piliers filtre la feuille de route et « À compléter » sur un seul pilier.
- Le rapport trimestriel ajoute une ligne par pilier (faites, en retard), en page, en PDF et en Excel.
- L'import Excel lit les colonnes « Pilier », « Indicateurs » et « Critères de succès » au lieu de les mettre dans la note.

### Rapport trimestriel pour l'Exco

- Dans Projets, « Rapport trimestriel » prépare le rapport du trimestre choisi : réalisé, retards, décisions attendues, budget, points de vigilance, et ce qui vient au trimestre suivant.
- « Imprimer / PDF » ouvre une page propre à enregistrer en PDF ; « Excel (CSV) » télécharge les mêmes chiffres. Sur téléphone, le résumé part à la feuille de partage.
- Les décisions attendues sont les actions « À valider » ; une décision d'un trimestre passé reste à l'ordre du jour tant qu'elle n'est pas prise.

### Actions à compléter

- Dans Projets, l'onglet « À compléter » liste les actions à faire qui n'ont pas de responsable, de budget ou de date, les plus incomplètes d'abord.
- Des filtres isolent un manque (« Sans budget »…) ; toucher une action ouvre directement sa fiche pour la compléter.

### États des tâches

- Une tâche peut être « Proposé », « À valider », « Pipeline » ou « Bloqué », en plus de à faire et fait (fenêtre « Modifier la tâche »). Le nom de l'état apparaît sur la tâche.
- Dans la feuille de route, le travail pas encore confirmé (proposé, à valider, pipeline) s'affiche en pâle dans les barres, pour ne pas le confondre avec la charge réelle.
- L'import Excel reconnaît ces états dans la colonne « Statut » au lieu de les mettre dans la note.

### Budget des projets

- Chaque tâche a un budget prévu et un montant engagé (dans la fenêtre « Modifier la tâche »).
- Le projet affiche son total (« engagé sur prévu », en rouge si dépassé) ; l'écran Projets donne le total de tous les projets.
- La feuille de route ajoute une ligne « Budget prévu » par trimestre, et chaque tâche y montre son montant.
- L'import Excel lit les colonnes Budget, Coût, Engagé, et calcule coût unitaire × quantité quand le total manque. « À définir » et les textes libres restent dans la note.

### Feuille de route des projets

- Dans Projets, l'onglet « Feuille de route » met tous les projets côte à côte : une ligne par projet, une colonne par trimestre, avec les tâches restantes en barres.
- Un trimestre très chargé est signalé, les retards sont en rouge, et le trimestre en cours est repéré.
- Toucher une case (ou un trimestre) liste les tâches concernées ; toucher un projet l'ouvre.

### Importer un plan d'action d'entreprise

- L'import Excel lit les plans d'action par trimestre : « T4 2026 », « T1 2027 (fév. – mars) », « S2 2027 », « juin 2027 » ou « 2028 » deviennent des dates de début et de fin.
- Il reconnaît les titres en deux langues (« Tâches. Actions / Task, Actions »), la colonne « Partie » (un projet par partie), les priorités P1 à P3, et il ouvre d'abord la bonne feuille d'un gros classeur.
- Quand les actions sont décrites en longs paragraphes, la colonne courte voisine donne le nom des tâches et le paragraphe passe dans la note, avec les risques, le budget, les indicateurs et les critères de succès.
- « À définir » n'est plus pris pour un responsable ; un état comme « Pipeline » ou « Proposé – à valider » est gardé dans la note, et « à valider » ne coche plus la tâche.

### Réunions jusqu'à 4 heures

- L'enregistrement d'une réunion va jusqu'à 4 heures au lieu de 1 h 30. Il est transcrit au fur et à mesure, par parties de 20 minutes : si une partie échoue, les autres sont gardées et tu peux réessayer, ou faire le compte rendu avec ce qui est transcrit.
- Le compte rendu d'une très longue réunion lit toute la transcription, pas seulement la fin.

## 10 novembre 2026

### Un design plus net

- Abonnement : ton offre en tête, un choix Mensuel / Annuel plus clair avec son mois offert, et ce que l'année fait gagner (« au lieu de … »). Pro est conseillé ; sur téléphone, Gratuit tient en quelques lignes.
- Page d'accueil : Pro 1, 2 et 3 réunis dans une seule carte, une ligne par palier avec ses heures à l'échelle ; le même choix Mensuel / Annuel.
- Aujourd'hui : sur téléphone, les boutons passent sur la ligne de la date et le bonjour tient sur une ligne ; une barre de progression par rubrique ; les compteurs en double sous la liste laissent place aux seuls mails non lus.
- Toute l'app : les petits titres de section ne sont plus en majuscules espacées, plus lisibles.

### Nouveaux prix

- Finances passe à 3,99 $ par mois (43,89 $ par an), Pro à 6,99 $ (76,89 $), et les heures de réunion à + 2,99 $, + 6,99 $ ou + 12,99 $ (Pro 1, 2 et 3 : 9,98 $, 13,98 $ et 19,98 $ par mois). Une période déjà payée garde son prix ; le nouveau s'applique au paiement suivant. Conditions de vente du 10 novembre 2026.

## 9 novembre 2026

### Mise à jour du site

- Un onglet resté ouvert pendant une mise en ligne ne bloque plus sur « Loading module … failed » : l'app se recharge d'elle-même une fois pour prendre la nouvelle version (sinon, un écran « Une nouvelle version de Me est en ligne » avec Recharger).

### Réunions : plus d'heures

- Pro 1, 2 et 3 passent à 5, 20 et 40 heures de réunion par mois (au lieu de 3, 10 et 25), au même prix. Conditions de vente mises à jour.

### Chargements

- Les vues qui attendaient sans rien montrer ont maintenant leur squelette : les offres d'abonnement, la page Versements, l'activation du compte, les SMS du compte, les numéros autorisés, et le calendrier à l'ouverture de l'app.

### Modèle d'IA

- Un modèle refusé par OpenAI (retiré, ou qui n'est pas un modèle de chat) est laissé de côté quelques heures : l'IA répond avec le suivant, sans réessayer à chaque demande. Configuration le signale, et ne propose plus que des modèles de chat, les conseillés d'abord.

### Taille de l'affichage

- Le réglage « Taille du texte » devient « Taille de l'affichage » : les icônes, les avatars, les boutons, les champs, les cases à cocher, les pastilles et les cartes grandissent ou rapetissent avec le texte (un peu moins que lui, pour garder la largeur utile). La barre d'onglets et le rail du bouton + gardent leur taille.

### Téléphone : période des finances et accès directs

- Finances : sous les onglets, la durée se change d'un geste (Jour, Semaine, Mois, Trim., Année), puis la période avec ses flèches ; « Aujourd'hui » apparaît dès qu'on s'en éloigne. Toucher la période ouvre un choix précis : les jours de la semaine, les dernières semaines, les mois, les trimestres ou les années.
- Les accès directs (calendrier, projets, bilan, comptes rendus, habitudes) sont maintenant à droite, à la verticale, au-dessus du micro et du bouton +. Ils se replient d'un geste pour libérer le bord de l'écran.

### Calendrier

- Sur ordinateur, Mois, Semaine et Jour se rangent à droite des flèches : une seule ligne. La vue est gardée dans l'adresse.
- Un vrai bouton « Aujourd'hui » à côté de la période (sur téléphone, seulement quand on s'en éloigne) ; le jour s'écrit court sur téléphone.
- Filtres : « Tout » en premier, puis ce qui a lieu sur la période, le reste plus discret. Toucher un filtre depuis « Tout » n'affiche que lui ; on en ajoute d'autres ensuite.
- Vue Jour : une bande des sept jours de la semaine, avec un point par genre, pour passer d'un jour à l'autre.
- Vue Semaine sur téléphone : le bouton « Détail » devient un simple chevron.

### Activation des comptes

- Mon compte › Profil : une carte « Activation » montre où en est le compte (email confirmé, photo, numéro mobile money vérifié, pièce d'identité) et ouvre l'étape suivante. Le statut (non vérifié, en vérification, approuvé, refusé avec son motif) se lit d'un coup d'œil.
- Faire approuver son compte : étapes nommées (Numéro, Informations, Pièce), champs regroupés (toi, un proche à joindre), grande zone pour la photo de la pièce, écran « Demande envoyée », et un refus montre son motif avant de refaire la demande.
- Équipe : la fenêtre « Vérifier un compte » met la pièce en grand à côté du dossier, et refuser propose les motifs courants (photo illisible, pièce expirée, nom différent, informations incomplètes).

### Première connexion et visite guidée

- Accueil en deux temps : bienvenue (ta journée, ton argent, tes cotisations), puis « Que veux-tu voir ? » avec des sélections toutes faites (Conseillé, L'essentiel, Mon argent, Mon travail, Tout) et des cartes à cocher, chacune avec une ligne qui dit à quoi sert la page.
- « C'est parti » lance la visite guidée : chaque page affichée s'ouvre avec une carte qui dit à quoi elle sert (Retour, Suivant, Passer). Elle se relance depuis Mon compte › Préférences.

### Rapport du soir par SMS

- Le SMS reprend l'email : bonjour, total et habitude, conseils, où est parti l'argent, budgets et lien. Un SMS long (3 à 5 SMS facturés), sans emoji.

### Versements (équipe Me)

- Un versement refusé dit pourquoi (solde, numéro, identifiants), sur la carte et dans la fenêtre « Verser ». Solde FlexPaie trop bas : le bouton se bloque et dit combien il manque et quoi faire.
- Le solde FlexPaie s'affiche avec sa devise, même à zéro. La page n'a plus de barre de titre en double.

### Finances et cotisations

- Aperçu plus court : « Où en sont mes budgets » reste dans l'onglet Budgets.
- Fiche d'un groupe : plus de deuxième carte « Il manque N cotisations » quand la carte du tour le dit déjà. « À payer » dit dans combien de groupes.

### Admin › Utilisateurs › Cotisations

- Onglet rangé par ce qu'on y fait : en tête, trois chiffres (à verser, comptes à vérifier, groupes signalés) qui mènent où on les traite ; puis « À traiter », « Approuvés » (cherchables) et « Réglages » (règles des groupes ou limites des montants, un formulaire à la fois).
- Chaque compte montre son contact et la date de sa demande, les plus anciennes d'abord : deux comptes au même nom ne se confondent plus.

### Changer de bénéficiaire

- Raison précise : l'initiateur (ou un adjoint) peut changer le bénéficiaire et son numéro tant que tout n'est pas versé. Ce qui est déjà versé reste à l'ancien ; les membres et l'équipe de Me sont prévenus.

### Qui peut entrer dans un groupe

- Créer un groupe : au moins Finances. Rejoindre par une invitation : un compte suffit, sans abonnement. Rejoindre l'annuaire : compte approuvé et au moins Finances.

### Versements (équipe Me)

- Nouvelle page Versements, à part : à verser (cagnottes complètes et tranches demandées), tranches possibles, cautions à rendre, solde du compte FlexPaie de versement, argent détenu et commission, historique de chaque sortie (versé, en cours, échoué) avec revérification. Recherche, et lien depuis la barre latérale, l'onglet Plus et Utilisateurs.
- Les versements automatiques passent par FlexPaie Payout (authentification, envoi, vérification, solde) : solde insuffisant ou numéro non pris en charge sont dits clairement.

### Versement en tranches

- Le bénéficiaire peut recevoir l'argent au fur et à mesure qu'il arrive (par exemple 300 $, puis 600 $, puis 250 $, puis le reste), sans attendre la cagnotte complète. L'initiateur demande une tranche de ce qui est disponible ; l'équipe de Me choisit le montant au moment de verser. Le tour suivant s'ouvre quand tout est versé.

### Groupes de cotisation (suite)

- L'initiateur voit toujours où en est le versement : ce qui manque, puis « Demander le versement » quand la cagnotte est complète. En tête de « Mes groupes » : les cagnottes complètes à demander. Une raison précise peut être clôturée avant sa date.
- Limites par cas (admin) : par sorte de groupe, cotisation minimum et maximum par rythme et par devise, membres, durée ; par niveau de compte (non approuvé, approuvé, Pro), groupes en cours et cotisation maximum. Le formulaire de création montre les bornes.
- Jour fixe de paiement (le N du mois ou un jour de la semaine) et heure limite, dans les règles du groupe.
- Adjoints (deux au plus), échange de tours à venir, et place cédée à une autre personne par un lien, avec l'accord de tous.

### Finances : écrans

- Deux colonnes dès la tablette sur l'aperçu et les budgets ; le rapport de la période à côté de la liste des dépenses sur grand écran.
- L'onglet choisi reste visible quand les onglets défilent sur téléphone. Textes raccourcis.

### Finances

- L'onglet, la période, la date, l'affichage des opérations et le groupe ouvert sont gardés dans l'adresse : recharger la page ou partager le lien retombe sur la même vue.

### Groupes de cotisation

- Règles de la plateforme (admin), séparées pour les groupes sur invitation et ceux de l'annuaire : commission, qui lance les demandes de paiement, caution obligatoire, espèces, compte approuvé, pénalité maximale, retards permis. Les règles des groupes restent dans ce cadre.
- Commission par défaut : 5 % sur invitation, 10 % dans l'annuaire, pour les nouveaux groupes (les groupes existants gardent la leur). Les demandes de paiement sont lancées par l'initiateur ; le membre les valide sur son téléphone.
- Conditions des cotisations mises à jour (commission, demandes, espèces, pénalités, ordre des tours).
- En tête de chaque groupe : la cotisation en grand, qui reçoit ce tour (ou le bénéficiaire de la collecte), l'initiateur, la cagnotte et la commission de Me (taux et montant).
- Cagnotte complète : l'initiateur demande à Me de verser au bénéficiaire, et peut relancer après un jour. L'équipe est prévenue et voit les versements demandés en tête ; elle valide toujours le versement.
- L'initiateur déclenche la demande de paiement sur le téléphone d'un membre (cotisation, pénalité comprise, ou caution), ou de tous ceux qui doivent payer en une fois. Le membre la valide avec son code mobile money.

## 8 novembre 2026

### Groupes de cotisation

- Règles du groupe, choisies à la création et modifiables avant le démarrage : pénalité de retard (avec jours de grâce, versée au bénéficiaire), ordre des tours (tirage, arrivée ou choisi), exclusion après plusieurs retards, conditions d'entrée (d'office, compte approuvé, retards permis ailleurs). Les membres voient les règles et sont prévenus d'un changement.
- Paiements en espèces (groupes sur invitation) : l'organisateur note une cotisation reçue en main propre ; le membre est prévenu. Me ne verse que la part payée par mobile, sans commission sur les espèces.
- Invitations envoyées : la liste des numéros invités (masqués), la date, le canal, et qui a rejoint.

### Thème

- Le thème choisi dans Mon compte reste sur l'appareil et s'applique partout, aussi dans l'espace d'une équipe. Tout l'écran se redessine au changement.
- Admin : un message dit quand l'appareil garde son propre thème, avec un bouton pour suivre le thème par défaut.

### Envoi de fichiers

- Sur le web, une photo est redessinée en JPEG et réduite avant l'envoi : plus de refus pour une photo trop lourde ou en HEIC.
- Un envoi qui échoue dit pourquoi (clé Cloudinary refusée, limite atteinte, format illisible…).
- Admin : « Tester l'envoi » dans la configuration vérifie tout le chemin d'un fichier.

### Rapport des dépenses

- Chaque soir à 21 h, les abonnés Finances et Pro reçoivent leurs dépenses du jour et trois conseils au plus : notification, push et email, et SMS pour Pro. L'heure se change, et le rapport se coupe, dans Finances › Réglages.
- Le rapport de la semaine, du mois, du trimestre ou de l'année peut aussi être envoyé, le soir du dernier jour de la période.
- Finances montre le rapport de la période affichée, du jour à l'année.
- Un reste se reporte aussi sur le trimestre ou l'année qui suit.

### SMS

- Des SMS plus clairs : phrases entières, montants et noms de groupe, sans emoji pour tenir en 160 caractères, et jamais de lien coupé.

### Pièces jointes

- Un CSV ou un Excel joint à un mail s'affiche en tableau, sans le télécharger.
- « Analyser » (Pro) lit une photo, un PDF, un tableur ou un texte : ce que c'est, l'essentiel, l'échéance, et un tableau à copier.
- Une facture analysée s'ajoute en dépense en un geste ; le formulaire s'ouvre rempli, rien n'est ajouté sans toi.

## 7 novembre 2026

### Thème

- Les couleurs des états (paiements, conseils, pièces jointes) suivent le thème choisi, au lieu de rester sur Nuit.
- Dans le navigateur, le fond de la page, la barre du navigateur et l'écran de démarrage prennent la couleur du thème.

## 6 novembre 2026

### Annuaire

- Chaque groupe a sa page à partager (WhatsApp, lien), lisible sans compte.
- Tri (récents, moins chers, bientôt complets) et groupes pas encore démarrés.
- Ce que l'organisateur a déjà mené sur Me : groupes terminés, versements à temps, ancienneté.
- Alertes : Me prévient quand un nouveau groupe correspond à ta recherche.
- Signaler un groupe ; l'équipe peut le retirer de l'annuaire.

### Offres annuelles

- Un mois offert au lieu de deux : Finances 32,89 $ par an, Pro 54,89 $ par an. Les périodes déjà payées ne changent pas.

### Annuaire public et limites

- L'annuaire des cotisations est visible sans compte, avec une inscription pour rejoindre.
- Filtres de l'annuaire : type, rythme et montant, avec des cartes plus lisibles.
- Menu public réduit à Cotisations, Fonctionnalités, Tarifs et Annuaire ; le reste passe dans le pied de page.
- Toutes les vues sans compte partagent un conteneur de 10/12 de l'écran. Annuaire public refait.
- Page d'accueil : quand Eve parle, un lecteur reste visible avec les ondes et un bouton pour l'arrêter.
- Chargements harmonisés : la forme de la page pendant la lecture, et un seul indicateur pour les attentes courtes.
- Commande vocale : ouvrir les cotisations et l'annuaire, savoir qui reçoit et combien payer, préparer un paiement ou un groupe à confirmer à l'écran.
- Page d'accueil : de vrais écrans de l'app à la place des illustrations des cotisations.
- Annuaire : l'organisateur, ce que tu reçois et la durée sur chaque carte ; plus de groupes visibles dès l'ouverture.
- Cotisations : le total à payer en tête, des cartes par groupe, un groupe en deux colonnes sur ordinateur et une création en trois étapes.
- Formulaire d'éligibilité en trois étapes : numéro, informations, pièce d'identité.
- L'admin fixe le montant maximum d'une cotisation et le nombre de membres par groupe.
- Vue des utilisateurs plus claire : photo, rôle, éligibilité et fiche par onglets.

### Rôle commercial

- Trois rôles : utilisateur, commercial et admin.
- L'admin coche les modules de chaque commercial : comptes, offres, vérifications, versements.
- Un commercial ne valide jamais pour lui-même, et son nom reste noté.

### Groupes plus vivants

- Les options de Finances demandent une photo de profil, visible dans les groupes.
- Rappels obligatoires pour chaque groupe : l'initiateur choisit les jours, le mail et le SMS.
- Illustrations dans les cotisations, et page d'accueil mise à jour.

### Prix et accès

- Finances passe à 2,99 $ par mois, ou 29,99 $ par an. Une période déjà payée ne change pas.
- Créer ou rejoindre un groupe de cotisation demande au moins Finances.
- Les collectes sont remplacées par les groupes : les anciennes restent lisibles.

### Deux types de cotisation

- Chacun son tour, ou une raison précise avec un bénéficiaire qui reçoit à la date de fin.
- Annuaire réservé aux comptes approuvés, avec numéro confirmé et pièce d'identité.
- Groupes privés sur invitation, sous la responsabilité de l'initiateur, avec caution au choix.

### Cotisations plus simples

- Chaque écran montre ce qui se passe et la seule action utile.
- Une seule liste pour l'ordre de réception et les paiements.
- Moins de boutons : les gestes sur un membre s'ouvrent en touchant son nom.

### Tontines

- Crée un groupe ou demande à en rejoindre un depuis l'annuaire.
- Chaque jour, semaine ou mois, tous cotisent et un membre reçoit la cagnotte, jusqu'à ce que tous l'aient reçue.
- Caution à l'entrée, ordre tiré au sort, 5 % de commission retenus sur la cagnotte.
- Les avis partent par mail et SMS, une seule fois, selon la configuration du système.

### Cotisations de groupe

- Un nouvel onglet dans Finances : collecte unique, par semaine ou par mois.
- Ajoute un nom et un numéro, puis envoie la demande par WhatsApp ou SMS.
- Suis qui a payé à chaque période, et note les paiements reçus en main propre.

### Rappels plus précis

Un rappel dit la date en toutes lettres, l'heure, le sujet ou le projet, la priorité et ta note. La mission du matin nomme tes actions, et le rappel ouvre le bon écran.

## 5 novembre 2026

### Tes données mieux protégées

- Tes reçus et factures s'ouvrent par des liens temporaires, réservés à ton compte.
- Les données de mails gardées sur le serveur sont chiffrées.
- Les images d'un mail s'affichent à ta demande, et restent affichées pour cet expéditeur.

### Volet des boîtes

- Le nom et le domaine ne sont plus coupés, et chaque boîte montre ses non lus.
- Les boîtes partagées sont rangées sous leur compte, et le pliage reste en mémoire.
- Cinq étiquettes d'abord, les autres à la demande.

### Corrections des mails

- La recherche trouve « Démo » en tapant « Demo ».
- Un mail seul archivé quitte l'analyse, et « Déplacer » propose les Archives sur Gmail.
- Connecter un compte se fait dans le même onglet, sans onglet de retour.
- Une tâche envoyée vers un compte ne reste plus en double dans Me.

### Comptes Google : la synchronisation ne se bloque plus

Me peut lire la liste de tes agendas, et un accès refusé à l'agenda ou aux tâches n'empêche plus tes mails d'arriver.

### Moins d'autorisations Google

Me demande une seule autorisation Gmail au lieu de trois. La page de confidentialité dit précisément ce que Me lit, envoie à l'IA et garde.

### Qui écrit, et faut-il répondre

L'analyse dit qui écrit, si tu es destinataire ou en copie, et pourquoi répondre ou non. Tu choisis : analyse seule ou avec les réponses prêtes.

### Justificatifs bien visibles

Chaque dépense montre sa pièce jointe, à ouvrir d'un geste. Un filtre retrouve celles qui en ont, et le champ passe en haut du formulaire.

### Répondre à un mail qui a bougé

Si un nouveau message arrive dans la boucle pendant que tu réponds, ta réponse part quand même.

### Nouveau mail avec le copilote

Donne ton contexte : le copilote écrit le mail et son objet. Ajuste-le ou fais-le vérifier avant l'envoi.

### Pied de page sur Contact

La page Contact a maintenant le même pied de page que l'accueil.

### Mails de Teams plus lisibles

Les messages non lus d'abord, un bouton pour ouvrir Teams, sans la publicité.

### Adresses complétées

En écrivant un mail ou en ajoutant quelqu'un à une boucle, tape un nom ou une adresse : Me propose les personnes de tes mails.

### Plus de page noire

Si Me ne peut pas s'afficher, un message le dit et propose de recharger. L'écran de démarrage reste affiché tant que l'app charge, aussi sur ordinateur.

### Une page Contact plus claire

La barre du haut de l'accueil, le numéro bien en vue, un formulaire plus simple.

## 4 novembre 2026

### Reconnecter un compte

Quand un compte a perdu son autorisation, un bouton « Reconnecter » apparaît sur sa ligne.

### Aperçu des pièces jointes

Photos, PDF et textes s'affichent directement dans Me, sans quitter le mail. Tout le reste se télécharge.

### Notification de nouveau mail

App fermée, une notification te prévient d'un nouveau mail, sans les mails automatiques. À couper dans Mon compte, Notifications.

### Tes mails arrivent tout seuls

App ouverte, les nouveaux mails s'affichent en une minute environ.

### Signatures

Écris plusieurs signatures par compte, ou reprends la tienne de Gmail ou d'Outlook. Choisis-la à chaque envoi.

### Réponses Outlook

Les réponses gardent leurs retours à la ligne.

### Un écran du copilote plus léger

Avec Pro, les cartes de présentation laissent la place au plan, aux mails et à la conversation.

### Une vraie conversation avec le copilote

Il garde le fil de vos échanges, tu peux dicter, et chaque réponse propose d'un toucher une tâche, une relance ou un mail.

### Un plan qui suit ta journée

Donne ton contexte avant de planifier. Le plan barre ce qui est fait et signale ce qui a changé, sans refaire appel à l'IA.

### Un copilote plus fiable

Les questions écrites voient tes mails et de meilleures données. Le plan du jour tient compte des mails non lus et reste disponible jusqu'au soir, sur cet appareil.

### Voir le détail depuis Ce qui t'attend

Toucher une tâche ou une relance ouvre son détail. Seul le rond la valide.

### Ajouter quelqu'un à la boucle

En répondant à un mail, ajoute une personne en destinataire ou en copie, par son nom ou son adresse.

## 3 novembre 2026

### Répondre avec ton contexte

Après une analyse, « Répondre » ouvre la réponse et un champ pour donner ton contexte : le copilote rédige d'après toute la boucle et ce que tu lui dis. Le résumé de la boucle reste à portée.

### Pièces jointes

Ouvrir une pièce jointe depuis le mail ou son fil. Joindre des fichiers à une réponse, à une réponse proposée par l'analyse ou à un nouveau mail : 10 fichiers et 20 Mo par mail.

### Étiquettes proposées

- « Étiqueter » propose des étiquettes d'après le contenu du mail et celles déjà utilisées. On garde ce qu'on veut, et rien n'est posé avant « Valider ».

### Répondre à tous ou à une personne

- Une réponse garde toutes les personnes du mail : expéditeur, destinataires et copie.
- « Tous » ou « Une personne » au moment de répondre ; on peut aussi retirer quelqu'un. La confirmation nomme ceux qui recevront la réponse.

### Mains libres

- L'app dit les mails importants un par un, le plus urgent d'abord ; on répond à la voix : « réponds », « suivant », « archive », « stop ». Tout existe aussi en boutons.
- Une réponse est relue à voix haute et ne part qu'après un accord clair. Un silence met en pause.
- Dans la commande vocale, le micro se rouvre après une réponse pour enchaîner les demandes.

### Analyse plus simple, priorités dans la boîte

- Un seul écran pour choisir quoi analyser : Non lus, Une personne, Un dossier ; le reste sous « Affiner ».
- Cartes plus simples : « Envoyer », « Modifier », « Lire ». Sur téléphone, « Une par une » enchaîne les réponses. « Sélectionner » garde l'envoi groupé.
- « Plus court », « Plus formel », « Décliner » et « Refaire » ajustent une réponse. Un rendez-vous s'ajoute à l'agenda et un montant aux dépenses.
- « Urgent » et « Réponse prête » apparaissent sur les mails non lus déjà analysés, avec un filtre. « Répondre » reprend alors la réponse prête.
- Les réponses proposées sont écrites dans la langue du mail reçu.

### Traduction, lecteur et dictée

- Dans un fil, chaque ancien message a sa signature à part, et le copilote ne lit que le message.
- Mails, réponses, analyses et résumés de fil se traduisent en français, anglais ou portugais.
- Le lecteur montre la phrase en cours et l'avancement, permet de passer une phrase et de changer la vitesse. Un mail en anglais ou en portugais est lu par une voix de cette langue.
- La reconnaissance vocale attend la fin de la phrase ; « Corriger » et « Redire » rattrapent une erreur. On peut dicter une réponse ou un mail en français, anglais ou portugais.

### Faire vérifier une réponse, écouter un mail

- « Vérifier la réponse » : le copilote relit le brouillon avec le mail et sa conversation, signale ce qui manque ou pose problème et propose une version corrigée.
- « Écouter le mail » et « Écouter la réponse » depuis l'analyse et l'écran de réponse ; « Écouter » n'est plus caché sur téléphone.

### Analyse des mails : relire et trier sans rien perdre

- Chaque mail analysé s'ouvre depuis sa carte ; sur ordinateur, la liste à gauche, le mail et sa réponse à droite.
- Fermer l'analyse ne perd plus rien : « Reprendre » retrouve les réponses modifiées et les coches.
- « Sans action » permet de marquer comme lu ou d'archiver, mail par mail, par expéditeur ou tout d'un coup.
- Un mail traité (réponse envoyée, tâche créée) est marqué comme lu et ne revient plus à l'analyse suivante.
- L'avancement s'affiche dès le premier instant.

### Mails mis en forme et commande de lecture

- Les mails Outlook et Gmail s'affichent avec leurs tableaux, leurs images et leurs listes ; la signature apparaît à part, plus discrète.
- La lecture à voix haute d'un mail saute la signature et le message cité.
- Quand l'app lit à voix haute, une barre avec les ondes reste visible sur tous les écrans : pause, reprise, arrêt.

### Eve sans service extérieur
- **Eve lit directement sur l'appareil**, avec la meilleure voix française féminine installée, sans compte ni coût. L'enregistrement d'Eve reste à écouter sur la page d'accueil. ElevenLabs est retiré.

### Eve, la voix de Me
- **Eve lit par défaut** les réponses, les mails et les comptes rendus. Si elle ne répond pas, la voix du téléphone prend le relais. Le choix reste dans Compte > Assistant.
- **Zone de test sur la page d'accueil** : un extrait à écouter, et une phrase à lui faire dire.

### Comptes rendus plus simples
- **Écrire d'abord** : un titre et des notes. Le type, la date, les participants, les rattachements et les catégories sont rangés dans « Détails ». Le reste apparaît quand il y a quelque chose à montrer.
- **Suggestions** : en écrivant, Me repère les tâches, relances, décisions, ce qui est réglé, les projets et personnes cités. Un geste pour ajouter, un pour écarter. « Demander au copilote » va plus loin.
- **Écouter** : le compte rendu se lit à haute voix avec la voix choisie, sans puces ni cases.

### Mails et tâches : plus de renvoi vers Agendas & outils
- **Pendant la lecture des mails**, l'écran affiche leur place au lieu d'un gros bouton Agendas & outils, qui se trouvait là où le mail allait arriver. Si le serveur ne répond pas, on le dit, avec « Réessayer ».
- **Les liens vers Agendas & outils ne glissent plus sous le doigt** : hors de la liste des dossiers, et la carte Premiers pas passe au-dessus des tâches.

### Page Contact
- **Le formulaire a sa propre page**, à l'adresse `/contact`, ouverte depuis le menu, le pied de page et les écrans de connexion. Il n'est plus au bas de la page d'accueil.

### Images de la page d'accueil
- **Captures refaites** avec le design actuel : barre du bas, boutons flottants, ombres. L'image de partage suit. Un workflow les refait quand le design change.

### Connexion et page d'accueil
- **Contact dans le menu** de la page d'accueil, et un lien Contact sur les écrans de connexion.
- **Écrans de connexion revus** : le formulaire en avant, et sur grand écran un volet avec l'app.
- **Ombres** sur ce qui est mis en avant : bouton principal, offre conseillée, carte du jour, total des finances.

### Connexion et inscription par téléphone (app et serveur)
- **Choix Email ou Téléphone** à la connexion et à l'inscription, comme pour le mot de passe oublié.
- **Compte sans email** : on peut s'inscrire avec son seul numéro, confirmé par SMS. L'email s'ajoute plus tard dans Compte, pour les mails et les invitations d'équipe.

### Mot de passe oublié
- **Choix Email ou Téléphone** avant de saisir. Un numéro déjà tapé à la connexion est repris tout seul.

### Numéros autorisés (app et serveur)
- **RD Congo seulement pour l'instant** : l'indicatif +243 est fixe à la saisie, et le serveur refuse les autres numéros pour les codes SMS et le paiement.
- **L'admin ouvre le reste**, dans Configuration : un pays entier ou un seul numéro, et il peut refermer. Les pays ouverts apparaissent alors dans la liste des indicatifs.

### Numéros de téléphone (app et serveur)
- **Indicatif du pays** devant chaque numéro : inscription, connexion, mot de passe oublié, alertes SMS, paiement et contact. RD Congo par défaut, liste complète avec recherche. Coller un numéro en +33… choisit le pays tout seul.

### Pages légales
- **Mêmes tailles que le reste de l'app** : texte, titres, largeur et marges, sur les conditions, la confidentialité, les mentions légales et l'à-propos. Sur téléphone, elles suivent aussi la taille de texte choisie dans Compte > Apparence.

### Connexion et mots de passe (app et serveur)
- **Connexion par téléphone** : un numéro vérifié sert d'identifiant, avec le mot de passe, à la connexion comme pour le mot de passe oublié. Un numéro ne peut être lié qu'à un seul compte.
- **Mots de passe plus sûrs** : les mots courants, les suites, le nom, l'adresse et le numéro sont refusés. Pas de symbole imposé : une phrase longue vaut mieux qu'un mot court compliqué. Les mots de passe déjà choisis restent valables.
- **Plus simple à utiliser** : bouton « Voir » partout, « Mot de passe oublié ? » dans Compte, alerte par email et SMS quand le mot de passe change.

### Contact (app et serveur)
- **Formulaire de contact** sur la page d'accueil : nom, email, téléphone facultatif et message, envoyés par email.
- **Numéro de téléphone** dans le pied de page et les mentions légales.

### Inscription au choix (app et serveur)
- **Confirmer son compte par email ou par SMS** à la création du compte, avec un code à 6 chiffres. L'admin peut couper le SMS dans Configuration.
- Sans adresse confirmée, aucun email ne part ; un lien reste demandable dans Mon compte.

### Mot de passe oublié par SMS (app et serveur)
- **Le lien part aussi par SMS** au numéro vérifié du compte, en plus de l'email.

### Écran de démarrage (app)
- **Un écran de démarrage sur les vues mobiles** : le logo s'affiche dès l'ouverture, avant le chargement de l'app.

### Menu, raccourcis et voix (app)
- **Le rail au-dessus de la barre du bas** réunit le micro, Calendrier, Projets, Bilan, Comptes rendus, Habitudes et le bouton +. Le côté droit des listes reste dégagé.
- **Ombres plus douces et plus marquées** sur les cartes, la barre et les boutons.
- **L'onglet Plus devient Menu.**
- **Un bouton micro en bas à gauche** déclenche la voix. Quand l'app écoute ou parle, la couronne s'affiche en grand à l'écran, à la Jarvis. Quand elle lit un texte ailleurs, elle s'anime dans ce bouton, qui la coupe d'un appui.

### Calendrier, Projets et Bilan (app)
- **Toujours visibles sur téléphone** : trois boutons empilés au-dessus du bouton + et de l'onglet Plus, sur tous les onglets.

### Filtres des mails et bouton + (app)
- **Filtres de la boîte** : boîtes principales, partagées, pièce jointe, sans automatiques. Le choix est retenu sur l'appareil.
- **Le bouton + suit l'écran** : une dépense sur Finances, une tâche ou une relance sur À faire, une habitude sur Habitudes.

### Bouton Dépense (app)
- **Le bouton + sort de la barre du bas** : un bouton rond fixe en bas à droite, au-dessus de la barre.

### Analyser une boucle de mails (app et serveur)
- **Analyser** sur un mail ouvert explique toute la conversation : de quoi il s'agit, ce qui s'est passé, qui doit agir. S'il faut répondre, une réponse est prête à relire.
- **Chercher les mails à analyser** dans tous tes mails, sans date, seulement les non lus, avec pièce jointe ou un mot dans l'objet, et sans les boîtes partagées.

### Mails et saisie sur téléphone (app)
- **Mails dans la barre du bas**, avec le nombre de non lus.
- **Vues de mails revues** : liste plus aérée, mail en plein écran, actions au pouce, Envoyer toujours visible.
- **Le champ en cours de saisie reste visible** au-dessus du clavier, dans les pages et les fenêtres.

### Taille du texte (app)
- **Petit, Normal, Grand ou Très grand** dans Compte > Apparence, sur les vues mobiles. Le choix s'applique à toute l'app et reste sur l'appareil.

### Utilisateurs : l'onglet de l'admin (app et serveur)
- **Tous les comptes** avec leur offre et sa fin : abonnés, essai, sans abonnement, expirent bientôt, anciens abonnés. Recherche et revenus du mois.
- **Fiche d'un compte** : offrir une formule, prolonger l'essai, retirer l'abonnement, changer le rôle, supprimer. Le compte est prévenu et chaque geste est noté. L'admin ne voit jamais le contenu de l'espace.

### Réglages plus légers (app)
- **Barre latérale intégrée** dans Mon compte, Agendas & outils et Configuration : une section à la fois. Sur téléphone, les sections passent en haut de l'écran.
- **Comptes connectés** : leurs réglages s'ouvrent au toucher.

### Offres plus claires (app et accueil)
- **Plus de rouge** : les offres Pro passent en lilas, seul Pro est mis en avant.
- **Une seule carte Pro** : on y choisit ses heures de réunion (sans, 3, 10 ou 25 h), le prix suit.
- **Paiement** : une fois l'offre choisie, seul le formulaire reste à l'écran.

### Finances : vue Résumé (app)
- **Nouvel onglet Résumé** : revenus, dépenses, budgets et prêts de la période en quatre cartes ; un appui ouvre le détail.

### Rappels par SMS (app et serveur)
- **Dans Pro** : Mon compte › Notifications › Par SMS. Le numéro se vérifie par un code.
- **Aussi dans les alertes de budget** : Finances › Réglages. Le code peut être renvoyé.

### Pro 0, Pro 1, Pro 2, Pro 3 : les réunions enregistrées passent en paliers (app et serveur)
- **Pro** (4,99 $ par mois) devient **Pro 0** : il garde tout ce qu'il avait, sans l'enregistrement des réunions. Les paliers **Pro 1, 2 et 3** y ajoutent **3, 10 ou 25 heures** de réunion transcrite par mois, pour **+ 1,99 $, + 4,99 $ ou + 9,99 $** : 6,98 $, 9,98 $ ou 14,98 $ par mois (69,98 $, 99,98 $ ou 149,98 $ par an).
- Les heures se comptent par mois, sans report. Un compteur « il te reste 2 h 10 » s'affiche dans Abonnement et dans l'écran d'enregistrement. Quand il n'en reste plus assez, la réunion n'est pas transcrite et rien n'est décompté.
- **Essai de 14 jours** : tout Pro, dont **45 minutes de réunion** offertes.
- Changer de palier convertit le temps restant au prorata des prix, palier compris.
- **Attribution** : l'analyse d'une réunion propose pour chaque action le membre de l'équipe (qui en est prévenu), le projet et la date dans le planning. Tout se relit avant d'ouvrir.
- **Page d'accueil** : section « Enregistre ta réunion, Me s'occupe du reste », tarifs Pro 1 à 3, question sur la conservation de l'audio. Conditions de vente mises à jour (nouvelle version).

## 2 novembre 2026

### Commande vocale : les mails d'une personne, lus ou résumés (app)
- **« Lis mes mails concernant Joseph Niandou et fais-moi un résumé dessus »** se comprend en une phrase : l'app retrouve les mails échangés avec cette personne (dans la réception et, par recherche, dans tous les comptes Gmail et Outlook connectés), le copilote lit les 10 plus récents et la voix dit la synthèse et ce qu'il faut retenir (Pro, IA connectée). Avant, la phrase devenait une tâche.
- Les autres façons de le dire marchent aussi : « Résume mes mails avec Paul », « Fais-moi un récap des échanges avec Sophie », « Qu'est-ce que Joseph m'a écrit ? », avec une période si tu veux (« de cette semaine », « du mois dernier », « des 3 derniers jours »).
- **« Lis mes mails de Joseph »**, sans demander de résumé : la voix dit combien de mails, combien de non lus, et les derniers (quand, objet, début). C'est aussi la réponse sans Pro ou sans IA.
- Le nom est retrouvé même quand la dictée l'écorche (« Nian dou », « Niandu ») ; « Joseph » seul désigne le Joseph avec qui tu échanges le plus. Sans personne de ce nom, « mes mails concernant le devis » cherche dans les objets.
- Les questions libres posées à l'IA voient maintenant tes derniers mails (qui, objet, date, début) : « Est-ce que le client a répondu pour le devis ? » trouve sa réponse.

### Donner un autre nom à l'app (app et serveur)
- **Nom de l'app** dans Mon compte › Préférences : appelle ton assistant comme tu veux (« Jarvis », « Alfred »…). Le nom s'affiche dans la barre latérale et la commande vocale, au centre des ondes, et l'IA se présente sous ce nom. Un bouton « Écouter » fait entendre comment la voix le dit ; « Revenir à Me » remet le nom d'origine.
- Le nom suit ton compte sur tous tes appareils. L'icône du téléphone garde le nom « Me » (le système ne laisse pas une app se renommer).
- **La voix le reconnaît** : les mots-clés proposés reprennent le nom (« Hey Jarvis », « Ok Jarvis », ou « Jarvis » seul), un mot-clé déjà choisi parmi les propositions suit le changement de nom, et une lettre écorchée par la dictée (« Jarvys ») est tolérée sur les noms de 5 lettres et plus. Dans la commande vocale, « Jarvis, ajoute une tâche » se comprend comme « Ajoute une tâche ».
- La voix dit ton nom partout où elle disait « Me » ; avec le nom d'origine, elle continue de prononcer « mi ».

### Réunions enregistrées (app et serveur)
- **🎙 Enregistrer la réunion** dans un compte rendu (Pro) : le micro tourne pendant toute la réunion, même écran verrouillé, avec pause et reprise ; l'enregistrement s'arrête seul à 1 h 30.
- **Transcription** en français par le serveur, puis analyse automatique par le copilote : résumé, décisions, et ce qui s'ouvre : **tâches, relances, habitudes** et **mails** (brouillon prêt, à écrire et relire).
- Tu relis avant tout : rien ne s'ouvre, et aucun mail ne part, sans ton accord (« Tout ouvrir », sélection, « Écrire » pour un mail). « Annuler » défait l'ouverture.
- La transcription reste lisible dans le compte rendu (et s'efface d'un geste) ; **l'audio n'est jamais conservé**. Si la transcription échoue, l'enregistrement est gardé le temps de « Réessayer ».
- Demande une nouvelle version de l'app (permission micro et enregistrement en arrière-plan).

### Couronne vocale « Me » (app)
- Les vagues de « Parler à Me » deviennent une **couronne** : 64 barres autour du bouton, symétriques comme un spectre de voix, avec un halo qui s'éclaire et des pics qui retombent doucement. Aux couleurs du thème quand tu parles, au lilas du copilote quand il répond.
- La marque **Me** est au centre de la couronne (et de celle qui accompagne la lecture du plan ou d'une réponse dans Mon copilote).

### Factures lues par l'IA (app et serveur)
- **Remplir depuis une facture** : en haut d'une nouvelle dépense, photographie le reçu, choisis une image ou un PDF ; l'IA lit le total, la devise, la date, l'heure, le commerçant et choisit la catégorie parmi les tiennes. Le formulaire est rempli, tu relis et tu ajoutes : rien n'est enregistré sans toi.
- Le fichier reste joint à la dépense comme justificatif, même si la lecture échoue. Un justificatif déjà joint se fait lire depuis son aperçu (« Remplir la dépense avec l'IA »).
- Une image floue, un total illisible ou une devise inconnue de Me sont signalés en rouge pour que tu vérifies. Une image qui n'est pas une facture ne remplit rien.
- Inclus dans Pro (essai compris), comme le copilote ; 40 factures lues par heure.

### Ondes vocales du copilote (app)
- **Façon Jarvis** : dans « Parler à Me », des ondes animées suivent ta voix pendant que tu parles (plus tu parles fort, plus elles montent), puis passent à la teinte du copilote et bougent au rythme de ses mots quand il te répond. Une respiration lente pendant qu'il réfléchit.
- Les mêmes ondes accompagnent « Écouter le plan » et la réponse lue à voix haute dans Mon copilote.
- Sur ordinateur, le volume du micro est mesuré par l'app (le navigateur ne le donne pas), pour que les ondes réagissent aussi.
- Figées si l'appareil demande de réduire les animations.

### Une heure pour les tâches, relances, habitudes et dépenses (app et serveur)
- **Date et heure** : à côté de « Pour quand ? », un choix « À quelle heure ? » (8 h, 9 h, 12 h, 14 h, 18 h ou « Autre heure… » où l'on tape « 14h30 »). L'heure est facultative : sans elle, rien ne change.
- **Rappels à l'heure** : le rappel du jour J part à l'heure choisie (« À 14 h 30 »). En mode Ferme, le rappel du soir reste s'il tombe après. Une habitude à heure fixe a son propre rappel, même en mode Coach. Le mode Doux reste silencieux.
- **Dépenses et revenus** : une heure facultative, avec « Maintenant » pour noter une dépense en payant. Les opérations d'un même jour sont rangées de la plus tardive à la plus ancienne.
- **Affichage** : « Pour 3 nov. à 14 h 30 » sur les tâches, « Prévue aujourd'hui à 11 h » sur les relances, l'heure dans le calendrier et sur les habitudes ; dans une journée, ce qui a une heure passe d'abord, dans l'ordre.
- **En une phrase** : « Appeler le notaire demain à 14h30 », « Sport tous les jours à 7h », « 12 € déjeuner à midi » ; une heure sans jour veut dire aujourd'hui.
- Les tâches proposées par le copilote gardent le créneau du plan comme heure. L'avis « on t'a confié une tâche » donne l'heure.

### Page d'accueil, pages légales et icône (app)
- **Nouvelle page d'accueil** pour les visiteurs, dans le style des écrans de l'app : menu des sections sur ordinateur, démo de l'ajout en une phrase avec des exemples au choix, six rubriques (dont Mails et Copilote), aperçu de l'app, tarifs Gratuit et Pro (mensuel ou annuel) et questions fréquentes.
- **Pages légales** : droit de la République démocratique du Congo, contact à mingandajeereq@gmail.com, et plus aucun champ « à compléter ». Nouvelle version des conditions de vente (2 novembre 2026).
- **Finances mises en avant** sur la page d'accueil : une section juste après l'en-tête, avec ce qui est gratuit (budgets, dépense en une phrase, objectifs), ce que la formule Finances ajoute et son prix. Captures et image de partage refaites depuis l'app actuelle (Aujourd'hui, Finances, bilan du mois, projet et planning). Textes corrigés : l'import des relevés et les autres devises relèvent de Finances, les brouillons de relance du copilote de Pro.
- **Barre du haut fixe** sur la page d'accueil : le menu reste visible en défilant et montre la section en cours ; sur téléphone, « Connexion » et « Commencer » restent à portée.
- **Tes données restent à toi** : une section reprend la politique de confidentialité en quatre points (ni vente ni publicité, aucun accès à la banque, tout exporter, tout supprimer). Le pied de page liste les sections, les pages légales et l'adresse de contact. La lecture des factures par l'IA apparaît dans Copilote et dans la formule Pro.
- **Nouvelle icône** : « Me » sur indigo, comme le logo de l'app. Elle remplace l'icône du modèle Expo partout : onglet du navigateur, écran d'accueil iPhone et Android, écran de démarrage et appli web installée.
## 3 novembre 2026

### Abonnements : trois formules, dont une pour les finances (app et serveur)
- **Gratuit, Finances et Pro** : Gratuit garde tâches, relances, habitudes, projets et les finances de base (budgets, dépenses, revenus, objectifs, statistiques, export). **Finances** (1,99 $ par mois ou 19,99 $ par an) ajoute les finances avancées. **Pro** (4,99 $ par mois ou 49,99 $ par an, la formule la plus chère) comprend tout Finances, plus le copilote IA, les comptes connectés, les équipes et tous les rappels par email et push.
- **Ce que Finances débloque** : reçus et factures joints aux dépenses, import des relevés bancaires et mobile money, plusieurs comptes et devises, prêts entre personnes, paiements à venir, bilan du mois, et les alertes de budget et d'objectifs en push et par email.
- **Rien n'est perdu** : sans Finances, les reçus, comptes et prêts déjà notés restent visibles ; on ne peut simplement plus en ajouter. L'essai de 14 jours donne toujours tout Pro.
- **Changer de formule** : le temps payé qui reste est converti au prorata des prix (30 jours de Finances deviennent 11 jours de Pro), puis la nouvelle période s'y ajoute. Une formule payée pendant l'essai commence à sa fin.
- **Nouvel écran Abonnement** : les trois formules côte à côte sur ordinateur (à faire défiler sur téléphone), le choix 1 mois ou 1 an en haut, un bouton par formule, et le paiement juste dessous. La page d'accueil et les conditions de vente (version du 3 novembre 2026) suivent.
- Mettre le serveur à jour **avant** l'app. Un ancien serveur continue de fonctionner avec la nouvelle app (Finances n'y est simplement pas proposé), et une ancienne app paie toujours Pro.

### Finances : prêts, paiements à venir et bilan du mois (app et serveur, formule Finances)
- **Prêts entre personnes** (nouvel onglet « Prêts ») : l'argent prêté à quelqu'un ou emprunté, avec une date de remboursement facultative. On note ce qui est rendu au fur et à mesure ; « On me doit » et « Je dois » font le total. Me prévient la veille et le jour prévu, puis chaque lundi en cas de retard. Ce n'est ni une dépense ni un revenu : les budgets ne bougent pas.
- **À venir** dans l'Aperçu : les paiements récurrents (loyer, électricité, abonnements) et les prêts à rendre des 14 prochains jours, avec le total à prévoir. Me prévient la veille de chaque paiement.
- **Bilan du mois** en haut des Analyses : dépensé, reçu, mis de côté, les cinq plus gros postes, la plus grosse dépense et l'écart avec le mois d'avant. En vue Mois, il suit le mois affiché. Le 1er de chaque mois, le bilan du mois écoulé arrive dans la cloche, en push et par email.
- Chaque rappel se coupe dans les réglages des alertes des finances.

## 1er novembre 2026

### Mails, relances et tâches : plus simples (app)
- **Un onglet « À faire » sur téléphone** : il réunit les tâches et les relances, avec deux boutons en haut pour passer de l'une à l'autre. Sa pastille compte les deux. Les relances quittent « Plus ». Sur ordinateur, rien ne bouge : Tâches et Relances gardent leur entrée.
- **Ajouter en une ligne** en haut des tâches et des relances : « Rappeler le plombier demain », « Marie, devis du site, jeudi ». Me dit ce qu'il a compris avant d'ajouter ; « Plus de détails » ouvre la fenêtre, préremplie.
- **Des fenêtres d'ajout plus courtes** : quoi, quand, pour qui, et c'est tout. Note, catégories, confier et rappels sont repliés sous « Plus d'options ».
- **Relances : un bouton « Relancer »** quand le jour est venu, à la place des trois boutons d'état. Il ouvre le message rédigé par Me, avec « Répondre dans le fil » si la relance a son mail, et « C'est fait, noter la relance ». Cocher une relance veut dire « a répondu ». La liste se range en trois groupes : à relancer maintenant, en attente de réponse, ont répondu. Chaque ligne dit où on en est (« 3e relance prévue aujourd'hui », « Relancé hier · prochaine fois vendredi »).
- **La fiche d'une relance** commence par l'état, « Relancer », « a répondu », « Relancé autrement » et « Reporter » (demain, 3 jours, 1 semaine).
- **Ton des rappels : Doux, Normal ou Ferme** (anciens Passif et Agressif). Coach et Bilan hebdo restent à un geste, sous « Autres rappels ».
- **Tâches : un interrupteur « Importante »** remplace Haute, Moyenne et Basse. Une tâche importante passe en haut de son groupe.
- **« ! » à l'ajout en une ligne** : une tâche n'est notée importante que si le « ! » finit la ligne (« Payer le loyer ! ») ou s'il est doublé (« !! »). Un « ! » au milieu d'une phrase (« Super ! Appeler Paul demain ») n'est plus pris pour une urgence.
- **Mails : une seule liste déroulante « Où regarder ? »** pour la boîte, le dossier ou l'étiquette, à la place des onglets et de la rangée de boîtes. Les filtres rapides : Tous, Non lus, Pro, Perso.
- **« Me rappeler s'il ne répond pas »** sous un nouveau mail ou une réponse : à l'envoi, une relance naît dans 1, 3 ou 7 jours (liée au fil pour une réponse). Éteint par défaut.
- **Accueil : « Ce qui t'attend »** : les mails non lus du jour à qui répondre, puis la mission, puis trois raccourcis (mails non lus, à relancer, tâches urgentes).

### Abonnements : essai protégé à l'activation, paiements tardifs, un paiement à la fois (app et serveur)
- **Personne ne perd Pro le jour où les abonnements sont activés** : avec `ABONNEMENTS_DEPUIS` (date d'activation, côté serveur), chaque compte qui a un essai garde au moins 14 jours d'essai à partir de cette date, et reçoit l'avis 3 jours avant la fin.
- **Payer pendant l'essai ne fait plus perdre de jours** : la période payée commence à la fin de l'essai.
- **Un paiement validé en retard n'est plus perdu** : sans réponse en 24 h, il passe en « Expiré » mais reste vérifié pendant 7 jours ; s'il arrive, Pro s'ouvre et tu es prévenu dans l'app et par email.
- **Un paiement à la fois** : tant qu'une demande attend ta validation, l'écran Abonnement l'affiche (même après avoir fermé l'app) avec « Vérifier » et « Abandonner cette demande ». Une demande abandonnée qui est validée quand même compte.
- **L'essai est vraiment unique** : un compte supprimé puis recréé avec la même adresse (ou le même compte Google) ne reçoit pas un deuxième essai. Seule une empreinte irréversible de l'adresse est gardée.
- **Paiement plus sûr** : Pro ne s'ouvre pas sans montant confirmé par FlexPaie, l'adresse de retour est limitée en débit, et la version des CGV acceptée est notée sur chaque paiement.
- CGV et politique de confidentialité mises à jour (version du 1er novembre 2026). Mettre le serveur à jour **avant** l'app : l'app appelle la nouvelle route d'abandon et connaît les nouveaux statuts.

### Analyse des mails : lue par le serveur, gardée 30 jours, préparée à l'avance (app et serveur)
- **Rouvrir une analyse est instantané** : le serveur lit lui-même les mails chez Gmail ou Outlook (ils restent non lus) et garde chaque analyse 30 jours. L'app n'a plus à télécharger puis renvoyer chaque mail ; un mail déjà analysé revient sans attente et sans nouveau coût. L'analyse n'est refaite que si tu changes le ton ou les consignes.
- **Ce qui est gardé** : le résultat (résumé, urgence, réponse proposée…), jamais le texte du mail. Effacé après 30 jours, et avec le compte connecté ou ton compte.
- **Analyse à l'avance (Pro, au choix, désactivée par défaut)** : dans Sources, sur chaque compte Google ou Microsoft, « Analyse à l'avance des mails ». Toutes les 15 minutes, le serveur analyse les nouveaux mails non lus des 3 derniers jours (10 par compte) : à l'ouverture, l'analyse est déjà prête. Ces mails sont envoyés à OpenAI sans que tu aies ouvert l'analyse, d'où le réglage à activer toi-même.
- **Modèle fort par défaut** (`gpt-4.1`, au choix de l'admin dans Configuration) : il reprend les mails qui attendent une réponse ou un travail, et fait la vue d'ensemble des lots. Plus juste, plus cher ; « Aucun » pour n'utiliser qu'un seul modèle.
- **Mail introuvable** : un mail supprimé ou déplacé depuis n'a pas d'analyse ; l'écran le dit et passe au suivant.
- Mettre le serveur à jour **avant** l'app : l'app appelle la nouvelle route d'analyse.

## 31 octobre 2026

### Analyse des mails : gros lots sans mails coupés, modèle fort pour l'important (app et serveur)
- **Un lot est lu en entier** : au lieu d'un seul envoi où chaque mail était raccourci (parfois à quelques lignes sur 100 mails), le copilote analyse le lot par paquets de 10, chaque mail lu en entier, puis fait la vue d'ensemble à partir de ces analyses. Si la vue d'ensemble échoue, l'analyse mail par mail reste, avec « Réessayer ».
- **Modèle fort, au choix de l'admin** (Configuration) : le modèle habituel trie tous les mails ; le modèle fort reprend seulement ceux qui attendent une réponse ou un travail, et fait la vue d'ensemble des lots. Plus juste là où ça compte, sans payer le prix fort pour les lettres d'info. Sans choix, rien ne change.

### Analyse des mails : plus juste, avec le contexte (app et serveur)
- **Le copilote lit l'échange entier** : les messages plus anciens du fil et les noms des pièces jointes partent avec le mail ; l'historique cité, les signatures et les mentions légales sont retirés, pour que la vraie demande ne soit plus noyée.
- **Il connaît ce que tu suis déjà** : tes relances ouvertes avec ces personnes, tes tâches ouvertes et tes projets. Un mail qui répond à une relance est reconnu (« Répond à ta relance : Paul · devis toiture », avec « Marquer comme répondu »), un projet est nommé, et une tâche déjà là n'est plus reproposée.
- **Plus d'informations par mail** : la sorte de mail (facture, devis, rendez-vous, lettre d'info…), la date limite, le montant et le rendez-vous proposé. Une tâche créée depuis le mail prend sa date limite.
- **Plus sûr** : un mail qui essaie de donner des ordres à l'IA est signalé comme suspect, sans réponse proposée. La réponse de l'IA suit un format imposé, sans champ oublié.

### Budgets : combler un budget dépassé avec un autre
- **« Combler le dépassement »** : quand un budget est dépassé (par exemple le budget Repas du jour), l'Aperçu le signale et propose de prendre l'argent sur un autre budget qui a encore de la marge. Le bouton est aussi sur la ligne du budget (« Combler depuis un autre budget ») et dans « Jour par jour ».
- **On choisit d'où vient l'argent et combien** : les autres budgets avec un reste sur la même période (chacun sur la sienne : le reste du mois pour Courses), le montant proposé comble juste le dépassement sans dépasser ce que la source peut donner. La fenêtre montre ce qui restera des deux côtés.
- **Rien n'est compté deux fois** : le budget source baisse, le budget dépassé monte du même montant. Le transfert apparaît dans « Reports et transferts » et s'annule d'un toucher. Le serveur (alertes, briefing) fait le même calcul.

### Budgets : chaque vue selon sa périodicité
- **Vue Jour** : seuls les budgets par jour. **Vue Semaine** : les budgets à la semaine et les budgets par jour additionnés sur ses 7 jours, sans le budget du mois. **Vue Mois** : les budgets au mois, plus les semaines qui commencent dans le mois et chaque jour du mois. Même logique pour le trimestre et l'année.
- **Le grand total « Dépensé dans tes budgets »** ne compte que les dépenses rangées dans les budgets de la vue ; le total de toutes les dépenses de la période reste indiqué en petit.

## 28 octobre 2026

### Budgets : seulement ce que je note, rien de supposé (app et serveur)
- **Un budget se compte sur mes dépenses** : son reste est son montant moins les dépenses notées et rangées dedans, sur sa propre période (son mois pour un budget au mois, toute sa durée pour une enveloppe comme « 40 $ pour le cadeau »). Il n'est plus réparti en « budget du jour », ni converti au prorata quand on regarde une autre période : vu depuis la journée ou la semaine, un budget au mois garde son mois, et l'écran le précise.
- **Plus de « à ce rythme »** : ni dans l'aperçu, ni dans les prévisions, ni dans l'état des lieux, ni dans les alertes. Le panneau « Prévisions » devient « Où en sont mes budgets » (montant, dépensé, reste). Les alertes partent quand les dépenses notées approchent le budget (au seuil choisi) puis quand il est dépassé.
- **Briefing du matin** : « Reste sur tes budgets : … » au lieu d'un budget du jour calculé. Un budget fixé **par jour** reste un budget du jour, puisque c'est moi qui l'ai fixé.
- **Reporter le reste** part de la période du budget (le reste d'octobre pour un budget au mois), même depuis la vue Jour ou Semaine.

### Téléphone : les finances dans la barre du bas
- **Une barre qui met les finances en avant** : Accueil, Tâches, **Dépense**, **Finances**, Plus. L'onglet Finances ouvre l'écran complet (aperçu, budgets, mouvements, comptes, objectifs) sans passer par « Plus », et la barre reste affichée pendant qu'on y navigue.
- **Bouton « Dépense » au milieu** : un appui, d'où que l'on soit, ouvre la saisie d'une nouvelle dépense.
- **Relances et Habitudes en tête de « Plus »**, avec leur nombre à faire ; la pastille de « Plus » les additionne pour que rien ne passe inaperçu. Sur ces écrans, une flèche ramène à « Plus ».
- Sur ordinateur, rien ne change sinon que Finances rejoint « Mon quotidien » dans la barre latérale. Un lien peut aussi ouvrir directement un onglet des finances (`/finances?onglet=budgets`, `operations`, `comptes`, `objectifs`, `analyses`).

### Invitations d'équipe : ne plus se perdre en chemin (app et serveur)
- **Le lien d'invitation survit à l'inscription** : le jeton n'était gardé qu'en mémoire et l'adresse était nettoyée dès l'ouverture. Une personne qui devait créer un compte, confirmer son email ou se reconnecter (la page se recharge) perdait son invitation, qui restait « en attente ». Le jeton est maintenant gardé sur l'appareil jusqu'à l'acceptation, le refus ou l'expiration (8 jours au plus). « Plus tard » la garde, « Refuser » l'oublie, et une invitation périmée ou déjà utilisée est oubliée toute seule.
- **Le propriétaire voit où en est chaque invitation** : « Lien pas encore ouvert », « Lien ouvert le … : la personne n'a pas encore cliqué sur Rejoindre », ou, en rouge, « Lien ouvert avec x@y, qui n'est pas l'adresse invitée : il ne peut pas être accepté ainsi » avec un bouton **« Inviter x@y à la place »** (l'ancienne invitation est annulée).
- **Mauvais compte** : la fenêtre d'invitation propose « Changer de compte » quand on est connecté avec une autre adresse, au lieu de rester bloqué.
- **La liste se met à jour** : relue à l'ouverture de l'écran Équipes puis toutes les 30 secondes tant que des invitations attendent. Une invitation dont l'adresse est déjà celle d'un membre ne s'affiche plus, et les adresses se comparent sans tenir compte des majuscules.
- Serveur : le lien ouvert est noté (`ouverteLe`, `ouvertePar`, migration à appliquer au démarrage) ; voir le README de me-api.

### Équipe : confier une tâche dès sa création
- **« Affecter à » dans « Nouvelle tâche »** (écran Tâches) : jusqu'ici, on ne pouvait confier une tâche à un membre qu'après coup, en la modifiant. Le choix est maintenant dans le formulaire de création, avec « Personne » ou chaque membre de l'équipe.
- **Par défaut, une tâche est à son créateur** dans l'espace d'une équipe, comme les relances et les rendez-vous : y compris quand elle est ajoutée depuis le calendrier (« + Tâche ce jour »), l'ajout rapide ou la voix. Elle porte donc tout de suite son responsable au lieu de « Non affectée ».

### Mes comptes dans toutes mes équipes, et plusieurs comptes Microsoft (app et serveur)
- **Mes mails et mon agenda dans chaque équipe** : jusqu'ici, les comptes connectés n'alimentaient que l'espace personnel. Dans l'espace d'une équipe, ils sont maintenant là aussi : la boîte Mails fonctionne, et mon agenda (Google, Microsoft) s'affiche par-dessus celui de l'équipe, dans le calendrier et sur Aujourd'hui, marqué « Mon agenda, visible par moi seul ». Rien de tout cela n'est écrit dans l'espace partagé : les autres membres ne voient ni mes mails ni mes rendez-vous, et mes tâches et relances importées restent dans mon espace personnel.
- **Dans une équipe, l'écran Agendas & outils** garde la liste des comptes (connexion, déconnexion, agendas, boîtes partagées) ; les réglages par service (ce qui s'importe, filtre) se font dans l'espace personnel, ce que l'écran explique.
- **Plusieurs comptes Microsoft, de domaines différents** : le bouton devient « Connecter un autre compte Microsoft » (ou Google) une fois un compte relié, et une phrase l'explique. Si Microsoft refuse un compte d'un autre domaine (application non multi-annuaires, consentement d'un administrateur, accès conditionnel…), le serveur affiche maintenant la cause et quoi faire, en français. Côté serveur, l'application Azure doit accepter les comptes de n'importe quel annuaire (voir le README de me-api).

### Relances et rendez-vous qui appartiennent à quelqu'un (app et serveur)
- **Chaque relance a un propriétaire** : dans une équipe, une nouvelle relance est à son créateur par défaut ; « Affecter à » (comme pour une tâche) permet de la confier à un autre membre, ou à personne. Son propriétaire apparaît sur la relance, dans le calendrier et dans les filtres par membre.
- **Rendez-vous d'équipe créés dans Me** : les agendas Google et Microsoft n'alimentent que l'espace personnel, une équipe n'avait donc aucun rendez-vous. Dans le calendrier d'une équipe, « + Rendez-vous » crée un rendez-vous (titre, jour, heure ou journée entière, lieu) confié à un membre ; ✎ le modifie ou le supprime (sauf en lecture seule).
- **Le membre est prévenu** (dans Me, en push et par email) quand une relance ou un rendez-vous lui est confié, comme pour une tâche.
- **Le planning de l'équipe** montre pour chaque membre ses tâches, ses relances et ses rendez-vous à venir, avec leurs dates ; chaque ligne s'ouvre (détail, fiche de relance, formulaire de rendez-vous). Le filtre par membre du calendrier et de Relances couvre aussi ces éléments.

### Équipe : qui fait quoi, et le détail d'une tâche (app)
- **Le responsable se voit** : dans l'espace d'une équipe, chaque tâche porte les initiales du membre dans sa couleur (« Moi » pour toi), ou « Non affectée » tant qu'elle n'a personne. Un responsable qui a quitté l'équipe ou qui n'en fait pas partie est signalé.
- **Filtrer par membre** : sur Tâches et dans le calendrier, une barre « Toute l'équipe · Moi · chaque membre · Non affectées » avec le nombre de tâches à faire de chacun.
- **Planning de l'équipe** : sur Tâches (« Qui fait quoi ») et dans le calendrier (onglet **Équipe**), chaque membre avec ses tâches à faire et leurs échéances, le retard en rouge, sur 7 jours, 30 jours ou tout. Un membre sans tâche reste visible ; les tâches des projets y sont aussi.
- **Le calendrier dit à qui est la tâche** (« 👤 Alice ») et ouvre son détail au toucher.
- **Le détail d'une tâche** : toucher son titre (liste, projet via ⓘ, calendrier, planning d'équipe) ouvre une fiche en lecture : statut, responsable, échéance, priorité, projet, sous-tâches, note, compte rendu, et **le mail à l'origine de la tâche** avec « Ouvrir le mail ». Depuis la fiche : Terminer, Modifier, Écrire un mail. Si le mail est dans la boîte d'un autre membre, son objet et son expéditeur restent visibles.

### Analyse des mails par le copilote (app et serveur)
- **Filtres sur les résultats** : recherche, urgent, date limite, montant, rendez-vous, relance, type, boîte et expéditeur. Les envois et les tâches ne touchent que ce qui est affiché.
- **Filtres avant l'analyse** : non lus, pièce jointe, mot dans l'objet. Les mails automatiques sont écartés d'avance des non lus (à un toucher de revenir).
- **Plus lisible** : trois onglets (À répondre, Tâches, Sans action), l'urgent d'abord, et ce qui ne demande rien regroupé par expéditeur.
- **Plus sûr** : dans un lot, aucune réponse n'est cochée d'avance, et la confirmation nomme les destinataires. Les actions restent visibles sous la liste.
- **Tes consignes** : avant l'analyse (et après, pour la refaire), écris comment le copilote doit lire tes mails (« je suis en litige avec ce prestataire, repère les montants contestés »). Quatre idées toutes prêtes s'ajoutent d'un toucher. Elles servent aussi aux analyses d'un mail ou de mails cochés, et sont gardées sur l'appareil.
- **Le nombre de mails** : 10, 25, 50 ou 100, les plus récents d'abord (50 par défaut). Plus le lot est grand, plus chaque texte est raccourci pour que l'IA reçoive tout.
- **La période** : « Ce mois » et « Mois dernier » s'ajoutent aux durées, et « Début et fin… » ouvre un calendrier pour chaque jour (l'un des deux peut rester vide). Une date impossible ou un début après la fin est signalé et bloque la recherche, au lieu d'élargir la période sans le dire.

### Affecter une tâche à un membre de l'équipe, et lui écrire (app et serveur)
- **Affecter à** : dans l'espace d'une équipe, la fiche d'une tâche (et l'éditeur d'une tâche de projet) propose les membres de l'équipe. Un toucher confie la tâche ; « Personne » la retire. Le nom de la personne s'affiche sur la tâche (👤).
- **La personne est prévenue** : quand une tâche lui est confiée ou reconfiée, elle reçoit un message dans la cloche de Me, une notification push et un email. On ne prévient pas celui qui se l'affecte lui-même, ni pour une tâche déjà faite. Chacun peut couper les emails et les notifications dans Mon compte › Notifications.
- **Écrire un mail à propos d'une tâche** : le bouton « ✉️ Écrire un mail à ce sujet » ouvre un mail depuis ton compte Gmail ou Outlook, adressé à la personne à qui la tâche est confiée (sinon l'adresse est à écrire), avec l'objet et un début de message déjà prêts. Rien ne part sans « Oui, envoyer ».
- **À faire une fois** : redéployer me-api (rien d'autre à configurer ; les emails demandent SendGrid, comme les rappels).

### Comptes rendus (app et serveur)
- **Plus › Comptes rendus** (et la barre latérale) : note une réunion, un appel ou un point d'avancement, avec sa date, ses participants et tes notes telles qu'elles viennent.
- **Rattaché à des projets, tâches et relances** : « + Projet, tâche ou relance » dans le compte rendu, ou « + Compte rendu » dans le panneau Comptes rendus d'un projet.
- **Saisie rapide** : « Lire mes notes » repère les sections Décisions, Actions et Fait, les marques « Décision : », « [ ] », « → », « ✓ », les lignes « Relancer Marie lundi… », les dates (« vendredi », « le 12/11 ») et « @Paul ». Avec Pro, « Analyser avec le copilote » fait la même chose par l'IA et écrit un résumé.
- **Ce qui s'ouvre** : les points d'action deviennent des tâches ou des relances d'un geste (« Tout ouvrir », « Ouvrir la sélection », « Annuler »), dans le projet rattaché s'il y en a un. Un point qui reprend une tâche déjà ouverte y est relié au lieu d'être dupliqué.
- **Ce qui se clôture** : les tâches et relances rattachées (et celles des projets rattachés) se cochent ; ce que les notes disent réglé (« ✓ Devis envoyé ») est coché d'avance. Clôturer passe la tâche à « fait » et la relance à « répondu », avec les points habituels ; « Rouvrir » défait.
- **Le lien des deux côtés** : une tâche ou une relance née d'un compte rendu, ou clôturée par lui, porte une étiquette 📝 qui l'ouvre. La recherche globale trouve aussi les comptes rendus.

### Relances, tâches et habitudes plus faciles à suivre (app et serveur)
- **Modifier une relance ou une tâche** : le bouton « ⋯ » ouvre sa fiche (texte, date, priorité, catégories, mode de rappel). On peut y ajouter une **note**, affichée sous l'élément et reprise par l'IA quand elle rédige la relance.
- **Ranger une tâche dans un projet** depuis sa fiche : elle passe dans le planning du projet, à la date de son échéance. « Aucun » l'en sort.
- **« Relancé » ne fait plus disparaître la relance** : Me compte les relances (« 2e relance faite le 25 oct. »), reprogramme la suivante selon le délai de relance, et la remet dans la mission du jour et les rappels à cette date (« Relancer à nouveau Marie »). « Relancé à nouveau » compte une relance de plus ; l'IA écrit alors une relance un peu plus directe. Les anciennes relances déjà « Relancé » ne reviennent pas d'un coup en retard.
- **Autre date…** : partout où l'on choisit une date avec les raccourcis (demain, +1 sem.…), le calendrier permet maintenant n'importe quel jour.
- **Historique d'une habitude** : sa fiche montre les cinq dernières semaines jour par jour et le taux de réussite (sur 30 jours, 12 semaines ou 6 mois, sans compter avant le premier jour coché).

### Justificatifs sur les dépenses (app et serveur)
- **Joindre un reçu ou une facture** : dans la fenêtre d'une dépense, « 📷 Photo » photographie le reçu, « 🖼️ Galerie » prend une ou plusieurs photos, « 📄 Fichier ou PDF » ajoute une facture. Jusqu'à 10 justificatifs par dépense, 10 Mo chacun.
- Les vignettes s'affichent dans la fenêtre (première page pour un PDF) ; en toucher une l'ouvre en grand, avec « Ouvrir le PDF » et « Retirer de la dépense ». La croix sur la vignette la retire aussi ; rien ne change avant « Enregistrer ».
- Dans la liste des dépenses, « 📎 2 » signale celles qui ont des justificatifs. Ça marche aussi dans l'espace d'une équipe (sauf pour un lecteur).
- Les fichiers sont gardés chez **Cloudinary** par le serveur, la clé n'est jamais dans l'app. Un justificatif retiré, ou dont la dépense est supprimée, est effacé une semaine plus tard. Le bouton n'apparaît que si le serveur a Cloudinary configuré (`CLOUDINARY_URL`, voir le README de me-api).
- Demande une nouvelle version de l'app (`eas build`) pour l'appareil photo et les fichiers : une mise à jour à distance ne suffit pas.

### Reporter le budget non dépensé (app et serveur)
- **Reporter le reste** : quand un jour (ou une semaine, un mois terminé) n'a pas épuisé son budget, Finances › Aperçu propose de disposer du reste. Le bouton apparaît sous la jauge, et dans « Jour par jour » pour le jour choisi.
- **Sur un autre budget** : le jour, la semaine ou le mois suivant, ou une période choisie, dans le même budget ou un autre. Le reste quitte la période de départ et s'ajoute à celle d'arrivée : il n'est compté qu'une fois.
- **Sur un objectif** : le reste devient un versement de l'objectif choisi et sort des budgets. Supprimer ce versement rend le reste au budget.
- **Restes reportés** : la liste des reports partis de la période affichée ou arrivés dessus, chacun annulable. Le budget du jour, les prévisions et les alertes du serveur en tiennent compte.

## 27 octobre 2026

### Tarifs sur la page d'avant connexion (app)
- **Section « Des tarifs simples. »** : Gratuit, Pro mensuel (4,99 $) et Pro annuel (49,99 $, soit 4,17 $ par mois, « 2 mois offerts »), avec ce que chaque offre comprend et un bouton d'inscription.
- Sous les boutons du haut, une ligne résume : gratuit pour l'essentiel, Pro dès 4,99 $ par mois, 14 jours de Pro offerts.
- Rappel des règles : prix TTC en dollars, paiement mobile money, sans renouvellement automatique, lien vers les conditions de vente.

### Personnaliser la voix de l'app (app)
- **Voix de l'app** dans Mon compte › Préférences (et dans l'Assistant audio) : tu choisis la voix qui lit le briefing, les réponses de la commande vocale et les mails, tu l'essaies avec ta propre phrase, et tu règles la vitesse et la hauteur.
- **Ta propre voix sur iPhone** (iOS 17 et plus) : enregistre-la une fois dans Réglages › Accessibilité › Voix personnelle, autorise les apps à l'utiliser, puis touche « Utiliser ma voix personnelle » dans Me. Elle apparaît en tête de liste sous « Ta voix ». Elle reste sur le téléphone. Demande une nouvelle version de l'app (`eas build`) : une mise à jour à distance ne suffit pas.
- **Android et web** : pas de voix personnelle, mais le panneau explique comment installer une voix plus naturelle.

### Le mail d'une relance s'ouvre dans Me (app et serveur)
- **Correction** : toucher le mail d'une relance (ou d'une tâche) ouvrait le site de Gmail ou d'Outlook dès que ce mail n'était plus dans la réception relue, ce qui est le cas d'un mail envoyé qui attend sa réponse ; on se retrouvait sur la page du service au lieu du mail. Il s'ouvre maintenant dans Mails : Me le relit par son fil chez Gmail ou Outlook, et on peut le lire, y répondre ou relancer. Le site du service ne sert plus que si le compte n'est plus connecté.
- Toucher le titre d'une relance née d'un mail ouvre aussi ce mail.

### Mails : ton environnement Outlook dans Me (app et serveur)
- **Dossiers** : sur grand écran, la colonne de gauche montre les dossiers de chaque compte comme Outlook (Boîte de réception et ses sous-dossiers, Brouillons, Éléments envoyés, Archive, Courrier indésirable, Éléments supprimés, tes dossiers), avec leurs non lus, repliables ; les boîtes partagées ont aussi les leurs. Les libellés Gmail s'y rangent de la même façon. Sur téléphone, le bouton « Dossiers » ouvre le même volet.
- **Lire un dossier** : un toucher l'ouvre ; ses mails arrivent page par page (« Charger plus »), avec une recherche dans le dossier et « N chargés sur le total ».
- **Déplacer** : dans le volet de lecture, « Déplacer » range le mail dans un autre dossier de la boîte ; c'est fait chez Outlook ou Gmail.
- **Règles Outlook** : un écran « Règles » (depuis le volet des dossiers ou Agendas & outils) liste les règles de la boîte dans leur ordre, en clair (« Si … Alors … »), et un interrupteur coupe ou réactive chacune. Les règles se créent toujours dans Outlook.
- **Chargement des mails** : dans Agendas & outils, sous chaque compte Google ou Microsoft, tu choisis la période lue (3 jours à 3 mois) et le nombre de conversations (25, 50 ou 100). La réception se relit toutes les 15 minutes ou avec « Actualiser ».
- **À faire une fois** : redéployer me-api, remplacer dans l'application Azure l'autorisation `MailboxSettings.Read` par `MailboxSettings.ReadWrite` (pour couper ou réactiver une règle), puis reconnecter le compte Microsoft.

### Changer d'équipe ne mélange plus les espaces (app)
- **Correction** : juste après un changement d'espace (mon espace ↔ une équipe), les mises à jour faites à l'ouverture (série, paiements récurrents, comptes connectés) s'appliquaient encore à l'espace qu'on quittait, puis étaient enregistrées et envoyées sous le nom du nouvel espace. Au retour, mon espace pouvait ainsi être remplacé par celui de l'équipe (ou l'inverse). Désormais, rien n'est modifié ni envoyé tant que le nouvel espace n'est pas chargé, et une synchro terminée après le changement ne touche que son propre espace.

### Abonnements : essai, Gratuit et Pro (app et serveur)
- **Essai Pro de 14 jours** à la création du compte, sans paiement. Les comptes existants commencent le leur le jour de la mise à jour.
- **Gratuit** ensuite : tâches, relances, habitudes, projets, finances, statistiques, récompenses et rappels dans l'app restent inclus.
- **Pro** (4,99 $ par mois ou 49,99 $ par an) : copilote IA, comptes connectés, création d'équipes et invitations, rappels par email et push. Paiement par mobile money avec FlexPaie, sans renouvellement automatique ; Me prévient 7 jours puis la veille de la fin.
- **Écran Abonnement** (Plus, Mon compte) : offre en cours, offres, paiement, historique des paiements avec leur référence.
- Les abonnements ne s'appliquent que sur un serveur où ils sont activés (`ABONNEMENTS=true`) ; les admins ont toujours tout.

### Textes légaux mis à jour (app web)
- **Nouvelles pages** : conditions générales de vente (`/cgv`) et mentions légales (`/mentions-legales`).
- **Conditions d'utilisation** : offres, écriture dans les comptes connectés à ta demande, droit applicable.
- **Confidentialité** : données d'abonnement et de paiement, FlexPaie, accès Google à jour (lecture d'un mail à l'ouverture, envoi, agenda et tâches à ta demande), conservation comptable.
- Les passages `[À compléter]` (identité de l'éditeur, droit applicable…) sont à remplir, et l'ensemble à faire relire par un juriste.

### Mails : boîtes partagées, étiquettes et messages mieux lus (app et serveur)
- **Boîtes partagées** (Microsoft 365) : dans Agendas & outils, sous le compte Microsoft, « Boîtes partagées » ajoute ventes@, support@… Leurs mails arrivent dans Mails avec un badge (« Ventes »), se lisent comme les tiens, et une réponse part de la boîte partagée. Une boîte refusée dit pourquoi (accès à demander à l'administrateur). Une boîte Gmail déléguée se connecte comme un compte Google de plus.
- **Étiquettes** : les libellés Gmail et les catégories Outlook s'affichent sur chaque fil, dans leur couleur. « Étiqueter » dans le volet de lecture en pose ou en ôte, ou en crée une nouvelle ; c'est écrit chez Gmail (tout le fil) ou Outlook.
- **Classer** : sur grand écran, une colonne à gauche liste les boîtes (les tiennes, puis les partagées, avec leurs non lus) et les étiquettes ; sur téléphone, les mêmes puces défilent sous la recherche. La recherche lit aussi l'extrait et les étiquettes.
- **Liste** : sous l'objet, les premiers mots du message ; un trombone signale les pièces jointes.
- **Lecture** : la réponse citée (« Le … a écrit : », « De : … Envoyé : ») est repliée sous « Afficher le message cité » ; les liens, adresses et numéros de téléphone s'ouvrent d'un toucher ; les messages plus anciens du fil sont dessous, repliés, et se déplient un par un.
- **À la voix** : « Mails de la boîte ventes », « Mails étiquetés factures ».
- **À faire une fois** : redéployer me-api, ajouter à l'application Azure les autorisations `Mail.ReadWrite.Shared`, `Mail.Send.Shared` et `MailboxSettings.Read`, puis reconnecter le compte Microsoft.

### Toute l'app se pilote à la voix (app)
- **Tâches et relances** : « Reporte le devis à lundi », « Supprime la tâche garage », « Le garage est urgent », « J'ai relancé Paul », « Paul m'a répondu », « Tâches en retard », « Qu'est-ce que j'ai demain ? ».
- **Mails** : « Crée une relance pour le mail de Paul », « Transforme le mail de Paul en tâche » (rattachées au mail), « Relance Paul par mail » (réponse dans le fil rattaché), « Lis mon dernier mail », « Réponds au dernier mail que c'est d'accord ».
- **Finances** : « J'ai reçu 1 500 € de salaire », « Vire 200 € du compte courant vers le livret », « Mets 100 € de côté pour le voyage », « Crée un budget restaurant de 150 € par mois ». Une dépense qui nomme un poste ou un compte s'y range. Questions sur un poste, un compte, un objectif, le solde du mois, les dernières dépenses.
- **Habitudes** : « J'ai médité » coche Méditer, « Ma série de sport ».
- **Mieux comprise** : nombres dits en lettres, « est-ce que tu peux… », « je voudrais… », « Hey Me, … ». « Aide » liste ce que la voix sait faire. Tout changement s'annule par « Annule ».

### Relances et tâches rattachées à leur mail (app et serveur)
- **Depuis un mail**, un bloc « Suivi » montre les relances et tâches liées à ce fil. Les boutons « Relance » et « Tâche » en créent une déjà liée (objet du mail, contact, boîte perso ou pro). « Relancer » rédige la relance liée, ou en crée une.
- **Depuis une relance ou une tâche**, la puce du mail (objet et contact) l'ouvre dans Me tant qu'il est dans la boîte, sinon dans Gmail ou Outlook. « Délier » le détache.
- **Rattachement automatique** : les relances (fils sans réponse) et les tâches (mails étoilés ou avec drapeau) importées de Gmail et Outlook sont liées à leur fil d'office.
- **Propositions** : quand une relance ou une tâche semble parler d'un mail (même objet, ou même contact et objet proche), Me propose « Lier ? » des deux côtés ; « Non » ne la repropose plus. L'enveloppe ✉ permet de choisir le mail à la main.
- Les habitudes ne sont pas concernées : elles reviennent chaque jour et ne naissent pas d'un mail.

### Page d'avant connexion : plus de couleur (app)
- **Titre** : « une phrase » est surligné en ambre et « Me » passe en indigo ; une tache de couleur discrète se trouve derrière.
- **Autocollants** sous les boutons : Relances, Tâches, Habitudes et Finances, chacun dans la couleur qu'il a dans l'app.
- **La démo** est posée comme un post-it sur une carte de couleur ; sa couleur et la première puce suivent le genre de la phrase (corail pour une relance, ambre pour une tâche, menthe pour une habitude, indigo pour une dépense).
- **Atouts** : chaque pictogramme a sa propre couleur. **Le dernier appel** est un grand bloc indigo avec « Créer mon compte » et « Se connecter ».
- La capture « Ta journée en un coup d'œil » montre le nouvel accueil.

### Accueil : ta journée d'un coup d'œil (app)
- **Une carte « Mission du jour »** remplace les trois compteurs et le panneau de progression : un anneau montre ce qui est fait, avec les points du jour, la série et le niveau en pastilles de couleur (toucher l'anneau ouvre les Récompenses). Dessous, une tuile par rubrique dans sa couleur (relances en corail, tâches en ambre, habitudes en menthe) dit combien il reste à faire et ouvre la rubrique.
- **Le prochain rendez-vous** s'affiche comme un post-it bleu lagon (« Ensuite · 10:30 Appel avec Kalala ») ; il ouvre le calendrier.
- **La liste vient tout de suite** sous le titre « À faire aujourd'hui », et chaque ligne porte la puce de couleur de sa rubrique. « Premiers pas » passe sous la liste.
- Sur ordinateur, la carte occupe toute la largeur : l'anneau à gauche, les trois tuiles à droite.

### Finances : les mêmes chiffres partout (app)
- **Aperçu** : sous « Dépensé », la jauge dit ce qu'elle compte (« Dans tes budgets : 206 $ sur 390 $ ») et le hors budget est nommé à part. « À ce rythme » parle des budgets (« environ 237 $ sur 390 $ »), il ne contredit plus le total dépensé.
- **L'épargne n'est plus une dépense** : un versement vers un objectif noté comme dépense est compté comme mis de côté, partout (Aperçu, budgets, prévisions, analyses, historique, accueil), comme le faisaient déjà les Objectifs.
- **Jour par jour** : les barres montrent ce qui compte dans les budgets, comme la ligne du budget du jour ; un loyer hors budget ne fait plus passer un jour au rouge.
- **Analyses › Évolution** : « Budget tenu » compare au budget ce qui compte dedans, comme l'Aperçu et Statistiques.
- **Budget à la semaine** : son budget du jour se calcule sur sa semaine (ce qui a été dépensé lundi compte dès mardi), plus sur le mois.
- **Analyses › Jours** dit sur quelles dates porte le calcul.
- **Mots** : Comptes et Historique disent « revenus » et « dépenses » au lieu d'« entrées » et « sorties ».
- **Objectifs** : « En retard » dit de combien, et la date prévue précise le versement qu'elle suppose.

### Mails : un design inspiré d'Outlook (app)
- **Liste** : une ligne par fil avec l'avatar aux initiales du contact, l'expéditeur et l'heure (« Hier », le jour de la semaine, puis la date), l'objet et le compte d'origine. Un fil non lu porte une barre de couleur et passe en gras.
- **Volet de lecture** : sur ordinateur, le mail s'ouvre à droite de la liste, avec la barre d'outils Répondre, Relancer, Écouter et Ouvrir dans Gmail/Outlook, puis l'expéditeur, À/Cc, la date, le texte et les pièces jointes. Sur téléphone, le même affichage s'ouvre en fenêtre.
- **Écrire et répondre** : les champs De, À (avec « Cc » à droite) et Objet sont en lignes, et le message s'écrit dessous. Sur téléphone, un bouton flottant « Nouveau mail ».

### Lire et écrire ses mails depuis Me, et à la voix (app et serveur)
- **Lire un mail** : dans Plus › Mails, toucher un fil l'ouvre dans Me avec son texte complet, ses destinataires et le nom des pièces jointes. Le texte est demandé au serveur à ce moment-là et n'est jamais gardé ; le mail passe en « lu » chez Gmail ou Outlook. « Lire à voix haute » le dit.
- **Nouveau mail** : un bouton « Nouveau mail » écrit depuis le compte de ton choix (À, Cc, objet, texte). Comme pour une réponse, rien ne part sans « Oui, envoyer ».
- **À la voix** : « J'ai des mails ? » ou « Lis mes mails » disent les non lus (qui et quoi), « Lis le mail de Paul » l'ouvre et le lit, « Écris un mail à Paul pour lui dire que… » et « Réponds à Marie que c'est d'accord » ouvrent un brouillon prérempli à relire avant l'envoi. Une adresse se dicte aussi (« paul arobase exemple point fr »).
- **Réponses Gmail** : la ligne qui sépare les en-têtes du texte manquait, une réponse pouvait partir vide (serveur).
- **À faire une fois** : redéployer me-api, activer **Google Tasks API** dans Google Cloud, puis déconnecter et reconnecter les comptes Google (nouveau droit pour marquer un mail comme lu) et Microsoft.

### Finances : la fenêtre d'un budget dit pourquoi une dépense y compte (app)
- **« Ce qui compte dans Netflix »** remplace « Dépenses de Netflix », et explique les deux façons d'y compter : d'office par une catégorie que le budget suit, ou à la main avec « Lier ».
- **Trois groupes** : « D'office, par la catégorie » (avec le nom de la catégorie à la place de « par sa catégorie », et comment en sortir une), « Liées à la main » (avec « Retirer »), et « Pas dans ce budget ».
- **« Déplacer ici »** au lieu de « Lier » quand la dépense compte déjà dans un autre budget.
- **Recharges et mobile money hors des abonnements** : la catégorie proposée « Abonnements » ne garde que les vrais abonnements (Netflix, Spotify, Canal…). Orange, Airtel, Vodacom, M-Pesa et Africell vont dans une nouvelle catégorie proposée, « Téléphone et mobile money ». Les catégories déjà créées ne changent pas.

### Alertes du serveur : le même budget du jour qu'à l'écran (serveur) et vérifications automatiques (app)
- **Budget du jour** : les alertes et le briefing du matin calculent maintenant le budget du jour comme l'app (budget par budget, ce qui reste du mois sur les jours restants), et ne comptent plus le hors budget quand il n'y a pas de budget global. Le chiffre de la notification est celui de l'écran (le serveur doit être redéployé).
- **Vérifications automatiques** : chaque PR de l'app passe par les types, le lint et les tests avant d'arriver sur main. Le lint est de nouveau sans erreur.

### Répondre, tenir son agenda et ses tâches depuis Me (app et serveur)
- **Répondre à un mail** : dans Plus › Mails, « Répondre » ouvre une fenêtre, tu écris ton texte et tu confirmes ; la réponse part dans le fil depuis ton compte, et se retrouve dans tes messages envoyés. Le destinataire, l'objet et le rattachement au fil viennent du message relu par le serveur, pas de la saisie.
- **Rendez-vous** : dans le calendrier, « + Rendez-vous » écrit dans l'agenda de ton choix (compte, agenda, titre, jour, heure ou journée entière, lieu). Un rendez-vous importé porte un crayon pour le modifier ou le supprimer. Le compte est relu aussitôt, le calendrier de Me se met à jour.
- **Tâches dans les deux sens** : les tâches ouvertes de **Google Tasks** arrivent dans Me (nouvelle source) à côté de celles de Microsoft To Do ; **cocher une tâche importée la coche aussi à la source**. Dans Tâches, sélectionne des tâches puis « Envoyer vers » pour les créer dans une liste de ton compte.
- **Ce que ça demande** : Me passe en lecture **et écriture** sur tes comptes. Ajoute les nouvelles autorisations côté Google Cloud et Azure, puis **reconnecte chaque compte** — sinon Me répond « Autorisations insuffisantes : reconnecte ce compte ».

### Choisir ses agendas, et lire ses fils de mails dans Me (app et serveur)
- **Agendas & outils › Agendas à synchroniser** : chaque compte Google ou Microsoft affiche la liste de ses agendas (nom et couleur, l'agenda principal signalé). Tu coches ceux que Me doit reprendre, tu enregistres, et le compte est relu tout de suite. Rien de coché = les agendas affichés par défaut dans le service, comme avant. Un agenda partagé qui disparaît est simplement ignoré.
- **Plus › Mails** : les fils récents de Gmail et d'Outlook (7 derniers jours, un message par fil), groupés par jour, avec une pastille sur les **non lus**. Filtres par boîte (perso/pro), par compte et sur les non lus, plus une recherche sur l'objet, le contact ou le compte. Chaque mail s'ouvre dans Gmail ou Outlook (flèche ↗) et un lien « Relancer » prépare la relance. Me n'affiche jamais le contenu d'un message, seulement l'objet, le contact et la date.
- Les rendez-vous importés savent **de quel agenda** ils viennent.
- **Responsive** : les cartes de services d'Agendas & outils et les journées de la boîte mail se mettent sur plusieurs colonnes dès que la place le permet, en se réglant sur la largeur disponible et non sur un seuil d'écran. « Autres agendas et outils » est replié.

### Accueil et Finances : des listes qui ne s'allongent plus (app)
- **Accueil** : la mission du jour montre six éléments puis « Voir les N éléments à faire » ; l'agenda quatre rendez-vous puis « Voir les autres » ; le journal les trois dernières notes, avec « Voir les N notes plus tôt ».
- **Finances › Dépenses** : la liste montre les sept derniers jours, puis « Voir les N jours plus anciens », au lieu de tous les jours de la période d'un coup (utile après l'import d'un relevé). **Budgets** : les budgets terminés sont repliés.

### Tâches, habitudes et calendrier : des pages plus courtes (app)
- **Tâches** : un résumé en tête (« 1 sur 4 terminées », puis en retard, aujourd'hui, cette semaine) ; les tâches sont **rangées par échéance** : le retard, le jour et la semaine sont ouverts, « Plus tard », « Sans date » et « Terminées » restent repliés. Chaque groupe montre dix tâches puis « Voir les N autres » (cinq pour les terminées, les plus récentes d'abord). Les projets : trois, puis « Voir les autres ».
- **Habitudes** : un résumé (« 2 sur 4 faites aujourd'hui », meilleure série, habitudes en série), **Aujourd'hui** en premier, les habitudes des autres jours dans « Les autres jours » (repliées s'il y en a pour aujourd'hui), et l'aide sur les **modes de rappel** repliée.
- **Calendrier** : le détail d'un jour garde les tâches, rendez-vous et habitudes ouverts, mais replie **dépenses, récurrents et budgets** quand ils sont nombreux, coupe chaque groupe après six lignes, et cache le champ d'ajout derrière « + Ajouter une tâche ce jour ». La **semaine sur téléphone** met un jour libre sur une seule ligne, coupe un jour chargé après quatre lignes, et ne répète plus chaque jour les habitudes quotidiennes (une note le dit, elles restent dans la vue Jour).

### Statistiques : des filtres et des conseils pour tenir ton budget et tes objectifs (app)
- **Deux filtres** : la **période** (7 jours, 30 jours, ce mois, 90 jours, cette année) et ce qu'on regarde (tout, tâches, habitudes, relances, budget, objectifs). Les panneaux suivent le domaine et les chiffres clés suivent la période ; la comparaison avec la période d'avant s'adapte à la durée choisie.
- **Respect du budget** : le budget total mois après mois sur six mois (une barre rouge quand il a été dépassé, « tenu 4 mois sur 5 »), et chaque budget du mois avec ce qu'il reste. Les mois d'avant ta première dépense ne comptent pas comme « tenus ».
- **Objectifs** : le total réuni, les objectifs atteints et en retard, ce que demandent tes plans par mois, chaque objectif avec son état et son prochain versement, et ce que tu as versé mois après mois.
- **Des conseils en tête de page**, du plus urgent au plus encourageant, chacun avec un bouton qui mène à l'écran où agir :
  - un budget **dépassé deux mois sur trois** ou plus : le montant réaliste, ou ce qu'il faut couper ;
  - une **marge de fin de mois** sur un budget peu utilisé, à verser sur l'objectif le plus en retard ;
  - un objectif dont le **plan ne tient pas** : où trouver l'argent (−10, −20 ou −30 % sur tes plus gros budgets, avec le montant par budget) ou la date qui tient ;
  - le **versement prévu aujourd'hui** ; un premier objectif quand il te reste de l'argent chaque mois ; et les conseils de l'état des lieux sur les budgets.

### Un mot-clé pour parler à l'app (app)
- **Mon compte › Préférences › Mot-clé vocal** : à activer sur chaque appareil. Quand l'app est ouverte, dire « **Hey Me** » (ou « Salut Me », « Ok Me », ou un mot à toi) ouvre la commande vocale. On peut enchaîner : « Hey Me, ajoute une dépense de 12 euros de courses » s'exécute tout de suite.
- **Ce que ça implique, dit clairement** : le micro reste ouvert tant que l'app est au premier plan (une pastille « Hey Me » s'affiche en haut), l'écoute se coupe en arrière-plan et pendant la commande vocale, rien n'est enregistré par l'app, et c'est le service de dictée de l'appareil (Apple, Google, ou le navigateur) qui entend. Le réglage reste sur l'appareil. Si le micro est refusé, le mot-clé se désactive seul.
- **Limite** : il ne réveille pas l'app fermée ou en arrière-plan ; pour cela, le raccourci Siri `me://voix` reste le moyen.

### Calendrier : tout ce qui a une date, au même endroit (app)
- **Plus › Calendrier** (aussi dans la barre latérale, la recherche et un lien « Calendrier › » sur l'agenda de l'accueil) : un mois, une semaine ou un jour qui réunissent tes **tâches** (échéance ou date posée par un projet), **relances**, **habitudes**, **événements d'agenda**, **dépenses**, **revenus**, **paiements récurrents à venir**, **dates de budgets et de postes**, **objectifs** (échéance et versements prévus) et **début et fin prévue des projets**.
- **Sur téléphone**, chaque jour porte des points de couleur par type (un point rouge si quelque chose est en retard) ; **sur grand écran**, les jours montrent leurs trois premiers éléments et le détail du jour s'affiche à côté de la grille.
- **Des filtres par type** : un appui masque ou montre un type, un appui long ne garde que celui-là, chacun avec son nombre.
- **On agit depuis le calendrier** : cocher une tâche ou une relance, cocher l'habitude d'aujourd'hui, ajouter une tâche à la date choisie, ou toucher un élément pour ouvrir son écran. Chaque jour résume « N à faire · dépensé X · reçu Y ».
- Les habitudes quotidiennes à venir ne noient pas les cellules du mois : elles n'apparaissent que dans le détail du jour.

### Finances : des objectifs avec un plan pour les atteindre (app)
- **Un cinquième onglet « Objectifs »** (et une carte sur l'Aperçu) : une somme à atteindre, une date, et soit de l'épargne (« Fonds d'urgence », « Voyage », « Achat important »), soit une dette à rembourser. Un départ (« déjà de côté ») est possible.
- **Un plan calculé** : montant à verser **par mois ou par semaine** pour tenir la date, ou le montant que tu choisis (Me dit alors quand tu y arriveras, et de combien de jours tu dépasses ou devances la date). Prochain versement, état (à venir, en avance, dans les temps, en retard, échéance passée, atteint) et **étapes à 25, 50, 75 et 100 %**.
- **Un bouton « Verser X »** note le versement prévu en un appui (« Autre montant » pour un montant, une date et une note libres) ; un versement noté par erreur se retire avec « Annuler ». Les versements ne sont **ni des dépenses ni des revenus** : tes budgets et prévisions ne bougent pas.
- **« Est-ce que ça tient ? »** : le plan est comparé à ce que tu mets de côté en moyenne chaque mois (revenus moins dépenses des trois derniers mois complets), après tes autres objectifs. S'il manque de l'argent, Me propose **de réduire de 10, 20 ou 30 % tes trois plus gros budgets** (avec l'économie par budget) ou **de repousser la date** à celle que ton budget permet, en un appui. Le fonds d'urgence est proposé à trois mois de dépenses.
- **Des recommandations** sur l'accueil et dans l'état des lieux quand un objectif est en retard, a dépassé sa date ou ne tient pas dans ton budget.
- **Des dépenses reliées** : en choisissant des catégories de dépenses dans l'objectif, les dépenses de ces catégories apparaissent dans son plan (« Dépenses reliées »). « Compter » (ou « Tout compter ») les note comme versement ou remboursement, sans doubler : une dépense déjà comptée ne reparaît pas, et un versement retiré la rend de nouveau comptable. Elle reste une dépense dans tes budgets.
- **Ce qu'on met de côté n'est pas de la consommation** : une dépense comptée comme versement ne réduit plus ce que l'app croit que tu peux mettre de côté, ne gonfle plus le fonds d'urgence conseillé (trois mois de dépenses) et n'est plus proposée comme budget à réduire.
- **Sur l'accueil**, une carte « Objectifs » (sous « Mes finances ») montre tes trois prochains objectifs avec leur état, leur progression et leur prochain versement ; elle n'apparaît que si tu en as.
- **Un interrupteur « Rappels des objectifs »** dans Finances › Réglages › Alertes de budget.
- Les objectifs se synchronisent entre appareils comme le reste de tes finances. Ils restent dans la devise principale. **Avec un compte, le serveur envoie des rappels** : versement prévu du jour, retard sur le plan (une fois par semaine), échéance passée et objectif atteint, avec l'heure, le push et l'email des alertes de budget.

### Web : plus d'écran blanc après une mise à jour du site (app)
- **Rechargement automatique** : si un onglet resté ouvert cherche un fichier de l'ancienne version (erreur « Unexpected token '<' » ou « Requiring unknown module »), la page se recharge une fois toute seule et prend la nouvelle version.
- **Un fichier manquant n'est plus remplacé par la page d'accueil** : les fichiers du site (`/_expo/`, `/assets/`) absents renvoient une vraie erreur 404, et la page d'accueil n'est plus gardée en cache.

### Finances : une navigation plus simple (app)
- **Des onglets en moins** : Aperçu, Budgets, Mouvements, Comptes (et Objectifs, voir plus haut). Ils tiennent tous sur un petit téléphone, sans défiler.
- **Mouvements regroupe tout ce qui bouge** : Dépenses, Revenus, Historique (l'ancien « Tout l'historique ») et Analyses (Évolution, Répartition, Jours), qui avait son propre onglet.
- **Réglages derrière l'engrenage ⚙** en haut de l'écran : alertes, paiements récurrents, devises. Une flèche de retour ramène à l'Aperçu.
- **Les prévisions sur l'Aperçu** : « va-t-on dépasser ? » se lit en arrivant, au lieu d'être cachée dans Budgets.

### Finances : un chargement visible sur les filtres, et les virements entre comptes mis en avant (app)
- **Un chargement à chaque filtre** : quand tu changes d'onglet, de période, de budget ou de catégorie, la vue montre un instant sa forme grisée avant d'afficher le résultat, au lieu de changer d'un coup sans rien dire.
- **Les virements d'abord, dans Comptes** : le panneau « Virements entre tes comptes » passe en tête de l'onglet, avec chaque virement sur sa carte colorée (« Equity → M-Pesa », la date, les frais éventuels, le montant) et le total envoyé.
- **Noter un virement en un geste** : « + Virement » choisit le compte d'où part l'argent et celui qui le reçoit, le montant, ce qui arrive s'il y a des frais, la date au calendrier et une note. Les deux moitiés sont créées déjà liées : ce n'est ni une dépense ni un revenu, tes budgets ne bougent pas.
- **Bien visibles dans l'historique** : une opération de virement a un fond coloré, le signe ⇄ et « Compte A → Compte B » à la place du budget.
- **Sur l'Aperçu** : les virements de la période s'affichent dans leur propre carte.

### Finances : des chiffres qui disent la même chose partout, et des fenêtres plus sûres (app)
- **Un seul « budget du jour »** : ce qui reste du mois, réparti sur les jours restants (ou le montant fixé pour un budget par jour). Aperçu, Jour par jour, Analyses, Prévisions et accueil affichent maintenant le même chiffre. Dans Jour par jour, chaque jour passé est comparé à son propre budget.
- **Des mots clairs** : « Reste à dépenser » pour le budget, « Mis de côté » pour revenus moins dépenses, « dépassé de 18 € » au lieu de « +18 € ». L'historique parle de revenus et de dépenses au lieu d'entrées et de sorties, et l'accueil compte le mois entier comme l'écran Finances.
- **Le hors budget ne mange plus tes budgets** : sans budget total, la jauge compare les dépenses rangées dans un budget à la somme de tes budgets ; le hors budget est indiqué à part.
- **Postes** : depuis le formulaire du budget, le bouton du poste dit « Valider » et rappelle qu'il sera enregistré avec le budget. Fermer un budget modifié sans l'enregistrer demande de choisir : enregistrer, abandonner ou continuer.
- **Annuler une suppression** : après avoir supprimé une dépense, un revenu, un budget, un poste ou arrêté un paiement récurrent, une barre « Annuler » reste quelques secondes.
- **Toutes les dates au calendrier** : date d'une dépense ou d'un revenu, fin d'un budget, fin d'un paiement récurrent ; les raccourcis (Aujourd'hui, Hier, Fin du mois…) restent.
- **Formulaires plus lisibles** : « Nom du budget » au lieu de « Catégorie », et dans une dépense les catégories se choisissent avant le budget qu'elles proposent. Les conseils parlent de « libellé » au lieu de « poste », réservé aux plans de dépenses.

### Parler à l'app, comme à Siri (app)
- **Un micro sur l'accueil** (et « Parler à Me » dans la barre latérale sur ordinateur) : on parle, Me comprend, agit et répond à voix haute.
- **Ajouter à la voix** : « Ajoute une dépense de 12 € de courses », « Rappelle-moi d'appeler Paul demain », « Relancer Marie jeudi pour le contrat », « Crée une habitude méditer ». Le budget est reconnu dans la phrase. « Annule » (ou le bouton Annuler) défait le dernier ajout.
- **Demander** : « Combien il me reste en courses ? », « Où en est mon budget ce mois-ci ? », « Qu'est-ce que j'ai à faire aujourd'hui ? », « Qui dois-je relancer ? », « Lis-moi mon briefing ». Les autres questions vont à l'IA quand elle est active.
- **Agir** : « Ouvre les finances », « J'ai fini le devis » (coche la tâche qui ressemble), « Note dans mon journal que le client a signé ».
- **Avec Siri** : un raccourci « Ouvrir l'URL » `me://voix` lance l'écoute d'un « Dis Siri, parle à Me ».
- **Dicter dans l'ajout rapide** : un micro dans le champ « Dis-le en une phrase ».
- Demande un nouveau build de l'app (micro et reconnaissance vocale). Sans lui, ou dans un navigateur sans dictée, la même fenêtre permet de taper la demande.

### Postes des budgets : une fenêtre pour chaque poste, et des dates au calendrier (app)
- **Les postes se lisent d'un coup d'œil** : dans le budget, chaque poste tient sur une ligne avec son icône, son nom, ses dates et son montant, au lieu de cinq cases à remplir côte à côte.
- **Modifier dans une fenêtre** : un appui sur un poste (ou sur « + Poste ») ouvre sa fenêtre, avec le nom, une icône, le montant, les dates, et ce qu'il restera à répartir dans le budget. Enregistrer, Annuler ou Retirer, sans toucher au reste du budget.
- **Directement depuis la liste des budgets** : un appui sur un poste sous la jauge l'ouvre aussi, sans passer par tout le budget.
- **Les dates se choisissent au calendrier** : plus de « JJ/MM » à taper. Le champ affiche « mar. 3 nov. 2026 » et s'ouvre sur un calendrier du mois, au pouce ; la fin ne peut pas être avant le début, et « Effacer » remet le poste sur toute la durée du budget.

## 26 octobre 2026

### Équipes : un espace partagé à plusieurs (app + serveur)
- **Créer une équipe** (Plus › Équipes) et y **inviter par email**. L'invitation arrive avec un lien valable 7 jours, qui ne sert qu'une fois et s'ouvre avec le compte Me qui porte l'adresse invitée.
- **Un espace par équipe**, à côté du tien : ses budgets, ses projets, ses tâches et ses habitudes. Ton espace à toi n'est jamais mélangé avec celui d'une équipe.
- **Choisir ce qu'on regarde** : une pastille en haut de l'écran dit quel espace est affiché et permet d'en changer d'un geste. Changer d'espace garde la page où tu es.
- **Trois rôles** : propriétaire (tout, y compris inviter et retirer), membre (voit et modifie), lecteur (voit seulement). Un lecteur qui tente une modification est prévenu à l'écran au lieu de voir son clic ignoré. Une équipe garde toujours au moins un propriétaire.
- **À plusieurs sur la même chose** : deux membres qui écrivent en même temps ne s'écrasent pas, leurs changements sont fusionnés, exactement comme entre deux de tes appareils.
- **Responsable d'une tâche de projet** : dans l'espace d'une équipe, le nom se choisit d'un geste parmi les membres au lieu de se taper.
- **Quitter ou supprimer** : chacun peut quitter une équipe ; un propriétaire peut la supprimer, avec tout ce qu'elle partageait.

### Connexion et inscription redessinées, et le site se partage bien (app)
- **Connexion, inscription, mot de passe oublié** : un formulaire étroit, centré, avec un titre qui change selon l'étape (« Content de te revoir », « Crée ton compte », « Regarde tes emails »). Les boutons Google et email ne se marchent plus dessus et tout tient dans l'écran du téléphone, clavier ouvert.
- **Le mot de passe se voit** : un bouton « Voir / Masquer » dans le champ, et trois barres qui disent si le mot de passe choisi est trop court, moyen ou solide.
- **Les erreurs arrivent avant l'envoi** : une adresse email incomplète est signalée sous le champ, et le bouton reste éteint tant que le formulaire n'est pas remplissable. Les messages du serveur s'affichent dans un bandeau lisible, rouge pour une erreur, vert pour une confirmation.
- **Le lien du site a un aperçu** : partagé sur WhatsApp, LinkedIn, Facebook ou Slack, il montre une image, le titre « Me · ton assistant personnel » et une phrase de présentation, au lieu d'une adresse nue.
- **Me se trouve sur Google** : titre et description de la page, adresse canonique, fiche de l'application, plan du site (`sitemap.xml`) et `robots.txt`, plus une page lisible sans JavaScript qui dit ce que fait Me. Les trois pages publiques (à propos, confidentialité, conditions) ont les mêmes.
- **Installée depuis le navigateur**, l'app s'annonce mieux : description, captures d'écran et raccourcis vers Projets, Finances et Notifications dans le menu de l'icône.

### Postes datés, suivis dans le rapport et les analyses, et UX mobile (app)
- **Des dates sur les postes d'un budget** : chaque poste peut dire quand son argent est prévu (« Billets, du 06/10 au 24/10 »). Me affiche alors « pas encore commencé », « terminé », et signale ce qui n'a pas été dépensé une fois la date passée.
- **Plans de dépenses dans les analyses** (Finances › Analyses › Répartition) et **dans le rapport** (État des lieux) : pour chaque budget qui dit comment il sera dépensé, le prévu, le dépensé et l'état de chaque poste, ce qui n'est dans aucun poste et ce qui a été dépensé sans poste.
- **Conseils et bonnes pratiques** sur l'accueil et dans le rapport : un poste dépassé, un poste terminé dont il reste de l'argent, un poste qui commence dans la semaine, une partie du budget qui n'est destinée à rien, des postes qui dépassent le budget, des dépenses rangées dans aucun poste, et l'invitation à découper un gros budget en postes.
- Le **rapport copié en texte** contient la même chose, poste par poste.
- **Finances sur téléphone** : la durée affichée (jour, semaine, mois, trimestre, année) passe dans le titre de la période (« Octobre 2026 ▾ », qui ouvre une fenêtre) : une barre d'options en moins avant les chiffres. La barre de période reste collée en haut au défilement, comme les onglets.

### Formulaires en fenêtres, pages à la même largeur, mêmes filtres partout (app)
- **Les formulaires s'ouvrent dans une fenêtre** par-dessus la page : nouvelle dépense, budget (avec ses dépenses liées), revenu, compte bancaire, catégorie, tâche, relance, habitude, projet, détail d'une opération et édition d'une tâche de projet. La page ne saute plus quand on ouvre un formulaire, et celui-ci a toute la place : une feuille qui monte du bas sur téléphone, une fenêtre au centre sur ordinateur. Pour fermer : la croix, la zone sombre, Échap ou le retour d'Android.
- **Toutes les pages ont la largeur des Projets** sur grand écran : Finances, Tâches, Relances, Habitudes, Statistiques et les autres s'étendent comme le planning au lieu de s'arrêter au milieu de l'écran.
- **Les filtres sont les mêmes partout** : une barre segmentée jusqu'à quatre choix, des pastilles qui défilent au-delà, avec le nombre d'éléments de chaque choix. Nouvelle dans Tâches (Toutes, Pro, Perso, Autres), Relances (Toutes, À faire, Relancées, Répondues) et Habitudes (Toutes, Finances, Personnel) ; déjà là, mais au même format, dans un projet, dans les dépenses (par budget, par catégorie), dans les opérations (période, sens, budget, catégorie, virements, origine, tri) et dans les statistiques.
- Les barres de filtres restent elles aussi collées en haut de l'écran quand on fait défiler.

### Plan de dépenses d'un budget, options qui restent en haut (app)
- **Dire comment un budget sera dépensé** : dans un budget, ajoute des **postes** (« Billets 260 € », « Hôtel 200 € », « Repas 80 € »). Me affiche ce qui est réparti et ce qui reste libre, et prévient en rouge si la somme des postes dépasse le plafond.
- **Suivi par poste** : sous la jauge d'un budget, chaque poste montre son prévu, son dépensé et une petite jauge, plus « N dépensés sans poste ». Sur une période plus courte ou plus longue que le budget, les postes sont ramenés au prorata comme le plafond.
- **Ranger une dépense dans un poste** : à la saisie (après le choix du budget) et sous une opération de « Tout l'historique ». Changer le budget d'une dépense remet son poste à zéro.
- **Les options restent en haut quand on fait défiler** : les onglets et les filtres de Finances, d'un projet et de Mon compte collent au haut de l'écran au lieu de disparaître.

### Projets et Finances plus grands et plus lisibles, franc congolais (app + serveur)
- **Projets, la liste** : des cartes plus grandes (deux ou trois par ligne sur ordinateur) avec l'avancement, l'état (dans les temps, en retard, à planifier, terminé), la fin prévue (« dans 18 j ») et les trois prochaines tâches avec leurs dates. En haut, quatre chiffres : projets en cours, tâches à faire, tâches en retard, prochaine fin. Les projets en retard arrivent en premier, les terminés en dernier.
- **Un projet** : le nom passe dans le titre de la page, l'en-tête montre l'avancement en grand, l'état, la période et quatre tuiles (tâches faites, fin prévue, en retard, ce qui vient ensuite). Les trois parties (Tâches, Planning, Réglages) sont de vrais onglets, avec le nombre de tâches à faire.
- **Tâches** : lignes plus hautes et plus lisibles, champ « Ajouter une tâche » en haut, filtres Toutes / À faire / En retard / Critiques avec leurs compteurs, repères colorés (« En retard », « Voie critique », « Attend une tâche »). Sur ordinateur, la liste est à gauche et l'édition à droite, sans faire sauter la page ; à défaut, le volet montre « Prochaines étapes » à cocher.
- **L'éditeur d'une tâche** est rangé en sections repliées (Liens et ordre, Sous-tâches, Détails) : l'essentiel (titre, avancement, durée, responsable, date imposée) tient tout de suite à l'écran.
- **Planning (Gantt)** : lignes, barres et textes agrandis, le calendrier remplit toute la largeur et s'ouvre sur aujourd'hui, les noms des tâches gagnent leurs dates et leur responsable sur grand écran, chaque barre porte sa durée ou son avancement, et une légende explique les couleurs et les formes. Toucher une tâche ouvre son édition juste en dessous.
- **Finances, Aperçu** : les revenus de la période et ce qu'il en reste s'affichent sous le dépensé ; sur ordinateur, « Mes budgets » et « Dernières dépenses » se placent à droite au lieu de laisser la moitié de l'écran vide.
- **Finances, Budgets** : les prévisions et les budgets terminés passent à droite des budgets sur ordinateur.
- **Franc congolais** : à choisir comme devise du tableau de bord ou à la saisie, écrit « FC » (« 25 000 FC ») et reconnu dans une phrase ou un relevé sous « FC », « CDF » ou « francs congolais ». Les listes de devises montrent désormais leur nom. Le serveur écrit lui aussi « FC » dans les alertes de budget (il doit être redéployé).

### Résumé des finances et état des lieux sur l'accueil (app)
- **Mes finances**, sur l'accueil : le dépensé du mois, le reste et ce que tu peux encore dépenser par jour, la dépense du jour face au budget du jour, les revenus et le solde du mois, le solde de tes comptes (dernier relevé) et les budgets à surveiller.
- **État des lieux**, sur l'accueil : où en sont tes finances, tes tâches, tes relances, tes habitudes et ta régularité, avec les trois recommandations les plus urgentes (budget dépassé ou en danger, frais bancaires, tâches en retard, relances à faire, habitude qui décroche, budget qui se termine, revenus à noter…) et un lien pour agir.
- **Rapport complet** (« État des lieux » dans Plus, la barre latérale ou la recherche) : toutes les recommandations, le résumé des finances et les prévisions ; « Copier » le met en texte pour l'envoyer ou le garder.

### Dépenses liées au budget de ton choix, revenus liés à l'import, captures sur la page de présentation (app)
- **Lier une dépense au budget de ton choix**, partout : dans le formulaire de la dépense (tous les budgets en cours, ou « Selon la catégorie »), sous une opération de « Tout l'historique » (les opérations importées aussi), en lot (« Sélectionner », puis « Budget › » : tous tes budgets, plus seulement les quatre premiers), et **depuis un budget** : le toucher ouvre « Dépenses de … », avec « Lier » pour y ajouter des dépenses récentes et « Retirer ».
- En mode sélection, toucher n'importe où sur une ligne la coche (avant, seule la case réagissait sur le web).
- **Import d'un relevé : entrées liées aux revenus déjà notés**. Une entrée (le virement du salaire, par exemple) se lie au revenu que tu avais noté ou que le paiement récurrent a ajouté : Me le propose quand le montant et la date correspondent, et tu peux choisir un autre revenu ou « Nouveau revenu ». Le revenu garde son nom, prend le montant, la date et le compte de la banque, et n'est pas compté deux fois.
- **Page de présentation illustrée** : des captures récentes de l'app (avec des données d'exemple) montrent l'accueil, les budgets et un projet sur téléphone, puis Finances et le planning sur ordinateur.

### Budgets jusqu'à une date et pages en onglets (app + serveur)
- **Budgétiser jusqu'à une date** : en créant un budget, choisis « Durée : jusqu'à une date » (fin du mois, du mois prochain, de l'année, ou une date au format JJ/MM/AAAA). Le montant peut **revenir chaque période** jusque-là (« 400 € par mois jusqu'au 15 décembre ») ou **couvrir toute la durée** (« 600 € du 26/10 au 30/11 ») : Me affiche alors ce qui est dépensé, ce qui reste et combien tu peux dépenser par jour jusqu'à la fin.
- Sur la période affichée, un budget daté compte **au prorata des jours** où il est actif. Une fois sa date passée, il ne compte plus, n'est plus proposé pour une nouvelle dépense et passe dans « Budgets terminés », d'où on peut le prolonger ou le supprimer.
- **Paiements qui reviennent jusqu'à une date** : loyer, abonnement ou prêt peuvent s'arrêter à une date (« Jusqu'au (facultatif) »), à la création ou ensuite depuis Réglages › Récurrents (« Fin »).
- **Finances en onglets plus courts** : Aperçu, Budgets, Opérations (Dépenses, Revenus, Tout l'historique), Comptes, Analyses (Évolution, Répartition, Jours) et Réglages (Alertes, Récurrents, Devises). Chaque onglet n'affiche qu'une partie, la barre d'onglets défile sur téléphone.
- **Mon compte** est rangé de la même façon : Profil, Rappels, Préférences.
- Les alertes de prévision du serveur tiennent compte des dates des budgets (le serveur doit être redéployé).

### Catégories personnalisables, projets et plannings importés d'Excel (app + serveur)
- **Catégories à toi** (Plus › Catégories) : crée, renomme, recolore, ajoute des mots-clés et supprime. Huit catégories courantes (alimentation, restaurants, transport, logement, santé…) sont proposées en un geste. Un élément peut porter **une ou plusieurs catégories** : dépenses, revenus, paiements récurrents, budgets, tâches, relances, habitudes et projets. Les filtres, la recherche et le graphique « Dépenses par catégorie » d'Opérations s'appuient dessus. À l'import d'un relevé, les catégories sont proposées d'après le libellé et tes mots-clés.
- **Budgets et catégories** : un budget garde son plafond et peut **suivre des catégories**. Une dépense va dans le budget choisi à la main ; à défaut, dans le premier budget qui suit l'une de ses catégories ; sinon « hors budget ». Un budget daté (« jusqu'au 15 décembre ») ne suit ses catégories que pendant ses dates. Une dépense ne compte jamais dans deux budgets. Les prévisions et alertes du serveur appliquent la même règle.
- **Projets** (Plus › Projets, ou « Projets » dans la barre latérale) : un projet a un nom, un emoji, une couleur, une date de début, des jours ouvrés ou non, des catégories. Il rassemble des **tâches, des sous-tâches et des liens « à faire après »** (avec un délai d'attente possible), des jalons, des durées, un responsable, un avancement.
- **Planning calculé** : les dates se calculent depuis le début du projet, les durées et les liens ; une tâche faite ou dont tu as imposé la date ne bouge pas, les autres suivent. Une tâche qui a des sous-tâches devient un **résumé** (ses dates et son avancement viennent d'elles). L'écran Planning montre un **diagramme de Gantt** (jours, semaines ou mois) avec le chemin critique en rouge, les jalons, les flèches de liens et la ligne d'aujourd'hui ; il signale les liens non tenus et les boucles. Toucher une tâche l'édite.
- **Sous-tâches générables** : « ✨ Générer des sous-tâches » découpe une tâche en étapes à partir d'un modèle (préparer / réaliser / vérifier, cadrer / concevoir / tester, organiser un événement…) ou de tes propres lignes ; les étapes s'enchaînent ou se font en parallèle, et se partagent la durée de la tâche.
- **Importer un plan Excel** : un fichier **.xlsx** (ou .csv) avec une ligne par tâche. Me reconnaît les colonnes tout seul (tâche, durée, début, fin, prédécesseurs, responsable, priorité, état, avancement, catégories, note…) et te laisse les corriger ; les sous-tâches se lisent dans les retraits, la numérotation (1, 1.1, 1.2.3), une colonne « Niveau » ou « Parent » ; les prédécesseurs par numéro ou par nom (« 3FS+2j » compris). Tu choisis la feuille du classeur à lire. Tu vois le résultat (tâches, liens, durée, avertissements) **avant d'ajouter quoi que ce soit**. Réimporter une version mise à jour d'un projet (« Importer une nouvelle version » dans ses Réglages) **met à jour** ses tâches sans les dupliquer.
- **Le reste de l'app reste lisible** : les tâches d'un projet se suivent dans Projets et n'apparaissent plus dans la liste des tâches simples (un panneau « Projets » y mène). Elles n'entrent dans les rappels, la mission du jour, « Planifier ma journée », la commande vocale et l'assistant que si elles ne sont pas bloquées par une tâche précédente et proches de leur échéance (jamais par leur seule priorité) ; les résumés n'y sont jamais, ni dans les statistiques ni dans l'état des lieux. Le serveur applique la même règle à ses rappels et à son briefing.
- **Limites** : sur téléphone, l'app ne peut pas ouvrir de fichier (pas de sélecteur de fichiers) : on **colle les cellules copiées** depuis Excel ; l'ouverture du fichier .xlsx marche dans la version web / ordinateur. L'ancien format **.xls** n'est pas lu (enregistre en .xlsx). Les sous-tâches se génèrent à partir de modèles et de tes lignes, sans IA.

### Comptes bancaires, import CSV mis en avant, virements liés, squelettes de chargement (app + serveur)
- **Nouvel onglet « Comptes » dans Finances**, avec l'import de relevés CSV en tête (trois étapes) et un bouton « Importer un CSV » dans l'Aperçu. Chaque compte a un **nom clair** (« Equity – dollars », « M-Pesa », « Cash »), une banque, une devise et le **solde lu dans le relevé** (colonne « Solde »). Deux comptes ne peuvent pas porter le même nom.
- **Un relevé s'importe dans un compte** : on le choisit, ou on le nomme sur place. Les doublons ne se cherchent que dans ce compte (et parmi les opérations sans compte) : le même relevé importé dans un autre compte n'est pas pris pour un doublon. Les opérations d'avant les comptes se rattachent à un compte en un geste.
- **Lier les transactions** : un virement d'un compte à l'autre est une sortie dans l'un et une entrée dans l'autre. Me propose les paires probables (comptes différents, même montant à 2 % près, 3 jours d'écart) ; on les lie, on les écarte (« Ce n'est pas un virement ») ou on lie à la main en touchant une opération dans Opérations. Une fois liées, les deux moitiés **ne comptent ni comme dépense ni comme revenu** : budgets, prévisions, statistiques, graphiques, conseils, alertes du serveur et assistant les ignorent. On peut défaire le lien à tout moment.
- **Opérations** : filtre par compte, filtre « virements » (tous, sans, seulement), compte affiché sur chaque ligne, graphique « Sorties par compte », export CSV des dépenses avec le compte.
- **Squelettes de chargement** à la place des cercles qui tournent, un par cas : au démarrage selon l'écran qui s'ouvre (accueil, tâches, relances, habitudes, finances, statistiques, notifications), notifications, services connectés, liste des comptes d'administration, réponse de l'assistant, lecture d'un relevé CSV, et les trois vues d'Opérations (liste, graphiques, conseils) quand il y a beaucoup d'opérations. Ils pulsent doucement, et restent fixes si l'appareil demande de réduire les animations.

### Opérations : filtres complets, graphiques et conseils (app)
- **Filtres** : période (tout, 30 jours, 3 mois, 12 mois, une année ou un mois précis), sens, budget (ou « hors budget »), montant minimum et maximum, importées ou saisies à la main, recherche (« frais|tva » cherche l'un ou l'autre) et tri (récentes, anciennes, plus gros, plus petits montants). Les totaux, les graphiques et les conseils suivent les filtres. Le sélecteur de période du haut de l'écran n'apparaît plus dans cet onglet : la période se choisit avec les autres filtres.
- **Graphiques** : entrées et sorties par mois (touche un mois pour lire ses chiffres), évolution du solde depuis le début de la sélection, sorties par budget, libellés qui pèsent le plus et sorties par jour de la semaine. Toucher un budget ou un libellé ouvre la liste filtrée dessus.
- **Conseils calculés sur tes opérations** : déficit ou part des entrées gardée, frais et taxes bancaires, poids des retraits en espèces et leurs frais, sorties sans budget, plus gros poste, grosse sortie isolée, hausse ou baisse du dernier mois terminé, mois le plus cher, paiements qui reviennent chaque mois et qu'il vaut mieux ajouter en récurrents. Aucun conseil ne s'affiche sans assez d'opérations derrière, et chacun mène aux opérations concernées. Ce sont des repères tirés de tes chiffres, pas un avis financier.

### Données importées visibles, doublons évités, l'app s'appelle « Me » (app + serveur)
- **Nouvel onglet « Opérations »** dans Finances : toutes les entrées et sorties au même endroit, par jour, avec le total des entrées, des sorties et le solde. Filtres Toutes / Sorties / Entrées, recherche, et « Tout l'historique » ou « Période choisie ». Les données importées n'apparaissaient pas parce que l'écran affichait le mois en cours : après un import, l'app ouvre maintenant cet onglet sur tout l'historique.
- **Les références de transaction évitent les doublons.** À l'import, une opération est reconnue comme déjà importée grâce à sa référence (avec sa date, son sens, son montant et son libellé, car une même référence peut servir à plusieurs lignes). Réimporter le même relevé, ou un relevé qui chevauche le précédent, n'ajoute que les nouvelles opérations. Les imports faits avant ce changement n'ont pas de référence : ils restent reconnus par date et montant.
- **L'application s'appelle « Me »** (avec une majuscule) dans l'app, la page d'accueil, les notifications, les emails et les textes de l'assistant. Les identifiants techniques ne changent pas (dépôt `me-api`, schéma d'URL `me://`), donc rien à reconfigurer et aucune donnée perdue.

### Page d'accueil redessinée (app)
- **Une démo vivante** : une phrase se tape (« Relancer Paul jeudi pour le devis », « 20 usd resto hier »…) puis se range toute seule en relance, tâche, habitude ou dépense. Figée si l'appareil demande de réduire les animations.
- Titre en deux phrases, liste claire de ce que fait l'app (relances, modes de rappel, finances multi-devises, import bancaire, multi-appareils) au lieu de cartes identiques, appel à l'action en bas de page, lien « Se connecter » toujours visible. Mise en page à deux colonnes sur grand écran, une seule sur téléphone ; couleurs du thème choisi.

### Modes de rappel configurables (app + serveur)
- **Chaque mode de rappel se décrit et se règle** dans Configuration › Modes de rappel : description libre, heures du jour J (`matin`, `soir`, `HH:MM`, plusieurs possibles), jours à l'avance, rappel quotidien en retard, heure de ces rappels, message du soir qui regroupe les habitudes, bilan de la semaine (jour et heure).
- **Une phrase calculée** résume l'effet des réglages (« Envoie des rappels le jour J le matin (7 h) et le soir (19 h)… »), dans la configuration et dans la page Habitudes.
- **Rien ne change tant qu'on ne touche à rien** : les règles d'origine reproduisent exactement les cinq modes existants (vérifié sur 4 000 rappels, app et serveur identiques). Le serveur envoie les mêmes rappels que l'app (push et email).

### Import de l'historique bancaire (app)
- **Devise du relevé** : choisie à l'import, ou lue dans une colonne « Devise » / à côté du montant (« 12,50 $ », « 3 000 FCFA »). Chaque opération est convertie dans la devise du tableau de bord ; le montant d'origine reste visible. Les doublons sont repérés dans la devise du tableau de bord.
- **Sens des montants** : « Automatique » (signe ou colonnes Débit/Crédit), « Tout en sorties » ou « Tout en entrées ». Un fichier sans aucun montant négatif déclenche la question.
- **Libellés de banque nettoyés** (« Retrait ATM/430312561666/122549 » → « Retrait ATM », « APP/NOM/ » → « Nom ») et budgets suggérés pour les frais bancaires, la TVA, les retraits et les transferts mobiles.
- Après l'import : la période couverte est indiquée (« du 28/10/2024 au 11/02/2026 ») ; les opérations apparaissent dans les graphiques et statistiques de leur date. Vérifié sur un vrai relevé de 1 000 opérations : crédits et débits identiques à la ligne « Total » du fichier.

### Tableau de bord en dollars (app)
- **Réglages › Devises › « Tableau de bord en dollars ($) »** : convertit d'un coup les budgets, dépenses, revenus et paiements récurrents ; totaux, prévisions, graphiques et alertes du serveur sont alors en $. Marche aussi pour n'importe quelle autre devise du catalogue.
- **Taux de référence intégrés** pour les 18 devises (via le dollar), donc plus besoin de saisir un taux pour commencer. Ce sont des ordres de grandeur, pas des cours en direct : le taux est affiché, modifiable avant de convertir, et ton taux passe toujours avant.
- **Rien n'est perdu** : le montant d'avant reste affiché sous chaque ligne, et repasser dans la devise de départ redonne exactement les montants saisis à l'origine.

### Devises (app)
- **Toute la partie finances accepte une devise.** Une devise principale par espace (budgets, totaux, prévisions, alertes) et 18 devises au catalogue : €, $, FCFA, £, CHF, CAD, MAD, CDF, TND, DZD, NGN, GHS, ZAR, JPY, CNY, INR, BRL, AED. Les anciens espaces gardent leur devise telle quelle.
- **Dépenses, revenus et paiements récurrents peuvent être saisis dans une autre devise.** L'app demande le taux (« 1 $ = … € »), le retient pour la suite, convertit le montant dans la devise principale et garde le montant d'origine, affiché sous la ligne.
- **Réglages › Devises** : choix de la devise principale (les taux sont recalculés, les montants déjà notés ne sont pas convertis) et liste des taux retenus.
- **Saisie en une phrase** : « 20 usd resto » ou « 30 CAD taxi » reconnaissent la devise ; sans taux connu, l'app n'ajoute pas de montant faux et indique où renseigner le taux.
- **Export CSV** : deux colonnes en plus à la fin, « Montant d'origine » et « Devise d'origine ». Les colonnes existantes ne bougent pas.
- **Assistant** : reçoit la devise principale et les taux pour interpréter les montants.

### Page d'accueil (app)
- Les visiteurs non connectés arrivent sur une page de présentation (ce que fait l'app, comment ça marche), avec « Créer mon compte » et « J'ai déjà un compte ». Un lien reçu par email (confirmation, mot de passe oublié, Google) va directement à l'écran de connexion. Une déconnexion ramène à cette page.

### Largeurs harmonisées (app)
- Toutes les vues ont la même largeur de contenu (960 px) ; l'accueil n'est plus plus large que les autres. Les fenêtres (recherche, ajout rapide, actions groupées) font toutes 640 px, les bandeaux 520 px, la carte de célébration 360 px. Les valeurs sont définies une seule fois dans `src/lib/mise-en-page.ts`.

### Synchro entre appareils (app + serveur)
- **Plus d'écrasement entre appareils.** Le serveur numérote chaque version de l'espace (`revision`) et refuse (409) une écriture faite sur une version périmée ; l'app fusionne alors élément par élément (relances, tâches, dépenses, coches d'habitudes…) puis réessaie. Les anciennes versions de l'app continuent de fonctionner (la dernière écriture gagne pour elles).
- Au démarrage, l'app rapproche l'espace de l'appareil et celui du serveur au lieu de garder le plus récent.

### Serveur (me-api)
- Les tâches planifiées (rappels, synchronisation des sources) prennent un **verrou à bail en base** : plusieurs instances ou un redémarrage en plein passage n'envoient plus les notifications en double. `RUN_CRONS=false` désactive les tâches sur une instance.
- Migrations : colonne `Espace.revision` et table `VerrouCron` (à appliquer avec `prisma migrate deploy`).
- Script de **sauvegarde** de la base (`scripts/sauvegarde.sh`, rotation sur 14 sauvegardes), tests automatiques (`npm test`) et README mis à jour.

### Qualité
- App : 26 tests sur la fusion et 14 sur les devises, dont la conversion complète et l'aller-retour (`npm test`).

## 21 octobre 2026
- **Finances : vue Jour**, graphique jour par jour et budget journalier.

## Avant
- Recherche globale (Ctrl+K), version ordinateur, notifications dans l'app et par email, comptes et connexion Google, mission du jour et récompenses, finances (budgets, revenus, récurrents, prévisions et alertes), actions groupées, statistiques, assistant IA, thèmes. Voir le README pour le détail de chaque fonction.
