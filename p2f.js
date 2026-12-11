/* Pando2 - Formation pack crèches & petites écoles
   Contenu (MODULES, FAQ) + moteur. S'affiche dans <div id="p2f"></div>.
   P2F_BASE (optionnel) : URL de base des images et vidéos, ex. "https://cdn.exemple.com/p2f/". */
(function(){
var BASE=window.P2F_BASE||'';
function IMG(n){return BASE+'images/'+n}
function VSRC(n){return BASE+'videos/'+n+'.mp4'}

/* ---------- Icônes ---------- */
var IC={
router:'<rect x="2" y="14" width="20" height="8" rx="2"/><path d="M6 18h.01M10 18h.01M15 10v4M17.8 7.2a4 4 0 0 0-5.6 0M20.7 4.3a8 8 0 0 0-11.3 0"/>',
sensor:'<rect x="5" y="3" width="14" height="18" rx="3"/><path d="M9 7h6M9 10.5h6M9 14h3"/><circle cx="15.5" cy="17" r="1"/>',
laptop:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M2 20h20"/>',
clip:'<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>',
file:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
check:'<path d="M20 6 9 17l-5-5"/>',x:'<path d="M18 6 6 18M6 6l12 12"/>',
info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
alert:'<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',
bulb:'<path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/>',
clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
right:'<path d="M5 12h14M12 5l7 7-7 7"/>',left:'<path d="M19 12H5M12 19l-7-7 7-7"/>',
play:'<path d="M7 4v16l13-8z"/>',
signal:'<path d="M5 12.6a11 11 0 0 1 14 0M1.4 9a16 16 0 0 1 21.2 0M8.5 16.1a6 6 0 0 1 7 0M12 20h.01"/>',
cal:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
help:'<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/>',
pen:'<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
mail:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
chat:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
poster:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h4"/>',
done:'<circle cx="12" cy="12" r="10"/><path d="m8 12 3 3 5-6"/>'
};
function ic(n){return '<svg class="p2f-ic" viewBox="0 0 24 24" aria-hidden="true">'+IC[n]+'</svg>'}

/* ---------- Briques de contenu ---------- */
function OL(a){return '<ol class="p2f-ol">'+a.map(function(x){return '<li><div>'+x+'</div></li>'}).join('')+'</ol>'}
function UL(a){return '<ul class="p2f-ul">'+a.map(function(x){return '<li><div>'+x+'</div></li>'}).join('')+'</ul>'}
function H(t){return '<h3>'+t+'</h3>'}
function P(t){return '<p>'+t+'</p>'}
function CALL(k,t,x){var i={i:'info',w:'alert',g:'check',r:'alert',t:'bulb'}[k];return '<div class="p2f-call '+(k==='i'||k==='t'?'':k)+'">'+ic(i)+'<div>'+(t?'<strong class="p2f-ct">'+t+'</strong>':'')+x+'</div></div>'}
function TBL(h,r){return '<table class="p2f-tbl"><thead><tr>'+h.map(function(x){return '<th>'+x+'</th>'}).join('')+'</tr></thead><tbody>'+r.map(function(row){return '<tr>'+row.map(function(c){return '<td>'+c+'</td>'}).join('')+'</tr>'}).join('')+'</tbody></table>'}
function GAL(a){return '<div class="p2f-gal">'+a.map(function(x){return '<figure><img src="'+IMG(x[0])+'" alt="'+x[1]+'" loading="lazy"><figcaption>'+x[1]+'</figcaption></figure>'}).join('')+'</div>'}
function SHOT(n,c){return '<figure><img class="p2f-shot" src="'+IMG(n)+'" alt="'+c+'" loading="lazy">'+(c?'<figcaption style="font-size:13px;color:#666E8A;margin-top:8px;text-align:center">'+c+'</figcaption>':'')+'</figure>'}
function VID(n,t){return '<div class="p2f-video"><div class="p2f-vh"><i>VIDÉO</i>'+t+'</div><video src="'+VSRC(n)+'" muted autoplay loop playsinline controls preload="metadata"></video></div>'}
function FIELDS(a){return '<dl class="p2f-fields">'+a.map(function(x){return '<div><dt>'+x[0]+'</dt><dd>'+x[1]+'</dd></div>'}).join('')+'</dl>'}
function DD(ok,ko){return '<div class="p2f-dd"><div class="ok"><h4>'+ic('check')+'À faire</h4>'+UL(ok)+'</div><div class="ko"><h4>'+ic('x')+'À éviter</h4>'+UL(ko)+'</div></div>'}
function LED(c,t){return '<span class="p2f-led" style="background:'+c+'"></span><b>'+t+'</b>'}
var GREEN='#22C55E',YEL='#FACC15',ORA='#FB923C',RED='#EF4444',FUC='#D946EF',WHITE='#E5E7EB';

/* Étape partagée : vérifier la remontée (placée différemment selon le pack) */
function remontee(pack){return {t:"Vérifier la remontée des données",tags:[[pack==='A'?'Votre pack : capteur volant':'Votre pack : un capteur par salle','n'],['3 min']],pack:pack,
 lead:"Avant de mesurer, assurez-vous que la plateforme Pando2 reçoit bien les mesures"+(pack==='A'?' de votre capteur.':' de chaque capteur.'),
 body:VID('remontee',"Vérifier la remontée des données")
 +H("Comment faire")+OL(["Connectez-vous à l'application Pando2 depuis votre navigateur (ordinateur ou téléphone).","Sur le <b>Tableau de bord</b>, cliquez sur votre établissement dans la liste des sites.","Ouvrez l'espace équipé du capteur"+(pack==='B'?' (la salle que vous avez renommée)':'')+".","Regardez la mention <b>« Dernières données il y a … minutes »</b> sous le nom de l'espace : si elle s'affiche, le capteur communique.","Cliquez sur les <b>paramètres mesurés</b> (température, humidité, CO₂) pour afficher les courbes des données."])
 +CALL('w',"La première remontée peut prendre 20 à 30 minutes","Ensuite, le capteur envoie une mesure toutes les 10 minutes. Si rien n'apparaît au bout de 30 minutes, vérifiez les voyants de la passerelle (module 1) et la LED du capteur, puis contactez le support.")
 +(pack==='B'?CALL('t',"Astuce","Vérifiez chaque salle une par une : un capteur qui ne remonte pas se repère tout de suite."):'')}}

/* ---------- Modules ---------- */
var MODULES=[
{n:1,icon:'router',title:"Installer la passerelle",short:"Le boîtier qui transmet les mesures de vos capteurs à Pando2.",dur:"5 min",steps:[
 {t:"Choisir l'emplacement",tags:[['Avant de commencer']],lead:"La passerelle reçoit les mesures de tous les capteurs et les envoie à Pando2 par le réseau mobile (4G). Une seule passerelle suffit pour tout l'établissement.",
  body:GAL([['passerelle.png','La passerelle'],['passerelle_plafond.png','Fixée au plafond'],['passerelle_mur.png','Fixée au mur']])
  +H("Où l'installer ?")+DD(["Une pièce <b>centrale</b>, pour être à portée de tous les capteurs","Une pièce <b>sécurisée</b>, de préférence non occupée par les enfants (bureau, local technique)","À proximité d'une prise électrique","Posée sur un bureau, ou fixée au mur ou au plafond"],["Une pièce accessible aux enfants","L'intérieur d'une armoire métallique","Un sous-sol ou une pièce isolée au bout du bâtiment"])},
 {t:"Brancher la passerelle",tags:[['Installation'],['2 min']],lead:"Il n'y a rien à configurer : la passerelle se connecte seule au réseau mobile.",
  body:OL(["Raccordez le câble d'alimentation à la passerelle.","Branchez-la sur une prise électrique.","Patientez environ 2 minutes, le temps qu'elle démarre et se connecte."])
  +CALL('g',"Aucune configuration","Pas de wifi, pas de câble réseau, pas de mot de passe. Laissez-la branchée en permanence : c'est elle qui transmet toutes les mesures.")},
 {t:"Vérifier les voyants",tags:[['Contrôle']],lead:"Les voyants indiquent si la passerelle est bien connectée.",
  body:TBL(['Voyants','Signification','Que faire ?'],[[LED(GREEN,'2 voyants verts fixes'),'Connectée','Rien, tout fonctionne. Passez au module 2.'],[LED(RED,'Rouge fixe ou éteint'),'Non connectée','Vérifiez la prise, puis rapprochez la passerelle d\'une fenêtre.'],[LED(RED,'Rouge clignotant'),'Mise à jour en cours','Patientez, ne la débranchez pas.']])
  +CALL('w',"Toujours pas de voyants verts ?","Contactez le support via le chatbot de l'application Pando2 ou à contact@pando2.com.")}
]},
{n:2,icon:'sensor',title:"Installer les capteurs CO₂",short:"Allumer le capteur, choisir les pièces à mesurer et bien le placer.",dur:"15 min",steps:[
 {t:"Allumer le capteur",tags:[['Mise en route']],lead:"Le capteur s'allume avec un aimant. L'aimant n'est pas fourni dans le pack : pensez à vous en munir avant de commencer.",
  body:GAL([['capteur.png','Le capteur CO₂']])
  +OL(["Posez l'aimant sur le <b>losange</b> du capteur et maintenez-le <b>6 secondes</b>.","La LED s'allume en "+LED(WHITE,'blanc')+" puis en "+LED(GREEN,'vert')+" : le capteur est allumé.","La LED devient "+LED(FUC,'fuchsia')+" : le capteur cherche le réseau, patientez.","La LED indique ensuite la qualité du réseau : "+LED(GREEN,'vert')+" bonne, "+LED(YEL,'jaune')+" moyenne, "+LED(ORA,'orange')+" faible."])
  +CALL('t',"Réseau faible ?","Si la LED reste orange ou fuchsia, rapprochez le capteur de la passerelle."),
 },
 {t:"Lire la LED du capteur",tags:[['Comprendre']],lead:"Une fois connecté, le capteur indique le niveau de CO₂ de la pièce par la couleur de sa LED, toutes les 5 secondes.",
  body:TBL(['Couleur','Niveau de CO₂','Ce que ça veut dire'],[[LED(GREEN,'Vert'),'moins de 400 ppm','Air très bien renouvelé'],[LED(YEL,'Jaune'),'400 à 600 ppm','Bon'],[LED(ORA,'Orange'),'600 à 1 000 ppm','Pensez à aérer'],[LED(RED,'Rouge'),'plus de 1 000 ppm','Aérez maintenant']])
  +CALL('i',"Le CO₂, indicateur du renouvellement de l'air","Plus il y a de monde dans une pièce peu aérée, plus le taux de CO₂ monte. Il s'exprime en ppm (parties par million). Le capteur envoie une mesure à la plateforme toutes les 10 minutes.")},
 remontee('A'),
 {t:"Quelles pièces mesurer ?",tags:[['Règle d\'échantillonnage']],lead:"Pour l'évaluation annuelle (EMA), le CO₂ doit être mesuré dans un nombre minimum de pièces accueillant des enfants : salles d'activité, salles de classe, dortoirs…",
  body:TBL(['Nombre de pièces','Pièces à mesurer'],[['<b>Moins de 6</b>','Toutes les pièces'],['<b>6 ou plus</b>','50 % des pièces, avec un <b>minimum de 5</b> et un <b>maximum de 20</b>']])
  +H("Exemples")+'<div class="p2f-ex"><div><b>4</b>pièces → 4 à mesurer</div><div><b>8</b>pièces → 5 à mesurer</div><div><b>30</b>pièces → 15 à mesurer</div><div><b>50</b>pièces → 20 à mesurer</div></div>'
  +CALL('t',"Bon à savoir","L'application calcule automatiquement le nombre minimum de pièces à évaluer quand vous créez le formulaire (module 3). Privilégiez les pièces les plus occupées.")},
 {t:"Mesurer pièce par pièce",pack:'A',tags:[['Votre pack : capteur volant','n'],['2 h min. par pièce']],lead:"Avec un seul capteur, vous le déplacez de pièce en pièce. Chaque mesure doit durer au moins 2 heures.",
  body:OL(["Placez le capteur dans la première pièce à mesurer (voir l'étape suivante pour le bon emplacement).","<b>Notez la date et l'heure</b> de début de mesure : vous les indiquerez dans le formulaire.","Laissez-le au moins 2 heures, pièce <b>occupée normalement</b> (entre la moitié et une fois et demie l'effectif prévu) et chauffage en marche en période de chauffe.","Passez à la pièce suivante et recommencez."])
  +CALL('w',"Notre conseil : laissez-le une journée","Laissez de préférence le capteur une journée entière dans chaque pièce. Vous pourrez ensuite choisir, dans les données, la période de 2 h la plus représentative de l'occupation.")
  +CALL('t',"Organisez-vous","Avec 5 pièces à mesurer et une journée par pièce, comptez environ une semaine de mesures.")},
 {t:"Un capteur dans chaque salle",pack:'B',tags:[['Votre pack : un capteur par salle','n']],lead:"Chaque capteur reste installé dans sa pièce : le suivi est continu, toute l'année.",
  body:OL(["Allumez tous les capteurs (étape 1).","Installez-en un dans chaque pièce à mesurer, en suivant la règle d'échantillonnage.","<b>Notez dans quelle pièce vous installez chaque capteur</b> (le numéro figure sur le capteur) : dans l'application, il vous suffira de renommer la salle correspondante."])
  +CALL('g',"L'avantage du suivi continu","Vous voyez l'évolution de l'air dans chaque pièce au quotidien. La mesure de CO₂ de l'EMA est récupérée directement depuis les données des capteurs.")},
 {t:"Où placer le capteur dans la pièce ?",tags:[['Bonnes pratiques']],lead:"Un capteur bien placé donne une mesure représentative de l'air respiré par les enfants.",
  body:SHOT('placement.png','')+DD(["Entre <b>1,5 et 1,8 m</b> du sol","Au <b>centre</b> de la pièce si possible (sur un mur intérieur)","À <b>plus d'1 m</b> des personnes","Fixé avec 2 vis ou de l'adhésif double face","Hors de portée des enfants"],["Près d'une fenêtre, d'une porte ou d'une bouche d'aération","Près d'une source de chaleur ou de froid (radiateur, soleil direct)","Dans un courant d'air","Contre une personne ou un poste de travail"])}
]},
{n:3,icon:'laptop',title:"Configurer vos salles et créer vos formulaires",short:"Préparer votre établissement dans l'application et créer le formulaire réglementaire.",dur:"15 min",steps:[
 {t:"Configurer vos salles",pack:'B',tags:[['Votre pack : un capteur par salle','n'],['3 min']],lead:"Vos salles existent déjà dans l'application, une par capteur, avec un nom générique (ex. « Capteur #1 »). Il suffit de les renommer.",
  body:VID('salles',"Configurer vos salles")
  +OL(["Dans le menu de gauche, ouvrez <b>Espaces</b>, puis <b>Salles</b>.","Repérez la salle grâce au numéro de capteur, et cliquez sur le <b>crayon</b>.","Remplacez le nom générique par le vrai nom de la pièce (ex. « Salle des moyens »).","Si vous le souhaitez, complétez : type de pièce, volume, bâtiment, étage, photo.","Cliquez sur <b>« Modifier »</b>, puis recommencez pour chaque salle."])
  +CALL('g',"Le capteur est déjà associé","Pas besoin de le relier à la salle : c'est fait lors de la mise en service.")},
 remontee('B'),
 {t:"Accéder à Réglement'AIR",tags:[['Application Pando2']],lead:"Réglement'AIR est le module de l'application Pando2 qui vous guide dans vos obligations réglementaires.",
  body:VID('acces',"Accéder à Réglement'AIR")
  +OL(["Dans le menu de gauche, cliquez sur <b>Réglement'AIR</b>.","Vous voyez la liste de vos sites, avec l'état de vos formulaires.","Cliquez sur votre établissement : vous arrivez sur sa page réglementaire."])
  +CALL('i',"Votre licence","En haut à droite de la page du site, l'application indique le nombre de formulaires encore disponibles (évaluation des moyens d'aération et autodiagnostic).")
  +CALL('t',"Votre établissement n'apparaît pas ?","Cliquez sur <b>« Ajouter un site »</b> en haut à droite de la page Réglement'AIR, ou contactez le support.")},
 {t:"EMA ou autodiagnostic ?",tags:[['Comprendre']],lead:"Réglement'AIR propose deux formulaires réglementaires. Choisissez celui que vous devez réaliser.",
  body:TBL(['','Évaluation des moyens d\'aération (EMA)','Autodiagnostic'],[['<b>Fréquence</b>','Chaque année','Au moins tous les 4 ans'],['<b>Contenu</b>','Examen des ouvrants et bouches d\'aération + mesure du CO₂','Questionnaire sur les pratiques et l\'environnement de l\'établissement'],['<b>Capteurs</b>','Oui : associés aux pièces','Non : pas de mesure'],['<b>Sections</b>','3','5'],['<b>Nom dans l\'appli</b>','« Évaluation des moyens d\'aération »','« Auto-diagnostic »']])
  +CALL('i',"Les deux mènent au même résultat","À la clôture, l'application génère le rapport, le plan d'action et l'affichage réglementaire (module 5).")},
 {t:"Créer le formulaire",tags:[['Écran 1/3 : création']],lead:"Depuis la page de votre site, la création se fait en 3 étapes : création, configuration des salles, partage des sections.",
  body:VID('formulaire',"Créer un formulaire")
  +OL(["Sur la page du site, cliquez sur <b>« Créer un nouveau formulaire »</b> (en haut à droite).","Remplissez les champs ci-dessous.","Cliquez sur <b>« Suivant »</b>."])
  +FIELDS([["Nom de formulaire","Le type : « Évaluation des moyens d'aération » ou « Auto-diagnostic »"],["Finir avant le","Une date indicative que vous vous fixez. Elle ne clôture pas le formulaire automatiquement."],["Version","Un repère, par exemple « Année 2026 »"],["Responsable du formulaire","La personne qui pilote le formulaire. L'option « Autoriser le responsable à clôturer le formulaire » lui permet de le clôturer lui-même."],["Copier les informations du formulaire précédent","Proposé à partir de la 2ᵉ année : la configuration des salles et les sections générales sont préremplies."]])
  +CALL('t',"Vous voulez confier des sections à des collègues ?","Invitez-les d'abord dans l'application (menu <b>Utilisateurs</b>), avant de créer le formulaire.")},
 {t:"Configurer les salles évaluées",tags:[['Écran 2/3 : salles']],lead:"Vous indiquez ici les pièces évaluées et, pour l'EMA, le capteur qui les a mesurées.",
  body:VID('assoc',"Associer les capteurs aux pièces")
  +H("En haut de la page")+FIELDS([["Effectif théorique","Facultatif : le nombre d'enfants et d'adultes prévu"],["Nombre de pièces évaluables","Le nombre total de pièces concernées"],["Nombre minimum de pièces à évaluer","Calculé automatiquement selon la règle d'échantillonnage"],["Début des mesures","La date de début des mesures"]])
  +H("Pour chaque pièce")+OL(["Dans <b>Espace pando2</b>, choisissez <b>Salles</b> ou <b>Capteurs</b>, puis la salle ou le capteur correspondant.","Renseignez le nom de la pièce et, si vous les connaissez, l'étage, le volume et l'effectif.","Cliquez sur <b>« Ajouter une salle »</b> pour la pièce suivante.","Terminez avec <b>« Créer le formulaire »</b>."])
  +CALL('i',"Capteur volant","Associez le même capteur à chaque pièce et indiquez dans <b>Début des mesures</b> la date et l'heure de la mesure faite dans cette pièce.")
  +H("Pour un autodiagnostic : deux options")+TBL(['Option','Comment ça marche'],[['<b>Créer les salles vous-même</b>','Ajoutez chaque salle, sans capteur : l\'autodiagnostic ne comporte pas de mesure.'],['<b>Activer la « Création dynamique des salles »</b>','L\'application génère un QR code pour la partie réservée aux enseignants : chaque enseignant crée lui-même sa salle en scannant le QR code, puis remplit sa partie.']])
  +CALL('t',"Beaucoup de pièces ?","Utilisez <b>« Importer un fichier CSV »</b>. Le bouton « Télécharger un exemple » fournit le modèle à remplir.")},
 {t:"Partager les sections",tags:[['Écran 3/3 : partage'],['Facultatif','w']],lead:"Vous pouvez confier certaines sections à des collègues. Ce n'est pas obligatoire : le responsable peut tout remplir seul.",
  body:VID('partage',"Partager les sections")
  +P("Pour chaque section (et chaque pièce), deux possibilités :")
  +TBL(['Option','Pour qui ?'],[['<b>Sélectionner un responsable</b>','Un collègue déjà inscrit dans l\'application'],['<b>Partager avec un lien</b>','N\'importe qui : envoyez le lien (ou le QR code), sans création de compte']])
  +P("Cliquez ensuite sur <b>« Remplir le formulaire »</b> pour commencer, ou sur <b>« Terminer »</b> pour y revenir plus tard.")
  +CALL('t',"Autodiagnostic","Partagez chaque section avec l'interlocuteur conseillé (direction, service technique, enseignants) : la liste est détaillée au module 4.")
  +CALL('i',"Bon à savoir","Vous pourrez modifier le partage plus tard depuis le panneau de modification du formulaire.")}
]},
{n:4,icon:'clip',title:"Remplir le formulaire et le clôturer",short:"Répondre aux sections, saisir le CO₂ puis clôturer.",dur:"20 min",steps:[
 {t:"Ouvrir et remplir le formulaire",tags:[['Mode d\'emploi']],lead:"Le formulaire est découpé en sections. Avancez section par section, à votre rythme.",
  body:OL(["Ouvrez <b>Réglement'AIR</b>, puis votre site, puis le formulaire en cours.","Les sections s'affichent en haut sous forme d'onglets, avec le pourcentage d'avancement.","À gauche, le contenu de la section liste les points à renseigner.","Passez d'une partie à l'autre avec <b>« Suivant »</b>."])
  +GAL([['telephone.png','Le formulaire se remplit aussi depuis un téléphone']])
  +CALL('t',"Sur le terrain","L'application fonctionne dans le navigateur du téléphone, sans rien installer : pratique pour remplir pièce par pièce."),
 },
 {t:"EMA : informations générales",tags:[['EMA'],['Section 1 sur 3','n']],lead:"La première section décrit l'établissement.",
  body:UL(["<b>Identification de l'établissement</b> : nom, adresse, qualité (propriétaire ou exploitant)…","<b>Responsable de l'évaluation des moyens d'aération</b> : la personne qui réalise l'évaluation.","<b>Mode d'aération ou de ventilation principal</b> : ouverture des fenêtres, ventilation mécanique…"])},
 {t:"EMA : examen des moyens d'aération",tags:[['EMA'],['Section 2 sur 3','n']],lead:"Pour chaque pièce évaluée, vous décrivez comment l'air est renouvelé.",
  body:UL(["<b>Les ouvrants</b> : fenêtres présentes, faciles à ouvrir, en bon état.","<b>Les bouches d'aération</b> : présentes, propres, non obstruées.","Les éventuels dysfonctionnements que vous constatez."])
  +CALL('t',"Faites le tour des pièces","Le plus simple est de remplir cette section sur place, pièce par pièce, depuis un téléphone ou une tablette.")},
 {t:"EMA : mesure du CO₂",tags:[['EMA'],['Section 3 sur 3','n']],lead:"Vous saisissez ici le résultat de la mesure de CO₂ de chaque pièce.",
  body:GAL([['co2.png','La section Mesure du CO₂']])
  +H("Conditions d'une mesure valable")+UL(["Au moins <b>2 heures</b> de mesure","Pièce <b>occupée normalement</b> : entre la moitié et une fois et demie l'effectif prévu","<b>Chauffage en marche</b> en période de chauffe"])
  +H("Lire le résultat")+TBL(['Concentration','Interprétation'],[['Moins de 800 ppm','Renouvellement de l\'air satisfaisant'],['Entre 800 et 1 500 ppm','Renouvellement à améliorer : des actions sont à prévoir'],['Plus de 1 500 ppm','Renouvellement insuffisant : des actions rapides sont nécessaires']])
  +CALL('i',"Vos mesures sont déjà dans Pando2","Les données du capteur associé à chaque pièce s'affichent dans la section : vous choisissez la période de 2 h à retenir.")},
 {t:"Autodiagnostic : les 5 sections",tags:[['Autodiagnostic']],lead:"L'autodiagnostic passe en revue les pratiques de l'établissement qui influencent la qualité de l'air.",
  body:TBL(['Section','Interlocuteur conseillé'],[['<b>1. Environnement extérieur de l\'établissement</b>','Le responsable du formulaire'],['<b>2. Gestion globale des locaux</b>','La direction'],['<b>3. Maintenance des locaux</b>','Le service technique'],['<b>4. Entretien et nettoyage des locaux</b>','La direction'],['<b>5. Gestion des activités pédagogiques, artistiques…</b>','Chaque enseignant ou occupant de la salle']])
  +CALL('w',"La section 5 est la plus longue","Elle porte sur l'usage de chaque salle : elle doit être remplie pour toutes les pièces, par la personne qui l'occupe. Partagez-la avec les enseignants (lien ou QR code) ou utilisez la création dynamique des salles.")
  +GAL([['autodiag.png','Une section de l\'autodiagnostic']])
  +P("Pour chaque bonne pratique, répondez : <b>Respect</b>, <b>Non respect</b> ou <b>Sans objet</b>. Les points en « Non respect » alimentent le plan d'action.")},
 {t:"Clôturer le formulaire",tags:[['Dernière étape'],['Définitif','w']],lead:"La clôture valide le formulaire et déclenche la génération du rapport et des actions recommandées.",
  body:VID('cloture',"Clôturer le formulaire")
  +OL(["Vérifiez le <b>récapitulatif</b> : toutes les sections doivent être complètes.","Renseignez le nom, la qualité et la date d'évaluation, puis rédigez vos <b>conclusions finales</b>.","Cochez <b>« Je confirme avoir correctement rempli le formulaire et l'exactitude des données saisies »</b>.","Cliquez sur <b>« Clôturer le formulaire »</b>, puis sur <b>« Confirmer »</b>."])
  +CALL('r',"Attention : la clôture est définitive","Plus aucune modification n'est possible ensuite. En cas d'erreur, contactez-nous : nous pouvons rouvrir le formulaire, mais c'est fortement déconseillé. Ne supprimez surtout pas le formulaire : vous perdriez toutes vos données.")
  +CALL('i',"Qui peut clôturer ?","L'administrateur, et le responsable du formulaire si l'option « Autoriser le responsable à clôturer » a été activée à la création.")}
]},
{n:5,icon:'file',title:"Plan d'action, rapport et affichage",short:"Valider les actions recommandées, suivre le plan d'action, afficher le résultat et récupérer vos documents.",dur:"10 min",steps:[
 {t:"Valider les actions recommandées",tags:[['Juste après la clôture'],['Étape clé','w']],lead:"À partir de vos réponses, Pando2 propose une liste personnalisée d'actions correctives. Celles que vous retenez forment votre plan d'action, lui aussi obligatoire.",
  body:VID('actions',"Valider les actions recommandées")
  +OL(["Sur l'écran de confirmation, cliquez sur <b>« Voir les actions générées »</b>.","Parcourez les actions proposées : chacune indique sa catégorie (ouvrants, bouches d'aération, ventilation, CO₂…) et les salles concernées.","Cochez les actions à retenir (ou <b>« Toutes »</b>).","Cliquez sur <b>« Ajouter dans le plan d'action »</b>."])
  +CALL('w',"Ne sautez pas cette étape","Le plan d'action est une obligation réglementaire. Si vous cliquez sur « Le faire plus tard », pensez à revenir valider les actions.")
  +CALL('t',"Bon à savoir","Le rapport est créé en parallèle : vous recevez un e-mail dès qu'il est disponible dans votre centre de documents.")},
 {t:"Où trouver vos résultats ?",tags:[['Vue d\'ensemble']],lead:"Après la clôture, vous disposez de trois résultats. Voici où les retrouver.",
  body:TBL(['Résultat','Où ?','Formats'],[['<b>Plan d\'action</b>','Dans l\'application : Réglement\'AIR › votre site › « Consulter le plan d\'action »','Consultable en ligne, exportable en Excel'],['<b>Affichage réglementaire</b>','Réglement\'AIR › votre site › « Affichage réglementaire »','Page web accessible par QR code, ou PDF à télécharger'],['<b>Rapport</b>','Réglement\'AIR (actions du formulaire), ou menu <b>Documents</b>','PDF, avec les mesures de CO₂ par salle']])
  +CALL('g',"Le centre de documents centralise tout","Le menu <b>Documents</b> regroupe vos rapports, vos exports et vos autres documents.")},
 {t:"Suivre le plan d'action",tags:[['Suivi']],lead:"Le plan d'action liste les actions retenues. Mettez-le à jour au fil des travaux.",
  body:VID('plan',"Suivre et exporter le plan d'action")
  +OL(["Dans Réglement'AIR, ouvrez votre site et cliquez sur <b>« Consulter le plan d'action »</b>.","Cliquez sur une action pour l'ouvrir.","Modifiez son <b>statut</b> et ajoutez un commentaire dans <b>« Suivi de l'action »</b>, puis cliquez sur <b>« Enregistrer »</b>.","Pour une version Excel, cliquez sur l'icône d'export puis sur <b>« Exporter »</b>."])
  +P("Statuts possibles : <span class=\"p2f-tag n\">En attente</span> <span class=\"p2f-tag w\">En cours</span> <span class=\"p2f-tag g\">Terminé</span> <span class=\"p2f-tag n\">Ignoré</span>")
  +CALL('i',"Export Excel","L'export est préparé en quelques instants : vous êtes prévenu par e-mail, et le fichier est disponible dans <b>Documents › Exports</b>.")
  +CALL('t',"Plusieurs sites ?","Le bouton <b>« Plan d'action consolidé »</b>, en haut de la page Réglement'AIR, regroupe les actions de tous vos établissements.")},
 {t:"Afficher le résultat",tags:[['Obligatoire','w']],lead:"L'affichage réglementaire informe les familles et le personnel du résultat de l'évaluation.",
  body:VID('affichage',"Accéder à l'affichage réglementaire")
  +OL(["Dans Réglement'AIR, ouvrez votre site.","Cliquez sur <b>« Affichage réglementaire »</b> (en haut à droite).","Choisissez : <b>Consulter</b> (page web), <b>Télécharger en PDF</b> ou <b>Télécharger l'affiche</b> (avec QR code)."])
  +CALL('g',"Le QR code : affiché une fois, toujours à jour","Imprimez l'affiche avec QR code et placez-la à l'entrée de l'établissement. Le QR code renvoie vers la page web d'affichage, mise à jour automatiquement : plus besoin de réimprimer à chaque évaluation.")},
 {t:"Télécharger le rapport",tags:[['Rapport']],lead:"Le rapport détaille l'ensemble de l'évaluation. Vous pouvez le télécharger depuis Réglement'AIR.",
  body:VID('rapport',"Télécharger le rapport")
  +OL(["Dans Réglement'AIR, ouvrez votre site.","Dans la ligne du formulaire, colonne <b>actions</b>, cliquez sur l'icône <b>« Télécharger »</b>.","Téléchargez le <b>rapport (PDF)</b> et, si besoin, les <b>mesures de CO₂</b> de chaque salle."])},
 {t:"Le centre de documents",tags:[['Menu Documents']],lead:"Le menu Documents centralise toute la documentation de votre établissement.",
  body:VID('documents',"Le centre de documents")
  +TBL(['Onglet','Contenu'],[['<b>Rapports</b>','Les rapports générés à chaque clôture'],['<b>Exports</b>','Vos exports, dont le plan d\'action en Excel'],['<b>Documents</b>','Les documents que vous importez vous-même (« Importer un document »)']])
  +P("Pour chaque document, l'icône crayon permet de choisir <b>qui peut le consulter</b> : seulement vous, les administrateurs et experts, ou tous les utilisateurs.")},
 {t:"Et ensuite ?",tags:[['Calendrier']],lead:"La conformité se renouvelle dans le temps. Voici les rendez-vous à retenir.",
  body:TBL(['Quand ?','Quoi ?'],[['<b>Chaque année</b>','Nouvelle évaluation des moyens d\'aération avec mesure du CO₂. Pensez à copier les informations du formulaire précédent.'],['<b>Au moins tous les 4 ans</b>','Nouvel autodiagnostic'],['<b>Toute l\'année</b>','Suivi du plan d\'action'+'<br><span style="color:#666E8A">Pack un capteur par salle : suivi continu de l\'air de chaque pièce.</span>']])},
 {t:"Bravo, c'est terminé !",tags:[['Checklist finale','g']],lead:"Cochez chaque point pour vérifier que tout est en ordre.",body:'@CHECK@'}
]}];

var CHECK=["La passerelle est branchée, ses 2 voyants sont verts","Le ou les capteurs sont allumés et bien placés","Les mesures remontent dans l'application Pando2","Le formulaire est créé (EMA ou autodiagnostic)","Toutes les sections sont remplies et le formulaire est clôturé","Les actions recommandées sont ajoutées au plan d'action","L'affichage réglementaire (ou l'affiche avec QR code) est en place dans l'établissement","Le rapport est téléchargé ou disponible dans Documents"];

var FAQ=[
["Combien de temps dure l'installation ?","Comptez environ 1 heure au total pour suivre tout le parcours. Avec le capteur volant, prévoyez en plus le temps des mesures : au moins 2 h par pièce, idéalement une journée."],
["La passerelle doit-elle rester branchée ?","Oui. C'est elle qui transmet toutes les mesures à Pando2. Débranchée, plus aucune donnée ne remonte."],
["Aucune donnée n'apparaît dans l'application, que faire ?","La première remontée peut prendre 20 à 30 minutes. Vérifiez ensuite que la passerelle a 2 voyants verts et que la LED du capteur s'allume toutes les 5 secondes. Si le problème persiste, contactez le support."],
["Combien de pièces dois-je mesurer ?","Moins de 6 pièces : toutes. 6 pièces ou plus : 50 % des pièces, avec un minimum de 5 et un maximum de 20. L'application calcule le minimum pour vous."],
["Quelle est la différence entre l'EMA et l'autodiagnostic ?","L'évaluation des moyens d'aération (EMA) est annuelle et inclut une mesure du CO₂. L'autodiagnostic est à réaliser au moins tous les 4 ans et ne comporte pas de mesure."],
["Dois-je tout remplir seul ?","Non. Vous pouvez partager une section avec un collègue inscrit dans l'application, ou avec n'importe qui grâce à un lien. Pour l'autodiagnostic, la section sur l'usage des salles est idéalement remplie par chaque enseignant."],
["Puis-je remplir le formulaire depuis un téléphone ?","Oui. L'application Pando2 fonctionne dans le navigateur du téléphone, sans application à installer."],
["J'ai clôturé le formulaire avec une erreur, que faire ?","La clôture est définitive. Contactez-nous : nous pouvons rouvrir le formulaire, mais c'est fortement déconseillé. Ne le supprimez pas, vous perdriez vos données."],
["Le matériel m'appartient-il ?","Oui, la passerelle et les capteurs du pack vous appartiennent."],
["Où retrouver mes documents ?","Dans Réglement'AIR (page de votre site), ou dans le menu Documents de l'application, qui centralise rapports, exports et documents."],["Dois-je réimprimer l'affichage chaque année ?","Non, si vous utilisez l'affiche avec QR code : elle renvoie vers une page web mise à jour automatiquement."]];

/* ---------- État (progression et notes, enregistrées dans le navigateur) ---------- */
var KEY='p2f_v2',S={pack:null,done:{},notes:{},chk:{}};
try{var raw=localStorage.getItem(KEY);if(raw)S=Object.assign(S,JSON.parse(raw))}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function steps(m){return m.steps.filter(function(s){return !s.pack||s.pack===S.pack})}
function k(m,s){return m.n+'|'+s.t+'|'+(s.pack||'')}
function pct(m){var a=steps(m);return a.length?Math.round(100*a.filter(function(s){return S.done[k(m,s)]}).length/a.length):0}
function total(){if(!S.pack)return 0;return Math.round(MODULES.reduce(function(n,m){return n+pct(m)},0)/MODULES.length)}
function esc(t){return String(t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var PACKS={A:{t:"Un capteur volant",d:"Un seul capteur, déplacé de pièce en pièce pour mesurer le CO₂ 2 h minimum dans chaque pièce.",pts:["Mesure ponctuelle, pièce après pièce","Idéal pour l'évaluation annuelle","Pas de salle à créer dans l'application"]},
 B:{t:"Un capteur par salle",d:"Un capteur installé dans chaque pièce à mesurer, pour suivre la qualité de l'air en continu.",pts:["Suivi continu, toute l'année","Mesure du CO₂ récupérée automatiquement","Les salles sont déjà créées : il suffit de les renommer"]}};

/* ---------- Rendu ---------- */
var root;
function go(h){location.hash=h}
function header(){return '<header class="p2f-top"><div class="p2f-wrap"><img src="'+IMG('logo.png')+'" alt="Pando2" data-go="#/">'
 +'<nav class="p2f-nav"><button data-go="#/" class="'+(route()[0]===''||route()[0]==='m'?'on':'')+'">Parcours</button><button data-go="#/faq" class="'+(route()[0]==='faq'?'on':'')+'">Questions fréquentes</button></nav><div class="p2f-sp"></div>'
 +(S.pack?'<span class="p2f-chip"><i></i>'+PACKS[S.pack].t+'</span>':'')
 +'<div class="p2f-ring" style="--p:'+total()+'" title="Progression"><span>'+total()+'%</span></div></div></header>'}
function route(){return location.hash.replace(/^#\/?/,'').split('/')}
function nextStep(){for(var i=0;i<MODULES.length;i++){var st=steps(MODULES[i]);for(var j=0;j<st.length;j++)if(!S.done[k(MODULES[i],st[j])])return '#/m/'+MODULES[i].n+'/'+j}return '#/m/5/0'}
function home(){
 var started=total()>0;
 var h='<section class="p2f-hero"><div class="p2f-wrap"><div><span class="p2f-eye">'+ic('shield')+'Formation complète · Décrets n° 2022-1689 et 2022-1690</span>'
 +'<h1>Votre <em>conformité</em> pas&nbsp;à&nbsp;pas</h1>'
 +'<p class="p2f-lead">Du déballage du pack jusqu\'au plan d\'action : tout est expliqué étape par étape, en vidéo, sans connaissance technique préalable.</p>'
 +'<div class="p2f-cta"><button class="p2f-btn" data-start>'+(started?'Reprendre le parcours':'Commencer')+ic('right')+'</button><button class="p2f-btn ghost" data-go="#/faq">'+ic('help')+'Questions fréquentes</button></div>'
 +'<div class="p2f-facts"><div><b>5</b>modules</div><div><b>12</b>vidéos</div><div><b>~1 h</b>au total</div><div><b>'+total()+' %</b>réalisé</div></div></div>'
 +'<div class="p2f-vis"><div class="p2f-blob"></div><img class="p2f-im1" src="'+IMG('passerelle.png')+'" alt="Passerelle"><img class="p2f-im2" src="'+IMG('capteur.png')+'" alt="Capteur CO₂">'
 +'<div class="p2f-float p2f-f1">'+ic('signal')+'<div>Connexion 4G<small>Rien à configurer</small></div></div><div class="p2f-float p2f-f2">'+ic('clock')+'<div>1 mesure / 10 min<small>CO₂, température, humidité</small></div></div></div></div></section>'
 +'<section class="p2f-sec" id="p2f-packs"><div class="p2f-wrap"><h2><span class="p2f-num">1</span>Pour quel pack avez-vous opté ?</h2><p class="p2f-sub">Le parcours s\'adapte à votre cas. Vous pourrez changer ce choix à tout moment.</p><div class="p2f-packs">'
 +['A','B'].map(function(p){var sc=p==='A'?'<div class="p2f-room on"><img src="'+IMG('capteur.png')+'" alt=""><span class="p2f-arrow">→</span>Pièce 1</div><div class="p2f-room ghost"><img src="'+IMG('capteur.png')+'" alt=""><span class="p2f-arrow">→</span>Pièce 2</div><div class="p2f-room ghost"><img src="'+IMG('capteur.png')+'" alt="">Pièce 3</div>':'<div class="p2f-room on"><img src="'+IMG('capteur.png')+'" alt="">Pièce 1</div><div class="p2f-room on"><img src="'+IMG('capteur.png')+'" alt="">Pièce 2</div><div class="p2f-room on"><img src="'+IMG('capteur.png')+'" alt="">Pièce 3</div>';
  return '<button class="p2f-pack '+(S.pack===p?'on':'')+'" data-pack="'+p+'"><span class="p2f-radio"></span><h3>'+PACKS[p].t+'</h3><p>'+PACKS[p].d+'</p><div class="p2f-scene">'+sc+'</div><ul class="p2f-pts">'+PACKS[p].pts.map(function(x){return '<li>'+ic('check')+x+'</li>'}).join('')+'</ul></button>'}).join('')
 +'</div></div></section>'
 +'<section class="p2f-sec"><div class="p2f-wrap"><h2><span class="p2f-num">2</span>Suivez le parcours</h2><p class="p2f-sub">'+(S.pack?'Cinq modules courts qui couvrent tout, de A à Z : à suivre dans l\'ordre. Votre progression est enregistrée sur cet appareil.':'Choisissez d\'abord votre pack ci-dessus pour débloquer le parcours.')+'</p><div class="p2f-path'+(S.pack?'':' lock')+'">'
 +MODULES.map(function(m){var p=pct(m),n=steps(m).length;return '<div class="p2f-mod '+(p===100?'done':'')+'"><div class="p2f-mic"><b>'+m.n+'</b>'+ic(p===100?'done':m.icon)+'</div><div><h3>'+m.title+'</h3><p>'+m.short+'</p><div class="p2f-meta"><span>'+ic('clock')+m.dur+'</span><span>'+ic('clip')+n+' étapes</span><span class="p2f-bar"><i style="width:'+p+'%"></i></span><span>'+p+' %</span></div></div><button class="p2f-btn '+(p===100?'ok':p?'':'ghost')+'" data-go="#/m/'+m.n+'/0">'+(p===100?'Revoir':p?'Continuer':'Commencer')+ic('right')+'</button></div>'}).join('')
 +'</div></div></section>'
 +'<section class="p2f-sec"><div class="p2f-wrap"><h2>La réglementation en bref</h2><p class="p2f-sub">Les établissements accueillant des enfants doivent surveiller la qualité de l\'air intérieur. Réglement\'AIR vous guide pour chaque obligation.</p><div class="p2f-cards">'
 +[['cal','Évaluation des moyens d\'aération','Chaque année : examen des fenêtres et bouches d\'aération, et mesure du CO₂ dans les pièces.'],['clip','Autodiagnostic','Au moins tous les 4 ans : un questionnaire sur les pratiques de l\'établissement.'],['poster','Plan d\'action et affichage','Un plan d\'action à suivre, et le résultat à afficher dans l\'établissement.']].map(function(c){return '<div class="p2f-card"><div class="p2f-mic">'+ic(c[0])+'</div><h4>'+c[1]+'</h4><p>'+c[2]+'</p></div>'}).join('')
 +'</div>'+help()+'</div></section>';
 return h}
function help(){return '<div class="p2f-help"><div class="p2f-mic" style="background:rgba(255,255,255,.1);color:#fff">'+ic('chat')+'</div><div><h4>Besoin d\'aide ?</h4><p>Le chatbot de l\'application Pando2 répond à vos questions. Vous pouvez aussi nous écrire.</p></div><div class="p2f-sp"></div><a class="p2f-btn ghost" href="mailto:contact@pando2.com">'+ic('mail')+'contact@pando2.com</a></div>'}
function faq(){return '<section class="p2f-sec"><div class="p2f-wrap"><h2>Questions fréquentes</h2><p class="p2f-sub">Les réponses aux questions les plus courantes sur l\'installation et Réglement\'AIR.</p><div class="p2f-faq">'
 +FAQ.map(function(q){return '<details><summary>'+q[0]+'</summary><p>'+q[1]+'</p></details>'}).join('')+'</div>'+help()+'</div></section>'}
function module(n,i){
 var m=MODULES.filter(function(x){return x.n===n})[0];if(!m||!S.pack){go('#/');return ''}
 var st=steps(m);i=Math.max(0,Math.min(i||0,st.length-1));var s=st[i],key=k(m,s);
 var body=s.body==='@CHECK@'?'<div class="p2f-chk">'+CHECK.map(function(c,j){return '<label><input type="checkbox" data-chk="'+j+'" '+(S.chk[j]?'checked':'')+'>'+c+'</label>'}).join('')+'</div>'+help():s.body;
 var nx=i<st.length-1?'#/m/'+n+'/'+(i+1):(n<MODULES.length?'#/m/'+(n+1)+'/0':'#/');
 var pv=i>0?'#/m/'+n+'/'+(i-1):(n>1?'#/m/'+(n-1)+'/'+(steps(MODULES[n-2]).length-1):'');
 var nxl=i<st.length-1?'Étape suivante':(n<MODULES.length?'Module suivant':'Terminer le parcours');
 return '<div class="p2f-mhead"><div class="p2f-wrap"><div class="p2f-mic"><b>'+n+'</b>'+ic(m.icon)+'</div><div><div class="p2f-crumb"><button data-go="#/">Parcours</button>›<span>Module '+n+' sur '+MODULES.length+'</span></div><h1>'+m.title+'</h1></div></div></div>'
 +'<div class="p2f-wrap p2f-layout"><aside class="p2f-rail"><h5>Étapes du module</h5>'
 +st.map(function(x,j){var d=S.done[k(m,x)];return '<button class="p2f-ri '+(j===i?'cur ':'')+(d?'done':'')+'" data-go="#/m/'+n+'/'+j+'"><span class="p2f-dot">'+(d?ic('check'):j+1)+'</span>'+x.t+'</button>'}).join('')
 +'<div class="p2f-railfoot">'+pct(m)+' % du module<div class="p2f-bar"><i style="width:'+pct(m)+'%"></i></div></div></aside>'
 +'<article class="p2f-step"><div class="p2f-tags">'+s.tags.map(function(t){return '<span class="p2f-tag '+(t[1]||'')+'">'+t[0]+'</span>'}).join('')+'<span class="p2f-tag n">Étape '+(i+1)+' / '+st.length+'</span></div>'
 +'<h2>'+s.t+'</h2><p class="p2f-lead">'+s.lead+'</p><div class="p2f-body">'+body+'</div>'
 +'<details class="p2f-notes" style="margin-top:28px"><summary>'+ic('pen')+'Mes notes</summary><textarea data-note="'+esc(key)+'" placeholder="Numéros de capteurs, pièces mesurées, horaires…">'+esc(S.notes[key]||'')+'</textarea></details>'
 +'<div class="p2f-foot"><button class="p2f-btn ghost" '+(pv?'data-go="'+pv+'"':'disabled')+'>'+ic('left')+'Précédent</button><div class="p2f-sp"></div><button class="p2f-btn" data-next="'+nx+'" data-key="'+esc(key)+'">'+nxl+ic('right')+'</button></div></article></div>'}
function render(){
 var r=route(),html;
 if(r[0]==='m')html=module(+r[1],+r[2]);else if(r[0]==='faq')html=faq();else html=home();
 root.innerHTML=header()+'<main>'+html+'</main><footer class="p2f-footer">Pando2 — Wink SAS · Paris</footer>';
 window.scrollTo(0,0)}
function onClick(e){
 var t=e.target.closest('[data-go],[data-pack],[data-next],[data-start]');if(!t||!root.contains(t))return;
 if(t.hasAttribute('data-pack')){S.pack=t.getAttribute('data-pack');save();render();setTimeout(function(){var el=document.querySelector('.p2f-path');el&&el.scrollIntoView({behavior:'smooth',block:'start'})},50);return}
 if(t.hasAttribute('data-start')){if(!S.pack){document.getElementById('p2f-packs').scrollIntoView({behavior:'smooth'});return}go(nextStep());return}
 if(t.hasAttribute('data-next')){S.done[t.getAttribute('data-key')]=true;save();go(t.getAttribute('data-next'));return}
 go(t.getAttribute('data-go'))}
function onInput(e){var t=e.target;if(t.hasAttribute('data-note')){S.notes[t.getAttribute('data-note')]=t.value;save()}if(t.hasAttribute('data-chk')){S.chk[t.getAttribute('data-chk')]=t.checked;save()}}
function init(){root=document.getElementById('p2f');if(!root){root=document.createElement('div');root.id='p2f';var anc=document.querySelector('[data-p2f]')||document.querySelector('footer');if(anc&&anc.parentNode)anc.parentNode.insertBefore(root,anc);else document.body.appendChild(root)}root.addEventListener('click',onClick);root.addEventListener('input',onInput);root.addEventListener('change',onInput);window.addEventListener('hashchange',render);render()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
