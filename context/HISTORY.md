# Workspace History

> Journal chronologique de toutes les sessions et décisions importantes.
> Le plus récent en haut. Mis à jour automatiquement par Claude.
>
> **Comment ça marche :** Quand je lance la commande `/update` après une session importante, ou quand je raconte un changement significatif, Claude ajoute une entrée ici automatiquement. Je n'ai pas à écrire ce fichier manuellement.

---

## 2026-12-12

### Site GBÔ : GBÔ Security devient GBÔ Technology/E-Gym, offres de développeurs, audit des headers de sécurité
- Apprentissage du workflow git manuel (commit/push) à la demande de Cyrille, pour qu'il puisse le refaire seul.
- Pôle GBÔ Security renommé en **GBÔ Technology** sur tout le site (carte d'accueil, page `/poles/technology`, page carrières, filtres) : à la place d'un pôle en pré-lancement avec formulaire liste d'attente, il porte maintenant **E-Gym**, une solution de gestion de salle déjà réelle et déjà présentée ailleurs sur le site (saas-egym.vercel.app). La page du pôle pointe directement vers E-Gym (bouton "Découvrir E-Gym") plutôt que vers une liste d'attente, et reprend la section "Solution pour les salles" dupliquée depuis la page d'accueil. Nettoyage du code mort associé (icônes inutilisées).
- Nouvelle photo fournie par Cyrille (montre connectée + écouteurs sur piste) utilisée pour la carte d'accueil et le hero du pôle Technology.
- Page Carrières : l'offre "Technicien support E-Gym" a été remplacée, à la demande de Cyrille, par trois offres distinctes — **Développeur Full-Stack, Back-end, Front-end** (icône laptop), toutes rattachées au pôle GBÔ Technology. Toutes les offres du site sont passées de "Temps plein" à "Temps partiel".
- Vérification en production (www.gboafricagroup.com) après le déploiement : nouvelles pages et offres bien visibles, ancienne page `/poles/security` renvoie désormais une 404.
- Audit de sécurité à la demande de Cyrille : pas de fuite du `.env` (jamais commité, historique git propre, aucun secret en dur, aucune variable serveur utilisée côté client). Headers de sécurité HTTP du domaine principal (avec et sans www, HTTP et HTTPS) vérifiés et solides : CSP stricte avec nonce, HSTS avec preload, X-Frame-Options DENY, X-Content-Type-Options, Referrer-Policy, Permissions-Policy — cohérents sur toutes les routes testées (pages, assets, API).
- En revanche, **saas-egym.vercel.app** (la page de présentation d'E-Gym, construite sur Lovable) n'a aucun header de sécurité, notamment pas de X-Frame-Options (risque de clickjacking). Cyrille n'a aucun accès à ce projet (ni code, ni Vercel, ni Lovable) pour corriger lui-même : un message prêt à transmettre à la personne qui le gère lui a été fourni, et le suivi est noté en mémoire.

---

## 2026-12-06

### Phoenix Automobile : sortie de dormance et premier cadrage
- Le projet PHENIX (marque automobile ivoirienne), jusque-là en dormance, passe en projet actif à structurer. Il reste indépendant de GBÔ AFRICA GROUP.
- Décisions prises (24/11/2026) : premier produit hybride, démarrage en marque + sous-traitance, segment d'entrée entreprises avec flottes, budget inconnu pour l'instant, 1h30 par jour au maximum.
- Livrables créés dans `livrables/PHOENIX-AUTOMOBILE/` : `00-cadrage.md` (feuille de route en 5 phases, phase 0 de validation sur environ 10 semaines) et `01-etude-marche-v1.md` (première recherche web, plusieurs chiffres à vérifier).
- Constats de l'étude : marché hybride déjà occupé par de nouvelles marques en 2026, électrique plus avancé que l'hybride sur les VTC, tarif douanier des hybrides et contenu du PACI encore à trouver.
- Motorisation remise en question : Cyrille penche pour le 100 % thermique mais n'a pas tranché. Décision : tester thermique, hybride et électrique pendant la phase 0 (protocole dans `02-protocole-phase0.md`) et décider en semaine 10.
- Fichiers créés dans le dossier `Bureau\Phoenix automobile` : `Phoenix-besoin-de-financement.xlsx` (formules, cases à remplir) et `Phoenix-20-entreprises-cibles.docx` (20 entreprises par secteur et priorité, sources, colonnes de suivi des entretiens). TotalEnergies exclu de la liste (employeur de Cyrille). SODECI relevée : a commandé des véhicules Kpandji en août 2025.
- Guide d'entretien créé dans `Bureau\Phoenix automobile\Phoenix-guide-entretien.docx` : règles, phrase d'ouverture, 17 questions communes, fiche des options à montrer, module SODECI (10 questions), modules pour 9 secteurs, fiche de synthèse par entretien.
- Questions pour la douane (13) et le CEPICI (11) rédigées dans `Bureau\Phoenix automobile\Phoenix-questions-douane-CEPICI.docx`, avec règles, phrase d'accroche, documents à demander et fiche de suivi. Point sensible repéré : l'article 6 nouveau du Code (2024) exclut le « conditionnement de produits importés », il faut vérifier que l'assemblage de kits n'y est pas assimilé.
- Prix des concurrents recherchés en ligne (`09-prix-concurrents.md`) : aucune grille officielle publiée. Presse : BYD ATTO 2 DM-i 23,9 M FCFA, SHARK 6 pick-up hybride 41 M, Ti7 42 M, Chery 8 à 28 M pour la gamme. Blog : pick-up chinois et indiens 15 à 28 M, japonais 25 à 35 M. Marché neuf de 16 328 véhicules au premier semestre 2026, BYD 74 véhicules sur la période. Kpandji et Geely : aucun prix trouvé.
- Classeur `Bureau\Phoenix automobile\Phoenix-prix-concurrents.xlsx` créé : 17 pick-up et 20 SUV avec fourchettes, type de source, colonnes de relevés personnels, synthèse par groupe de marques, calcul de la marge brute de Phoenix, et données de marché. Formules testées sur une copie.
- Sources de financement recherchées (`Bureau\Phoenix automobile\Phoenix-sources-de-financement.docx`) : aucun dispositif trouvé pour une simple idée, il faut une société constituée. Pistes : GUDE-PME en premier (point d'entrée unique), crédit bancaire garanti par la SGPME (couverture de 50 à 80 %, guichet Industrie), crédit-bail pour l'outillage, BNI et programme DAICE pour les PME industrielles, BOAD pour les projets de 3 milliards de FCFA ou plus. Critères et taux des crédits aux PME non publiés.
- Règle de mise en page Word fixée par Cyrille : H1 19 pt, H2 15 pt, texte et titres de tableau 12 pt, liens 11 pt, pour tous les nouveaux fichiers. Il a converti lui-même les anciens.
- Planning de la phase 0 créé (`Bureau\Phoenix automobile\Phoenix-planning-phase-0.docx`) : 10 semaines, 5 séances de 1h30 par semaine avec 2 jours de réserve, 15 entretiens d'entreprise (SODECI en semaine 4), 5 de particuliers en semaine 8, guichets en semaine 7, synthèse en semaine 9, décision en semaine 10. GBÔ et le concours restent prioritaires, durée maximale de 12 semaines.
- Questionnaire pour les particuliers créé (`Bureau\Phoenix automobile\Phoenix-questionnaire-particuliers.docx`) : 5 profils à interviewer (2 SUV, 2 pick-up professionnels, 1 acheteur futur), pas de clients de la station, 26 questions dont 12 essentielles, fiche des options, fiche de synthèse. Tous les documents prévus pour la phase 0 sont maintenant prêts.
- Stade précisé par Cyrille : il collecte des informations, mais n'est pas prêt à passer à l'action faute de fonds. Aucun contact avec des constructeurs ou institutions pour l'instant.
- Recherche de partenaires : première liste de constructeurs dans `07-candidats-constructeurs.md` (Foton, JMC, JAC, Chery, Mahindra, ZX Auto, GWM). Quatre à contacter en premier selon ma recommandation : JMC, JAC, Foton, Chery. Aucun contact avant validation de Cyrille.
- Gamme visée : pick-up, berlines et SUV. Analyse dans `05-gamme-vehicules.md`. Décision de Cyrille : pick-up et SUV d'abord, sur la même plateforme technique, berline ensuite. Critères de choix du constructeur partenaire dans `06-criteres-partenaire.md`.
- Modèle corrigé : fabrication à l'étranger, **assemblage en Côte d'Ivoire** (et non simple sous-traitance). Recherche appuyée sur des textes officiels : TEC 2022 de l'UEMOA, kits à 5 % contre 20 % pour un véhicule complet, identique pour toutes les motorisations. Note `04-douane-et-assemblage.md`. Exigence de Cyrille : réponses concrètes et sûres, sans « à vérifier ».
- Cibles précisées : les VTC sont écartés. Priorité aux entreprises avec flotte, puis aux particuliers. Le gouvernement est visé comme soutien et comme client. Note de recherche `03-piste-gouvernement.md` : soutien à chercher tout de suite, vente plus tard. Constat clé : l'État veut 10 % d'électriques dans son parc d'ici 2030, et les aides du PACI semblent viser l'assemblage plutôt que la simple marque (à confirmer auprès des institutions).
- Orthographe de la marque tranchée : **Phoenix** (celle du premier usage), à utiliser pour le dépôt de marque et le nom de domaine.

---

## 2026-08-11

### Avancement du site GBÔ + identité de l'associé
- Site GBÔ : migration Next.js 16 / React 19 (failles npm audit corrigées), bandeau cookies et SEO technique (sitemap, robots.txt, données structurées), police BROAVEN en attente de licence (placeholder Big Shoulders Display en place), nouvelles fonctionnalités inspirées de deux concurrents étudiés (Mon Prof Chez Moi, Domicil'Gym) : profils de coachs publics avec filtre par commune, avis clients modérés par l'admin, page dédiée de recrutement coach. Mentions légales complétées (SARL, capital 1 000 000 FCFA, RCCM CI-ABJ-03-2026-B12-04057) ; DFE et CC encore en attente. Nom de domaine choisi : gboafrica.com (sans accent, pour compatibilité).
- Identité précisée : l'associé et meilleur ami co-fondateur de GBÔ AFRICA GROUP s'appelle **Frédéric TIEMON**, actionnaire à 800 000 FCFA et Gérant de la SARL.

---

## 2026-08-07

### Démarrage de la plateforme digitale GBÔ + premier projet de formation
- Formation dev web : implémentation de Phénix Automobile, un site de vente/location de véhicules (React + Vite), à partir d'un prototype Claude Design généré depuis un prompt préparé ensemble. Dépôt GitHub privé créé et code poussé.
- GBÔ AFRICA GROUP : lecture complète du PRD (cahier des charges fonctionnel et technique) et du prototype Claude Design de la plateforme digitale officielle GBÔ. Implémentation du prototype en Next.js dans `livrables/GBO-AFRICA-GROUP/site-gbo/` : accueil, GBÔ Fitness (sélecteur + tunnel de conversion en 4 étapes), page Entreprise, 5 pôles en pré-lancement avec liste d'attente, pages de contenu et légales, back-office admin avec CRM prospects et gestion des coachs.
- Ce chantier GBÔ est le premier livrable concret du rôle de COO évoqué comme priorité — la suite logique sera de brancher un vrai backend (paiement mobile money, WhatsApp Business, base de données) et de sécuriser le back-office avant toute mise en ligne réelle.

---

## 2026-07-06

### Installation initiale du Jarvis
- Workspace personnalisé pour Cyrille, basé à Abidjan (allers-retours à Bouaké et N'douci)
- Profil principal : Employé (pompiste chez TotalEnergies Côte d'Ivoire), avec un rôle entrepreneurial en parallèle
- Activité : Pompiste (80% du temps) ; actionnaire et COO de GBÔ AFRICA GROUP, SARL sport et bien-être (rôle qui demande le plus d'effort)
- Objectifs court terme identifiés : réussir un concours de la fonction publique, ou à défaut une promotion au poste de caissier ; lancer les activités de GBÔ et générer du revenu
- Vision long terme : revenu stable, compétence reconnue en informatique, stabilité financière
- Projets actifs au démarrage : GBÔ AFRICA GROUP (COO), formation en développement web/application. Projets en dormance : PHENIX (marque automobile ivoirienne), transport par tricycles à N'douci
- Domaine d'aide prioritaire : mener à bien la responsabilité de COO au sein de GBÔ
- Style de communication choisi : mélange selon le contexte, avec franchise
