⚡ SCAMZ-VPN PRO

SCAMZ-VPN est un client de bureau moderne et performant basé sur Electron, conçu pour gérer les tunnels WireGuard avec une interface utilisateur fluide et minimaliste. Il permet une gestion granulaire des serveurs et inclut un outil de test de débit intégré.

🚀 Fonctionnalités

UI/UX Premium : Interface sombre (Glassmorphism) avec animations d'état en temps réel.

Gestion Multi-Serveurs : Tri automatique par pays et par ville basé sur les fichiers de configuration.

Contrôle WireGuard : Installation et désinstallation automatique des services Windows via le binaire officiel.

Speedtest Intégré : Mesurez vos performances de téléchargement et d'envoi en un clic.

Sécurité Native : Isolation du contexte (Context Isolation) et communication IPC sécurisée.

⚠️ Configuration Requise (Important)

Pour des raisons de sécurité évidentes, ce dépôt ne contient aucun fichier de configuration VPN (.conf). Pour utiliser l'application, vous devez fournir vos propres accès.

📥 Comment ajouter vos serveurs :

Générez vos fichiers de configuration (ex: via le dashboard Mullvad VPN ou tout autre fournisseur compatible WireGuard).

Renommez vos fichiers selon la convention suivante pour un affichage optimal dans l'UI :

pays-ville-nom.conf (Exemple : fr-par-001.conf pour France, Paris).

Placez ces fichiers dans le dossier /configs à la racine du projet avant de lancer l'application.

[!CAUTION]
Ne partagez jamais vos fichiers .conf. Ils contiennent vos clés privées. Assurez-vous que le dossier configs/ est bien présent dans votre .gitignore avant tout commit.

🛠️ Installation et Développement

Prérequis

Node.js (v18+)

WireGuard for Windows installé sur votre système (nécessaire pour wg.exe).

Installation

# Cloner le dépôt
git clone [https://github.com/votre-username/scamz-vpn.git](https://github.com/votre-username/scamz-vpn.git)

# Accéder au dossier
cd scamz-vpn

# Installer les dépendances
npm install

# Lancer l'application
npm start


📦 Compilation (Build)

Pour générer un exécutable Windows (.exe) :

npm run build


L'exécutable sera généré dans le dossier /dist.

🛡️ Clause de non-responsabilité (Disclaimer)

Ce projet est fourni à des fins éducatives et de démonstration. L'auteur n'est pas responsable de l'utilisation faite de ce logiciel, ni des éventuelles fuites de données ou problèmes réseau liés aux configurations tierces utilisées.

📝 Licence