# Ndeletik — Plan de refonte UI/UX inspirée de Linktree

> **Document de pilotage** — référence de travail : `master`  
> **Priorité validée :** UI/UX  
> **État :** plan initial établi à partir d'une première analyse statique du dépôt Ndeletik et de la documentation publique officielle de Linktree. Les tâches restent à réaliser et à valider.

## 1. Objectif

Faire évoluer Ndeletik vers une expérience de création de page personnelle plus claire, plus visuelle, plus fluide et plus professionnelle, en étudiant les principes d'expérience utilisateur de Linktree.

Ndeletik doit conserver sa propre identité, ses fonctionnalités, son modèle de données et sa stack. L'objectif est de comprendre les mécanismes qui rendent Linktree facile à utiliser, puis de concevoir une solution originale adaptée à Ndeletik.

### Règles non négociables

- Ne pas copier le code source, les composants, les styles, les assets, les textes ou l'architecture interne de Linktree ou de REA.
- S'inspirer uniquement de principes observables : hiérarchie visuelle, parcours, organisation des commandes, aperçu, personnalisation, feedback et responsive design.
- Préserver les fonctionnalités métier existantes, les données utilisateur, les plans et leurs restrictions.
- Ne pas modifier les règles métier, les API, Supabase, les paiements, les statistiques ou les permissions dans un lot purement UI.
- Ne supprimer aucune fonctionnalité existante sans décision explicite.
- Ne jamais travailler directement sur `master` pour les lots de développement.
- Aucun merge vers `master` sans revue, vérifications et autorisation.
- Respecter les consignes du fichier `AGENTS.md` : avant toute modification Next.js, consulter la documentation correspondant à la version réellement installée dans `node_modules/next/dist/docs/`.
- Ne jamais exposer de secrets ou de variables d'environnement dans les rapports, captures ou commits.

## 2. Références et méthode d'étude

### 2.1 Références

- **Ndeletik :** dépôt `KingMadova/Ndeletik`, branche de référence `master`.
- **REA :** [morluto/rea](https://github.com/morluto/rea), outil de rétro-ingénierie et d'inspection d'applications. Il ne s'agit pas du code source de Linktree.
- **Linktree :** [site officiel](https://linktr.ee/) et [centre d'aide officiel](https://linktr.ee/help/).

REA décrit une méthode d'investigation fondée sur l'observation d'une application cible, l'examen de son comportement, la collecte d'éléments de preuve et l'explicitation des limites de l'analyse. Cette méthode peut guider notre benchmark. L'utilisation effective de son CLI/MCP nécessitera un environnement local autorisé et configuré ; aucune installation ni exécution locale n'est présumée dans le présent audit.

### 2.2 Protocole de benchmark Linktree

- [ ] Observer la page publique sur ordinateur et mobile.
- [ ] Observer le parcours de création et d'édition d'une page, dans un compte de test autorisé.
- [ ] Cartographier les écrans, les onglets, les menus, les états vides, les modales et les confirmations.
- [ ] Examiner le comportement de l'aperçu en direct pendant l'édition.
- [ ] Comparer les variantes de présentation du profil, des liens, des collections et des médias.
- [ ] Relever les comportements responsive, clavier, focus, chargement et erreurs.
- [ ] Capturer uniquement des éléments utiles à l'analyse, sans données personnelles de tiers.
- [ ] Pour chaque idée retenue, documenter : observation, intérêt UX, adaptation Ndeletik, coût/risque et critère de validation.

### 2.3 Principes Linktree à étudier (sans reproduction littérale)

- Édition séparée entre contenu des liens et apparence/design.
- Aperçu du profil visible pendant la configuration, avec adaptation desktop/mobile.
- Thèmes de départ et personnalisation contrôlée des couleurs, typographies, boutons et fonds.
- Plusieurs compositions de l'en-tête : identité compacte, visuel large, bannière ou portrait.
- Différents formats de liens : bouton compact et carte mise en avant avec média et appel à l'action.
- Vignettes cohérentes avec le contenu et ratios adaptés selon le format.
- Regroupement de liens par collections, lorsque cela améliore réellement la navigation.
- Réorganisation simple et mise en évidence des liens prioritaires.
- Icônes sociales accessibles sans encombrer la zone principale.
- Hiérarchie claire entre identité, réseaux, contenu et actions de conversion.
- Aide contextuelle, états vides utiles, sauvegarde explicite et retour visuel après action.
- Contrôle de lisibilité : contraste, longueur des libellés, densité et cohérence graphique.

Les fonctionnalités payantes de Linktree ne doivent pas être considérées automatiquement comme des exigences pour Ndeletik. Toute proposition doit être confrontée aux plans, limites et objectifs propres à Ndeletik.

## 3. État UI/UX de Ndeletik — première lecture de master

### 3.1 Fondations déjà présentes

- [x] Moteur de rendu public centralisé : `src/components/profile/ProfileRenderer.tsx`.
- [x] Feuille de style du profil : `src/components/profile/profile.css`.
- [x] Système de thèmes et de tokens dans `src/lib/themes/`.
- [x] Sélecteur de thèmes : `src/components/editor/ThemeSelector.tsx`.
- [x] Aperçu en direct : `src/components/dashboard/LivePreview.tsx`.
- [x] Éditeur et gestion des blocs/liens : `src/components/dashboard/BlocksEditor.tsx`, `LinkItem.tsx`, `AddBlockModal.tsx`.
- [x] Réorganisation par glisser-déposer sur la page des liens.
- [x] Plusieurs layouts publics déjà gérés : pills, cards, grid et banners.
- [x] Images, icônes, sous-titres, liens mis en avant et blocs de contenu déjà prévus.
- [x] Navigation et composants UI partagés dans `src/components/ui/`.

### 3.2 Points à examiner avant de redessiner

- [ ] Cohérence visuelle entre dashboard, éditeur, sélecteur de thèmes et profil public.
- [ ] Qualité et ergonomie du parcours mobile, notamment l'édition avec aperçu.
- [ ] Lisibilité et densité des écrans lorsque l'utilisateur possède beaucoup de liens.
- [ ] Découvrabilité des actions principales : ajouter, modifier, désactiver, réordonner, prévisualiser.
- [ ] États vides, chargement, sauvegarde, succès, échec et limites de plan.
- [ ] Cohérence des contrôles de personnalisation et visibilité des changements en direct.
- [ ] Accessibilité clavier, focus, contrastes, libellés et zones tactiles.
- [ ] Présentation des blocs non-liens (FAQ, offre, contact, statistiques, newsletter, etc.).
- [ ] Différences de rendu entre aperçu, page publiée et différents thèmes.
- [ ] Compatibilité des améliorations avec les profils multiples et les plans existants.

## 4. Direction UX proposée pour Ndeletik

La direction recommandée est un éditeur centré sur le résultat : l'utilisateur doit comprendre immédiatement ce qu'il construit et voir l'effet de ses changements sans perdre le fil de son travail.

### 4.1 Structure fonctionnelle cible

- **Contenu :** gestion des liens et des blocs, ajout, édition, activation, ordre et regroupement.
- **Apparence :** choix du thème, identité visuelle, typographie, couleurs, boutons, arrière-plan et disposition.
- **Aperçu :** rendu fidèle du profil publié, avec bascule mobile/desktop si techniquement pertinente.
- **Profil public :** page rapide, lisible, mobile-first, avec une hiérarchie claire et des actions faciles à toucher.
- **Aide et feedback :** états vides guidés, messages de confirmation, erreurs compréhensibles et indications sur les limites du plan.

### 4.2 Priorités UX

1. Réduire le nombre d'étapes pour ajouter et publier un premier lien.
2. Garder le contexte de l'utilisateur pendant l'édition : aperçu visible et changements compréhensibles.
3. Faire ressortir le contenu important sans transformer la page en catalogue désordonné.
4. Rendre la personnalisation accessible aux débutants, sans supprimer les options avancées existantes.
5. Garantir une expérience mobile aussi soignée que l'expérience desktop.
6. Préserver les performances, la lisibilité et l'accessibilité.

## 5. Plan de travail par lots

### Lot 0 — Audit visuel et cadrage

- [ ] Parcourir toutes les pages publiques, dashboard, éditeur, thèmes, onboarding et administration sur `master`.
- [ ] Établir un inventaire des composants réutilisables et des styles globaux.
- [ ] Produire une matrice écran × fonctionnalité × état × viewport.
- [ ] Réaliser le benchmark Linktree selon le protocole de la section 2.
- [ ] Identifier les écarts UX de Ndeletik, classés par impact utilisateur.
- [ ] Définir les écrans de référence et les critères d'acceptation avant toute implémentation.

**Livrables :** inventaire UI, matrice de benchmark, liste priorisée des écarts et proposition de direction artistique.

### Lot 1 — Design system Ndeletik

- [ ] Auditer les tokens de couleur, typographie, espacement, rayons, ombres et états.
- [ ] Définir les règles communes de boutons, champs, cartes, badges, menus, onglets et modales.
- [ ] Harmoniser les composants de `src/components/ui/`.
- [ ] Définir les variantes de composants et leurs états : normal, hover, focus, actif, désactivé, chargement et erreur.
- [ ] Vérifier les contrastes, la cohérence et les comportements responsive.
- [ ] Documenter les règles de design pour éviter les styles isolés et les duplications.

**Livrables :** système de tokens cohérent, bibliothèque UI harmonisée et documentation concise.

### Lot 2 — Dashboard et navigation

- [ ] Revoir la structure générale du dashboard et la hiérarchie de navigation.
- [ ] Clarifier la page d'accueil du dashboard et les actions prioritaires.
- [ ] Harmoniser les titres, descriptions, actions de page et zones de contenu.
- [ ] Améliorer les vues mobile/tablette et les menus adaptés aux petits écrans.
- [ ] Uniformiser les états de chargement, absence de données, erreur et succès.
- [ ] Vérifier que les améliorations ne changent pas les permissions ou les règles métier.

**Fichiers à examiner en priorité :** `src/components/dashboard/DashboardShell.tsx`, `src/components/dashboard/nav.ts`, `src/app/dashboard/**`, `src/components/ui/`.

### Lot 3 — Expérience d'édition des liens et blocs

- [ ] Simplifier visuellement l'ajout d'un lien et la sélection d'un type de bloc.
- [ ] Rendre les cartes de liens plus scannables : titre, destination, type, état et actions.
- [ ] Améliorer l'édition sans surcharge d'informations.
- [ ] Rendre le glisser-déposer compréhensible et utilisable au clavier ou par alternative accessible.
- [ ] Étudier des regroupements/collections visuels, sans imposer une modification du modèle de données avant audit.
- [ ] Clarifier les liens mis en avant, les vignettes et les appels à l'action.
- [ ] Prévoir des états vides et des aides courtes pour les nouveaux utilisateurs.
- [ ] Vérifier les limites de plan sans modifier leur logique.

**Fichiers à examiner en priorité :** `src/app/dashboard/page.tsx`, `src/components/dashboard/BlocksEditor.tsx`, `LinkItem.tsx`, `AddBlockModal.tsx`, `LinkTemplates.tsx`, `blockMeta.ts`.

### Lot 4 — Personnalisation et aperçu

- [ ] Repenser l'organisation du sélecteur de thèmes.
- [ ] Présenter les thèmes avec des aperçus comparables et des informations de disponibilité compréhensibles.
- [ ] Structurer les contrôles par catégories : identité, couleurs, typographie, boutons, arrière-plan et disposition.
- [ ] Garder un aperçu synchronisé avec les modifications locales.
- [ ] Étudier une bascule d'aperçu mobile/desktop.
- [ ] Clarifier la différence entre thème sélectionné, thème appliqué et modifications non enregistrées.
- [ ] Améliorer le retour de sauvegarde et la possibilité de réinitialiser.
- [ ] Préserver le système existant de plans, tokens personnalisés et résolution des thèmes.

**Fichiers à examiner en priorité :** `src/components/editor/ThemeSelector.tsx`, `src/components/dashboard/LivePreview.tsx`, `src/lib/themes/`, `src/app/dashboard/themes/page.tsx`, `src/app/preview/`.

### Lot 5 — Profil public

- [ ] Évaluer les variantes d'en-tête et retenir une gamme cohérente propre à Ndeletik.
- [ ] Optimiser la hiérarchie identité → bio → réseaux → contenu → actions.
- [ ] Améliorer la différenciation visuelle entre liens classiques, liens mis en avant et blocs éditoriaux.
- [ ] Vérifier les images, ratios, recadrages et solutions de repli.
- [ ] Vérifier les layouts sur petits écrans et grands écrans.
- [ ] Soigner les interactions tactiles, focus, animations discrètes et préférences de mouvement réduit.
- [ ] Préserver le suivi des clics, les URLs sûres, les badges et les restrictions de plan.

**Fichiers à examiner en priorité :** `src/components/profile/ProfileRenderer.tsx`, `profile.css`, `src/app/[handle]/page.tsx`, `src/lib/themes/`.

### Lot 6 — Finition, accessibilité et validation

- [ ] Vérifier les pages sur mobile étroit, mobile large, tablette et desktop.
- [ ] Vérifier clavier, focus visible, lecteurs d'écran, labels et contrastes.
- [ ] Vérifier les états vides, erreurs réseau, sauvegarde et limites de plan.
- [ ] Vérifier que l'aperçu correspond au rendu public.
- [ ] Contrôler les performances et éviter les animations coûteuses.
- [ ] Exécuter lint, TypeScript, tests et build selon les scripts réellement compatibles avec Next.js installé.
- [ ] Effectuer une revue visuelle avant/après et corriger les régressions.
- [ ] Documenter les fichiers touchés, les décisions, les limites et les tests effectués.

## 6. Critères d'acceptation transversaux

Un lot UI/UX n'est considéré comme terminé que si :

- [ ] Les parcours concernés sont utilisables sur mobile et desktop.
- [ ] Les fonctionnalités existantes du périmètre fonctionnent toujours.
- [ ] Aucun changement non prévu de logique métier, données, permissions ou API n'a été introduit.
- [ ] Les états de chargement, succès, erreur, vide et désactivé sont traités.
- [ ] Les interactions sont accessibles au clavier et les contrôles ont des libellés pertinents.
- [ ] Le rendu reste lisible avec du contenu long, des images absentes et un grand nombre de liens.
- [ ] Le comportement des plans et des thèmes verrouillés reste cohérent.
- [ ] Les vérifications techniques applicables sont passées et les résultats sont consignés.
- [ ] Le diff a été relu et le lot est prêt pour une revue avant merge.

## 7. Stratégie Git et sécurité du périmètre

- Branche de référence : `master`.
- Branche de travail proposée pour le chantier UI : `feat/ui-linktree-inspired`.
- Ne pas fusionner la branche historique `feat/fitness-atelier-themes` automatiquement : elle est divergente de `master` et doit faire l'objet d'une revue distincte.
- Un lot = un périmètre de changement identifiable et révisable.
- Commits descriptifs et limités au lot.
- Aucun changement de schéma Supabase, de politique RLS, d'API, d'authentification ou de facturation dans les lots UI sans validation séparée.
- Aucun merge sans vérification du diff, tests applicables et accord explicite.

## 8. Points techniques à garder sous surveillance

- Le dépôt déclare Next.js `^16.4.3` et un script `lint: next lint` ; vérifier la compatibilité réelle du script avec la version installée avant de l'utiliser.
- Le dépôt déclare React 19 mais `@types/react` et `@types/react-dom` en version 18 ; vérifier les types installés et les erreurs réelles avant toute mise à niveau.
- Le fichier `AGENTS.md` demande explicitement de lire la documentation locale de la version Next.js installée avant d'écrire du code.
- Le présent audit est statique et distant : aucun build, test, lint ou contrôle visuel local n'a encore été exécuté.
- Les règles RLS et la configuration réelle de Supabase ne peuvent pas être certifiées uniquement à partir des fichiers actuellement versionnés.

## 9. Journal des décisions et progression

| Date | Décision / constat | État |
|---|---|---|
| 2026-11-28 | Priorité UI/UX confirmée par le propriétaire du projet | Validé |
| 2026-11-28 | Branche de référence confirmée : `master` | Validé |
| 2026-11-28 | `morluto/rea` identifié comme outil de rétro-ingénierie, pas comme dépôt de Linktree | Vérifié |
| 2026-11-28 | Documentation officielle Linktree consultée pour les principes de design, thèmes, layouts et organisation des liens | Première étude |
| 2026-11-28 | Première lecture statique des composants UI Ndeletik effectuée | En cours |
| À planifier | Benchmark visuel complet de Linktree et de Ndeletik | À faire |
| À planifier | Validation de la direction artistique et du périmètre du Lot 1 | À faire |
| À planifier | Création de la branche de travail UI dédiée | À faire |

---

**Statut global :** cadrage initial réalisé ; audit visuel détaillé, maquettes, implémentation et validation restent à faire.  
**Règle de pilotage :** mettre à jour cette feuille de route à la fin de chaque lot, sans déclarer une tâche terminée avant vérification.
