# Lotus Client · Journal des modifications

[Deutsch](../../CHANGELOG.md) · [English](../../docs/en/CHANGELOG.md) · [Français](../../docs/fr/CHANGELOG.md) · [Español](../../docs/es/CHANGELOG.md) · [Italiano](../../docs/it/CHANGELOG.md) · [Português](../../docs/pt/CHANGELOG.md) · [Polski](../../docs/pl/CHANGELOG.md) · [Русский](../../docs/ru/CHANGELOG.md)

[Problèmes connus](KNOWN_ISSUES.md)

## 1.8.17

### Verrouillage des mises à jour par profil

- Le cadenas à côté de la case protège l’addon et ses modules, même après un redémarrage.
- Les mises à jour automatiques et groupées ignorent les addons verrouillés sans alerte. Pour une mise à jour individuelle, une fenêtre explique comment les déverrouiller.
- Les notes de version et les problèmes connus sont disponibles dans les huit langues de l’application.

## 1.8.16

### Localisation

- Catégorie du calendrier « Événements WoW » renommée « Événements à venir ».
- Les liens et la récupération du texte intégral de Wowhead suivent désormais la langue du flux.

### Lotus Connect

- Ajout de sources de téléchargement depuis les pages de projet liées.
- Limitation du cache des réponses API, icônes et objets.

## 1.8.15

### Localisation

- Langues des actualités et diagnostic des articles améliorés.
- Menu des catégories corrigé.
- Chargement des actualités par langue amélioré.
- Points de hauts faits retirés de l’en-tête.
- Événements en double fusionnés.

## 1.8.14

### Localisation

- Traductions et langues de secours améliorées.

## 1.8.13

### Calendrier des événements

- Terminer, rouvrir ou supprimer les événements sélectionnés en groupe.
- Événements terminés sous le calendrier, sélection uniforme et confirmation de suppression.

### Warcraft Logs

- Recherche au-dessus du sélecteur personnage/guilde et filtre de sorts au style Lotus.

### Correctifs

- Types TypeScript de la chronologie des sorts corrigés.

## 1.8.12

### Lotus Studio

- Calendrier des événements
- Favoris
- Warcraft Logs
- Mythic+

## 1.8.11

### Lotus Companion

- Inventaire, banque et monnaies synchronisés depuis les sauvegardes locales même lorsque WoW est fermé.

## 1.8.10

### Performances

- Vérification de l’espace disque, récupération et journal des erreurs améliorés.

### Thème

- Pagination compacte et style uniforme pour objets, banque, inventaire, monnaies, raids et Mythic+. L’or n’est pas cliquable.

### Armurerie

- Résolveur central avec infobulles Wowhead, icônes, couleurs de qualité et secours Blizzard ; infobulles de bijoux enrichies.

### Warcraft Logs

- Difficulté du raid dans la barre supérieure ; durée et date du meilleur parse ; historique défilant avec la page.
- Cartes de groupe Mythic+ simplifiées, hauteur dynamique ; recherche de personnage par Entrée dans Mythic+ et Warcraft Logs.

## 1.8.9

### Performances

- Espace disque insuffisant
- Échec de l’installation

### Thème

- Inventaire et banque avec pagination revue et saisie directe de page.

## 1.8.8

### Performances

- Effets de flou et de fond réduits ; cache API avec regroupement et expiration des requêtes.
- Suppression des vérifications périodiques du jeu ; contrôles de sécurité conservés.

### Mises à jour des addons

- Les mises à jour automatiques utilisent les versions stables et reconnaissent les suffixes de profil.

### Design et interaction

- Champs de recherche à bordure unique uniforme.
- Les cartes d’actualités et listes de personnages affichent le curseur de saisie uniquement pendant le déplacement.
- Inventaire et banque avec pagination revue et saisie directe de page.

### Armurerie et Companion

- Les cartes de hauts faits affichent les points ; les noms fournis par l’API sont réutilisés.
- Or et monnaies dans des tuiles adaptatives de taille identique.
- Les monnaies ouvrent Wowhead avec une icône de lien externe et le survol des objets ; recherche par nom en secours.

### Warcraft Logs

- Filtres de difficulté et libellés de combat revus ; mise à jour de la passerelle requise.

## 1.8.7

### Performances

- Réduction des flous et des arrière-plans fixes.

### Mises à jour des addons

- Mises à jour automatiques limitées aux versions stables avec détection des suffixes de profil.

### Warcraft Logs

- Filtrage côté serveur et affichage des modes normal, héroïque et mythique.

## 1.8.6

### Thème

- Inventaire et banque utilisent le même style de survol et de focus que l’équipement.

### Lotus Connect

- Bouton des paramètres API retiré de Découvrir ; Lotus Connect reste inchangé.

## 1.8.5

### Thème

- Menus, fenêtres, recherches et sélections uniformisés ; mode clair et couleurs améliorés.

### Armurerie

- Favoris avec filtre de faction, glisser-déposer, région, royaume ou règles et spécialisation active.
- Transmogrification dans les infobulles, liens Wowhead directs pour objets et hauts faits ; sans pages intégrées.

### Calculateur de talents

- Icônes de classe, statistiques compactes et ordre vertical des talents avec barre adaptée.

### Lotus Studio

- Disposition ouverte, barres communes et choix du royaume revu ; calendrier supprimé.

### Lotus Companion

- Personnages personnels avec ordre enregistré, filtre de faction, région et royaume ou règles ; vue compacte.

### Bibliothèque

- Mises à jour groupées, comptage des addons et état du jeu revus.

## 1.8.4

### Thème

- Contraste accru des textes, recherches, liens et états en mode clair.
- Tous les dialogues reprennent les en-têtes, barres de défilement et boutons de fermeture des addons.
- Design unifié des fenêtres, menus, boutons et du Studio ; animations et formes corrigées.
- Nouveau thème Azeroth facultatif inspiré de WoW.

### Lotus Companion

- Enregistrement, sélection et suppression de personnages locaux ; noms complets, portraits et icônes de race.
- Inventaire et banque compacts avec icônes et infobulles WoW ; or, argent, cuivre et réputation avec progression.

### Armurerie

- Profil compact, association automatique à l’armurerie, recherche de hauts faits et progression des métiers.

### Calculateur de talents

- Retail et Forever : arbres natifs, infobulles de rang, choix, prérequis et statistiques avec icônes.
- Traductions chargées sans survol ; planification libre et actions de sauvegarde/chargement supprimées.

### Lotus Studio

- Calendrier simplifié ; OAuth Battle.net retiré des personnages ; Mythic+ et Warcraft Logs restent séparés.

### Bibliothèque

- Comptage aligné sur la bibliothèque ; addons actifs et totaux remplacent locaux et gérés.

## 1.8.3

### Lotus Connect

- Lotus Connect avec URL Worker préconfigurée ; configuration API personnalisée facultative.

### Armurerie

- Arbres de talents, statistiques et JcJ compacts, favoris et portraits revus.
- Succès avec critères, état et suppression des doublons ; infobulles aux couleurs de WoW.

### Lotus Studio

- Nouvelle navigation Studio avec armurerie, personnages, calendrier, talents, Mythic+ et Warcraft Logs.
- Mythic+ avec images, score, meilleurs parcours, temps et saisons passées ; affichage et diagnostic Warcraft Logs revus.

### Lotus Companion

- Personnages locaux avec sacs, banque, réputation, monnaies et or ; association armurerie et icônes améliorées.
- Installation et mises à jour Companion dans le client ; icône et description dédiées.

### Calculateur de talents

- Talents natifs Retail et Forever avec points, prérequis, infobulles et sauvegarde ; import/export de codes Retail.

### Hub

- Booty Bay Broker intégré au Hub avec ouverture dans le navigateur.

### Interface et correctifs

- Sélecteur de royaume, calendrier, talents, survol, localisation et téléchargements revus ; corrections TypeScript.

## 1.8.2

### Armurerie

- Caractéristiques principales
- Défense
- Talents héroïques

### Lotus Studio

- Planificateur de talents
- Calendrier des événements
- Hôtel des ventes

## 1.8.1

### Lotus Studio

- Planificateur de talents
- État des API

## 1.8.0

### Lotus Studio

- Préréglages d’addons
- Sauvegardes
- Mises à jour automatiques
- GitHub
- Personnages
- Suivi hebdomadaire
- Calendrier des événements
- Planificateur de talents
- Warcraft Logs
- Mythic+
- Hôtel des ventes
- Butin

### Hub

- Comparer
- Repères
- Non lus
- Favoris

## Résumé des versions précédentes

## 1.7.1

- Personnages favoris avec royaume et région

## 1.7.0

- Ouverture du hub sur l’armurerie

## 1.6.162

- Onglets du portail réorganisés

## 1.6.161

- Carte du portail avec choix de version

## 1.6.160

- Personnages dans le profil

## 1.6.159

- Types de royaumes Blizzard

## 1.6.158

- Fiches compactes et infobulles

## 1.6.157

- Données Blizzard et liste des royaumes

## 1.6.156

- Moteur SimC local commun

## 1.6.155

- Recherche unifiée et diagnostic API

## 1.6.154

- Préparation de l’installation de SimC

## 1.6.153

- Délais API réduits

## 1.6.152

- Erreurs de cache CurseForge isolées

## 1.6.151

- Nouveau nom Lotus Client

## 1.6.150

- Fermeture après confirmation corrigée

## 1.6.149

- Avertissement de fermeture pendant les mises à jour

## 1.6.148

- Clé API personnelle facultative

## 1.6.147

- Armurerie intégrée pour Retail et Forever

## 1.6.146

- Armurerie officielle de WoW

## 1.6.145

- Import Forever selon la version

## 1.6.144

- Chemins de simulation distincts

## 1.6.143

- Limite ZIP portée à 2 Gio

## 1.6.142

- Confirmation de fermeture

## 1.6.141

- Commandes de téléchargement en couleur

## 1.6.140

- État d’installation sur les boutons

## 1.6.139

- Filtre des versions actuelles

## 1.6.138

- Recherche après 300 ms

## 1.6.137

- Retour dans les détails des addons

## 1.6.136

- Liens CurseForge internes

## 1.6.135

- Indicateur d’état persistant

## 1.6.134

- Détection des installations en double

## 1.6.133

- Progression des mises à jour groupées

## 1.6.132

- Actualisation et recherche de mises à jour combinées

## 1.6.131

- Indicateur d’actualisation

## 1.6.130

- Actualisation après désinstallation

## 1.6.129

- Liens des articles et de CurseForge

## 1.6.128

- Style des liens d’actualité

## 1.6.127

- Référence obsolète corrigée

## 1.6.126

- Historique des installations dans les téléchargements

## 1.6.125

- Suspendre, reprendre et annuler les téléchargements

## 1.6.124

- Gestionnaire de téléchargements avec icônes

## 1.6.123

- Liens GitHub officiels

## 1.6.122

- Boutons de mise à jour selon la version

## 1.6.121

- Dialogues harmonisés pour addons et actualités

## 1.6.120

- Traitement des articles Wowhead

## 1.6.119

- Repli sur Wowhead en anglais

## 1.6.118

- RSS Wowhead selon la langue de l’appli

## 1.6.117

- Détection des articles par source

## 1.6.116

- Métadonnées uniformes

## 1.6.115

- Lecteur d’articles intégré

## 1.6.114

- Pied de page des actualités à la une

## 1.6.113

- Lien d’article à la une

## 1.6.112

- Liens d’articles uniformes

## 1.6.111

- Virgule après le jour

## 1.6.110

- Date sans point superflu

## 1.6.109

- Format de date allemand harmonisé

## 1.6.108

- Commande de repli supprimée

## 1.6.107

- Barre de navigation unifiée

## 1.6.106

- Bords de défilement estompés

## 1.6.105

- Erreurs plus claires

## 1.6.104

- Barres de recherche harmonisées

## 1.6.103

- Bouton de date dédié

## 1.6.102

- Actualités à la une en grille 3×2

## 1.6.101

- Actualités en cartes ou liste

## 1.6.100

- Sept derniers jours par défaut

## 1.6.99

- À la une limitée aux correctifs

## 1.6.98

- Flux officiel Icy Veins

## 1.6.97

- Toutes les sources activées par défaut

## 1.6.96

- Catégories d’actualité réorganisées

## 1.6.95

- Flèches de navigation stables

## 1.6.94

- Défilement horizontal des actualités

## 1.6.93

- Actualités alignées à gauche

## 1.6.92

- Catégories vides masquées

## 1.6.91

- Actualités générales séparées

## 1.6.90

- Catégories sur une ligne

## 1.6.89

- Hauteur de grille stable entre pages

## 1.6.88

- Messages de trois secondes avec pause au survol

## 1.6.87

- Trois secondes pour les messages ordinaires

## 1.6.86

- Barres de téléchargement sur les fiches

## 1.6.85

- Progression en bas des cartes

## 1.6.84

- Une vérification par chargement de profil

## 1.6.83

- Versions d’addons regroupées

## 1.6.82

- Menus de sélection de version

## 1.6.81

- Titres cliquables et lancement direct de Forever

## 1.6.80

- Supprimer définitivement les dossiers sans perdre les réglages

## 1.6.79

- Sélection multiple filtrée

## 1.6.78

- Actions et liens des addons revus

## 1.6.77

- Journal adapté au thème

## 1.6.76

- Détails du profil et journal d’installation

## 1.6.75

- À la une de plusieurs sources

## 1.6.74

- Recherche de versions par jeu

## 1.6.73

- Vérification TOC avant installation

## 1.6.72

- Visibilité des erreurs ajustée

## 1.6.71

- Onglet des guides supprimé

## 1.6.70

- Classes et spécialisations regroupées

## 1.6.69

- Messages d’erreur compacts

## 1.6.68

- Suggestions et actualités à la une repliables

## 1.6.67

- Suppression des textes RSS superflus

## 1.6.66

- Nouvelles adresses Wowhead

## 1.6.65

- Liens de classes Icy Veins

## 1.6.64

- Liens directs Forever vers Icy Veins

## 1.6.63

- CurseForge retiré du portail

## 1.6.62

- Liens directs vers les guides

## 1.6.61

- Sous-menu des métiers

## 1.6.60

- Sous-menu classes et spécialisations

## 1.6.59

- Icônes de cartes sans bordure

## 1.6.58

- À la une sans miniatures

## 1.6.57

- Cartes d’actualité plus hautes

## 1.6.56

- En mode sélection, les clics modifient seulement la sélection

## 1.6.55

- Transitions plus fluides

## 1.6.54

- Pagination des actualités à la une

## 1.6.53

- Bouton d’actualisation compact

## 1.6.52

- Plus d’actualités à la une

## 1.6.51

- Suggestions sur trois colonnes

## 1.6.50

- Jusqu’à six actualités sans doublons

## 1.6.49

- Traductions supplémentaires de l’interface

## 1.6.48

- Recherche dans les paramètres

## 1.6.47

- Nouvelles sources et filtres d’actualité

## 1.6.46

- Actualités par thème

## 1.6.45

- Recherches distinctes pour bibliothèque et découverte

## 1.6.44

- Installer la version choisie

## 1.6.43

- Notifications empilées et association Wago

## 1.6.42

- État d’activation local

## 1.6.41

- Largeur adaptative du menu des modules

## 1.6.40

- Menus des modules harmonisés

## 1.6.39

- Menus ouverts vers le haut ou le bas selon la place

## 1.6.38

- Images pleine carte des suggestions

## 1.6.37

- Disposition standard des suggestions

## 1.6.36

- Suggestions compactes et configuration API

## 1.6.35

- Barre de sélection masquable

## 1.6.34

- Sélecteur de vue de la bibliothèque

## 1.6.33

- Six addons compatibles aléatoires

## 1.6.32

- Liste alphabétique

## 1.6.31

- Filtres transparents compacts

## 1.6.30

- Réduction facultative

## 1.6.29

- Journal des téléchargements et erreurs

## 1.6.28

- Barres de recherche et sélection fixes

## 1.6.27

- Fenêtre de détails uniforme

## 1.6.26

- Cases à cocher visibles

## 1.6.25

- Addons non sélectionnés estompés

## 1.6.24

- Catégories principales repliables

## 1.6.23

- Sélection en haut à droite

## 1.6.22

- Descriptions courtes en vue compacte

## 1.6.21

- Liens CurseForge dans toutes les vues

## 1.6.20

- Cartes d’addons plus compactes

## 1.6.19

- Accueil en sections distinctes

## 1.6.18

- Sources de téléchargement dans la bibliothèque

## 1.6.17

- Étiquettes de catégories dans la bibliothèque

## 1.6.16

- Installation groupée filtrée

## 1.6.15

- Mises à jour et installations groupées

## 1.6.14

- Thème caché supplémentaire

## 1.6.13

- Page de téléchargement alternative et file d’attente

## 1.6.12

- Onze niveaux d’échelle

## 1.6.11

- Paramètres et gestion des clés API

## 1.6.10

- Ouvrir les dossiers du jeu et des addons

## 1.6.9

- Enregistrer et réinitialiser les profils

## 1.6.8

- Recherche instantanée dans le journal

## 1.6.7

- Vérifier les archives GitHub et expliquer les refus

## 1.6.6

- Titre à côté de l’icône

## 1.6.5

- Titres stables au survol

## 1.6.4

- Texte agrandi et notes de version séparées

## 1.6.3

- Bordures superflues supprimées

## 1.6.2

- Association des sources par TOC

## 1.6.1

- Sources alternatives Wago, WoWInterface et WowUp

## 1.6.0

- Liens officiels et vérification des versions

## 1.5.9

- Versions compatibles et contrôles ZIP/SHA-1

## 1.5.8

- En-tête des paramètres harmonisé

## 1.5.7

- Gestion des erreurs HTTP 401 et 403

## 1.5.6

- Installations réussies consignées

## 1.5.5

- Téléchargements actifs dans la barre latérale

## 1.5.4

- Requêtes API simultanées limitées

## 1.5.3

- Téléchargements successifs

## 1.5.2

- Actions groupées sur les addons installés

## 1.5.1

- Fenêtre de désinstallation revue

## 1.5.0

- Versions GitHub comme source de téléchargement

## 1.4.26

- Détails des addons en un clic

## 1.4.25

- Historique des versions précédentes

## 1.4.24

- Problèmes connus et solutions de contournement

## 1.4.23

- Notes de version au premier lancement après mise à jour

## 1.4.22

- Configuration avec validation de clé API

## 1.4.21

- Cartes adaptées à la largeur de fenêtre

## 1.4.20

- Masquage automatique du volet droit de la carte

## 1.4.19

- Passage à WOWMAP.GG

## 1.4.18

- Carte Forever remplacée

## 1.4.17

- Cartes interactives

## 1.4.16

- Opacité des fenêtres ajustée

## 1.4.15

- Téléchargement automatique sur GitHub

## 1.4.14

- Arrière-plan ajusté

## 1.4.10–1.4.13

- Détails compacts avec auteurs et téléchargements

## 1.4.9

- Sélection des catégories revue

## 1.4.8

- Lancement via Battle.net

## 1.4.6–1.4.7

- Indicateur de mise à jour et notifications compactes

## 1.4.5

- Descriptions intégrées des addons

## 1.4.0–1.4.4

- Design et animations harmonisés

## 1.3.x

- Actualités Wowhead, filtres de profil et portail

## 1.2.x

- Interface et arrière-plans personnalisables

## 1.1.x

- Recherche CurseForge et versions compatibles

## 1.0.x

- Détection des profils WoW et gestion des addons
