/* Project-template entries reserve empty text, image, and video fields for future case-study content. */
window.PORTFOLIO = {
  // Display order for All work. Each item also belongs to a discipline view.
  work: [
    {id: 'last-step', section: 'level-design'},
    {id: 'dmans-intern', section: 'game-design'},
    {id: 'fight-back', section: 'level-design'},
    {id: 'pigeon-wall', section: 'level-design'},
    {id: 'imland', section: 'game-design'},
    {id: 'simply-train-stuff', section: 'game-design'},
    {id: 'battle-sim', section: 'game-design'},
    {id: 'dman-sim', section: 'game-design'},
    {id: 'greeting-driving', section: 'game-design'},
    {id: 'different-violin', section: 'game-design'},
    {id: 'this-is-not-a-game', section: 'game-design'},
    {id: 'cheer-up-cam', section: 'p5js'},
    {id: 'type-in-play', section: 'p5js'}
  ],
  workExtras: [
    {id: 'type-in-play', title: 'Type in play', category: 'p5.js', tools: ['p5.js'], summary: 'Small studies in letterforms, movement, and creative code.', externalUrl: 'https://editor.p5js.org/yanl657/full/Ne8U7MHnj'},
    {id: 'different-violin', title: 'Different Violin', category: 'Game Design', tools: ['Unity', 'Unity Audio'], summary: 'Choose a violin body and strings, then explore how different combinations change the sound.', externalUrl: 'https://dmanly.itch.io/different-violin'}
  ],
  profile: {
    name: "Longren Yan",
    title: "Game Designer & Interactive Designer",
    tagline: "Playful systems. Unexpected interactions. Worlds to explore.",
    intro: "I'm a Design & Technology student at Parsons in New York. I design game systems, build levels, and turn ideas into playable experiences with Unity and creative code.",
    email: "yanlongren1106@gmail.com",
    location: "New York, NY",
    hometown: "Harbin, China",
    education: "BFA Design & Technology · Parsons School of Design, The New School",
    graduation: "May 2027",
    gpa: "3.89",
    linkedin: "https://www.linkedin.com/in/longren-yan-5054b7339",
    itch: "https://dmanly.itch.io",
    github: "",
    about: "My work moves between game systems, spatial experiences, and small interactive experiments. I use Unity and C# to build gameplay, and p5.js and ml5.js to explore creative interaction on the web.",
    availability: "Graduating May 2027 · Open to game and interactive design opportunities"
  },
  projects: [
    {
      "id": "fight-back",
      "title": "Fight Back",
      "category": "Level Design",
      "year": "2026",
      "featured": true,
      "summary": "A country-house infiltration level: choose an approach, explore an optional heist, and plan the escape.",
      "role": "Solo level designer",
      "tools": [
        "Unreal Engine 5",
        "TPSv2 Controller"
      ],
      "tags": [
        "8 weeks",
        "Blockout"
      ],
      "image": "https://i.ytimg.com/vi/vXWikHdnULw/hqdefault.jpg",
      "overview": [
        "Fight Back is an eight-week level design project built in Unreal Engine 5. I developed a non-linear sandbox around a country house, with an opening overlook, two approaches to the grounds, and connected interior spaces.",
        "The story follows a butcher trapped in predatory debt who turns against the lender. The intended mission is to reach the target inside the house and escape. An optional search for a book key and a bank card adds a detour through the basement.",
        "This is a blockout prototype focused on spatial layout, navigation, and scripted events. The design aims for knife-only stealth; the recorded prototype uses the TPSv2 Controller package."
      ],
      "contributions": [
        "Developed the research, concept, narrative setup, level design document, and beat chart independently.",
        "Drew the site and floor plans, then built and iterated the grounds, routes, and house in Unreal Engine 5.",
        "Designed the intended encounter layout and the relationship between the main objective, optional objective, and escape.",
        "Scripted trigger-based events, including the overlook, locked basement access, and an escape countdown.",
        "Used playtest feedback to add jump and crouch moments on the mountain approach, give the second route more to do, and refine lighting, sound, and boundaries."
      ],
      "images": [],
      "decisions": [
        {
          "title": "Observe before choosing a route",
          "text": "The hilltop start lets players read the house and grounds before entering. The plan contrasts a shorter, more guarded front approach with a longer, less guarded rear route. Playtest feedback also led me to use the mountain for movement practice, with jump and crouch spaces."
        },
        {
          "title": "Connect the exterior to the house",
          "text": "The open yard leads into tighter rooms, stairs, and corridors. The upper-floor target and basement safe pull the player through different parts of the house, giving the floor plan a purpose beyond reaching one destination."
        },
        {
          "title": "Make the optional objective a timing decision",
          "text": "A book key near the target’s office unlocks the basement safe. The intended choice is to explore for the bank card before reaching the target, or risk the extra detour once the escape countdown has started."
        },
        {
          "title": "Give the return journey a different purpose",
          "text": "The intended escape reuses the space players have already observed. Instead of moving toward the house, they must decide which route out is worth taking under time pressure."
        }
      ],
      "reflection": "Playtesting helped me find spaces that looked complete but gave the player too little to do. I added movement practice to the mountain and more activity along the second road. The final playtest build still had controller-related limits: enemy AI was deactivated, the controller’s gun remained available, and checkpoints were unfinished. My next technical pass would focus on those systems so the intended stealth encounters can be tested properly.",
      "creditsTitle": "Tools & asset credits",
      "credits": "Level research, concept, layout, blockout, encounter design, and project scripting by Longren Yan. Built using the third-party TPSv2 Controller and assets sourced from Sketchfab.",
      "coverLabel": "Watch flythrough",
      "links": [
        {
          "label": "Watch flythrough",
          "url": "https://www.youtube.com/watch?v=vXWikHdnULw"
        },
        {
          "label": "Level design document",
          "url": "https://docs.google.com/document/d/1G1XZKbCqyBR6ur6Jvt988CP8yYLxPSy3xjYc8IEkl6o/edit"
        }
      ],
      "overviewVideo": {
        "id": "vXWikHdnULw",
        "title": "Level flythrough",
        "description": "An overview of the level layout."
      },
      "techniqueVideos": [
        {
          "id": "lpKS4ppp3gI",
          "title": "Movement as a tutorial",
          "description": "I used obstacles along the approach to teach the movement controls through the space itself. Players encounter places to jump and crouch on their way toward the house.",
          "details": [
            {
              "label": "Mountain path",
              "text": "The required route to the overlook introduces movement before the player reaches the grounds."
            },
            {
              "label": "Backyard path",
              "text": "The optional approach puts more emphasis on navigating obstacles than on encountering enemies."
            }
          ],
          "images": [
            {
              "src": "assets/fight-back/movement-paths.png",
              "alt": "Annotated overhead map marking the mountain tutorial path and two obstacle areas along the backyard route",
              "caption": "Movement practice locations: the mountain path and the optional backyard approach."
            }
          ]
        },
        {
          "id": "2omz9-RJ43k",
          "title": "Lighting the sightlines",
          "description": "I added flashlight-like cones to make the intended enemy sightlines readable in a dark scene. The lighting also gives players information about where to move and which spaces to avoid.",
          "details": [
            {
              "label": "House and yard",
              "text": "Light cones make the intended guarded approaches visible while players navigate toward the house."
            },
            {
              "label": "Side space and basement",
              "text": "Light discourages detours into an unproductive side area and fits the basement’s darker atmosphere."
            }
          ],
          "images": [
            {
              "src": "assets/fight-back/lighting-sightlines.png",
              "alt": "Annotated house and yard layout with cones of light and three marked areas showing the lighting treatment",
              "caption": "Lighting study around the house and the side space. Enemy AI was disabled in the final playtest build."
            }
          ]
        },
        {
          "id": "cdO0MULOR4c",
          "title": "Boundaries that guide the route",
          "description": "I surrounded the playable area with small trees to keep the player within the designed space. The border hides the unfinished surroundings and reinforces the route without relying only on instructions.",
          "details": [
            {
              "label": "Map perimeter",
              "text": "Trees separate the playable level from the unbuilt space outside it."
            },
            {
              "label": "Backyard path",
              "text": "The boundary keeps the approach legible and discourages walking around its intended obstacles."
            }
          ],
          "images": [
            {
              "src": "assets/fight-back/level-boundaries.png",
              "alt": "Overhead level image with a red outline around the intended playable area",
              "caption": "The marked perimeter contains the playable routes and helps guide the backyard approach."
            }
          ]
        }
      ],
      "videoCollection": {
        "title": "Beat walkthrough.",
        "groups": [
          {
            "title": "Walkthrough",
            "items": [
              {
                "id": "rTPBpF8U5Js",
                "title": "B1"
              },
              {
                "id": "7dMANJvzwNU",
                "title": "B2"
              },
              {
                "id": "MsMysLxcZ6o",
                "title": "B3"
              },
              {
                "id": "meBP4pPM-No",
                "title": "B4"
              },
              {
                "id": "Km_5UlKVeNo",
                "title": "B5"
              },
              {
                "id": "bY4WFuX496U",
                "title": "B6"
              },
              {
                "id": "hvsoqX4PL0Q",
                "title": "B7"
              }
            ]
          }
        ],
        "pendingNote": "More walkthrough recordings will be added here as they become available.",
        "chart": {
          "src": "assets/fight-back/beat-chart.png",
          "alt": "Ten planned beats from observation and route choice through infiltration, the optional key and card, the target, and escape",
          "caption": "The planned ten-beat sequence. These cards describe the intended experience, from the opening overlook to the exit decision.",
          "title": "Beat chart"
        }
      },
      "iterationImages": [
        {
          "src": "assets/fight-back/iteration-01-map.png",
          "title": "2D Map 1",
          "alt": "2D Map 1: Early hand-drawn layout of the house and surrounding paths."
        },
        {
          "src": "assets/fight-back/iteration-02-blockout-1.png",
          "title": "Blockout Iteration 1",
          "alt": "Blockout Iteration 1: First overhead blockout of the house, terrain, and approach routes."
        },
        {
          "src": "assets/fight-back/iteration-03-map.png",
          "title": "2D Map 2",
          "alt": "2D Map 2: Revised site diagram showing buildings, trees, paths, and the mountain."
        },
        {
          "src": "assets/fight-back/iteration-04-blockout-2-house.png",
          "title": "Blockout Iteration 2",
          "alt": "Blockout Iteration 2: House & grounds",
          "caption": "House & grounds"
        },
        {
          "src": "assets/fight-back/iteration-05-blockout-2-route.png",
          "title": "Blockout Iteration 2",
          "alt": "Blockout Iteration 2: Mountain & approach",
          "caption": "Mountain & approach"
        },
        {
          "src": "assets/fight-back/iteration-06-blockout-3-house.png",
          "title": "Blockout Iteration 3",
          "alt": "Blockout Iteration 3: House & grounds",
          "caption": "House & grounds"
        },
        {
          "src": "assets/fight-back/iteration-07-blockout-3-route.png",
          "title": "Blockout Iteration 3",
          "alt": "Blockout Iteration 3: Mountain & approach",
          "caption": "Mountain & approach"
        },
        {
          "src": "assets/fight-back/iteration-08-polish-house.png",
          "title": "Polish Iteration",
          "alt": "Polish Iteration: House & grounds",
          "caption": "House & grounds"
        },
        {
          "src": "assets/fight-back/iteration-09-polish-route.png",
          "title": "Polish Iteration",
          "alt": "Polish Iteration: Mountain & approach",
          "caption": "Mountain & approach"
        }
      ],
      "iterationPlacement": "after-overview-video",
      "overviewFacts": [
        [
          "Genre",
          "3D action / non-linear sandbox"
        ],
        [
          "Type",
          "Blockout"
        ],
        [
          "Engine",
          "Unreal Engine 5"
        ],
        [
          "Duration",
          "8 weeks"
        ],
        [
          "Tools & assets",
          "TPSv2 Controller · Sketchfab"
        ],
        [
          "Role",
          "Solo level designer — research, concept, blockout, scripting, and encounter design"
        ]
      ]
    },
    {
      "id": "imland",
      "title": "IMLAND",
      "category": "Game design",
      "year": "",
      "featured": false,
      "summary": "Become an object, reshape an island, and cross its disappearing boundaries to discover another version of yourself.",
      "role": "Lead game designer",
      "tools": [
        "Unity"
      ],
      "tags": [
        "Experimental exploration",
        "Identity",
        "Team project"
      ],
      "image": "assets/imland.jpg",
      "layout": "project-template",
      "details": {
        "genre": "Experimental exploration",
        "teamSize": "4 people",
        "duration": "2 weeks",
        "platform": "Browser (HTML5)"
      },
      "caseStudy": {
        "description": [
          "IMLAND (I Am the Island) began as a class project responding to the theme of abstract space. You enter an island as a randomly assigned object and change the environment by colliding with objects like yourself.",
          "As matching objects disappear, the island's boundaries begin to disappear too. Jumping beyond the island takes you to another island in a new form. Repeating this cycle gradually removes objects and structures, blurring the distinction between the player, the environment, and the rules."
        ],
        "contributions": [
          "Designed the core mechanic of colliding with matching objects and cycling between identities.",
          "Designed the player flow and level experience, connecting the disappearing boundaries to the choice to jump beyond the island.",
          "Collaborated with the team on the Unity interaction prototype.",
          "Contributed to interaction logic and gameplay iteration."
        ],
        "hideEmptyGallery": true,
        "images": [],
        "videoPlacement": "after-overview",
        "video": {
          "src": "assets/imland-level-1-playthrough.mp4",
          "embed": "",
          "poster": "assets/imland-level-1-poster.jpg",
          "title": "Level 1 playthrough.",
          "label": "Level 1 playthrough",
          "caption": "Playthrough of the Level 1 version (2:29)."
        },
        "sections": [
          {
            "id": "gameplay",
            "navLabel": "Gameplay loop",
            "eyebrow": "Playing with identity",
            "title": "Explore, disappear, repeat.",
            "items": [
              "Explore the island as one of its objects. Collide with matching objects to make them disappear.",
              "As you clear matching objects, the island's boundaries start disappearing, inviting you to step beyond them.",
              "Jump off the island to enter another island as a new object. The jump continues the cycle instead of causing death."
            ]
          },
          {
            "id": "design",
            "navLabel": "Design intent",
            "eyebrow": "The idea behind the rules",
            "title": "Beyond the edge of the island.",
            "paragraphs": [
              "I wanted simple interactions and abstract spaces to explore self-recognition, changing identities, and the impulse to break a system's rules. Removing objects also removes the boundaries that appear to define what the player can do.",
              "The central design moment is the jump: an action that seems to leave the game's safe space becomes the way forward. A new island and a new identity replace the expected death, encouraging players to reconsider the boundary they just crossed.",
              "The intended realization is that, across these changing forms, the player is also the island that catches them. The title, I Am the Island, expresses this idea of finding strength and support within oneself."
            ]
          },
          {
            "id": "iteration",
            "navLabel": "Testing & changes",
            "eyebrow": "Refining the experience",
            "title": "Sound and subtle guidance.",
            "items": [
              "The first version used one walking sound for every object. We gave each object its own movement sound to make its identity more distinct.",
              "The initial guidance was too sparse. We added hints such as \"Find yourself\" to guide exploration while reinforcing the game's theme."
            ]
          },
          {
            "id": "reflection",
            "navLabel": "Looking back",
            "eyebrow": "From the class project onward",
            "title": "Continuing the prototype.",
            "paragraphs": [
              "With limited time and capacity, the original team project contained two islands and minimal UI. It established the core loop of changing identities and crossing disappearing boundaries.",
              "I later used AI-assisted iteration to add a third island, begin developing the UI, and refine the original islands."
            ]
          },
          {
            "id": "credits",
            "navLabel": "Team",
            "eyebrow": "Made together",
            "title": "Team credits.",
            "items": [
              "Longren Yan - Lead game designer.",
              "Edmond - Lead programmer.",
              "Wenzuo - UI design and first-island layout.",
              "Russell - Second-island layout and asset collection."
            ]
          }
        ]
      },
      "links": [
        {
          "label": "Play on itch.io",
          "url": "https://dmanly.itch.io/imland-sky-archive"
        }
      ]
    },
    {
      "id": "this-is-not-a-game",
      "title": "This is not a Game",
      "category": "Game design",
      "year": "",
      "featured": false,
      "summary": "An interactive story about hardship under a corrupt government and one person’s efforts to change national policy.",
      "role": "",
      "tools": [
        "Unity"
      ],
      "tags": [
        "Interactive storytelling",
        "Team project"
      ],
      "image": "assets/this-is-not-a-game.jpg",
      "layout": "project-template",
      "details": {
        "genre": "",
        "teamSize": "",
        "duration": "",
        "platform": "Browser (HTML5)"
      },
      "caseStudy": {
        "description": "",
        "contributions": [],
        "images": [
          {
            "src": "",
            "alt": "",
            "caption": "Gameplay"
          },
          {
            "src": "",
            "alt": "",
            "caption": "Process & development"
          }
        ],
        "video": {
          "src": "",
          "embed": "",
          "poster": "",
          "caption": ""
        }
      },
      "links": [
        {
          "label": "Play on itch.io",
          "url": "https://dmanly.itch.io/this-is-not-a-game"
        }
      ]
    },
    {
      "id": "simply-train-stuff",
      "title": "Simply Train Stuff",
      "category": "Game design",
      "year": "",
      "featured": true,
      "summary": "A Unity game by DmanLY, playable in the browser.",
      "role": "",
      "tools": [
        "Unity"
      ],
      "tags": [
        "Browser game"
      ],
      "image": "assets/simply-train-stuff.png",
      "layout": "project-template",
      "details": {
        "genre": "",
        "teamSize": "",
        "duration": "",
        "platform": "Browser (HTML5)"
      },
      "caseStudy": {
        "description": "",
        "contributions": [],
        "images": [
          {
            "src": "",
            "alt": "",
            "caption": "Gameplay"
          },
          {
            "src": "",
            "alt": "",
            "caption": "Process & development"
          }
        ],
        "video": {
          "src": "",
          "embed": "",
          "poster": "",
          "caption": ""
        }
      },
      "links": [
        {
          "label": "Play on itch.io",
          "url": "https://dmanly.itch.io/simply-train-stuff"
        }
      ]
    },
    {
      id: "last-step", title: "Last Step", category: "Level design", year: "2026", featured: true,
      summary: "A puzzle game about limited stamina and switching between clones. Every move belongs to a larger plan.",
      role: "Lead game designer · Level design", tools: ["Unity"], tags: ["12 levels", "Puzzle design", "GMTK Game Jam", "Team project"], image: "",
      overview: [
        "Last Step is a team-made 2D puzzle game created for the GMTK Game Jam theme ‘Count Down’. We used limited stamina to bring the countdown into play, with clone-switching giving players another way to navigate each puzzle.",
        "As the team's lead game designer, I designed 12 levels around map mechanics, including teleport portals and countdown walls. I also contributed to the concept and story, connecting the character's limited energy to the core mechanic."
      ],
      contributions: [
        "Designed 12 puzzle levels around a limited step budget and clone-switching.",
        "Placed introductory levels at 1, 5, and 9, each followed by practice and more challenging puzzles.",
        "Designed puzzles using map mechanics such as teleport portals and countdown walls.",
        "Contributed to the game's concept and narrative with the team."
      ],
      images: [
        {
          "src": "assets/last-step-scene.png",
          "alt": "Last Step character and clone concept artwork",
          "caption": "Character and clone concept artwork by the Last Step team. My contribution: level design and shared concept / story."
        },
        {
          "src": "assets/last-step-scene-detail.jpg",
          "alt": "Last Step character with an IV stand beside a large clock in a turquoise scene",
          "caption": "A scene from Last Step, featuring the character and countdown clock."
        },
        {
          "src": "assets/last-step-sketch-10-steps.jpg",
          "alt": "Hand-drawn level layout with a ten-step budget, one clone, a button branch and an exit",
          "caption": "My level design sketch: a 10-step budget and one clone."
        },
        {
          "src": "assets/last-step-sketch-24-steps.jpg",
          "alt": "Hand-drawn branching level with colored buttons and gates, a 24-step budget and one clone",
          "caption": "My level design sketch: a 24-step budget and one clone."
        },
        {
          "src": "assets/last-step-sketch-30-steps.jpg",
          "alt": "Hand-drawn winding level with colored mechanics, a 30-step budget and three clones",
          "caption": "My level design sketch: a 30-step budget and three clones."
        }
      ],
      levelAtlas: {
        "levels": [
          {
            "number": 1,
            "title": "The First Split",
            "steps": 10,
            "clones": 1,
            "bounds": "7 × 4",
            "gameplayTime": "00:01.3",
            "description": "A three-tile branch leads to the red switch before the route continues to the cure. The 10-step limit introduces why a clone matters: handling part of the route with the clone saves the return journey.",
            "revisionNote": "In the recorded game, the red gate is one tile closer to the junction than in the sketch.",
            "images": {
              "plan": "assets/last-step-levels/level-01-plan.svg",
              "sketch": "assets/last-step-levels/level-01-sketch.png",
              "gameplay": "assets/last-step-levels/level-01-gameplay.png"
            }
          },
          {
            "number": 2,
            "title": "Two Switches",
            "steps": 20,
            "clones": 2,
            "bounds": "12 × 7",
            "gameplayTime": "00:14.0",
            "description": "Two switches occupy different branches of a long crossing. The green switch sits near the upper-right bend, while the red switch is at the end of the lower branch. The cure is on the far-right tile.",
            "revisionNote": "",
            "images": {
              "plan": "assets/last-step-levels/level-02-plan.svg",
              "sketch": "assets/last-step-levels/level-02-sketch.png",
              "gameplay": "assets/last-step-levels/level-02-gameplay.png"
            }
          },
          {
            "number": 3,
            "title": "Three Branches",
            "steps": 22,
            "clones": 1,
            "bounds": "5 × 5",
            "gameplayTime": "00:32.0",
            "description": "Four switch-and-gate pairs share a five-tile crossing. The recorded solution leaves Li near the final branch and sends a clone to the far side. Returning to Li's saved position avoids walking the same corridor back.",
            "revisionNote": "The sketch budgets 24 steps; the recorded game starts with 22. Both provide one clone.",
            "images": {
              "plan": "assets/last-step-levels/level-03-plan.svg",
              "sketch": "assets/last-step-levels/level-03-sketch.png",
              "gameplay": "assets/last-step-levels/level-03-gameplay.png"
            },
            "route": [
              {
                "title": "Choose the return tile",
                "steps": "22 to 18",
                "description": "Open the red gate from A4, then return to A3 before splitting. The gate stays open."
              },
              {
                "title": "Send the clone across",
                "steps": "18 to 8",
                "description": "Cross to E1 to open the cyan gate, then descend to E5 to open the green gate."
              },
              {
                "title": "Finish from Li's saved position",
                "steps": "8 to 0",
                "description": "Return to Li at A3 without spending a step. Reach A1, return to the crossing, then pass the centre gate to the cure at C1."
              }
            ]
          },
          {
            "number": 4,
            "title": "The Long Return",
            "steps": 33,
            "clones": 2,
            "bounds": "7 × 9",
            "gameplayTime": "00:58.8",
            "description": "A seven-tile crossing joins two long outer arms. After travelling around the room, the return lane dips by one tile before reaching the cure.",
            "revisionNote": "",
            "images": {
              "plan": "assets/last-step-levels/level-04-plan.svg",
              "sketch": "assets/last-step-levels/level-04-sketch.png",
              "gameplay": "assets/last-step-levels/level-04-gameplay.png"
            }
          },
          {
            "number": 5,
            "title": "Across the Break",
            "steps": 15,
            "clones": 2,
            "bounds": "10 × 8",
            "gameplayTime": "01:17.6",
            "description": "A detached island sits to the right of the main corridor. Its orange portal lies two rows below the island's entrance, linking a part of the room that cannot be reached by simply following the floor.",
            "revisionNote": "",
            "images": {
              "plan": "assets/last-step-levels/level-05-plan.svg",
              "sketch": "assets/last-step-levels/level-05-sketch.png",
              "gameplay": "assets/last-step-levels/level-05-gameplay.png"
            }
          },
          {
            "number": 6,
            "title": "Twin Portal Shafts",
            "steps": 20,
            "clones": 2,
            "bounds": "8 × 9",
            "gameplayTime": "01:37.0",
            "description": "The cure sits above two gates in the left-hand shaft. Two portal pairs connect this route to switches on the far side of the room.",
            "revisionNote": "",
            "images": {
              "plan": "assets/last-step-levels/level-06-plan.svg",
              "sketch": "assets/last-step-levels/level-06-sketch.png",
              "gameplay": "assets/last-step-levels/level-06-gameplay.png"
            }
          },
          {
            "number": 7,
            "title": "Three Linked Circuits",
            "steps": 29,
            "clones": 2,
            "bounds": "10 × 8",
            "gameplayTime": "01:48.5",
            "description": "The starting tile sits between two portal pads, with three connected circuits spread across the room. Switches, gates and portals divide the route into linked sections.",
            "revisionNote": "The sketch budgets 30 steps; the recorded game starts with 29. Both provide two clones.",
            "images": {
              "plan": "assets/last-step-levels/level-07-plan.svg",
              "sketch": "assets/last-step-levels/level-07-sketch.png",
              "gameplay": "assets/last-step-levels/level-07-gameplay.png"
            }
          },
          {
            "number": 8,
            "title": "The Letter Grid",
            "steps": 21,
            "clones": 3,
            "bounds": "7 × 7",
            "gameplayTime": "02:17.0",
            "description": "This compact seven-by-seven grid combines switches, gates and portals. The cure sits at the centre of the third row. The final layout uses 21 steps and three clones.",
            "revisionNote": "The draft leaves the step and clone counts blank. The recorded game starts with 21 steps and three clones.",
            "images": {
              "plan": "assets/last-step-levels/level-08-plan.svg",
              "sketch": "assets/last-step-levels/level-08-sketch.png",
              "gameplay": "assets/last-step-levels/level-08-gameplay.png"
            }
          },
          {
            "number": 9,
            "title": "The Countdown Wall",
            "steps": 20,
            "clones": 2,
            "bounds": "8 × 8",
            "gameplayTime": "02:47.0",
            "description": "A single countdown wall begins at 12. A switch at the bottom of a short branch and the cure at the top of the right-hand shaft sit at opposite ends of the board.",
            "revisionNote": "No matching hand-drawn sketch was supplied for this room; the tile plan follows the recording.",
            "images": {
              "plan": "assets/last-step-levels/level-09-plan.svg",
              "sketch": "",
              "gameplay": "assets/last-step-levels/level-09-gameplay.png"
            }
          },
          {
            "number": 10,
            "title": "Three Short Countdowns",
            "steps": 25,
            "clones": 3,
            "bounds": "8 × 6",
            "gameplayTime": "02:58.2",
            "description": "Three walls begin at six, while a fourth begins at 20 above the red gate. The cure sits one tile below the blue gate at the far left.",
            "revisionNote": "",
            "images": {
              "plan": "assets/last-step-levels/level-10-plan.svg",
              "sketch": "assets/last-step-levels/level-10-sketch.png",
              "gameplay": "assets/last-step-levels/level-10-gameplay.png"
            }
          },
          {
            "number": 11,
            "title": "The Twin Tens",
            "steps": 27,
            "clones": 1,
            "bounds": "8 × 7",
            "gameplayTime": "03:45.0",
            "description": "Two countdown walls both begin at 10. The room combines these counters with portals and colored switch-and-gate pairs within a 27-step route budget.",
            "revisionNote": "Two markings of 26 in the sketch have no visible counterparts in the recording.",
            "images": {
              "plan": "assets/last-step-levels/level-11-plan.svg",
              "sketch": "assets/last-step-levels/level-11-sketch.png",
              "gameplay": "assets/last-step-levels/level-11-gameplay.png"
            }
          },
          {
            "number": 12,
            "title": "The Detached Portal Pairs",
            "steps": 30,
            "clones": 3,
            "bounds": "9 × 9",
            "gameplayTime": "04:10.0",
            "description": "Two detached two-tile portal pairs sit to the left of the main layout. The recorded game opens with an upper countdown of 23 and a lower countdown of 15, alongside a 30-step budget and three clones.",
            "revisionNote": "The upper countdown reads eight in the sketch but starts at 23 in the recording. The lower countdown starts at 15.",
            "images": {
              "plan": "assets/last-step-levels/level-12-plan.svg",
              "sketch": "assets/last-step-levels/level-12-sketch.png",
              "gameplay": "assets/last-step-levels/level-12-gameplay.png"
            }
          }
        ]
      },
      levelDesign: {
        goal: "I wanted players to think carefully about each move, test possible routes, and revise their plan until they could reach the goal within the available steps.",
        progression: "The 12 levels introduce mechanics gradually. Levels 1, 5, and 9 serve as introductions, with practice and challenge levels following each one.",
        stages: [
          ["INTRODUCE", "Levels 1, 5, and 9", "Introduce the player mechanics or a new map mechanic."],
          ["PRACTICE", "Apply what was learned", "Give players further puzzles using the introduced mechanic."],
          ["CHALLENGE", "Increase the difficulty", "Follow the practice levels with more demanding puzzles."]
        ],
        exampleTitle: "Level 1: a ten-step limit",
        example: "The first level gives the player 10 steps. Walking to the button and then to the exit with the main character alone takes too many moves. Sending out a clone to handle part of the route saves enough steps to reach the exit. This simple puzzle introduces why the clone matters before later levels ask more of the player."
      },
      decisionsTitle: "Testing & iteration",
      decisions: [
        {title: "Checking the step counts", text: "Playtesting revealed incorrect step counts in several puzzles. I repeatedly revised and checked the levels so their routes worked with the intended move limits."},
        {title: "Level 8: from 9 × 9 to 7 × 7", text: "The original 9 × 9 layout contained many unnecessary tiles. I reduced it to 7 × 7, removing unnecessary space and reducing the time players needed to reason through the puzzle."}
      ],
      reflection: "The jam's time limit kept the game to 12 levels, with each level representing one hour on a clock. With more time, I would expand it to 24 levels to give players more room to become comfortable with the mechanics and to explore additional ones.",
      videos: [
        {title: "Trailer", src: "assets/last-step-trailer.mp4", width: 480, height: 296, caption: "The promotional video made for Last Step."},
        {title: "Playthrough", src: "assets/last-step-playthrough.mp4", width: 480, height: 296, caption: "A recorded playthrough of the game."}
      ],
      credits: "Level design: Longren Yan (DmanLY). Programming: Stella. Art: DustShape and Ziqi Ma. Narrative and BGM: ZihanShi. Concept and story developed collaboratively.",
      links: [{label: "Play on itch.io", url: "https://dmanly.itch.io/last-step"}]
    },
    {
      "id": "pigeon-wall",
      "title": "Pigeon Wall",
      "category": "Level design",
      "year": "",
      "featured": true,
      "summary": "Climb and jump across buildings to help OG rescue fellow pigeons.",
      "role": "Map, terrain & narrative design",
      "tools": [
        "Unity"
      ],
      "tags": [
        "Parkour",
        "Action"
      ],
      "image": "assets/pigeon-wall.jpg",
      "layout": "project-template",
      "details": {
        "genre": "Action / Parkour",
        "teamSize": "",
        "duration": "",
        "platform": "Browser (HTML5)"
      },
      "caseStudy": {
        "description": "",
        "contributions": [
          "Designed the game’s map and terrain.",
          "Designed the game’s narrative."
        ],
        "images": [
          {
            "src": "assets/pigeon-wall-gameplay.jpg",
            "alt": "Pigeon Wall game scene with colorful buildings and a blocky character",
            "caption": "Gameplay screenshot from the Pigeon Wall itch.io page."
          },
          {
            "src": "",
            "alt": "",
            "caption": "Process & development"
          }
        ],
        "video": {
          "src": "",
          "embed": "",
          "poster": "",
          "caption": ""
        }
      },
      "links": [
        {
          "label": "Play on itch.io",
          "url": "https://ed-w-an-o.itch.io/pigeon-wall"
        }
      ]
    },
    {
      id: "battle-sim", title: "old assets VS", category: "Game systems", year: "", featured: false,
      images: [{src: "", alt: "", caption: "Gameplay"}, {src: "", alt: "", caption: "Process & development"}],
      summary: "Place units, manage an economy, and resolve a battle. A small simulation with a complete gameplay loop.",
      role: "Gameplay logic & unit data configuration", tools: ["Unity 6", "C#", "ScriptableObject"], tags: ["Systems design", "Data-driven", "Prototype"], image: "assets/old-assets-vs.png",
      overview: "old assets VS is a systems prototype connecting unit deployment, battle states, an economy loop, and win or lose conditions. I implemented the gameplay logic in C# and configured the unit data through ScriptableObjects.",
      contributions: ["Implemented unit placement and deployment behavior.", "Built the battle state flow, economy, and victory or defeat logic.", "Configured unit attributes through ScriptableObjects."],
      decisions: [
        {title: "Build the whole loop", text: "Deployment, battle, and resolution belong to a single system. The prototype connects these stages through explicit gameplay states."},
        {title: "Put unit values in data", text: "ScriptableObjects hold unit attributes, allowing values to be adjusted independently of the core gameplay code."},
        {title: "Link resources to deployment", text: "The economy and unit-placement systems sit within the same battle flow, connecting the player's available resources to deployment choices."}
      ],
      reflection: "This prototype brings rules, data, and player actions together in a complete loop. Its focus is the implementation of a configurable game system.",
      links: [{label: "Play on itch.io", url: "https://dmanly.itch.io/old-assets-vs"}]
    },
    {
      id: "cheer-up-cam", title: "Cheer Up Cam", category: "Creative coding", year: "", featured: false,
      images: [{src: "", alt: "", caption: "Gameplay"}, {src: "", alt: "", caption: "Process & development"}],
      summary: "A camera-driven experiment that turns image classification into pixel effects and sound.",
      role: "Interactive prototype", tools: ["p5.js", "ml5.js", "Teachable Machine"], tags: ["Camera interaction", "Creative coding", "Web"], image: "",
      overview: "Cheer Up Cam uses camera image classification to trigger pixel effects and audio feedback. Built with p5.js and ml5.js, the prototype connects a machine-learning input to an immediate visual and sonic response.",
      contributions: ["Connected camera image classification to visual and audio responses.", "Created the interaction prototype with p5.js and ml5.js.", "Used a Teachable Machine model in the camera interaction."],
      decisions: [
        {title: "Use the camera as input", text: "Classification results drive the interaction, creating a different input path from buttons or keyboard controls."},
        {title: "Respond in more than one medium", text: "Pixel effects and sound turn a classification result into feedback that can be seen and heard."}
      ],
      reflection: "The experiment connects creative coding with machine-learning input, exploring how an image classification can become expressive visual and audio feedback.",
      links: [{label: "Open camera experiment", url: "https://editor.p5js.org/yanl657/full/YCUf6nTkJ"}]
    },
    {
      id: "dmans-intern", title: "Dman's Intern", category: "Game design", year: "", featured: false,
      images: [{src: "", alt: "", caption: "Gameplay"}, {src: "", alt: "", caption: "Process & development"}],
      summary: "An internship day reimagined as a collection of playful, pixel-art microgames.",
      role: "Artist & Developer", tools: ["Unity", "C#", "Piskel"], tags: ["Microgames", "Pixel art", "Everyday stories"], image: "",
      overview: "Dman's Intern draws on an internship day to create a series of WarioWare-style microgames. Different C# interactions share a single game loop, with hand-drawn pixel art and frame-by-frame animation made in Piskel.",
      contributions: ["Designed microgames inspired by everyday internship experiences.", "Implemented different player interactions in C# within a shared game loop.", "Created pixel artwork and frame-by-frame animations in Piskel."],
      decisions: [
        {title: "Use everyday experience as material", text: "The internship provides a common theme for a collection of short game interactions."},
        {title: "Change the action, keep the loop", text: "Different microgames bring different player actions into one overall sequence."},
        {title: "Keep a handmade visual language", text: "Simple pixel art and frame-by-frame animation give the collection a consistent retro game appearance."}
      ],
      reflection: "Dman's Intern brings personal experience, gameplay implementation, and pixel artwork into the same project.",
      video: "https://www.youtube.com/embed/dQ6TrzcwZag",
      links: [{label: "Play on itch.io", url: "https://dmanly.itch.io/dmans-intern"}]
    },
    {
      id: "dman-sim", title: "Dman Sim", category: "Game systems", year: "", featured: false,
      images: [{src: "", alt: "", caption: "Gameplay"}, {src: "", alt: "", caption: "Process & development"}],
      summary: "A pet-care prototype built around hunger, cleanliness, happiness, and small acts of attention.",
      role: "Pet-care systems & interaction", tools: ["Unity", "C#"], tags: ["Simulation", "Player feedback", "Prototype"], image: "",
      overview: "Dman Sim is an ongoing pet simulation prototype. Feeding, petting, and cleaning connect player actions to the pet's needs, alongside a food-preference mechanic.",
      contributions: ["Designed feeding, petting, and cleaning interactions.", "Connected care actions to hunger, cleanliness, and happiness values.", "Included food preferences in the pet-care system."],
      decisions: [
        {title: "Give each need an interaction", text: "The care actions correspond to different pet states, linking the player's attention to a visible need."},
        {title: "Add preferences to the routine", text: "Food preferences add a distinction between feeding the pet and responding to what it likes."}
      ],
      reflection: "The prototype focuses on a repeatable care loop. It is an ongoing exploration and does not yet have a completed ending.",
      links: [{label: "Play on itch.io", url: "https://dmanly.itch.io/dman-sim"}]
    },
    {
      id: "greeting-driving", title: "Greeting Driving", category: "Game design", year: "", featured: false,
      images: [{src: "", alt: "", caption: "Gameplay"}, {src: "", alt: "", caption: "Process & development"}],
      summary: "A small driving interaction inspired by a Mr. Bean scene, using raycasts to find the people the player points toward.",
      role: "Gameplay prototype", tools: ["Unity", "C#", "Raycast"], tags: ["Adaptation", "Interaction", "Web game"], image: "",
      overview: "Greeting Driving adapts a car scene from Mr. Bean into a small playable interaction. Raycasts detect the pedestrians the player is pointing toward.",
      contributions: ["Adapted a film-and-television moment into an interactive game premise.", "Used raycasts to detect the pedestrian targeted by the player.", "Published the Unity prototype on itch.io."],
      decisions: [{title: "Translate a moment into an action", text: "The prototype takes an observed comic situation and gives the player an interaction within it."}, {title: "Make pointing meaningful", text: "Raycasts connect the player's pointing direction to a pedestrian in the scene."}],
      reflection: "This project explores adaptation through interaction: a familiar scene becomes a small action the player can perform.",
      links: [{label: "Play on itch.io", url: "https://dmanly.itch.io/greeting-driving"}]
    }
  ],
  experiments: [
    {id: "cheer-up-cam", title: "Cheer Up Cam", category: "Camera × creative code", summary: "Image classification, pixel effects, and sound in a browser experiment.", tools: ["p5.js", "ml5.js"], projectId: "cheer-up-cam", image: "", links: []},
    {id: "ai-npc", title: "AI NPC Demo", category: "Dialogue × play", summary: "Speak with a gatekeeper, discover a password, and obtain a key in a Unity dialogue prototype.", tools: ["Unity"], image: "", links: [{label: "Browse my itch.io projects", url: "https://dmanly.itch.io"}]},
    {id: "different-violin", title: "Different Violin", category: "Sound × customization", summary: "Choose a violin body and strings, then explore how different combinations change the sound.", tools: ["Unity", "Unity Audio"], image: "", links: [{label: "Play on itch.io", url: "https://dmanly.itch.io/different-violin"}]},
    {id: "mood-quiz", title: "Mood Quiz", category: "Web × interaction", summary: "A question-by-question web quiz with results saved in local storage.", tools: ["HTML", "CSS", "JavaScript"], image: "", links: []},
    {id: "sun-shadow", title: "Sun Shadow", category: "Time × creative code", summary: "An experiment that maps passing seconds to the sun's motion and a changing day-and-night scene.", tools: ["p5.js"], image: "", links: []},
    {id: "dragon-armor", title: "Dragon Armor", category: "Concept × worldbuilding", summary: "Armor silhouettes, color, and material explorations for a world in which dragons have become extinct.", tools: ["Concept design", "Drawing"], image: "", links: []}
  ],
  skills: [
    {title: "Game & level design", items: ["Gameplay loops", "2D puzzle levels", "Procedural layouts", "Concept & narrative", "Player feedback"]},
    {title: "Playable prototypes", items: ["Unity 6", "C#", "ScriptableObjects", "Unity Input System", "Triggers & physics", "WebGL builds"]},
    {title: "Creative interaction", items: ["p5.js", "ml5.js", "HTML / CSS / JavaScript", "Camera interaction", "UI implementation"]},
    {title: "Visual & collaborative practice", items: ["Pixel art", "Piskel", "FBX / UI integration", "Cross-disciplinary collaboration", "Maya modeling & UV fundamentals"]}
  ],
  experience: [
    {title: "Game Jam Operations & Judging Intern", organization: "共创世界", date: "", description: "Supported community and Game Jam operations, handled user feedback and moderation, and participated in reviewing summer Game Jam submissions."}
  ]
};
