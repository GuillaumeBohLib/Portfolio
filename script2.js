// Portfolio Navigation and Content Management
class PortfolioManager {
    constructor() {
        this.currentSection = 'menu';
        this.currentContentIndex = 0;
        this.contentData = {
            works: {
                title: "Direction artistique et conception",
    items: [], // Remove text items
    projects: [
        /*{
            id: "veins",
            name: "Veins",
            thumbnail: "images/Veins_HeartFront.png",
            content: {
                sections: [
                    {
                        images: [
                            "images/Veins_HeartFront.png",
                            "images/Veins_HeartBack.png",
                        ]
                    },
                    {
                        image: "images/Veins_HeartTexture.png", 
                        text: "Explications."
                    },
                    { 
                        text: "Explications.",
                        image: "images/Veins_HeartXray.png",
                    }
                ]
            }
        },*/
        {
            id: "rr",
            name: "Rats et roulades",
            thumbnail: "images/RNR_1.png",
            content: {
                sections: [
                    {
                        image: "images/RNR_1.png",
                        text: "Rats et roulades est un jeu de course d'obstacles coopératif chaotique à 2 joueurs réalisé dans Unreal avec mes coéquipiers Éloi Jutras et William Bourdua, où les deux joueurs contrôlent 1 côté de la voiture : les roues de gauches et les roues de droites, de manière similaire aux mouvements d'un char d'assaut.<br><br> Dans ce projet, j'ai participé en créant le récit, le thème, l'art de l'environnement, les modèles de la pièce d'arrière-plan et de la voiture, les shaders et en aidant aux idées de conception du jeu."
                    },
                    {
                        video: "videos/RNR_Trailer.mp4",
                    },
                    {
                        text: "Notre style visuel gravitait autour de l'association de formes cartoon pour l'esthétique globale de nos niveaux et de « mesh » « low-poly » pour les objets supplémentaires, l'arrière-plan et la voiture. Le jeu devait renforcer le monde miniaturisé du point de vue d'un rat, ce que j'ai fait en utilisant des textures réalistes à grande échelle pour les sols et les murs.<br><br> Pour développer les thèmes, j'ai utilisé un « toon shader » et un « outline shader » pour finaliser la touche « funky ». Évidemment, pour reproduire un effet de taille réduite, j'ai modélisé de toutes pièces l'arrière-plan du laboratoire, que j'ai conservé en gris pour accentuer la sensation de profondeur et de distance, mais aussi pour ne pas distraire les joueurs de leur « gameplay ».",
                        image: "images/RNR_2.png"
                    },
                    {
                        image: "images/RNR_4.png",
                    },
                    {
                        image: "images/MoodBoard3.png",
                        text: "Concernant l'environnement, j'ai imaginé une direction qui ne surchargerait pas les joueurs avec des couleurs plus douces, en minimisant les objets non liés au gameplay et évoquer une sensation de jouet. L'utilisation de « mood boards » pour chaque développement était primordiale.<br><br>I Am Bread, Human Fall Flat, Goat Simulator et Overcooked."
                    },
                    {
                        images: [
                            "images/RNR_3.png",
                            "images/RNRPunch.png",
                        ]
                    },

                    {
                        image: "images/RNR_CarSide.png",
                        text: "Sur le plan technique, pour ce modèle, j'ai également dû travailler sur le rigging, les UVs et les textures. La majeure partie du travail a été réalisée dans Blender, mais j'ai utilisé Substance Painter pour les textures."
                    },
                    {
                        image: "images/RNR_Backside.png",
                    },
                    {
                        text: "Mes références pour la création du véhicule sont venues de sources très diverses. Tout d'abord, j'ai construit le « mesh » à partir de formes basiques pour séparer les détails importants, comme les éléments de mécanique en jeu comme le bouclier. Ensuite, j'ai étudié les formes qui ont tendance à être exagérées sur les modèles stylisés et j'ai appliqué mes connaissances aux roues des rats (également visuellement prioritaires) en haut, animées dans le jeu en tant que « feed-back » des boutons enfoncés. Enfin, j'ai réimaginé toutes les pièces de la voiture en m'inspirant du thème du jeu: une râpe à fromage en guise de bouclier, du fromage en guise d'ornement de capot, des roues de hamster en guise de pédales et d'autres éléments comme des batteries, des circuits et une cage pour le rangement.",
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
                        text: "Comme je l'ai expliqué plus haut, j'ai modélisé l'intégralité de l'arrière-plan pour mettre en valeur notre micro-monde et nos niveaux. Cependant, les modèles n'ont pas été façonnés de manière stylisée — où on observe généralement des proportions exagérées, des courbes et des trous/coupures — , car ces détails n'auraient pas été aussi bien restitués que les éléments visibles par les joueurs; j'ai séparé mon flux de travail en fonction de mes besoins.",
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
                        text: "Ce projet gravitait autour de la conception et de l'art d'un niveau pour un jeu de plateforme classique. Mon niveau avait pour thème une base planétaire, que j'ai transposée en une usine spatiale.<br><br>Dans le cadre de ce projet, je devais utiliser le moins d'espace 3D possible pour maximiser le « gameplay ». De plus, j'ai intégré des modèles 3D que j'ai placés pour compléter la conception et ajouté des effets de lumière pour un rendu plus agréable de la scène."
                    },
                    {
                        text: "Lorsqu'une zone est encombrée, la lecture du niveau peut s'avérer difficile pour le joueur. J'ai donc dû contourner ce problème en orientant le regard vers des sources lumineuses, en utilisant des lignes imaginaires entre les objets de la scène pour guider le joueur vers les prochains points et en utilisant des repères visuels, tels que des objets plus lumineux, pour suggérer des points focaux. De plus, j'ai utilisé la répétition pour créer un langage avec des chemins similaires avec des tuyaux et des plateformes, afin de réduire la confusion. Des modèles tels que des machines, des tuyaux et des murs métalliques renforçaient le décor, mais l'environnement manquait de cette sensation de claustrophobie, que j'ai surmontée en remplissant le toit de motifs de tuyaux complexes et de fils électriques perchés. Heureusement, cela m'a permis d'introduire des faisceaux lumineux à l'éclairage.",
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
                        text: "4X2 est un jeu Godot pour le GMTK 2025 réalisé en 5 jours avec mes coéquipiers Antoine Janelle, Éloi Jutras et Youssef Attia.<br><br>J'ai occupé le rôle d'artiste, réalisé tous les sprites, ainsi que la couverture, et réalisé l'art de l'environnement pour les 4 premiers niveaux.<br><br>De plus, j'ai aidé à concevoir et programmer les mécaniques du jeu."
                    },
                    {
                        video: "videos/4X2_Trailer.mp4",
                    },
                    {
                        image: "images/4X2_Background.png",
                    },
                    {
                        
                        text: "Comme nous nous sommes concentrés sur la musique comme thème principal, j'ai exploré le synthétiseur et itéré plusieurs fois mes « sprites » pour mieux respecter l'effet de jouer à travers l'écran d'un instrument. <br><br>Pour traduire cette impression dans le jeu lui-même, j'ai choisi d'utiliser des éléments tels que des notes de musique, avoir une batterie comme personnage et des écouteurs comme fins de niveau, comblant ainsi globalement les lacunes.",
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
            id: "ToonTextureWork",
            name: "Travail de texture « toon » 3D mécanique", 
            thumbnail: "images/project3_thumb.jpg",
            content: {
                sections: [
                    {
                        image: "images/project3_main.jpg"
                    },
                    {
                        image: "images/project3_detail.jpg",
                        text: "Explications."
                    }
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
        },*/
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
        },
                {
            id: "3DChar",
            name: "Personnage 3D et armure", 
            thumbnail: "images/3DCharArmourFace.png",
            content: {
                sections: [
                    {
                        image: "images/3DCharArmourFace.png",
                        text: "Ce travail porte sur la modélisation de formes abstraites et la sculpture semi-réaliste. Je me suis concentré sur les motifs d'armure, le masque et la sculpture du visage.<br><br> J'ai utilisé Blender."
                    },
                     {
                        image: "images/3DCharArmourFace.png",
                     }
                ]
            }
        }
    ]
},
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
    }

    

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
        this.updateContent();
        this.updateIndicators();
        this.updateActiveNavButton(section);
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
    const project = this.contentData.works.projects.find(p => p.id === projectId);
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
    const projects = this.contentData.works.projects;
    
    let contentHTML = `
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