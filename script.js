// Portfolio Navigation and Content Management
class PortfolioManager {
    constructor() {
        this.currentSection = 'menu';
        this.currentContentIndex = 0;
        this.currentCategory = null; // Track which category is selected




this.contentData = {
            works: {
                title: "Art direction & design",
                items: [],
                // Organize projects by category
                categories: {
                    '3dart': {
                        name: '3D Art',
                        projects: [
                            {
            id: "veins",
            name: "Veins - game",
            thumbnail: "images/VeinsExpli02.png",
            content: {
                sections: [
                    {
                        text: "2025, Autumn (agile project) — Unreal/Blender/Substance Designer"
                    },
                    {//explications niveaux
                        image: "images/VeinsExpli02.png", 
                        text: "Veins is a zero-gravity FPS game where you control a parasite that must feed on its prey to stay alive and invade a human body.<br><br>I thank my teammates for making this project possible:<br>- Antoine Janelle (level design & systems programming)<br>- Éloi Jutras (modular enemy 3D pathfinding and systems programming)<br>- William Bourdua (gameplay programming & level design, VFX)<br>- Youssef Attia (Systems programming & VFX)<br><br>I also thank our sound design team: Mika & Dally",
                    },
                    {//explications niveaux
                        text: '<a class="text-right linkedin-link" href="https://pompano74.itch.io/veines" target="_blank" rel="noopener noreferrer">Veins on itch</a>'
                    },
                    {
                        video: "videos/Veins_Trailer_CompressedV2.mp4",
                    },
                                        {//explications 
                        image: "images/VeinsMoodBoard.png", 
                        text: "We were looking for a retro-horror style to emphasize our thematic pillar, which is « body horror », while having the ability to integrate many elements without a loss of optimization."
                    },
                                        {//explications 
                        image: "images/VeinsTwoPager.png", 
                        text: "Here is our Two-Pager made entirely by Éloi Jutras"
                    },
                    {
                        image: "images/VeinsTextureRealistic1.png", 
                        text: "Realistic texture for most organic surfaces in our game.<br><br>- Made in Substance Designer."
                    },
                    {
                        images: [
                            "images/VeinsTextureRealistic1.png",
                            "images/VeinsTextureRealistic2.png"
                        ]
                    },
                    {
                        image: "images/VeinsTextureStylized2.png", 
                        text: "Stylized texture for organic environment objects."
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
                        text: "On a technical level, I worked on destruct states, then their ABP in Unreal.<br><br>This included:<br><br>- Rigging<br>- Animations<br>- Animation blueprints<br>- Modeling<br>- Texturing"
                    },
                    {
                        video: "videos/VeinsAnimationsEnnemis.mp4",
                    },
                    {
                        image: "images/VeinsBeforeAfterMonsterBomb.png", 
                        text: "Throughout this project, I had to modify multiple objects to better align with our artistic direction.<br><br>Above is an example of a monster, which was changed to one that looks closer to a fish, giving it a more organic and familiar shape."
                    },
                    {//explications niveaux
                        image: "images/VeinsExpli01.png", 
                        text: "In this project, I also contributed by making the entire level art, except for the waterfalls."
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
                    },
                ]
            }
        },


{
            id: "rr",
            name: "Rats'n'Rolls - game",
            thumbnail: "images/RNR_1.png",
            content: {
                sections: [
                    {
                        text: "2025, Winter (video game II) — Unreal/Blender/Substance Painter"
                    },
                    {
                        image: "images/RNR_1.png",
                        text: "Rats'n'Rolls is a 2-player chaotic couch co-op obstacle course game made in Unreal with my teammates Éloi Jutras and William Bourdua.<br><br> Both players control 1 side of the car: left wheels and right wheels, similarly to the movements of a tank.<br><br> In this project, I partook with:<br>- The narrative<br>- The theme<br>- The environment art<br>- The room and car models<br>- integrating the shaders<br>- Helping with the game design ideas"
                    },
                    {
                        video: "videos/RNR_Trailer.mp4",
                    },
                    {
                        text: "Our visual style revolved around:<br>- Cartoon shapes<br>- Low-poly meshes<br><br> The game had to reinforce the miniaturised world from a rat's perspective, which I did by:<br>- Using more realistic high-scaled textures for floors and walls.<br><br> To build on the themes, I used:<br>- A toon shader<br>- An outline shader<br><br> Evidently, to enact real scale, I modeled from scratch the entire laboratory background, which I kept grey:<br>- To increase the sens of depth and distance<br>- Not to distract the attention of the players away from the gameplay.",
                        image: "images/RNR_2.png"
                    },
                    {
                        image: "images/RNR_4.png",
                    },
                    {
                        image: "images/MoodBoard3.png",
                        text: "Environment-wise, I looked for a direction which would not cognitively overload the players with:<br>- Smoother colours<br>- Minimal amount of objects that are not gameplay-driven<br>- Evoke a toy feeling.<br><br>I Am Bread, Human Fall Flat, Goat Simulator and Overcooked."
                    },
                    {
                        images: [
                            "images/RNR_3.png",
                            "images/RNRPunch.png",
                        ]
                    },

                    {
                        image: "images/RNR_CarSide.png",
                        text: "On a technical level, for this model, I also had to work on:<br>- Rigging<br>- UVs<br>- Texturing<br><br> Most of the work was done in Blender, but I used Substance Painter for the textures."
                    },
                    {
                        image: "images/RNR_Backside.png",
                    },
                    {
                        text: "For the vehicle, firstly, I:<br>- Constructed the mesh from basic shapes<br> to organize important details from the rest such as:<br>- Mechanic-driven elements (the shield).<br><br>Secondly, I:<br>- Analyzed stylized model exaggerations<br>- Applied this to the rat wheels (visually prioritized), which are animated as feedback when buttons are pressed <br><br>Finally, I reimagined all of the car's parts based on our game's theme:<br>- A cheese grater as a shield<br>- Cheese as a hood ornament<br>- Hamster wheels as pedals <br>- Other elements: batteries, circuitry and a cage as storage.",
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
                        text: "- Modeled the entire background scene to emphasize the micro world/levels<br>- Adjusted workflow to fit these specific needs<br>- Did not stylize background models (no exaggerated proportions, curves, or cuts) because:<br>- These details wouldn't translate well in areas outside the player's field of view",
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
            name: "3D dragon sculpt", 
            thumbnail: "images/Dragon_V03_5_Icon.png",
            content: {
                sections: [
                    {
                        text: "2026, Winter (internship) — Blender"
                    },
                    {
                        text: "The following dragon is the core model we find in our serious game's 3D generalist's level for Nexus Lab.<br><br>This project was made to elevate my modeling skills for creatures, organic forms, custom brushes and texture work.",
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
                        text: "I also worked on its complete rig.",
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
                        text: "Animations made with myrig by: Mohamed Larbi Hamza",
                    },
                                        {
                        video: "videos/Dragon_Anim_1.mp4"
                    },
                    {
                        video: "videos/Dragon_Anim_2.mp4"
                    },
                    {
                        text: "Finally, to ensure a proper animation pipeline, I also did the retopology of the head, used Z-Remesher for the body, and did a 3rd pass to properly distribute triangle density around detailed areas.",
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
            name: "3D artist workbench", 
            thumbnail: "images/ArtistWorkbench_01.png",
            content: {
                sections: [
                    {
                        text: "2026, Winter (internship) — Blender"
                    },
                    {
                        text: "The following artist workbench is a missing model that needed to be modeled while respecting the art direction of a level in our serious game for Nexus Lab.<br><br>This project allowed me to develop my skills in hard-surface modeling, UVs, unwrapping and optimization for realistic/semi-realistic models.",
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
                        text: "2026, Winter (internship) — Blender"
                    },
                    {
                        text: "The following work consisted of modeling a creature by following the concept art of my fellow teammate Nour Wari for their 360° team project, Dôme.",
                    },
                    {
                        text: "Based on the following, concept entirely made by Nour Wari.",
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
            id: "StylizedModels",
            name: "3D stylized models pack", 
            thumbnail: "images/StylizedAssetPack_Full_V1.png",
            content: {
                sections: [
                    {
                        text: "2025, Summer — Blender"
                    },
                    {
                        text: "This asset pack was created in order to fill a game level for a personal project situated in a semi-futuristic spaceship. The room in question is the entertainment space.",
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
            name: "Stylized character", 
            thumbnail: "images/StylizedChar3.png",
            content: {
                sections: [
                    {
                        text: "2025, Summer — Blender"
                    },
                    {
                        text: "This character was modeled to have a stylized look and be represented by the steampunk / scavenger genres. This work was created in order to familiarize myself with stylized body proportions.",
                    },
                    {
                        images:[
                        "images/StylizedCharSheet.png"
                        ],
                    },
                    {
                        text: "The base mesh was hand crafted, but I used a few image references to install its correct proportions.",
                        image: "images/StylizedCharBMSheet.png"
                    },         
                ]
            }
        },

        {
            id: "UnrealFactory",
            name: "Unreal planetary factory environment", 
            thumbnail: "images/NiveauUnreal2.png",
            content: {
                sections: [
                    {
                        text: "2024, Autumn — Unreal"
                    },
                    {
                        image: "images/NiveauUnreal2.png",
                        text: "This project revolved around the design and art of a level for a classic platformer.<br><br>Theme:<br>- Planetary base.<br><br> Under this project, I had to:<br>- Make use of as little as possible of 3D space for as much gameplay as possible<br>- Integrated 3D models<br>- Added light effects to render the scene more pleasingly."
                    },
                    {
                        text: "When an area is encumbered, reading the level as a player may be difficult.<br><br> By design, I had to overcome this problem by:<br>- Driving the eyes towards light sources<br>- Make use of imaginary lines with objects in the scene to drive the player's path<br>- Use visual cues such as brighter objects to imply objects of interest<br>- Used repetition to create a language with similar paths with pipes and plaftorms to reduce confusion.<br><br> Models such as machinery, pipes and metal walls reinforced the setting, but the environment missed its claustrophobic feeling, which I overcame with:<br>- Complex pipe patterns for the roof<br>- Falling electric wires.<br><br>Fortunately, this allowed me to introduce light beams for the lighting.",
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
            name: "Stylized texture work", 
            thumbnail: "images/StylizedTexture2.png",
            content: {
                sections: [
                    {
                        text: "2024, Winter — Substance Painter"
                    },
                    {
                        text: "We were tasked to realize the complete texturing of a model given by our teacher. I personally approached the project with the idea of breaking out of the 3D by using ink lines and by imitating comic books / toon lights and shadows."
                    },
                    {
                        image: "images/StylizedTexture1.png"
                    },
                    {
                        image: "images/StylizedTexture3.png"
                    },
                                        {
                        image: "images/StylizedTexture2.png"
                    }
                ]
            }
        },
                        {
            id: "Boat",
            name: "3D boat", 
            thumbnail: "images/Boat1.png",
            content: {
                sections: [
                    {
                        text: "2025, Summer — Blender"
                    },
                    {
                        image: "images/Boat4.png",
                        text: "As a personal project, I wanted to work on a bigger piece.<br><br>12 232 triangles<br><br> I used Blender.",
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
            name: "Coupure - Interactive 3D scene", 
            thumbnail: "images/Coupure2.jpg",
            content: {
                sections: [
                    {
                        text: "2025, Winter — Blender"
                    },
                    {
                        image: "images/Coupure3.jpg"
                    },

                    {
                        text: "Coupure is an interactive installation created with Charlotte Des Alliers, Jason Truong, and Elsie Zeidan in which we wanted to evoke the feelings of contrast, nostalgia, and bygone times. To represent the break, a lamp available to the user can be stretched, and when the light is no longer captured, the room gives its place to nostalgic videos that are open to interpretation.<br><br> I was responsible for creating a room that would be presented on three screens using free 3D assets.<br><br> My scene was intended to represent calm, gentleness, and a soothing solitude. To do this, I:<br>- Accumulated old objects to simulate the past<br>- Placed sticky notes to form a smiley-face to add a feeling that this room is inhabited<br>- Added elements like a calendar, a Tamagotchi, a TV and a bookcase to add to the environmental storytelling <br><br> Since the 3D room was an extension of the real world, I had to use objects that represented the equipment that one might find on the table, then I placed the cameras in the scene at the height of a seated person to improve immersion.",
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
            name: "3D sci-fi computer", 
            thumbnail: "images/ScifiComputer2.png",
            content: {
                sections: [
                    {
                        text: "2025, Summer — Blender"
                    },
                    {
                        image: "images/ScifiComputer2.png",
                        text: "I used Blender.",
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
            name: "3D Spaceship blocking", 
            thumbnail: "images/Vaisseau_thumb2.png",
            content: {
                sections: [
                    {
                        text: "2023, Winter — Blender"
                    },
                    {
                        image: "images/Vaisseau_light.png",
                        text: "For a 3D blocking exam, this is the result of a 2-step blocking attempt at creating a spaceship.<br><br> I used Blender.",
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
                    'gamedesign': { // Game design space
                        name: 'Other Projects',
                        projects: [
                        
/*{
            id: "veins",
            name: "Veins",
            thumbnail: "images/VeinsExpli02.png",
            content: {
                sections: [
                    {
                        text: "2025, Autumn (agile project) — Unreal/Blender/Substance Designer"
                    },
                    {//explications 
                        image: "images/VeinsExpli02.png", 
                        text: "Veins is a zero-gravity FPS game where you control a parasite that must feed on its prey to stay alive and invade a human body.<br><br>I thank my teammates for making this project possible:<br>- Antoine Janelle (level design & systems programming)<br>- Éloi Jutras (modular enemy 3D pathfinding and systems programming)<br>- William Bourdua (gameplay programming & level design, VFX)<br>- Youssef Attia (Systems programming & VFX)<br><br>I also thank our sound design team: Mika & Dally",
                    },
                    {//explications 
                        text: '<a class="text-right linkedin-link" href="https://pompano74.itch.io/veines" target="_blank" rel="noopener noreferrer">Veins on itch</a>'
                    },
                    {
                        video: "videos/Veins_Trailer_CompressedV2.mp4",
                    },
                    {//explications 
                        image: "images/VeinsExpli01.png", 
                        text: "In this project, I helped create the original ideas for our concept phase, in which I concretized the world, style and gameplay fundementals:<br><br>- Environments (thematically in organs)<br>- Player (6DoF, from this idea of being a parasite)<br>- Blood system (fighting mechanic)<br><br>I also contributed by making the entire level art, except for the waterfalls."
                    },
                    {//explications 
                        image: "images/VeinsMoodBoard.png", 
                        text: "We were looking for a retro-horror style to emphasize our thematic pillar, which is « body horror », while having the ability to integrate many elements without a loss of optimization."
                    },
                    {//explications 
                        image: "images/VeinsTwoPager.png", 
                        text: "Here is our Two-Pager made entirely by Éloi Jutras"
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
            name: "Rats'n'Rolls",
            thumbnail: "images/RNR_1.png",
            content: {
                sections: [
                    {
                        text: "2025, Winter (video game II) — Unreal/Blender/Substance Painter"
                    },
                    {
                        image: "images/RNR_1.png",
                        text: "Rats'n'Rolls is a 2-player chaotic couch co-op obstacle course game made in Unreal with my teammates Éloi Jutras and William Bourdua.<br><br> Both players control 1 side of the car: left wheels and right wheels, similarly to the movements of a tank.<br><br> In this project, I partook with:<br>- The narrative<br>- The theme<br>- The environment art<br>- The room and car models<br>- integrating the shaders<br>- Helping with the game design ideas"
                    },
                    {
                        video: "videos/RNR_Trailer.mp4",
                    },
                    {
                        text: "Our visual style revolved around:<br>- Cartoon shapes<br>- Low-poly meshes<br><br> The game had to reinforce the miniaturised world from a rat's perspective, which I did by:<br>- Using more realistic high-scaled textures for floors and walls.<br><br> To build on the themes, I used:<br>- A toon shader<br>- An outline shader<br><br> Evidently, to enact real scale, I modeled from scratch the entire laboratory background, which I kept grey:<br>- To increase the sens of depth and distance<br>- Not to distract the attention of the players away from the gameplay.",
                        image: "images/RNR_2.png"
                    },
                    {
                        image: "images/RNR_4.png",
                    },
                    {
                        image: "images/MoodBoard3.png",
                        text: "Environment-wise, I looked for a direction which would not cognitively overload the players with:<br>- Smoother colours<br>- Minimal amount of objects that are not gameplay-driven<br>- Evoke a toy feeling.<br><br>I Am Bread, Human Fall Flat, Goat Simulator and Overcooked."
                    },
                    {
                        images: [
                            "images/RNR_3.png",
                            "images/RNRPunch.png",
                        ]
                    },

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
                        text: "2025, Summer — Godot/Aseprite"
                    },
                    {
                        image: "images/4X2_thumb.png",
                        text: "4X2 is a Godot game for GMTK 2025 made in 5 days with my teammates Antoine Janelle, Éloi Jutras et Youssef Attia.<br><br>Roles:<br>Artist<br>Programmer<br><br>Jobs:<br>- All the sprites<br>- The cover<br>- Environment art for the first 4 levels.<br>- Helped design and program the game's mechanics.",
                    },
                    {
                        video: "videos/4X2_Trailer.mp4",
                    },
                    {
                        image: "images/GMTK.png",
                        text: '<a class="text-right linkedin-link" href="https://golo0m.itch.io/4x2" target="_blank" rel="noopener noreferrer">4X2 on itch</a> <br> N.197 on 9594 in creativity<br> N.451 on 9594 in art'
                    },
                    {
                        image: "images/4X2_Background.png",
                    },
                    {
                        
                        text: "Since we focused on music as the main theme, I explored the synthesizer and<br><br>- Iterated my sprites multiple times to better respect the effect of playing through an instrument's screen. <br>- Used elements such as musical notes<br>- Having a battery as a character<br>- Headphones as level endings<br>- A plug as an exit button",
                        image: "images/ButtonLVL.png"
                    },

                    {
                        images: [
                            //"images/FullscreenBackgroundV2.png",
                            "images/FullscreenBackgroundV3.png",
                            //"images/FullscreenBackgroundV4.png",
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
                    }
                ]
            }
        },

        {
            id: "UnityGenDeckbuilder",
            name: "Unity Dungeon Deckbuilder", 
            thumbnail: "images/DungeonShowcase.png",
            content: {
                sections: [
                    {
                        text: "2025, Summer — Unity"
                    },
                    {
                        image: "images/DungeonShowcase.png",
                        text: "This prototype was realised entirely in Unity, C#.<br><br> I created a card system using scriptable objects and I used enums for their effects.<br><br> My dungeon generator uses a pool of rooms (currently 3), and randomly chooses from it; if any room or collision obstruct the next generations, invalid rooms are removed from the pool."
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
                        text: "This work involves using a limited color palette and producing a result that portrays a Cyberpunk universe."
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
            name: "Unreal planetary factory environment", 
            thumbnail: "images/NiveauUnreal2.png",
            content: {
                sections: [
                    {
                        text: "2024, Autumn — Unreal"
                    },
                    {
                        image: "images/NiveauUnreal2.png",
                        text: "This project revolved around the design and art of a level for a classic platformer.<br><br>Theme:<br>- Planetary base.<br><br> Under this project, I had to:<br>- Make use of as little as possible of 3D space for as much gameplay as possible<br>- Integrated 3D models<br>- Added light effects to render the scene more pleasingly."
                    },
                    {
                        text: "When an area is encumbered, reading the level as a player may be difficult.<br><br> By design, I had to overcome this problem by:<br>- Driving the eyes towards light sources<br>- Make use of imaginary lines with objects in the scene to drive the player's path<br>- Use visual cues such as brighter objects to imply objects of interest<br>- Used repetition to create a language with similar paths with pipes and plaftorms to reduce confusion.<br><br> Models such as machinery, pipes and metal walls reinforced the setting, but the environment missed its claustrophobic feeling, which I overcame with:<br>- Complex pipe patterns for the roof<br>- Falling electric wires.<br><br>Fortunately, this allowed me to introduce light beams for the lighting.",
                        image: "images/NiveauUnreal1.png",
                    },
                    {
                        video: "videos/UnrealNiveauContent.mp4"
                    }
                ]
            }
        },*/

                            // Add more game design projects here
                        ]
                    }
                }
            },
            // Your other sections (about, menu) remain unchanged
            about: {
                title: "About Me",
                items: [
                    "My dear greetings, I am Guillaume! (ovo)",
                    "I'm a human being with a burning passion for <span style='color: #ff6b35;'>creation</span> and all types of art including <span style='color: #ff6b35;'>drawing</span>, <span style='color: #ff6b35;'>writing</span>, <span style='color: #ff6b35;'>board game making</span>, <span style='color: #ff6b35;'>3D modeling</span>, <span style='color: #ff6b35;'>design</span> and simply thinking!",
                    "But also for procedural generation, behaviorism, cognitive biases, psychology, and much more!",
                    "I have been making video games as a hobby since high school, at which I won a video game creation contest. Later on, I got the opportunity to test my skills in a game jam for <span style='color: #ff6b35;'>GMTK 2025</span>, where my team and I were placed 197th in creativity on 9594 <span style='color: #ff6b35;'>(TOP 2%)</span> and 451st in artwork <span style='color: #ff6b35;'>(TOP 4.7%)!</span>",
                    "<span style='color: #ff6b35;'>Tools I use:</span>\n- Blender\n- Unreal\n- Unity\n- Substance Painter\n- Substance Designer",
                    "<span style='color: #ff6b35;'>Skills</span>\n- Art direction\n- Environment art\n- Game design\n- 3D modeling\n- Texture work\n- UVs",
                    "Multimedia integration student at Bois-de-Boulogne, 3rd year",
                    '<a class="text-right linkedin-link" href="https://www.linkedin.com/in/guillaume-bohemier-liboiron/" target="_blank" rel="noopener noreferrer">LinkedIn</a>',
                    '<a href="mailto:guillaumebrocoli@gmail.com" class="text-right linkedin-link"">Email</a>'
                ],
                images: [
                    'images/MyselfWithCuteRat1.jpg',
                    'images/MyselfWithCuteRat2.jpg'
                ]
            },
            menu: {
                title: 'Showcase',
                items: [
                    '<a href="Documents/Guillaume Bohemier Liboiron CV EN.pdf" target="_blank" class="linkedin-link">Detailed CV (PDF)</a>',
                    '<a href="FR.html" class="linkedin-link">Version française du site internet</a>',
                    //'<a href="videos/DocNADMotiv720p.mp4" target="_blank" class="linkedin-link">Motivation document for the NAD — Bachelor.s degree in 3D creation for video games (Video Games)</a>',
                    //'<video class="project-video" controls width="600"><source src="videos/DocNADMotiv720p.mp4" type="video/webm" />'
                
                ]
            }
        };
        
        this.init();
    }
























/*
        this.contentData = {
            works: {
                title: "Art direction & design",
    items: [], // Remove text items

    categories: {
                '3dart': {
                    name: '3D Art',

    projects: [
        {
            id: "veins",
            name: "Veins",
            thumbnail: "images/VeinsTextureRealistic1.png",
            content: {
                sections: [
                    {
                        image: "images/VeinsTextureRealistic1.png", 
                        text: "Realistic texture for most organic surfaces in our game."
                    },
                    {
                        images: [
                            "images/VeinsTextureRealistic1.png",
                            "images/VeinsTextureRealistic2.png"
                        ]
                    },
                    {
                        image: "images/VeinsTextureStylized2.png", 
                        text: "Stylized texture for organic environment objects."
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
                    }
                ]
            }
        },*/
/*
        
        {
            id: "rr",
            name: "Rats'n'Rolls",
            thumbnail: "images/RNR_1.png",
            content: {
                sections: [
                    {
                        image: "images/RNR_1.png",
                        text: "Rats'n'Rolls is a 2-player chaotic couch co-op obstacle course game made in Unreal with my teammates Éloi Jutras and William Bourdua.<br><br> Both players control 1 side of the car: left wheels and right wheels, similarly to the movements of a tank.<br><br> In this project, I partook with:<br>- The narrative<br>- The theme<br>- The environment art<br>- The room and car models<br>- integrating the shaders<br>- Helping with the game design ideas"
                    },
                    {
                        video: "videos/RNR_Trailer.mp4",
                    },
                    {
                        text: "Our visual style revolved around:<br>- Cartoon shapes<br>- Low-poly meshes<br><br> The game had to reinforce the miniaturised world from a rat's perspective, which I did by:<br>- Using more realistic high-scaled textures for floors and walls.<br><br> To build on the themes, I used:<br>- A toon shader<br>- An outline shader<br><br> Evidently, to enact real scale, I modeled from scratch the entire laboratory background, which I kept grey:<br>- To increase the sens of depth and distance<br>- Not to distract the attention of the players away from the gameplay.",
                        image: "images/RNR_2.png"
                    },
                    {
                        image: "images/RNR_4.png",
                    },
                    {
                        image: "images/MoodBoard3.png",
                        text: "Environment-wise, I looked for a direction which would not cognitively overload the players with:<br>- Smoother colours<br>- Minimal amount of objects that are not gameplay-driven<br>- Evoke a toy feeling.<br><br>I Am Bread, Human Fall Flat, Goat Simulator and Overcooked."
                    },
                    {
                        images: [
                            "images/RNR_3.png",
                            "images/RNRPunch.png",
                        ]
                    },

                    {
                        image: "images/RNR_CarSide.png",
                        text: "On a technical level, for this model, I also had to work on:<br>- Rigging<br>- UVs<br>- Texturing<br><br> Most of the work was done in Blender, but I used Substance Painter for the textures."
                    },
                    {
                        image: "images/RNR_Backside.png",
                    },
                    {
                        text: "For the vehicle, firstly, I:<br>- Constructed the mesh from basic shapes<br> to organize important details from the rest such as:<br>- Mechanic-driven elements (the shield).<br><br>Secondly, I:<br>- Analyzed stylized model exaggerations<br>- Applied this to the rat wheels (visually prioritized), which are animated as feedback when buttons are pressed <br><br>Finally, I reimagined all of the car's parts based on our game's theme:<br>- A cheese grater as a shield<br>- Cheese as a hood ornament<br>- Hamster wheels as pedals <br>- Other elements: batteries, circuitry and a cage as storage.",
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
                        text: "- Modeled the entire background scene to emphasize the micro world/levels<br>- Adjusted workflow to fit these specific needs<br>- Did not stylize background models (no exaggerated proportions, curves, or cuts) because:<br>- These details wouldn't translate well in areas outside the player's field of view",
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
            name: "Unreal planetary factory environment", 
            thumbnail: "images/NiveauUnreal2.png",
            content: {
                sections: [
                    {
                        image: "images/NiveauUnreal2.png",
                        text: "This project revolved around the design and art of a level for a classic platformer.<br><br>Theme:<br>- Planetary base.<br><br> Under this project, I had to:<br>- Make use of as little as possible of 3D space for as much gameplay as possible<br>- Integrated 3D models<br>- Added light effects to render the scene more pleasingly."
                    },
                    {
                        text: "When an area is encumbered, reading the level as a player may be difficult.<br><br> By design, I had to overcome this problem by:<br>- Driving the eyes towards light sources<br>- Make use of imaginary lines with objects in the scene to drive the player's path<br>- Use visual cues such as brighter objects to imply objects of interest<br>- Used repetition to create a language with similar paths with pipes and plaftorms to reduce confusion.<br><br> Models such as machinery, pipes and metal walls reinforced the setting, but the environment missed its claustrophobic feeling, which I overcame with:<br>- Complex pipe patterns for the roof<br>- Falling electric wires.<br><br>Fortunately, this allowed me to introduce light beams for the lighting.",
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
                        text: "4X2 is a Godot game for GMTK 2025 made in 5 days with my teammates Antoine Janelle, Éloi Jutras et Youssef Attia.<br><br>Role:<br>Artist<br><br>Jobs:<br>- All the sprites<br>- The cover<br>- Environment art for the first 4 levels.<br><br>In addition, I helped design and program the game's mechanics."
                    },
                    {
                        video: "videos/4X2_Trailer.mp4",
                    },
                    {
                        image: "images/4X2_Background.png",
                    },
                    {
                        
                        text: "Since we focused on music as the main theme, I explored the synthesizer and<br><br>- Iterated my sprites multiple times to better respect the effect of playing through an instrument's screen. <br>- Used elements such as musical notes<br>- Having a battery as a character<br>- Headphones as level endings<br>- A plug as an exit button",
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
                        text: '<a class="text-right linkedin-link" href="https://golo0m.itch.io/4x2" target="_blank" rel="noopener noreferrer">4X2 on itch</a> <br> N.197 on 9594 in creativity<br> N.451 on 9594 in art',
                    },
                ]
            }
        },
        {
            id: "StylizedModels",
            name: "3D stylized models pack", 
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
            name: "Stylized texture work", 
            thumbnail: "images/StylizedTexture2.png",
            content: {
                sections: [
                                        {
                        image: "images/StylizedTexture1.png",
                        text: "Made with a 3D model given by our teacher.<br><br>I used Substance Painter."
                    },
                    {
                        image: "images/StylizedTexture3.png"
                    },
                                        {
                        image: "images/StylizedTexture2.png"
                    }
                ]
            }
        },
                        {
            id: "Boat",
            name: "3D boat", 
            thumbnail: "images/Boat1.png",
            content: {
                sections: [
                    {
                        image: "images/Boat4.png",
                        text: "As a personal project, I wanted to work on a bigger piece.<br><br>12 232 triangles<br><br> I used Blender.",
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
            name: "3D sci-fi computer", 
            thumbnail: "images/ScifiComputer2.png",
            content: {
                sections: [
                    {
                        image: "images/ScifiComputer2.png",
                        text: "As a personal project, I wanted to test my modeling skills by introducing more detailed shapes to a regular computer.<br><br> I used Blender.",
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
            name: "Cyberpunk pixel art", 
            thumbnail: "images/Cyber_UI2.png",
            content: {
                sections: [
                    {
                        image: "images/Cyber_UI2.png",
                        text: "This work involves using a limited color palette and producing a result that portrays a Cyberpunk universe."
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
                /*{
            id: "Spaceship",
            name: "3D Spaceship blocking", 
            thumbnail: "images/Vaisseau_thumb2.png",
            content: {
                sections: [
                    {
                        image: "images/Vaisseau_light.png",
                        text: "For a 3D blocking exam, this is the result of a 2-step blocking attempt at creating a spaceship.<br><br> I used Blender.",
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
            name: "3D character and armour", 
            thumbnail: "images/3DCharArmourFace.png",
            content: {
                sections: [
                    {
                        image: "images/3DCharArmourFace.png",
                        text: "This work relates to<br>- Abstract shapes modeling<br>- Semi-realism sculpting.<br><br>I focused on armour motifs, the face mask and the face sculpt.<br><br> I used Blender."
                    },
                     {
                        image: "images/3DCharArmourFace.png",
                     }
                ]
            }
        }*//*
    ]
},
            about: {
                title: "About Me",
                items: [
                    "My dear greetings, I am Guillaume! (ovo)",
                    "I'm a human being with a burning passion for <span style='color: #ff6b35;'>creation</span> and all types of art including <span style='color: #ff6b35;'>drawing</span>, <span style='color: #ff6b35;'>writing</span>, <span style='color: #ff6b35;'>board game making</span>, <span style='color: #ff6b35;'>3D modeling</span>, <span style='color: #ff6b35;'>design</span> and simply thinking!",
                    "But also for procedural generation, behaviorism, cognitive biases, psychology, and much more!",
                    "I have been making video games as a hobby since high school, at which I won a video game creation contest. Later on, I got the opportunity to test my skills in a game jam for <span style='color: #ff6b35;'>GMTK 2025</span>, where my team and I were placed 197th in creativity on 9594 <span style='color: #ff6b35;'>(TOP 2%)</span> and 451st in artwork <span style='color: #ff6b35;'>(TOP 4.7%)!</span>",
                    "<span style='color: #ff6b35;'>Tools I use:</span>\n- Blender\n- Unreal\n- Unity\n- Godot\n- Substance Painter\n- Substance Designer\n- Aseprite",
                    "<span style='color: #ff6b35;'>Skills</span>\n- Art direction\n- Environment art\n- Game design\n- 3D modeling\n- Texture work\n- UVs\n- Pixel art",
                    "Multimedia integration student at Bois-de-Boulogne, 3rd year",
                    '<a class="text-right linkedin-link" href="https://www.linkedin.com/in/guillaume-bohemier-liboiron/" target="_blank" rel="noopener noreferrer">LinkedIn</a>',
                    '<a href="mailto:guillaumebrocoli@gmail.com" class="text-right linkedin-link"">Email</a>'
                ],
                images: [
                    'images/MyselfWithCuteRat1.jpg',
                    'images/MyselfWithCuteRat2.jpg'
                ]
            },
            menu: {
                title: 'Showcase',
                items: [
                    "Coming soon",
                    '<a href="Documents/Guillaume Bohemier Liboiron CV - ENGLISH.pdf" target="_blank" class="linkedin-link">CV (PDF)</a>',
                    '<a href="index2.html" class="linkedin-link">Version française du site internet</a>'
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
                <button class="back-btn" onclick="portfolioManager.showProjectGrid()">← Back to Projects</button>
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
                <button class="back-btn" onclick="portfolioManager.backToCategories()">← Back to Categories</button>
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
    const gridSize = 8;
    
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