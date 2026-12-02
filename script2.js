// Portfolio Navigation and Content Management
class PortfolioManager {
    constructor() {
        this.currentSection = 'menu';
        this.currentContentIndex = 0;


this.contentData = {
            works: {
                title: "Art direction & design",
                items: [],
                // Organize projects by category
                categories: {
                    '3dart': {
                        name: 'Art 3D',
                        projects: [
                            {
            id: "veins",
            name: "Veines - jeu",
            thumbnail: "images/VeinsExpli02.png",
            content: {
                sections: [
                    {
                        text: "2025, session d'automne (projet agile) — Unreal/Blender/Substance Designer"
                    },
                    {//explications niveaux
                        image: "images/VeinsExpli02.png", 
                        text: "Veines est un jeu FPS en zéro gravité où vous contrôlez un parasite qui doit se nourrir de ses proies pour rester en vie et envahir le corps d'un humain.<br><br>Je remercie mes coéquipiers qui ont rendu ce projet possible :<br>- Antoine Janelle (conception des niveaux et programmation système)<br>- Éloi Jutras (pathfinding 3D modulaire des ennemis et programmation système)<br>- William Bourdua (programmation du gameplay, conception des niveaux et effets visuels)<br>- Youssef Attia (programmation système et effets visuels)<br><br>Je remercie également notre équipe de conception sonore: Mika et Dally",
                    },
                    {
                        text: '<a class="text-right linkedin-link" href="https://pompano74.itch.io/veines" target="_blank" rel="noopener noreferrer">Veines sur itch</a>'
                    },
                                        {
                        video: "videos/Veins_Trailer_CompressedV2.mp4",
                    },
                                        {//explications 
                        image: "images/VeinsMoodBoard.png", 
                        text: "Nous cherchions un style rétro-horreur dans le but de mettre l'emphase sur notre pilier thématique, qui est le « body horror » tout en ayant la capacité d'intégrer beaucoup d'éléments sans avoir une perte d'optimisation."
                    },
                                        {//explications 
                        image: "images/VeinsTwoPager.png", 
                        text: "Voici notre « Two-Pager » créé entièrement par Éloi Jutras"
                    },
                    {
                        image: "images/VeinsTextureRealistic1.png", 
                        text: "Texture réaliste pour la plupart des surfaces organiques dans notre jeu.<br><br>- Faite dans Substance Designer."
                    },
                    {
                        images: [
                            "images/VeinsTextureRealistic1.png",
                            "images/VeinsTextureRealistic2.png"
                        ]
                    },
                    {
                        image: "images/VeinsTextureStylized2.png", 
                        text: "Texture stylisée pour les objets organiques des environnements."
                    },
                    {
                        images: [
                            "images/VeinsTextureStylized2.png",
                            "images/VeinsTextureStylized1.png",
                            "images/VeinsTextureStylized3.png"
                        ]
                    },
                    {
                        image: "images/VeinsDestructStates.png", 
                        text: "Sur le plan technique, j'ai travaillé sur les états de destruction, puis leurs ABP dans Unreal.<br><br>Ce travaille contient:<br><br>- Rigging<br>- Animations<br>- Blueprints d'animations<br>- Modélisation<br>- Textures"
                    },
                    {
                        video: "videos/VeinsAnimationsEnnemis.mp4",
                    },
                    {
                        image: "images/VeinsBeforeAfterMonsterBomb.png", 
                        text: "Tout au long de ce projet, j'ai dû modifier plusieurs objets pour mieux correspondre à notre direction artistique.<br><br>Ci-dessus se trouve un exemple de monstre, qui a été transformé en un objet ressemblant davantage à un poisson, lui donnant une forme plus organique et familière."
                    },
                    {//explications niveaux
                        image: "images/VeinsExpli01.png", 
                        text: "Dans ce projet, j'ai également contribué en réalisant l'intégralité du level art, à l'exception des cascades."
                    },
                    {
                        images: [
                            "images/VeinsEnvi08.png",
                            "images/VeinsEnvi07.png",
                            "images/VeinsEnvi01.png",
                            "images/VeinsEnvi02.png",
                            "images/VeinsEnvi03.png",
                            "images/VeinsEnvi04.png",
                            "images/VeinsEnvi05.png",
                            "images/VeinsEnvi06.png"
                        ]
                    }
                ]
            }
        },


{
            id: "rr",
            name: "Rats et roulades - jeu",
            thumbnail: "images/RNR_1.png",
            content: {
                sections: [
                    {
                        text: "2025, session d'hiver (jeu vidéo II) — Unreal/Blender/Substance Painter"
                    },
                    {
                        image: "images/RNR_1.png",
                        text: "Rats et roulades est un jeu coopératif chaotique à 2 joueurs (couch co-op) de course d'obstacles, réalisé sous Unreal avec mes coéquipiers Éloi Jutras et William Bourdua.<br><br> Les deux joueurs contrôlent chacun un côté de la voiture : les roues de gauche et les roues de droite, de manière similaire au déplacement d'un char d'assaut.<br><br> Dans ce projet, j'ai participé à :<br>- La narration<br>- Le thème<br>- L'art de l'environnement<br>- Les modèles de la salle et de la voiture<br>- L'intégration des shaders<br>- Les idées de game design"
                    },
                    {
                        video: "videos/RNR_Trailer.mp4",
                    },
                    {
                       text: "Notre style visuel gravitait autour de :<br>- Des formes cartoon<br>- Des meshes low-poly<br><br> Le jeu devait renforcer le monde miniaturisé vu depuis la perspective d'un rat, ce que j'ai fait en :<br>- Utilisant des textures réalistes à grande échelle pour les sols et les murs.<br><br> Pour soutenir les thèmes, j'ai utilisé :<br>- Un toon shader<br>- Un outline shader<br><br> Évidemment, pour donner une vraie échelle, j'ai modélisé de zéro tout le décor du laboratoire, que j'ai gardé gris :<br>- Pour accentuer le sens de profondeur et de distance<br>- Pour ne pas distraire l'attention des joueurs du gameplay.",
                        image: "images/RNR_2.png"
                    },
                    {
                        image: "images/RNR_4.png",
                    },
                    {
                        image: "images/MoodBoard3.png",
                        text: "Concernant l'environnement, j'ai cherché une direction qui ne surcharge pas cognitivement les joueurs, en adoptant :<br>- Des couleurs plus douces<br>- Un nombre minimal d'objets non liés au gameplay<br>- Une ambiance évoquant un jouet.<br><br>Références : I Am Bread, Human Fall Flat, Goat Simulator et Overcooked."
                    },
                    {
                        images: [
                            "images/RNR_3.png",
                            "images/RNRPunch.png",
                        ]
                    },

                    {
                        image: "images/RNR_CarSide.png",
                        text: "Sur le plan technique, pour ce modèle, j'ai aussi dû travailler sur :<br>- Le rigging<br>- Les UVs<br>- Le texturing<br><br>La majorité du travail a été faite dans Blender, mais j'ai utilisé Substance Painter pour les textures."
                    },
                    {
                        image: "images/RNR_Backside.png",
                    },
                    {
                        text: "Pour le véhicule, dans un premier temps, j'ai :<br>- Construit le mesh à partir de formes basiques pour isoler les détails importants des autres, comme :<br>- Les éléments à mécanique (le bouclier).<br><br>Ensuite, j'ai :<br>- Analysé les exagérations typiques des modèles stylisés<br>- Appliqué ce principe aux roues des rats (visuellement priorisées), qui sont animées dans le jeu pour donner un retour visuel lors des appuis sur les boutons.<br><br>Enfin, j'ai réimaginé toutes les pièces de la voiture selon le thème du jeu :<br>- Une râpe à fromage en guise de bouclier<br>- Du fromage en ornement de capot<br>- Des roues de hamster en tant que pédales<br>- D'autres éléments : batteries, circuits et une cage pour le rangement.",
                        image: "images/MoodBoard.png"
                    },
                    {
                        images: [
                            "images/RNR_Differences.png",
                            "images/RNR_Canons.png",
                            "images/RNR_GantsDeBoxe.png",
                        ]
                    },
                    {
                        text: "- J'ai modélisé l'intégralité de l'arrière-plan pour mettre en valeur notre micro-monde et nos niveaux<br>- J'ai adapté mon flux de travail à ces besoins spécifiques<br>- Je n'ai pas stylisé les modèles d'arrière-plan (pas de proportions exagérées, courbes ou découpes), car :<br>- Ces détails ne se seraient pas bien traduits dans les zones hors du champ de vision des joueurs",
                        image: "images/RNR_Room.png"
                    },
                    {
                        images: [
                            "images/RNR_BGModel1.png",
                            "images/RNR_BGModel2.png",
                            "images/RNR_BGModel3.png",
                            "images/RNR_BGModel4.png",
                            "images/RNR_BGModel5.png",
                            "images/RNR_BGModel6.png",
                            "images/RNR_BGModel7.png",
                        ]
                    }
                ]
            }
        },

        {
            id: "Dragon",
            name: "3D dragon sculpture", 
            thumbnail: "images/Dragon_V03_5_Icon.png",
            content: {
                sections: [
                    {
                        text: "2026, session d'hiver (stage) — Blender"
                    },
                    {
                        text: "Le dragon suivant est le modèle principal que l'on retrouve dans le niveau 3D généraliste de notre jeu sérieux pour Nexus Lab.<br><br>Ce projet a été réalisé pour perfectionner mes compétences en modélisation de créatures, de formes organiques, de pinceaux personnalisés et de textures.",
                    },
                    {
                        images: [
                            "images/Dragon_V03_6.png",
                            "images/Dragon_V03_1.png",
                            "images/Dragon_V03_2.png",
                            "images/Dragon_V03_3.png",
                            "images/Dragon_V03_4.png"
                        ]
                    },
                    {
                        text: "J'ai également travaillé sur son « rig » complet.",
                    },
                    {
                        images: [
                            "images/Dragon_Rig_01.png"
                        ]
                    },
                    {
                        video: "videos/Dragon_Rig_03.mp4"
                    },
                    {
                        text: "Animations faites à partir de mon rig par: Mohamed Larbi Hamza",
                    },
                                        {
                        video: "videos/Dragon_Anim_1.mp4"
                    },
                    {
                        video: "videos/Dragon_Anim_2.mp4"
                    },
                    {
                        text: "Enfin, pour garantir un « pipeline » d'animation correct, j'ai aussi effectué la retopologie de la tête, utilisé Z-Remesher pour le corps et effectué une troisième passe pour répartir correctement la densité des triangles autour des zones détaillées.",
                    },
                    {
                        images: [
                            "images/Dragon_Topo_01.png",
                            "images/Dragon_Topo_02.png"
                        ]
                    },

                ]
            }
        },

        {
            id: "ArtistWorkbench",
            name: "Établi d'artiste 3D", 
            thumbnail: "images/ArtistWorkbench_01.png",
            content: {
                sections: [
                    {
                        text: "2026, session d'hiver (stage) — Blender"
                    },
                    {
                        text: "L'établi d'artiste suivant est un modèle manquant qui devait être modélisé en respectant la direction artistique d'un niveau dans notre jeu sérieux pour Nexus Lab.<br><br>Ce projet m'a permis de développer mes compétences en modélisation « hard-surface », en « UVs », en « unwrapping » et en optimisation pour les modèles réalistes/semi-réalistes.",
                    },
                    {
                        images: [
                            "images/ArtistWorkbench_01.png",
                            "images/ArtistWorkbench_02.png",
                            "images/ArtistWorkbench_03.png",
                            "images/ArtistWorkbench_04.png",
                            "images/ArtistWorkbench_05.png",
                            "images/ArtistWorkbench_06.png"
                        ]
                    }
                ]
            }
        },

        {
            id: "Leviathan",
            name: "3D sea creature", 
            thumbnail: "images/Leviathan_03.png",
            content: {
                sections: [
                    {
                        text: "2026, session d'hiver (stage) — Blender"
                    },
                    {
                        text: "Le travail suivant consistait à modéliser une créature en suivant le concept art de mon coéquipier Nour Wari pour leur projet d'équipe 360°, Dôme.",
                    },
                    {
                        text: "Basé sur ce qui suit, concept entièrement réalisé par Nour Wari.",
                        image: "images/LeviathanRef.png"
                    },  
                    {
                        images: [
                            "images/Leviathan_04.png",
                            "images/Leviathan_01.png",
                            "images/Leviathan_02.png",
                            "images/Leviathan_03.png",
                            "images/Leviathan_05.png",
                            "images/Leviathan_06.png",
                            "images/Leviathan_07.png",
                            "images/Leviathan_08.png"
                        ]
                    }
                ]
            }
        },

        {
            id: "ModelesStylises",
            name: "Pack de modèles 3D stylisés", 
            thumbnail: "images/StylizedAssetPack_Full_V1.png",
            content: {
                sections: [
                    {
                        text: "2025, été — Blender"
                    },
                    {
                        text: "Ce pack d'« assets » a été créé pour habiller un niveau d'un jeu dans le cadre d'un projet personnel se déroulant dans un vaisseau spatial semi-futuriste. La pièce en question est l'espace de diversissements.",
                    },
                    {
                        images: [
                            "images/StylizedAssetPack_Full_V1.png",
                            "images/StylizedAssetPack_Boxes_3.png",
                            "images/StylizedAssetPack_Boxes_1.png",
                            "images/StylizedAssetPack_Boxes_2.png",
                            "images/StylizedAssetPack_Arcade_1.png",
                            "images/StylizedAssetPack_Arcade_2.png",
                            "images/StylizedAssetPack_Corner_1.png",
                            "images/StylizedAssetPack_Corner_2.png"
                        ]
                    }
                ]
            }
        },

        {
                    id: "Character",
            name: "Personnage stylisé", 
            thumbnail: "images/StylizedChar3.png",
            content: {
                sections: [
                    {
                        text: "2025, été — Blender"
                    },
                    {
                        text: "Ce personnage a été conçu pour avoir un style stylisé, inspiré des genres steampunk / savenger. Ce travail a été réalisé afin de me familiariser avec les proportions corporelles stylisées.",
                    },
{
                        images:[
                        "images/StylizedCharSheet.png"
                        ],
                    },
                    {
                        text: "Le modèle de base a été réalisé à la main, mais j'ai utilisé quelques images de référence pour lui donner les proportions correctes.",
                        image: "images/StylizedCharBMSheet.png"
                    },
                ]
            }
        },

        {
            id: "UnrealFactory",
            name: "Environnement d'usine planétaire sur Unreal", 
            thumbnail: "images/NiveauUnreal2.png",
            content: {
                sections: [
                    {
                        text: "2024, session d'automne — Unreal"
                    },
                    {
                        image: "images/NiveauUnreal2.png",
                        text: "Ce projet gravitait autour de la conception et de l'art d'un niveau pour un jeu de plateforme classique.<br><br>Thème:<br>- Base planétaire<br><br> Dans le cadre de ce projet, je devais:<br>- Utiliser le moins d'espace 3D possible pour maximiser le « gameplay »<br>- Intégrer des modèles 3D<br>- Ajouter des effets de lumière pour un rendu plus agréable de la scène."
                    },
                    {
                        text: "Lorsqu'une zone est encombrée, la lecture du niveau peut s'avérer difficile pour le joueur.<br><br> J'ai donc dû contourner ce problème en:<br>- Orientant le regard vers des sources lumineuses<br>- Utilisant des lignes imaginaires entre les objets de la scène pour guider le joueur<br>- Utilisant des repères visuels pour suggérer des points focaux.<br>- Utilisant la répétition pour créer un langage avec des chemins similaires avec des tuyaux et des plateformes, afin de réduire la confusion.<br><br> Des modèles tels que des machines, des tuyaux et des murs métalliques renforçaient le décor, mais l'environnement manquait de cette sensation de claustrophobie, que j'ai surmontée avec:<br>- Motifs de tuyaux complexes pour le toit<br>- Fils électriques perchés.<br><br> Heureusement, cela m'a permis d'introduire des faisceaux lumineux à l'éclairage.",
                        image: "images/NiveauUnreal1.png",
                    },
                    {
                        video: "videos/UnrealNiveauContent.mp4"
                    }
                ]
            }
        },

{
            id: "StylizedTextureWork",
            name: "Travail de texture stylisée", 
            thumbnail: "images/StylizedTexture2.png",
            content: {
                sections: [
                    {
                        text: "2024, session d'hiver — Substance Painter"
                    },
                    {
                        text: "Nous devions réaliser le « texturing » complet d'un modèle fourni par notre professeur. Personnellement, j'ai abordé ce projet en cherchant à sortir de la 3D grâce à des traits à l'encre et en imitant les jeux d'ombre et de lumière des bandes dessinées et des styles « toon »."
                    },
                    {
                        image: "images/StylizedTexture1.png",
                    },
                    {
                        image: "images/StylizedTexture3.png"
                    },
                                        {
                        image: "images/StylizedTexture2.png"
                    },
                ]
            }
        },
                        {
            id: "Bateau",
            name: "Bateau 3D", 
            thumbnail: "images/Boat1.png",
            content: {
                sections: [
                    {
                        text: "2025, été — Blender"
                    },
                    {
                        image: "images/Boat4.png",
                        text: "Dans le cadre d'un projet personnel, je souhaitais travailler sur une plus grande pièce.<br><br>12 232 triangles<br><br> J'ai utilisé Blender.",
                    },
                    {
                        images: [
                            "images/Boat3.png",
                            "images/Boat2.png",
                        ]
                    }
                ]
            }
        },
        {
            id: "Coupure",
            name: "Coupure - Scène 3D interactive", 
            thumbnail: "images/Coupure2.jpg",
            content: {
                sections: [
                    {
                        text: "2025, session d'hiver — Blender"
                    },
                    {
                        image: "images/Coupure3.jpg"
                    },

                    {
                        text: "Coupure est une installation interactive réalisée avec Charlotte Des Alliers, Jason Truong et Elsie Zeidan dans laquelle nous voulions évoquer les sentiments que procures le contraste, la nostalgie et le temps révolu. Afin de représenter la coupure, une lampe à la disposition de l'utilisateur peut être distendue, et lorsque la lumière n'est plus captée, la pièce laisse place à des vidéos nostalgiques qui laissent place à l'interprétation.<br><br> Je me suis occupé de la création d'une pièce qui allait être présentée sur 3 écrans à partir de modèles gratuits. <br><br> Ma pièce devait représenter le calme, la douceur et une solitude apaisante. Pour ce faire, j'ai:<br>- Accumulé des objets anciens pour simuler le temps d'avant<br>- Présenté des « post-it » en forme de sourire pour y ajouter un sentiment que cette pièce est habitée<br>- Ajouté des éléments comme un calendrier, un Tamagotchi, une télé et une bibliothèque pour ajouter à l'« environmental storytelling» <br><br> Puisque la pièce 3D était une extension du monde réel, j'ai dû utiliser des objets qui représentaient le matériel qu'on pourrait retrouver sur la table, puis j'ai placé les caméras dans la scène à la hauteur d'une personne assise pour améliorer l'immersion.",
                    },
                    {
                        images: [
                            "images/Coupure2.jpg",
                            "images/Coupure1.jpg"
                        ]
                    }
                ]
            }
        },
                /*{
            id: "ScifiComputer",
            name: "Ordinateur sci-fi 3D", 
            thumbnail: "images/ScifiComputer2.png",
            content: {
                sections: [
                    {
                        text: "2025, été — Blender"
                    },
                    {
                        image: "images/ScifiComputer2.png",
                        text: "J'ai utilisé Blender.",
                    },
                    {
                        images: [
                            "images/ScifiComputer1.png",
                            "images/ScifiComputer3.png",
                        ]
                    }
                ]
            }
        },*/

        /*{
            id: "Spaceship",
            name: "« Blocking » d'un vaisseau spatial", 
            thumbnail: "images/Vaisseau_thumb2.png",
            content: {
                sections: [
                    {
                        text: "2023, session d'hiver — Blender"
                    },
                    {
                        image: "images/Vaisseau_light.png",
                        text: "Pour un examen de « blocking » 3D, voici le résultat d'un test de blocage en 2 étapes pour créer un vaisseau spatial.<br><br> J'ai utilisé Blender.",
                    },
                    {
                        video: "videos/VaisseauVideo.mp4",
                    },
                    {
                        images:[
                        "images/Vaisseau1.png",
                        "images/Vaisseau2.png",
                        "images/Vaisseau3.png"
                        ]
                    },
                ]
            }
        },*/

                            
                        ]
                    },
                    'gamedesign': {
                        name: 'Autres Projets',
                        projects: [
                        

                            // GAME DESIGN SECTION

                            /*{
            id: "veins",
            name: "Veines",
            thumbnail: "images/VeinsExpli02.png",
            content: {
                sections: [
                    {
                        text: "2025, session d'automne (projet agile) — Unreal/Blender/Substance Designer"
                    },
                    {//explications 
                        image: "images/VeinsExpli02.png", 
                        text: "Veines est un jeu FPS en zéro gravité où vous contrôlez un parasite qui doit se nourrir de ses proies pour rester en vie et envahir le corps d'un humain.<br><br>Je remercie mes coéquipiers qui ont rendu ce projet possible :<br>- Antoine Janelle (conception des niveaux et programmation système)<br>- Éloi Jutras (pathfinding 3D modulaire des ennemis et programmation système)<br>- William Bourdua (programmation du gameplay, conception des niveaux et effets visuels)<br>- Youssef Attia (programmation système et effets visuels)<br><br>Je remercie également notre équipe de conception sonore: Mika et Dally",
                    },
                    {//explications 
                        text: '<a class="text-right linkedin-link" href="https://pompano74.itch.io/veines" target="_blank" rel="noopener noreferrer">Veines sur itch</a>'
                    },
                                        {
                        video: "videos/Veins_Trailer_CompressedV2.mp4",
                    },
                
                    {//explications 
                        image: "images/VeinsExpli01.png", 
                        text: "Dans ce projet, j'ai contribué à la création des idées originales pour notre phase de conception, au cours de laquelle j'ai concrétisé l'univers, le style et les fondamentaux du gameplay :<br><br>- Environnements (thématiquement inspirés des organes)<br>- Joueur (6 DoF, issu de l'idée d'un parasite)<br>- Système sanguin (mécanique de combat)<br><br>J'ai également réalisé l'intégralité des graphismes des niveaux, à l'exception des cascades."
                    },
                    {//explications 
                        image: "images/VeinsMoodBoard.png", 
                        text: "Nous cherchions un style rétro-horreur dans le but de mettre l'emphase sur notre pilier thématique, qui est le « body horror » tout en ayant la capacité d'intégrer beaucoup d'éléments sans avoir une perte d'optimisation."
                    },
                    {//explications 
                        image: "images/VeinsTwoPager.png", 
                        text: "Voici notre « Two-Pager » créé entièrement par Éloi Jutras"
                    },
                    {
                        images: [
                            "images/VeinsEnvi08.png",
                            "images/VeinsEnvi07.png",
                            "images/VeinsEnvi01.png",
                            "images/VeinsEnvi02.png",
                            "images/VeinsEnvi03.png",
                            "images/VeinsEnvi04.png",
                            "images/VeinsEnvi05.png",
                            "images/VeinsEnvi06.png"
                        ]
                    }
                ]
            }
        },
        {
            id: "rr",
            name: "Rats et roulades",
            thumbnail: "images/RNR_1.png",
            content: {
                sections: [
                    {
                        text: "2025, session d'hiver (jeu vidéo II) — Unreal/Blender/Substance Painter"
                    },
                    {
                        image: "images/RNR_1.png",
                        text: "Rats et roulades est un jeu coopératif chaotique à 2 joueurs (couch co-op) de course d'obstacles, réalisé sous Unreal avec mes coéquipiers Éloi Jutras et William Bourdua.<br><br> Les deux joueurs contrôlent chacun un côté de la voiture : les roues de gauche et les roues de droite, de manière similaire au déplacement d'un char d'assaut.<br><br> Dans ce projet, j'ai participé à :<br>- La narration<br>- Le thème<br>- L'art de l'environnement<br>- Les modèles de la salle et de la voiture<br>- L'intégration des shaders<br>- Les idées de game design"
                    },
                    {
                        video: "videos/RNR_Trailer.mp4",
                    },
                    {
                       text: "Notre style visuel gravitait autour de :<br>- Des formes cartoon<br>- Des meshes low-poly<br><br> Le jeu devait renforcer le monde miniaturisé vu depuis la perspective d'un rat, ce que j'ai fait en :<br>- Utilisant des textures réalistes à grande échelle pour les sols et les murs.<br><br> Pour soutenir les thèmes, j'ai utilisé :<br>- Un toon shader<br>- Un outline shader<br><br> Évidemment, pour donner une vraie échelle, j'ai modélisé de zéro tout le décor du laboratoire, que j'ai gardé gris :<br>- Pour accentuer le sens de profondeur et de distance<br>- Pour ne pas distraire l'attention des joueurs du gameplay.",
                        image: "images/RNR_2.png"
                    },
                    {
                        image: "images/RNR_4.png",
                    },
                    {
                        image: "images/MoodBoard3.png",
                        text: "Concernant l'environnement, j'ai cherché une direction qui ne surcharge pas cognitivement les joueurs, en adoptant :<br>- Des couleurs plus douces<br>- Un nombre minimal d'objets non liés au gameplay<br>- Une ambiance évoquant un jouet.<br><br>Références : I Am Bread, Human Fall Flat, Goat Simulator et Overcooked."
                    },
                    {
                        images: [
                            "images/RNR_3.png",
                            "images/RNRPunch.png",
                        ]
                    }
                ]
            }
        },*/
        {
            id: "4X2",
            name: "4X2 — GameJam", 
            thumbnail: "images/4X2_thumb.png",
            content: {
                sections: [
                    {
                        text: "2025, été — Godot/Aseprite"
                    },
                    {
                        image: "images/4X2_thumb.png",
                        text: "4X2 est un jeu Godot pour le GMTK 2025 réalisé en 5 jours avec mes coéquipiers Antoine Janelle, Éloi Jutras et Youssef Attia.<br><br>Rôle:<br>Artiste<br><br>Jobs:<br>- Tous les sprites<br>- La couverture<br>- L'art des l'environnements pour les 4 premiers niveaux.<br><br>De plus, j'ai aidé à concevoir et programmer les mécaniques du jeu."
                    },
                    {
                        video: "videos/4X2_Trailer.mp4",
                    },
                                        {
                        image: "images/GMTK.png",
                        text: '<a class="text-right linkedin-link" href="https://golo0m.itch.io/4x2" target="_blank" rel="noopener noreferrer">4X2 on itch</a> <br> N.197 sur 9594 en créativité<br> N.451 sur 9594 en art'
                    },
                    {
                        image: "images/4X2_Background.png",
                    },
                    {
                        
                        text: "Comme nous nous sommes concentrés sur la musique comme thème principal, j'ai exploré le synthétiseur et<br><br>- Itéré plusieurs fois mes « sprites » pour mieux respecter l'effet de jouer à travers l'écran d'un instrument. <br>- Utiliser des éléments tels que des notes de musique<br>- Avoir une batterie comme personnage<br>- Des écouteurs comme fins de niveaux<br>- Une prise comme bouton de sortie",
                        image: "images/ButtonLVL.png"
                    },

                    {
                        images: [
                            "images/FullscreenBackgroundV2.png",
                            "images/FullscreenBackgroundV3.png",
                            "images/FullscreenBackgroundV4.png",
                            "images/FullscreenBackgroundV7.png"
                        ],
                        imageClass: "image-medium"
                    },
                    {
                        images: [
                            "images/4X2Persos1.png",
                            "images/4X2Persos2.png",
                            "images/4X2Persos3.png",
                            "images/4X2Persos4.png",
                            "images/4X2Full2.png",
                            "images/4X2Full1.png",
                        ]
                    },
                    {
                        images: [
                            "images/4X2Full5.png",
                            "images/4X2Full6.png",
                            "images/4X2Full7.png",
                            "images/4X2Full8.png",
                            "images/4X2Full4.png",
                            "images/4X2Full3.png",
                        ]
                    },
                    {
                        images: [
                            "images/Case_Capacites.png",
                            "images/Icon_Jump.png",
                            "images/Icon_Dash.png",
                            "images/Icon_Gravite.png",
                            "images/Icon_RotateRoom.png",
                        ]
                    },
                    ]
                }
                
            },

        {
            id: "UnityGenDeckbuilder",
            name: "Donjon deck-builder sur Unity", 
            thumbnail: "images/DungeonShowcase.png",
            content: {
                sections: [
                    {
                        text: "2025, été — Unity"
                    },
                    {
                        image: "images/DungeonShowcase.png",
                        text: "Ce prototype a été fait dans Unity, C#.<br><br> J'ai créée un système de cartes en utilisant les objets scriptables, et j'ai utilisé les énumérateurs pour leurs effets.<br><br> Mon générateur de donjon utilise une liste de pièces (3 pour le test), et choisit aléatoirement parmi celle-ci; si quelconque pièce ou collision bloquent les prochaines générations, les pièces invalides sont retirées."
                    },
                    {
                        video: "videos/DungeonGenShowcase.mp4"
                    },
                    {
                        video: "videos/CardSystemShowcase.mp4"
                    },


                    // PIXEL SECTION
                    {
                        image: "images/Cyber_UI2.png",
                        text: "Ce travail met en scène l'utilisation d'une palette de couleurs limité et la production d'un résultat qui portrait un univers Cyberpunk."
                    },
                    {
                        images: [
                            "images/Cyber_Card2.png",
                            "images/Cyber_TurnsUI2.png",
                            "images/Cyber_RoomsUI2.png"
                        ]
                    },
                    {
                        images:[
                        "images/Cyber_ReDraw.png",
                        "images/Cyber_Piger.png",
                        "images/Cyber_Cursor.png",
                        "images/Cyber_CursorAttack.png",
                        "images/Cyber_LuckIcon.png"
                        ]
                    }
                ]
            }
        },

     /*   
{
            id: "UnrealFactory",
            name: "Environnement d'usine planétaire sur Unreal", 
            thumbnail: "images/NiveauUnreal2.png",
            content: {
                sections: [
                    {
                        text: "2024, session d'automne — Unreal"
                    },
                    {
                        image: "images/NiveauUnreal2.png",
                        text: "Ce projet gravitait autour de la conception et de l'art d'un niveau pour un jeu de plateforme classique.<br><br>Thème:<br>- Base planétaire<br><br> Dans le cadre de ce projet, je devais:<br>- Utiliser le moins d'espace 3D possible pour maximiser le « gameplay »<br>- Intégrer des modèles 3D<br>- Ajouter des effets de lumière pour un rendu plus agréable de la scène."
                    },
                    {
                        text: "Lorsqu'une zone est encombrée, la lecture du niveau peut s'avérer difficile pour le joueur.<br><br> J'ai donc dû contourner ce problème en:<br>- Orientant le regard vers des sources lumineuses<br>- Utilisant des lignes imaginaires entre les objets de la scène pour guider le joueur<br>- Utilisant des repères visuels pour suggérer des points focaux.<br>- Utilisant la répétition pour créer un langage avec des chemins similaires avec des tuyaux et des plateformes, afin de réduire la confusion.<br><br> Des modèles tels que des machines, des tuyaux et des murs métalliques renforçaient le décor, mais l'environnement manquait de cette sensation de claustrophobie, que j'ai surmontée avec:<br>- Motifs de tuyaux complexes pour le toit<br>- Fils électriques perchés.<br><br> Heureusement, cela m'a permis d'introduire des faisceaux lumineux à l'éclairage.",
                        image: "images/NiveauUnreal1.png",
                    },
                    {
                        video: "videos/UnrealNiveauContent.mp4"
                    }
                ]
            }
        },*/

                            
                        ]
                    }
                }
            },
            // Your other sections (about, menu) remain unchanged
            about: {
                title: "À propos de moi",
                items: [
                    "Mes chères salutations, je suis Guillaume ! (ovo)",
                    "Je suis un être humain avec une passion brûlante pour la <span style='color: #ff6b35;'>création</span> et tous les types d'art, y compris <span style='color: #ff6b35;'>le dessin</span>, <span style='color: #ff6b35;'>l'écriture</span>, <span style='color: #ff6b35;'>la création de jeux de société</span>, <span style='color: #ff6b35;'>la modélisation 3D</span>, <span style='color: #ff6b35;'>la conception</span> et simplement penser!",
                    "Mais aussi pour la génération procédurale, le behaviorisme, les biais cognitifs, la psychologie, et bien plus encore!",
                    "Je crée des jeux vidéo comme hobby depuis le secondaire, où j'ai remporté un concours de création de jeu vidéo. Plus tard, j'ai eu l'occasion de tester mes compétences lors du game jam <span style='color: #ff6b35;'>GMTK 2025</span>, où mon équipe et moi avons été classés 197e en créativité sur 9594 <span style='color: #ff6b35;'>(TOP 2%)</span> et 451e en arts <span style='color: #ff6b35;'>(TOP 4.7%)!</span>",
                    "<span style='color: #ff6b35;'>Les outils que j'utilise:</span>\n- Blender\n- Unreal\n- Unity\n- Substance Painter\n- Substance Designer",
                    "<span style='color: #ff6b35;'>Mes compétences</span>\n- Direction artistique\n- Art d'environnements\n- Conception de jeux\n- Modelage 3D\n- Travail de textures\n- UVs",
                    "Étudiant en intégration multimédias au collège de Bois-de-Boulogne, 3e année",
                    '<a class="text-right linkedin-link" href="https://www.linkedin.com/in/guillaume-bohemier-liboiron/" target="_blank" rel="noopener noreferrer">LinkedIn</a>',
                    '<a href="mailto:guillaumebrocoli@gmail.com" class="text-right linkedin-link"">Email</a>'
                ],
                images: [
                    'images/MyselfWithCuteRat1.jpg',
                    'images/MyselfWithCuteRat2.jpg'
                ]
            },
            menu: {
                title: 'Vitrine',
                items: [
                    '<a href="Documents/Guillaume Bohemier Liboiron CV.pdf" target="_blank" class="linkedin-link">CV détaillé (PDF)</a>',
                    '<a href="index.html" class="linkedin-link">English version of the website</a>',
                    //'<a href="videos/DocNADMotiv720p.mp4" target="_blank" class="linkedin-link">Document de motivation pour le NAD — Baccalauréat en création 3D pour le jeu vidéo (Jeu vidéo)</a>',
                    //'<video class="project-video" controls width="600"><source src="videos/DocNADMotiv720p.mp4" type="video/webm" />'
                
                ]
            }
        };
        
        this.init();
    }

        /*
        this.contentData = {
            works: {
                title: "Direction artistique et conception",
    items: [], // Remove text items
    projects: [
        {
            id: "veins",
            name: "Veines",
            thumbnail: "images/VeinsTextureRealistic1.png",
            content: {
                sections: [
                    {
                        image: "images/VeinsTextureRealistic1.png", 
                        text: "Texture réaliste pour la plupart des surfaces organiques dans notre jeu."
                    },
                    {
                        images: [
                            "images/VeinsTextureRealistic1.png",
                            "images/VeinsTextureRealistic2.png"
                        ]
                    },
                    {
                        image: "images/VeinsTextureStylized2.png", 
                        text: "Texture stylisée pour les objets organiques des environnements."
                    },
                    {
                        images: [
                            "images/VeinsTextureStylized2.png",
                            "images/VeinsTextureStylized1.png",
                            "images/VeinsTextureStylized3.png"
                        ]
                    },/*
                    {
                        image: "images/Veins_HeartBack.png", 
                        text: "Low poly heart demonstrating the stylistic direction"
                    },
                    {
                        images: [
                            "images/Veins_HeartFront.png",
                            "images/Veins_HeartXray.png",
                            "images/Veins_HeartTexture.png"
                        ]
                    }*//*
                ]/*
            }
        },
        {
            id: "rr",
            name: "Rats et roulades",
            thumbnail: "images/RNR_1.png",
            content: {
                sections: [
                    {
                        image: "images/RNR_1.png",
                        text: "Rats et roulades est un jeu coopératif chaotique à 2 joueurs (couch co-op) de course d'obstacles, réalisé sous Unreal avec mes coéquipiers Éloi Jutras et William Bourdua.<br><br> Les deux joueurs contrôlent chacun un côté de la voiture : les roues de gauche et les roues de droite, de manière similaire au déplacement d'un char d'assaut.<br><br> Dans ce projet, j'ai participé à :<br>- La narration<br>- Le thème<br>- L'art de l'environnement<br>- Les modèles de la salle et de la voiture<br>- L'intégration des shaders<br>- Les idées de game design"
                    },
                    {
                        video: "videos/RNR_Trailer.mp4",
                    },
                    {
                       text: "Notre style visuel gravitait autour de :<br>- Des formes cartoon<br>- Des meshes low-poly<br><br> Le jeu devait renforcer le monde miniaturisé vu depuis la perspective d'un rat, ce que j'ai fait en :<br>- Utilisant des textures réalistes à grande échelle pour les sols et les murs.<br><br> Pour soutenir les thèmes, j'ai utilisé :<br>- Un toon shader<br>- Un outline shader<br><br> Évidemment, pour donner une vraie échelle, j'ai modélisé de zéro tout le décor du laboratoire, que j'ai gardé gris :<br>- Pour accentuer le sens de profondeur et de distance<br>- Pour ne pas distraire l'attention des joueurs du gameplay.",
                        image: "images/RNR_2.png"
                    },
                    {
                        image: "images/RNR_4.png",
                    },
                    {
                        image: "images/MoodBoard3.png",
                        text: "Concernant l'environnement, j'ai cherché une direction qui ne surcharge pas cognitivement les joueurs, en adoptant :<br>- Des couleurs plus douces<br>- Un nombre minimal d'objets non liés au gameplay<br>- Une ambiance évoquant un jouet.<br><br>Références : I Am Bread, Human Fall Flat, Goat Simulator et Overcooked."
                    },
                    {
                        images: [
                            "images/RNR_3.png",
                            "images/RNRPunch.png",
                        ]
                    },

                    {
                        image: "images/RNR_CarSide.png",
                        text: "Sur le plan technique, pour ce modèle, j'ai aussi dû travailler sur :<br>- Le rigging<br>- Les UVs<br>- Le texturing<br><br>La majorité du travail a été faite dans Blender, mais j'ai utilisé Substance Painter pour les textures."
                    },
                    {
                        image: "images/RNR_Backside.png",
                    },
                    {
                        text: "Pour le véhicule, dans un premier temps, j'ai :<br>- Construit le mesh à partir de formes basiques pour isoler les détails importants des autres, comme :<br>- Les éléments à mécanique (le bouclier).<br><br>Ensuite, j'ai :<br>- Analysé les exagérations typiques des modèles stylisés<br>- Appliqué ce principe aux roues des rats (visuellement priorisées), qui sont animées dans le jeu pour donner un retour visuel lors des appuis sur les boutons.<br><br>Enfin, j'ai réimaginé toutes les pièces de la voiture selon le thème du jeu :<br>- Une râpe à fromage en guise de bouclier<br>- Du fromage en ornement de capot<br>- Des roues de hamster en tant que pédales<br>- D'autres éléments : batteries, circuits et une cage pour le rangement.",
                        image: "images/MoodBoard.png"
                    },
                    {
                        images: [
                            "images/RNR_Differences.png",
                            "images/RNR_Canons.png",
                            "images/RNR_GantsDeBoxe.png",
                        ]
                    },
                    {
                        text: "- J'ai modélisé l'intégralité de l'arrière-plan pour mettre en valeur notre micro-monde et nos niveaux<br>- J'ai adapté mon flux de travail à ces besoins spécifiques<br>- Je n'ai pas stylisé les modèles d'arrière-plan (pas de proportions exagérées, courbes ou découpes), car :<br>- Ces détails ne se seraient pas bien traduits dans les zones hors du champ de vision des joueurs",
                        image: "images/RNR_Room.png"
                    },
                    {
                        images: [
                            "images/RNR_BGModel1.png",
                            "images/RNR_BGModel2.png",
                            "images/RNR_BGModel3.png",
                            "images/RNR_BGModel4.png",
                            "images/RNR_BGModel5.png",
                            "images/RNR_BGModel6.png",
                            "images/RNR_BGModel7.png",
                        ]
                    }
                ]
            }
        },
        {
            id: "UnrealFactory",
            name: "Environnement d'usine planétaire sur Unreal", 
            thumbnail: "images/NiveauUnreal2.png",
            content: {
                sections: [
                    {
                        image: "images/NiveauUnreal2.png",
                        text: "Ce projet gravitait autour de la conception et de l'art d'un niveau pour un jeu de plateforme classique.<br><br>Thème:<br>- Base planétaire<br><br> Dans le cadre de ce projet, je devais:<br>- Utiliser le moins d'espace 3D possible pour maximiser le « gameplay »<br>- Intégrer des modèles 3D<br>- Ajouter des effets de lumière pour un rendu plus agréable de la scène."
                    },
                    {
                        text: "Lorsqu'une zone est encombrée, la lecture du niveau peut s'avérer difficile pour le joueur.<br><br> J'ai donc dû contourner ce problème en:<br>- Orientant le regard vers des sources lumineuses<br>- Utilisant des lignes imaginaires entre les objets de la scène pour guider le joueur<br>- Utilisant des repères visuels pour suggérer des points focaux.<br>- Utilisant la répétition pour créer un langage avec des chemins similaires avec des tuyaux et des plateformes, afin de réduire la confusion.<br><br> Des modèles tels que des machines, des tuyaux et des murs métalliques renforçaient le décor, mais l'environnement manquait de cette sensation de claustrophobie, que j'ai surmontée avec:<br>- Motifs de tuyaux complexes pour le toit<br>- Fils électriques perchés.<br><br> Heureusement, cela m'a permis d'introduire des faisceaux lumineux à l'éclairage.",
                        image: "images/NiveauUnreal1.png",
                    },
                    {
                        video: "videos/UnrealNiveauContent.mp4"
                    }
                ]
            }
        },
        {
            id: "4X2",
            name: "4X2", 
            thumbnail: "images/4X2_thumb.png",
            content: {
                sections: [
                    {
                        image: "images/4X2_thumb.png",
                        text: "4X2 est un jeu Godot pour le GMTK 2025 réalisé en 5 jours avec mes coéquipiers Antoine Janelle, Éloi Jutras et Youssef Attia.<br><br>Rôle:<br>Artiste<br><br>Jobs:<br>- Tous les sprites<br>- La couverture<br>- L'art des l'environnements pour les 4 premiers niveaux.<br><br>De plus, j'ai aidé à concevoir et programmer les mécaniques du jeu."
                    },
                    {
                        video: "videos/4X2_Trailer.mp4",
                    },
                    {
                        image: "images/4X2_Background.png",
                    },
                    {
                        
                        text: "Comme nous nous sommes concentrés sur la musique comme thème principal, j'ai exploré le synthétiseur et<br><br>- Itéré plusieurs fois mes « sprites » pour mieux respecter l'effet de jouer à travers l'écran d'un instrument. <br>- Utiliser des éléments tels que des notes de musique<br>- Avoir une batterie comme personnage<br>- Des écouteurs comme fins de niveaux<br>- Une prise comme bouton de sortie",
                        image: "images/ButtonLVL.png"
                    },

                    {
                        images: [
                            "images/FullscreenBackgroundV2.png",
                            "images/FullscreenBackgroundV3.png",
                            "images/FullscreenBackgroundV4.png",
                            "images/FullscreenBackgroundV7.png"
                        ],
                        imageClass: "image-medium"
                    },
                    {
                        images: [
                            "images/4X2Persos1.png",
                            "images/4X2Persos2.png",
                            "images/4X2Persos3.png",
                            "images/4X2Persos4.png",
                            "images/4X2Full2.png",
                            "images/4X2Full1.png",
                        ]
                    },
                    {
                        images: [
                            "images/4X2Full5.png",
                            "images/4X2Full6.png",
                            "images/4X2Full7.png",
                            "images/4X2Full8.png",
                            "images/4X2Full4.png",
                            "images/4X2Full3.png",
                        ]
                    },
                    {
                        images: [
                            "images/Case_Capacites.png",
                            "images/Icon_Jump.png",
                            "images/Icon_Dash.png",
                            "images/Icon_Gravite.png",
                            "images/Icon_RotateRoom.png",
                        ]
                    },
                    {
                        image: "images/GMTK.png",
                        text: '<a class="text-right linkedin-link" href="https://golo0m.itch.io/4x2" target="_blank" rel="noopener noreferrer">4X2 on itch</a> <br> N.197 sur 9594 en créativité<br> N.451 sur 9594 en art',
                    },
                ]
            }
        },
                {
            id: "ModelesStylises",
            name: "Pack de modèles 3D stylisés", 
            thumbnail: "images/StylizedAssetPack_Full_V1.png",
            content: {
                sections: [
                    {
                        images: [
                            "images/StylizedAssetPack_Boxes_3.png",
                            "images/StylizedAssetPack_Boxes_1.png",
                            "images/StylizedAssetPack_Boxes_2.png",
                            "images/StylizedAssetPack_Arcade_1.png",
                            "images/StylizedAssetPack_Arcade_2.png",
                            "images/StylizedAssetPack_Corner_1.png",
                            "images/StylizedAssetPack_Corner_2.png",
                            "images/StylizedAssetPack_Full_V1.png"
                        ]
                    }
                ]
            }
        },
        {
            id: "StylizedTextureWork",
            name: "Travail de texture stylisée", 
            thumbnail: "images/StylizedTexture2.png",
            content: {
                sections: [
                                        {
                        image: "images/StylizedTexture1.png",
                        text: "À partir d'un modèle 3D octroyé par notre professeur.<br><br>J'ai utilisé Substance Painter."
                    },
                    {
                        image: "images/StylizedTexture3.png"
                    },
                                        {
                        image: "images/StylizedTexture2.png"
                    },
                ]
            }
        },
                                {
            id: "Bateau",
            name: "Bateau 3D", 
            thumbnail: "images/Boat1.png",
            content: {
                sections: [
                    {
                        image: "images/Boat4.png",
                        text: "Dans le cadre d'un projet personnel, je souhaitais travailler sur une plus grande pièce.<br><br>12 232 triangles<br><br> J'ai utilisé Blender.",
                    },
                    {
                        images: [
                            "images/Boat3.png",
                            "images/Boat2.png",
                        ]
                    }
                ]
            }
        },
                {
            id: "ScifiComputer",
            name: "Ordinateur sci-fi 3D", 
            thumbnail: "images/ScifiComputer2.png",
            content: {
                sections: [
                    {
                        image: "images/ScifiComputer2.png",
                        text: "Dans le cadre d'un projet personnel, je souhaitais tester mes compétences en modélisation en créant des formes plus détaillées sur un ordinateur classique.<br><br> J'ai utilisé Blender.",
                    },
                    {
                        images: [
                            "images/ScifiComputer1.png",
                            "images/ScifiComputer3.png",
                        ]
                    }
                ]
            }
        },
        /*{
            id: "CyberpunkPixel",
            name: "Art pixelisé cyberpunk", 
            thumbnail: "images/Cyber_UI2.png",
            content: {
                sections: [
                    {
                        image: "images/Cyber_UI2.png",
                        text: "Ce travail consiste à utiliser une palette de couleurs limitée et à produire un résultat qui dépeint un univers Cyberpunk."
                    },
                    {
                        images: [
                            "images/Cyber_Card2.png",
                            "images/Cyber_TurnsUI2.png",
                            "images/Cyber_RoomsUI2.png"
                        ]
                    },
                    {
                        images:[
                        "images/Cyber_ReDraw.png",
                        "images/Cyber_Piger.png",
                        "images/Cyber_Cursor.png",
                        "images/Cyber_CursorAttack.png",
                        "images/Cyber_LuckIcon.png"
                        ]
                    }
                ]
            }
        },*//*
                {
            id: "Spaceship",
            name: "« Blocking » d'un vaisseau spatial", 
            thumbnail: "images/Vaisseau_thumb2.png",
            content: {
                sections: [
                    {
                        image: "images/Vaisseau_light.png",
                        text: "Pour un examen de « blocking » 3D, voici le résultat d'un test de blocage en 2 étapes pour créer un vaisseau spatial.<br><br> J'ai utilisé Blender.",
                    },
                    {
                        video: "videos/VaisseauVideo.mp4",
                    },
                    {
                        images:[
                        "images/Vaisseau1.png",
                        "images/Vaisseau2.png",
                        "images/Vaisseau3.png"
                        ]
                    },
                ]
            }
        },/*
                {
            id: "3DChar",
            name: "Personnage 3D et armure", 
            thumbnail: "images/3DCharArmourFace.png",
            content: {
                sections: [
                    {
                        image: "images/3DCharArmourFace.png",
                        text: "Ce travail porte sur<br>- Modélisation de formes abstraites<br>- Sculpture semi-réaliste.<br><br>Je me suis concentré sur les motifs d'armure, le masque et la sculpture du visage.<br><br> J'ai utilisé Blender."
                    },
                     {
                        image: "images/3DCharArmourFace.png",
                     }
                ]
            }
        }*//*
    ]
},/*
            about: {
                title: "À propos de moi",
                items: [
                    "Mes chères salutations, je suis Guillaume ! (ovo)",
                    "Je suis un être humain avec une passion brûlante pour la <span style='color: #ff6b35;'>création</span> et tous les types d'art, y compris <span style='color: #ff6b35;'>le dessin</span>, <span style='color: #ff6b35;'>l'écriture</span>, <span style='color: #ff6b35;'>la création de jeux de société</span>, <span style='color: #ff6b35;'>la modélisation 3D</span>, <span style='color: #ff6b35;'>la conception</span> et simplement penser!",
                    "Mais aussi pour la génération procédurale, le behaviorisme, les biais cognitifs, la psychologie, et bien plus encore!",
                    "Je crée des jeux vidéo comme hobby depuis le secondaire, où j'ai remporté un concours de création de jeu vidéo. Plus tard, j'ai eu l'occasion de tester mes compétences lors du game jam <span style='color: #ff6b35;'>GMTK 2025</span>, où mon équipe et moi avons été classés 197e en créativité sur 9594 <span style='color: #ff6b35;'>(TOP 2%)</span> et 451e en arts <span style='color: #ff6b35;'>(TOP 4.7%)!</span>",
                    "<span style='color: #ff6b35;'>Les outils que j'utilise:</span>\n- Blender\n- Unreal\n- Unity\n- Godot\n- Substance Painter\n- Substance Designer\n- Aseprite",
                    "<span style='color: #ff6b35;'>Mes compétences</span>\n- Direction artistique\n- Art d'environnements\n- Conception de jeux\n- Modelage 3D\n- Travail de textures\n- UVs\n- Art pixelisé",
                    "Étudiant en intégration multimédias au collège de Bois-de-Boulogne, 3e année",
                    '<a class="text-right linkedin-link" href="https://www.linkedin.com/in/guillaume-bohemier-liboiron/" target="_blank" rel="noopener noreferrer">LinkedIn</a>',
                    '<a href="mailto:guillaumebrocoli@gmail.com" class="text-right linkedin-link"">Email</a>'
                ],
                images: [
                    'images/MyselfWithCuteRat1.jpg',
                    'images/MyselfWithCuteRat2.jpg'
                ]
            },
            menu: {
                title: 'Vitrine',
                items: [
                    "À venir",
                    '<a href="Documents/Guillaume Bohemier Liboiron CV.pdf" target="_blank" class="linkedin-link">CV (PDF)</a>',
                    '<a href="index.html" class="linkedin-link">English version of the website</a>'
                ]
            }
        };
        
        this.init();
    }*/
    

    init() {
        this.bindEvents();
        this.updateContent();
        this.updateActiveNavButton(this.currentSection);
        this.setupFixedHeightContainer();
        this.animateSubtitle();
        this.setupCustomCursor();
    }

    bindEvents() {
        // Navigation buttons
        const navButtons = document.querySelectorAll('.nav-btn');
        navButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const section = e.target.dataset.section;
                this.switchSection(section);
            });
        });
        
        // Page indicators
        const indicators = document.querySelectorAll('.indicator');
        indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => {
                this.currentContentIndex = index;
                this.updateContent();
                this.updateIndicators();
            });
        });

        // Window resize for maintaining fixed dimensions
        window.addEventListener('resize', () => {
            this.setupFixedHeightContainer();
        });
    }

        switchSection(section) {
        this.currentSection = section;
        this.currentContentIndex = 0;
        this.currentCategory = null;
        this.updateContent();
        this.updateIndicators();
        this.updateActiveNavButton(section);
    }

    // Show category selection (Game Design / 3D Art)
    showCategorySelection() {
        const displayElement = document.getElementById('content-display');
        const categories = this.contentData.works.categories;
        
        let contentHTML = `
            <div class="category-selection">
                ${Object.entries(categories).map(([key, category]) => `
                    <button class="category-btn" onclick="portfolioManager.selectCategory('${key}')">
                        <span class="category-name">${category.name}</span>
                    </button>
                `).join('')}
            </div>
        `;
        
        displayElement.innerHTML = contentHTML;
    }

    // Select a category and show its projects
    selectCategory(categoryKey) {
        this.currentCategory = categoryKey;
        this.showProjectGrid();
    }

    navigateContent(direction) {
        const maxIndex = this.contentData[this.currentSection].items.length - 1;
        this.currentContentIndex += direction;
        
        if (this.currentContentIndex < 0) {
            this.currentContentIndex = maxIndex;
        } else if (this.currentContentIndex > maxIndex) {
            this.currentContentIndex = 0;
        }
        
        this.updateContent();
        this.updateIndicators();
    }

    selectProject(projectId) {
        // Find project across all categories if currentCategory is not set
        let project = null;
        
        if (this.currentCategory) {
            const category = this.contentData.works.categories[this.currentCategory];
            project = category.projects.find(p => p.id === projectId);
        } else {
            // Search all categories
            for (const [key, category] of Object.entries(this.contentData.works.categories)) {
                project = category.projects.find(p => p.id === projectId);
                if (project) {
                    this.currentCategory = key;
                    break;
                }
            }
        }

    if (!project) return;

    const displayElement = document.getElementById('content-display');
    
    let contentHTML = `
        <div class="project-content">
            <div class="project-header">
                <button class="back-btn" onclick="portfolioManager.showProjectGrid()">← Retour aux projets</button>
                <h3 class="project-title">${project.name}</h3>
            </div>
            <div class="project-sections">
                ${project.content.sections.map((section, index) => {
                    // Check if it's a video
                    if (section.video && !section.text) {
                        return `
                            <div class="project-section">
                                <div class="video-container">
                                    <video class="project-video" controls>
                                        <source src="${section.video}" type="video/mp4">
                                        Your browser does not support the video tag.
                                    </video>
                                </div>
                            </div>
                        `;
                    }

                    // Check if it's video + text
                    if (section.video && section.text) {
                        const textFirst = Object.keys(section)[0] === 'text';
                        return `
                            <div class="project-section">
                                <div class="section-content ${textFirst ? 'text-first' : ''}">
                                    <video class="project-video-small" controls>
                                        <source src="${section.video}" type="video/mp4">
                                        Your browser does not support the video tag.
                                    </video>
                                    <div class="project-text">
                                        ${section.text}
                                    </div>
                                </div>
                            </div>
                        `;
                    }
                    
                    // Check if it's multiple images
                    if (section.images && section.images.length > 0) {
                        return `
                            <div class="project-section">
                                <div class="multi-image-container">
                                    ${section.images.map(imageSrc => `
                                        <img src="${imageSrc}" class="multi-image" alt="${project.name}">
                                    `).join('')}
                                </div>
                            </div>
                        `;
                    }
                    
                    // Check if it's text only
                    if (section.text && !section.image) {
                        return `
                            <div class="project-section">
                                <div class="text-only-container">
                                    ${section.text}
                                </div>
                            </div>
                        `;
                    }
                    
                    // Check if it's a solo image
                    const isSoloImage = section.image && !section.text;
                    
                    if (isSoloImage) {
                        return `
                            <div class="project-section">
                                <div class="solo-image-container">
                                    <img src="${section.image}" class="solo-image" alt="${project.name}">
                                </div>
                            </div>
                        `;
                    }
                    
                    // Regular image + text layout
                    const textFirst = Object.keys(section)[0] === 'text';
                    
                    return `
                        <div class="project-section">
                            <div class="section-content ${textFirst ? 'text-first' : ''}">
                                <img src="${section.image}" class="project-image" alt="${project.name}">
                                <div class="project-text">
                                    ${section.text}
                                </div>
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
        </div>
    `;
    
    displayElement.innerHTML = contentHTML;
}

animateSubtitle() {
    const subtitle = document.querySelector('.subtitle');
    const text = subtitle.textContent;
    subtitle.innerHTML = '';
    
    [...text].forEach((letter, index) => {
        const span = document.createElement('span');
        span.textContent = letter;
        span.style.animationDelay = `${index * 0.1}s`;
        
        // Check if current character is a space
        if (letter === ' ') {
            span.style.marginRight = '2px'; // Extra spacing for word gaps
            span.style.width = '0.5em'; // Make the space visible
        } else {
            span.style.marginRight = '2px'; // Normal letter spacing
        }
        
        subtitle.appendChild(span);
    });
}
showProjectGrid() {
        const displayElement = document.getElementById('content-display');
        const category = this.contentData.works.categories[this.currentCategory];
        
        if (!category) {
            this.showCategorySelection();
            return;
        }

        const projects = category.projects;
        
        let contentHTML = `
            <div class="project-header-navigation">
                <button class="back-btn" onclick="portfolioManager.backToCategories()">← Retour aux catégories</button>
                <h3 class="category-title">${category.name}</h3>
            </div>
            <div class="projects-grid">
                ${projects.map(project => `
                    <button class="project-btn" onclick="portfolioManager.selectProject('${project.id}')">
                        <img src="${project.thumbnail}" class="project-thumbnail" alt="${project.name}">
                        <span class="project-name">${project.name}</span>
                    </button>
                `).join('')}
            </div>
        `;
        
        displayElement.innerHTML = contentHTML;
    }

    backToCategories() {
        this.currentCategory = null;
        this.showCategorySelection();
    }

    updateContent() {
    const titleElement = document.getElementById('section-title');
    const displayElement = document.getElementById('content-display');
    
    const currentData = this.contentData[this.currentSection];

    titleElement.textContent = currentData.title;

    // Special handling for works section
    if (this.currentSection === 'works') {
        this.showProjectGrid();
        return;
    }

    titleElement.textContent = currentData.title;

        // Special handling for works section - show categories first
        if (this.currentSection === 'works') {
            this.showCategorySelection();
            return;
        }
    // Show ALL items together with proper scrolling for other sections
    let contentHTML = `
        <div class="scrollable-content">
            ${currentData.items.map(item => `<p class="content-item">${item.replace(/\n/g, '<br>')}</p>`).join('')}
        </div>
    `;
    
    // Special case for About section add image rotator
    if (this.currentSection === 'about' && currentData.images) {
        contentHTML += `
            <div class="about-image-area">
                <img src="${currentData.images[0]}" class="about-image active">
                <img src="${currentData.images[1]}" class="about-image">
            </div>
        `;
    }

    displayElement.innerHTML = contentHTML;

    if (this.currentSection === 'about' && currentData.images) {
        this.startImageRotation();
    }

    // Reset scroll position to top when content changes
    displayElement.scrollTop = 0;
}

    updateIndicators() {
        const indicators = document.querySelectorAll('.indicator');
        indicators.forEach((indicator, index) => {
            indicator.classList.toggle('active', index === this.currentContentIndex);
        });
    }

    updateActiveNavButton(section) {
        const navButtons = document.querySelectorAll('.nav-btn');
        navButtons.forEach(btn => {
            if (btn.dataset.section === section) {
                btn.classList.add('active');   // this is the new selected
            } else {
                btn.classList.remove('active'); // all others are unselected
            }
        });
    }

    setupFixedHeightContainer() {
        const displayScreen = document.querySelector('.display-screen');
        const contentDisplay = document.getElementById('content-display');
        
        if (displayScreen && contentDisplay) {
            // Ensure the display screen maintains its height
            const containerHeight = displayScreen.offsetHeight;
            contentDisplay.style.maxHeight = `${containerHeight - 10}px`; // 10px for padding
        }
    }

    // Method to prepare for Three.js integration
    prepareThreeJSContainer() {
        const displayScreen = document.querySelector('.display-screen');
        displayScreen.setAttribute('id', 'threejs-container');
        return displayScreen;
    }

    // Method to handle content switching for 3D scenes
    switch3DContent(sceneType) {
        const container = this.prepareThreeJSContainer();
        // This will be used when Three.js is integrated
        console.log(`Preparing to load 3D scene: ${sceneType}`);
        return container;
    }

    startImageRotation() {
        const images = document.querySelectorAll('.about-image');
        let index = 0;

        if (images.length === 0) return;

        // first image visible
        images[index].classList.add('active');

        // sync image switching with the CSS animation
        images.forEach(img => {
            img.addEventListener('animationiteration', () => {
                // hide current image
                images[index].classList.remove('active');
                // next image
                index = (index + 1) % images.length;
                images[index].classList.add('active');
            });
        });
    }

    // Add this method to your PortfolioManager class
setupCustomCursor() {
    const cursor = document.getElementById('customCursor');
    let lastTrailTime = 0;
    const trailDelay = 50;
    const gridSize = 16;
    
    document.addEventListener('mousemove', (e) => {
        // Snap cursor to grid
        const snappedX = Math.round(e.clientX / gridSize) * gridSize;
        const snappedY = Math.round(e.clientY / gridSize) * gridSize;
        
        cursor.style.left = snappedX + 'px';
        cursor.style.top = snappedY + 'px';
        
        // Create shadow trail
        const currentTime = Date.now();
        if (currentTime - lastTrailTime > trailDelay) {
            this.createCursorShadow(snappedX, snappedY, this.getCursorState(cursor));
            lastTrailTime = currentTime;
        }
        
        // Check if hovering over a work button - PRIORITY CHECK
        let elementBelow = document.elementFromPoint(e.clientX, e.clientY);
        const isOnWorkButton = elementBelow && (
            elementBelow.classList.contains('project-btn') || 
            elementBelow.closest('.project-btn') ||  // Fixed: added dot for class selector
            elementBelow.parentElement?.classList.contains('project-btn')
        );
        
        // Reset all cursor states first
        cursor.classList.remove('light', 'work-hover');
        
        if (isOnWorkButton) {
            // PRIORITY: Work button hover
            cursor.classList.add('work-hover');
        } else {
            // Regular color detection only if not on work button
            let isDark = false;
            let currentElement = elementBelow;
            
            while (currentElement && !isDark) {
                const bgColor = window.getComputedStyle(currentElement).backgroundColor;
                
                if (bgColor && bgColor !== 'rgba(0, 0, 0, 0)' && bgColor !== 'transparent') {
                    isDark = this.isDarkColor(bgColor);
                    break;
                }
                
                currentElement = currentElement.parentElement;
            }
            
            if (isDark) {
                cursor.classList.add('light');
            }
        }
    });
}

getCursorState(cursor) {
    if (cursor.classList.contains('work-hover')) return 'work-hover';
    if (cursor.classList.contains('light')) return 'light';
    return 'default';
}

isDarkColor(color) {
    // Default to false (use black cursor) - prioritizes black
    if (!color || color === 'transparent' || color === 'rgba(0, 0, 0, 0)') {
        return false; // Use black cursor as default
    }
    
    // Handle rgb(), rgba() colors
    if (color.includes('rgb')) {
        const rgb = color.match(/\d+/g);
        if (rgb) {
            const r = parseInt(rgb[0]);
            const g = parseInt(rgb[1]);
            const b = parseInt(rgb[2]);
            
            // Check if it's specifically the dark colors that need white cursor
            const isDark21181B = (r >= 15 && r <= 45) && (g >= 10 && g <= 40) && (b >= 15 && b <= 45);
            const isVeryDark = (r < 60 && g < 60 && b < 60); // Very dark colors
            
            return isDark21181B || isVeryDark;
        }
    }
    
    // Only switch to white cursor for these specific dark colors
    return color.includes('#21181B') || color.includes('#1a1a1a') || color.includes('#333') || color.includes('#000');
}

createCursorShadow(x, y, state) {
    const shadow = document.createElement('div');
    shadow.className = `cursor-shadow ${state === 'light' ? 'light' : ''} ${state === 'work-hover' ? 'work-hover' : ''}`;
    shadow.style.left = x + 'px';
    shadow.style.top = y + 'px';
    
    document.body.appendChild(shadow);
    
    setTimeout(() => {
        if (shadow.parentNode) {
            shadow.parentNode.removeChild(shadow);
        }
    }, 300);
}

}





















document.addEventListener('DOMContentLoaded', function() {
    const menuBtn = document.querySelector('.menu-btn');
    menuBtn.classList.add('active');
});

// Initialize the portfolio when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.portfolioManager = new PortfolioManager();

});

// Utility functions for future Three.js integration
const ThreeJSUtils = {
    // Container setup for Three.js scenes
    setupContainer(containerId = 'content-display') {
        const container = document.getElementById(containerId);
        container.style.background = '#000';
        return container;
    },
    
    // Responsive canvas sizing
    getCanvasSize(container) {
        const rect = container.getBoundingClientRect();
        return {
            width: rect.width,
            height: rect.height
        };
    },
    
    // Scene transition helpers
    fadeTransition(fromElement, toElement, duration = 500) {
        fromElement.style.transition = `opacity ${duration}ms ease`;
        fromElement.style.opacity = '0';
        
        setTimeout(() => {
            fromElement.style.display = 'none';
            toElement.style.display = 'block';
            toElement.style.opacity = '0';
            toElement.style.transition = `opacity ${duration}ms ease`;
            
            setTimeout(() => {
                toElement.style.opacity = '1';
            }, 50);
        }, duration);
    }
};