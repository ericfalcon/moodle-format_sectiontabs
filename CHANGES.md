# Historique des versions

## 1.4.7 (stable) — 23 décembre 2026

- **Onglet au clavier sur téléphone entièrement visible** : dans la barre d'onglets et de sous-onglets qui défile
  sur téléphone, l'onglet qui reçoit le focus pouvait rester en partie caché, le défilement se recalant sur le début
  d'un autre onglet. L'onglet est désormais ramené entièrement en vue, et l'aimantation du défilement est coupée
  tant que le focus est dans la barre (WCAG 2.4.12, niveau AAA).

## 1.4.6 (stable) — 22 décembre 2026

Corrections issues d'un pré-audit d'accessibilité (WCAG 2.2 AA / RGAA 4.1) :

- **Sous-onglets reliés à leur contenu** : le contenu de chaque sous-section porte `role="tabpanel"` et
  `aria-labelledby` vers son sous-onglet, que `aria-controls` désigne ; l'onglet « Tout afficher » désigne tous les
  contenus. Les liens sont refaits quand l'éditeur de cours redessine une sous-section (WCAG 4.1.2, RGAA 7.1).
- **Contraste élevé de Windows** : en couleurs forcées, l'onglet actif et le sous-onglet sélectionné prennent la
  couleur de sélection du système ; le sous-onglet sélectionné ne se distinguait plus des autres (WCAG 1.4.11).
- **Noms longs lisibles** : dans la barre d'onglets, un nom long passe à la ligne et l'onglet grandit, au lieu d'être
  coupé par « … » sur une ligne ; de même dans le menu de gauche et les boutons Précédent / Suivant ; rien n'est
  coupé, même avec le texte à 200 % ou l'espacement du texte
  (WCAG 1.4.12, RGAA 10.12).
- **Mode sombre de Moodle 5.3** : la coche d'avancement (vert « succès ») n'atteignait que 2,6:1 sur le fond sombre
  des onglets ; elle prend en mode sombre la variante lisible de Bootstrap (5,5:1), comme l'index du cours de
  Moodle (WCAG 1.4.11). Le reste du plugin est conforme en mode sombre (axe-core, focus, contrastes).
- **Clavier après un clic sur un onglet** : la page ouverte s'affichait sur les onglets, mais la touche Tab repartait
  du haut de la page. Le focus est désormais placé sur la barre d'onglets, sans faire défiler la page (WCAG 2.4.3).

## 1.4.5 (stable) — 6 décembre 2026

- **JavaScript en modules AMD**, comme le demande la relecture du répertoire des plugins Moodle : les scripts de la
  barre d'onglets (`format_sectiontabs/tabs`) et des sous-onglets (`format_sectiontabs/subtabs`) quittent les
  templates pour `amd/src`, et sont lancés par `js_call_amd()`. Seul reste dans le template le court script qui
  place la page sur les onglets avant son premier affichage : il doit s'exécuter pendant la lecture de la page, ce
  qu'un module AMD, chargé à la fin, ne peut pas faire. Aucun changement de fonctionnement.
- La CI vérifie les modules (ESLint, fichiers compilés à jour).

## 1.4.4 (stable) — 6 décembre 2026

- **La page s'affiche directement sur les onglets** : en 1.4.3, on voyait encore le haut de la page un court
  instant, puis le saut vers les onglets (le navigateur affiche la page avant d'avoir lu le contenu du cours, et ne
  se place sur l'ancre qu'à la fin du chargement). Le navigateur attend désormais la fin du contenu du cours pour
  afficher la page (`<link rel="expect" blocking="render">`, ajouté par un hook à l'en-tête des pages du cours), et
  un court script la place sur les onglets juste avant : la première image est la bonne. Sur une section courte, la
  page garde la hauteur nécessaire pour que les onglets restent en haut de l'écran. Une fois utilisée, l'ancre
  `#sectiontabs` est retirée de l'adresse, pour que le navigateur ne replace pas la page à la fin du chargement.
  Les navigateurs qui ne connaissent pas `blocking="render"` (Firefox, Safari) font comme avant, en plus rapide.

## 1.4.3 (stable) — 5 décembre 2026

- **Plus de défilement depuis le haut de la page** : en 1.4.2, la page s'ouvrait bien sur les onglets, mais on la
  voyait d'abord défiler en douceur depuis le haut (le défilement « smooth » de Bootstrap). Elle s'affiche
  désormais directement sur les onglets.

## 1.4.2 (stable) — 4 décembre 2026

- **Les onglets ouvrent la page sur les onglets** : un clic sur un onglet, sur une entrée du menu de gauche ou sur
  Précédent / Suivant ouvrait la section en haut de la page, et il fallait redescendre jusqu'au contenu. Les liens
  portent désormais l'ancre `#sectiontabs`, placée juste au-dessus des onglets : la page s'ouvre sur les onglets et
  le contenu de la section.

## 1.4.1 (stable) — 2 décembre 2026

- Fichier `LICENSE` (texte de la GNU GPL v3) à la racine du plugin, demandé par la relecture du répertoire des
  plugins Moodle. Le contrôle de la CI vérifie sa présence. Aucun changement de fonctionnement.

## 1.4 (stable) — 27 novembre 2026

- **Intégration avec Épure** : la reprise (« Reprendre où j'en étais ») est lue par une fonction publique du format,
  `get_resume()`, que le thème Épure utilise pour mener son bouton « Continuer » du tableau de bord à la dernière
  section et sous-section consultées. Épure reprend aussi les boutons Précédent / Suivant dans sa barre de navigation
  sur téléphone (Épure 1.56.0 et suivantes).

## 1.3 (stable) — 26 novembre 2026

- **Téléphone** : la barre d'onglets tient sur une ligne qui défile au doigt, l'onglet actif ramené à l'écran
  (aussi pour les sous-onglets).
- **Sections sans onglet** : en onglets personnalisés, les sections qu'aucun onglet n'ouvre sont signalées aux
  enseignants, dans les paramètres du cours et en mode édition au-dessus des onglets.
- **Avancement** : une coche ✓ marque les onglets, les entrées du menu et les sous-onglets dont toutes les activités
  suivies sont terminées (option « Avancement dans les onglets », activée par défaut).
- **« Reprendre où j'en étais »** : sur l'accueil du cours, un bouton ramène l'étudiant à la dernière section et
  sous-section consultées (option activée par défaut ; préférences déclarées à l'API de confidentialité).
- Moodle 4.5 : en « une section par page », les sous-sections affichaient un résumé (nombre d'activités) au lieu de
  leurs activités ; elles affichent désormais leurs activités, comme sur Moodle 5.
- **Tests automatiques** PHPUnit et Behat, lancés par la CI sur Moodle 4.5 et 5.3.

## 1.2 (stable) — 26 novembre 2026

- **Couleur de l'onglet actif reprise du thème par défaut**, toujours modifiable pour le site et pour chaque cours.
  Avec le thème **Épure**, les onglets prennent sa couleur de marque (et le texte lisible associé), en suivant son mode
  sombre, ses préférences d'affichage et les couleurs des entreprises ; ils reprennent aussi ses arrondis, bordures et
  couleur de focus. Avec un autre thème : sa couleur principale (`brandcolor`).
- Soulignement de l'onglet actif : par défaut, la couleur de l'onglet assombrie.
- Mise à niveau : les anciennes couleurs par défaut (jaune `#ecb21e`, soulignement `#2b1a10`), si elles n'avaient pas
  été modifiées, laissent la place aux couleurs du thème.
- Contrôles de visibilité renforcés pour les boutons Précédent / Suivant et les sous-onglets.

## 1.1 (stable) — 18 novembre 2026

- **Compatible de Moodle 4.5 à Moodle 5.3** (testé sur 4.5.16+ et 5.3.1 avec un cours réel de 9 sections et
  38 sous-sections).
- Les onglets de sous-sections mémorisent, pour chaque section, le dernier onglet ouvert ; une sous-section qui vient
  d'être créée s'ouvre automatiquement (aussi sur Moodle 4.5, qui ne l'indique pas dans l'adresse).
- Textes pour lecteurs d'écran masqués par une classe propre au plugin, identique en Bootstrap 4 (Moodle 4.5) et
  Bootstrap 5 (Moodle 5.x).

À savoir pour Moodle 4.5 : l'activité « Sous-section » y est désactivée par défaut
(*Administration du site → Plugins → Activités → Gérer les activités*) ; sans elle, Moodle affiche les sous-sections
comme des sections ordinaires.

## 1.0 (stable) — 17 novembre 2026

Première version stable du format **Onglets et menu de sections** (`format_sectiontabs`) pour Moodle 5.3.

- Barre d'onglets au-dessus de chaque page : un onglet par section, ou **onglets personnalisés** réglés dans les
  paramètres du cours (nom, une ou plusieurs sections, ou adresse web).
- **Menu des sections à gauche** du contenu.
- **Sous-sections en onglets** à l'intérieur d'une section, avec un onglet « Tout afficher » en mode édition.
- **Boutons Précédent / Suivant** : sous-section précédente / suivante, puis section précédente / suivante.
- Couleur de l'onglet actif réglable pour le site et pour chaque cours ; couleur du texte choisie automatiquement
  pour un contraste suffisant.
- Compatible **mode clair et mode sombre** (variables de couleur de Bootstrap).
- Respect des sections cachées et des restrictions d'accès.
- Mode édition : bouton « Ajouter une section » sur les pages de section ; ouverture de l'onglet d'une sous-section
  après son ajout ou sa modification.
- Onglets personnalisés conservés lors d'une sauvegarde / restauration, duplication ou importation du cours.
- Accessibilité vérifiée (WCAG 2.1 / 2.2 AA, clavier, lecteurs d'écran) ; revue de sécurité ; code conforme à
  moodle-cs.

Versions de développement (0.1 à 0.9) : publiées d'abord sous le nom `format_grettabs`, puis `format_sectiontabs`.
