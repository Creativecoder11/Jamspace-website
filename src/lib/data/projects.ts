import type { Project } from "@/lib/types";

export const projects: Project[] = [
  {
    index: "01",
    slug: "taqwaa-residence",
    name: "Taqwaa Residence",
    location: "Jolshiri, Dhaka",
    category: "Residential Interiors",
    image: "/images/projects/taqwaa.webp",
    hero: true,

    year: "2025",
    service: "Residential Design",
    style: "Luxury Modern",
    heroImage: "/images/projects/taqwaa/hero.webp",
    heroDescription: "Taqwaa Residence is a contemporary triplex blending modern luxury with everyday comfort. Warm neutrals, refined materials, clean lines, and thoughtful lighting create a cohesive, elegant, and inviting interior.",
    testimonial: {
      quote: "“From the initial concept to the final details, the team was patient, responsive, and committed to getting everything right. They listened carefully to our feedback and worked through every revision with us, ultimately creating a home that reflects our vision and expectations.”",
      author: "Major Serajus Salekin",
      role: "Homeowner, Dhaka"
    },

    overview: "Taqwaa Residence is a contemporary triplex shaped around understated luxury, spatial comfort, and material harmony. Warm neutral tones, natural textures, refined finishes, and layered lighting establish a cohesive interior language throughout the home, while carefully planned spaces balance everyday functionality with an elegant residential character.",
    bentoImages: [
      "/images/projects/taqwaa/bento1.webp",
      "/images/projects/taqwaa/bento2.webp",
      "/images/projects/taqwaa/bento3.webp",
      "/images/projects/taqwaa/bento4.webp",
      "/images/projects/taqwaa/bento-mid.webp",
      "/images/projects/taqwaa/bento6.webp",
      "/images/projects/taqwaa/bento7.webp",
      "/images/projects/taqwaa/bento8.webp"
    ],
    videoSrc: "/videos/hallway.mp4",
    videoPoster: "/images/projects/taqwaa/bento5.webp",

    scopeUnderstanding: "Privacy, comfort, and flow across the triplex.",
    scopeMaterials: "Warm neutral tones, natural textures",
    scopeDescription: "Interior design and detailing for the complete triplex, including space planning, material selection, custom furniture, lighting, and interior finishes.",

    // planningItems: [], // Left undefined intentionally until client provides data

    beforeImage: "/images/projects/taqwaa/before.webp",
    afterImage: "/images/projects/taqwaa/after.webp",

    challengesMainImage: "/images/projects/taqwaa/challenges1.webp",
    challengesBottomImage: "/images/projects/taqwaa/challenges2.webp",
    challengesRows: [
      { challenge: "Luxury Without Formality", solution: "Warm tones and textures paired with refined finishes." },
      { challenge: "Three-Floor Cohesion", solution: "Carried one material and colour language throughout." },
      { challenge: "Everyday Functionality", solution: "Planned space with integrated, uncluttered storage." },
      { challenge: "A Particular Brief", solution: "Refined through close coordination and revisions." },
    ],

    highlightSlides: [
      { index: "01", audience: "Bold Colour Palette.", image: "/images/projects/taqwaa/slider1.webp", alt: "Taqwaa Residence living room — bold sage green panels break up cream wall units around a backlit timber TV wall" },
      { index: "02", audience: "Material Contrast.", image: "/images/projects/taqwaa/slider2.webp", alt: "Taqwaa Residence open kitchen — matt charcoal units contrast with white marble worktops and a warm-lit textured splashback" },
      { index: "03", audience: "Statement Elements.", image: "/images/projects/taqwaa/slider3.webp", alt: "Taqwaa Residence master suite — large abstract artwork on a dark textured feature wall, opposite a tufted headboard wall" },
      { index: "04", audience: "Bespoke Detailing.", image: "/images/projects/taqwaa/slider4.webp", alt: "Taqwaa Residence family room — bespoke walnut TV wall with a glass-fronted display cabinet and a slim brass shelving unit" },
    ],

    imageAlts: {
      card: "Taqwaa Residence living room in Jolshiri, Dhaka — beige modular sofa, abstract art prints and a timber slatted screen",
      hero: "Taqwaa Residence triplex living room, Jolshiri, Dhaka — curved sectional sofa, slatted timber partition and tall glazing",
      bento: [
        "Taqwaa Residence family lounge — brass globe chandelier above cream and taupe sofas, walnut shelving and a round timber table",
        "Taqwaa Residence master bedroom — floor-to-ceiling tufted headboard wall, backlit fluted panels and floating bedside tables",
        "Taqwaa Residence sitting room — bouclé armchairs, bronze drapes, a travertine arch niche and a ring pendant overhead",
        "Taqwaa Residence lounge detail — curved cream sofa beneath spotlit abstract prints on a taupe feature wall",
        "Taqwaa Residence coffee bar — leather bar stools at a backlit counter with slatted timber shelving and sheer curtains",
        "Taqwaa Residence kitchen — white marble island with cream stools, timber-clad pantry wall and backlit glass wall cabinets",
        "Taqwaa Residence dining room — long marble table, grey upholstered chairs and a rectangular crystal chandelier",
        "Taqwaa Residence stair hall — floating timber staircase with lit treads above two cream lounge chairs and ring pendants",
      ],
      before: "Taqwaa Residence kitchen before renovation — bare plastered walls, exposed wiring, a rough island and empty cabinet carcasses",
      after: "Taqwaa Residence kitchen after renovation — finished charcoal cabinetry, black cone pendants and a softly lit marble island",
      challengesMain: "Taqwaa Residence rooftop terrace — swimming pool edged by timber steps and black planters, with city views at sunset",
      challengesBottom: "Taqwaa Residence bathroom niche — twin black towel warmers on a concrete wall above a floating shelf, framed by walnut units",
    },
  },

  {
    index: "02",
    slug: "casa-zaheen",
    name: "Casa Zaheen",
    location: "Jolshiri, Dhaka",
    category: "Residential Interiors",
    image: "/images/projects/casa-zaheen.webp",
    hero: true,

    year: "2024",
    service: "Residential Design",
    style: "Neoclassicism",
    heroImage: "/images/projects/zaheen/hero.webp",
    heroDescription: "Casa Zaheen blends contemporary forms with bold colours, contrasting materials, and expressive details to create a lively yet balanced home that reflects personality and comfort.",
    testimonial: {
      quote: "“The team understood our vision and brought it to life with thoughtful design and attention to detail. The result is a home that feels vibrant, comfortable, and truly personal to us.”",
      author: "Md. Abdus Sabur Khan",
      role: "Homeowner, Dhaka"
    },

    overview: "Casa Zaheen takes an expressive approach to contemporary living, combining clean architectural forms with bold colours, contrasting materials, and distinctive interior accents. The spaces are composed to feel energetic yet balanced, creating a lively home that reflects personality while maintaining comfort, visual harmony, and everyday functionality.",
    bentoImages: [
      "/images/projects/zaheen/bento1.webp",
      "/images/projects/zaheen/bento2.webp",
      "/images/projects/zaheen/bento3.webp",
      "/images/projects/zaheen/bento4.webp",
      "/images/projects/zaheen/bento-mid.webp",
      "/images/projects/zaheen/bento6.webp",
      "/images/projects/zaheen/bento7.webp",
      "/images/projects/zaheen/bento8.webp"
    ],
    videoSrc: "/videos/hallway.mp4",
    videoPoster: "/images/projects/zaheen/bento5.webp",

    scopeUnderstanding: "The space blends vibrant palettes with comfort & function.",
    scopeMaterials: "Bold Colors, Contrasting materials",
    scopeDescription: "Complete interior design covering space planning, material selection, custom furniture, lighting, colour palette, and detailed interior finishes.",

    beforeImage: "/images/projects/zaheen/before.webp",
    afterImage: "/images/projects/zaheen/after.webp",

    challengesMainImage: "/images/projects/zaheen/challenges1.webp",
    challengesBottomImage: "/images/projects/zaheen/challenges2.webp",
    challengesRows: [
      { challenge: "Bold colours, contrasting materials", solution: "A controlled palette keeps it cohesive and expressive." },
      { challenge: "Consistent language across spaces", solution: "Repeated materials and detailing build a unified identity." },
      { challenge: "Function meets expressive design", solution: "Custom solutions blend both together seamlessly." },
      { challenge: "Reflecting the client's personality", solution: "Bespoke accents add distinct personal characteristics." },
    ],

    highlightSlides: [
      { index: "01", audience: "Elegant Wall Mouldings.", image: "/images/projects/zaheen/slider1.webp", alt: "Casa Zaheen formal lounge — classic wall mouldings frame a gallery of prints and brass sconces above a gilded damask sofa" },
      { index: "02", audience: "Symmetrical Space Planning.", image: "/images/projects/zaheen/slider2.webp", alt: "Casa Zaheen guest bedroom — bed centred between matching nightstands and lamps against symmetrical backlit wall panels" },
      { index: "03", audience: "Luxury Material Palette.", image: "/images/projects/zaheen/slider3.webp", alt: "Casa Zaheen drawing room — damask upholstery with gilt frames, velvet drapes over sheers and polished marble flooring" },
      { index: "04", audience: "Statement Lighting.", image: "/images/projects/zaheen/slider4.webp", alt: "Casa Zaheen foyer — a tall backlit stone capsule light glows beside textured artwork, an upholstered bench and a slatted door" },
    ],

    imageAlts: {
      card: "Casa Zaheen living room in Jolshiri, Dhaka — gilded damask sofas and armchairs beneath a gallery wall and brass globe pendant",
      hero: "Casa Zaheen interior, Jolshiri, Dhaka — neoclassical damask settee and armchairs beside a glazed partition to the dining area",
      bento: [
        "Casa Zaheen kitchen — cream handleless cabinetry with black trim, a freestanding range cooker and marble-effect worktops",
        "Casa Zaheen dining room — cascading glass chandelier over a six-seat table, a lit crockery cabinet and fluted timber panels",
        "Casa Zaheen utility kitchen — grey stone-effect wall, under-cabinet lighting, a microwave, chest freezer and black fridge",
        "Casa Zaheen hallway — grey upholstered chaise bench beneath a gold-framed textured plaster artwork and a backlit arched niche",
        "Casa Zaheen master bedroom — backlit panelled headboard wall, taupe bedding and a glass-fronted walk-in wardrobe beyond",
        "Casa Zaheen bedroom — white headboard wall with gold chevron inlays, tufted end bench and a study desk with grey swivel chair",
        "Casa Zaheen display wall — backlit fluted shelving in walnut and white beside glass shelves, behind a gilded damask sofa",
        "Casa Zaheen bedroom media wall — floating white TV unit, a vanity with arched mirrors and a cream bouclé armchair",
      ],
      before: "Casa Zaheen bedroom before renovation — bare plastered walls, loose wiring, leaning planks and paint buckets on a dusty floor",
      after: "Casa Zaheen bedroom after renovation — velvet headboard on a walnut bed frame, backlit cream panels and pampas grass décor",
      challengesMain: "Casa Zaheen sitting area — paired gilded damask armchairs before a white-framed glass partition, with globe pendants above",
      challengesBottom: "Casa Zaheen study nook — built-in desk set between white wardrobes and lit walnut shelves, with a grey swivel chair",
    },
  },


  {
    index: "03",
    slug: "eleni",
    name: "Eleni",
    location: "Banani 11",
    category: "Commercial Interiors",
    image: "/images/projects/eleni.webp",
    hero: true,

    year: "2026",
    service: "Commercial Project",
    style: "Traditional",
    heroImage: "/images/projects/eleni/hero.webp",
    heroDescription: "ELENI is a contemporary bridal boutique blending heritage-inspired details with modern elegance, where warm wood, arched displays, and soft neutrals create a luxurious backdrop for the collections.",
    testimonial: {
      quote: "“We wanted ELENI to feel elegant, warm, and rooted in the richness of our heritage while still feeling contemporary. The design team understood that vision beautifully and created a space where our collections feel elevated and every client feels welcomed.”",
      author: "Najmus Shakib Sunny",
      role: "Owner, ELENI"
    },

    overview: "ELENI is a contemporary fashion retail interior designed to place the collection at the centre of the customer experience. A restrained material palette, clean display systems, considered lighting, and carefully organised circulation create an elegant environment that strengthens merchandise visibility while maintaining a distinctive and refined brand presence.",
    bentoImages: [
      "/images/projects/eleni/bento1.webp",
      "/images/projects/eleni/bento2.webp",
      "/images/projects/eleni/bento3.webp",
      "/images/projects/eleni/bento4.webp",
      "/images/projects/eleni/bento-mid.webp",
      "/images/projects/eleni/bento6.webp",
      "/images/projects/eleni/bento7.webp",
      "/images/projects/eleni/bento8.webp"
    ],
    videoSrc: "/videos/hallway.mp4",
    videoPoster: "/images/projects/eleni/bento5.webp",

    scopeUnderstanding: "The space blends elegant displays, comfortable seating, and smooth circulation for bridal shopping.",
    scopeMaterials: "Rich wood, carved detailing, textured finishes, and soft neutral fabrics.",
    scopeDescription: "Complete boutique interior design covering space planning, display systems, custom furniture, material detailing, lighting, and brand integration.",

    // planningItems: [], // Left undefined intentionally until client provides data

    beforeImage: "/images/projects/eleni/before.webp",
    afterImage: "/images/projects/eleni/after.webp",

    challengesMainImage: "/images/projects/eleni/challenges1.webp",
    challengesBottomImage: "/images/projects/eleni/challenges2.webp",
    challengesRows: [
      { challenge: "Limited Natural Light", solution: "Introduced layered lighting and light reflective materials." },
      { challenge: "Compact Layout", solution: "Optimized space planning with multifunctional furniture." },
      { challenge: "Storage Requirements", solution: "Integrated smart storage throughout the apartment." },
      { challenge: "Warm & Modern Look", solution: "Used natural textures and a soft, neutral palette." },
    ],

    highlightSlides: [
      { index: "01", audience: "Heritage-Inspired Patterns.", image: "/images/projects/eleni/slider1.webp", alt: "Eleni heritage-inspired patterns — carved lattice screens framing a lit garment alcove, with cream poufs and potted plants" },
      { index: "02", audience: "Arched Display Niches.", image: "/images/projects/eleni/slider2.webp", alt: "Eleni arched display niches — walnut-framed alcoves of white garments and a slatted wooden counter beneath a brass chandelier" },
      { index: "03", audience: "Statement Lighting.", image: "/images/projects/eleni/slider3.webp", alt: "Eleni statement lighting — wrought-metal candle chandelier over lounge chairs, reflected in a carved-frame mirror" },
      { index: "04", audience: "Rich Wood Detailing.", image: "/images/projects/eleni/slider4.webp", alt: "Eleni rich wood detailing — symmetrical walnut wardrobes with carved fretwork plinths and a coffered timber ceiling" },
    ],

    imageAlts: {
      card: "Eleni bridal boutique in Banani, Dhaka — arched walnut garment bays, carved lattice panels, chandelier and grey armchairs",
      hero: "Eleni boutique interior design, Banani 11 — backlit shirt shelving, counter stools and garment rails on marble floors",
      bento: [
        "Eleni beauty section checkout — marble-front counter with POS screens, pampas grass vase and lit skincare shelves",
        "Eleni folded-garment wall — arched open shelving of stacked clothes above an upholstered bench and round cream poufs",
        "Eleni saree section — wooden shelves of folded sarees, fabrics draped on wall pegs and cream poufs under a vaulted ceiling",
        "Eleni skincare display — bronze-framed 'Skin Care' shelving beside backlit arched niches and stone-clad cabinets",
        "Eleni boutique aisle — symmetrical arched wardrobes of hanging garments, coffered timber ceiling and a lounge rug",
        "Eleni beauty hall from the till — three arched glass cabinets, side shelving and a stone plinth under a starburst chandelier",
        "Eleni 'Beauty Mall' corner — white panelled checkout desk, backlit arched product niches and open cosmetics shelving",
        "Eleni clothing department — timber-and-brass garment rails, a central display plinth and a glazed shopfront beyond",
      ],
      before: "Eleni before renovation — bare plastered shell with rough arched wall niches, exposed ceiling framing and a workbench",
      after: "Eleni after renovation — bridal lounge with plum sofa, armchair and white dresses in arched walnut bays under a chandelier",
      challengesMain: "Eleni retail interior — two crystal chandeliers, coffered wood ceiling, arched garment bays and armchairs on a cream rug",
      challengesBottom: "Eleni shirt display — arched oak shelving of folded shirts behind a white marble cash counter with a rust-toned front",
    },
  },

  {
    index: "04",
    slug: "green-hub-co-working-space",
    name: "Green Hub Co-Working Space",
    location: "North Dhanmondi, Dhaka",
    category: "Commercial Interiors",
    image: "/images/projects/green-hub.webp",
    hero: true,

    year: "2023",
    service: "Commercial Project",
    style: "Modern",
    heroImage: "/images/projects/green-hub/hero.webp",
    heroDescription: "Green Hub is a startup-focused co-working space designed for creativity, collaboration, and productivity—blending greenery, warm materials, and thoughtful work zones into a professional yet welcoming environment.",
    testimonial: {
      quote: "“The design captured exactly what we envisioned for Greenhub - a workspace that feels fresh, welcoming, and productive. Every detail was thoughtfully designed to create an environment where people enjoy coming to work.”",
      author: "Zarif F. Rahman",
      role: "Owner, Greenhub Workspace"
    },

    overview: "Greenhub Workspace is a contemporary co-working environment designed to foster productivity, collaboration, and community. The interior combines functional workspaces with warm, inviting elements to create a professional yet comfortable atmosphere.",
    bentoImages: [
      "/images/projects/green-hub/bento1.webp", "/images/projects/green-hub/bento2.webp",
      "/images/projects/green-hub/bento3.webp", "/images/projects/green-hub/bento4.webp",
      "/images/projects/green-hub/bento-mid.webp", "/images/projects/green-hub/bento6.webp",
      "/images/projects/green-hub/bento7.webp", "/images/projects/green-hub/bento8.webp"
    ],
    videoSrc: "/videos/green-hub.mp4",
    videoPoster: "/images/projects/green-hub/bento5.webp",

    scopeUnderstanding: "The space balances focus, collaboration, and interaction in a flexible, welcoming environment.",
    scopeMaterials: "Natural textures, warm tones",
    scopeDescription: "Complete interior design covering space planning, furniture design, material selection, lighting, branding elements, and interior detailing.",

    beforeImage: "/images/projects/green-hub/before.webp",
    afterImage: "/images/projects/green-hub/after.webp",

    challengesMainImage: "/images/projects/green-hub/challenges1.webp",
    challengesBottomImage: "/images/projects/green-hub/challenges2.webp",
    challengesRows: [
      { challenge: "Different work needs, limited space", solution: "Efficient planning created functional zones with circulation." },
      { challenge: "Focused work versus collaborative activities", solution: "Open workstations and semi-private zones added flexibility." },
      { challenge: "Establishing a distinct visual identity", solution: "Consistent colours and custom details created cohesion." },
      { challenge: "Professional space that still feels warm", solution: "Natural textures and greenery enhanced the experience." },
    ],

    highlightSlides: [
      { index: "01", audience: "Ambient Lighting.", image: "/images/projects/green-hub/slider1.webp", alt: "Green Hub ambient lighting — suspended linear lights and downlights over a long shared desk, with amber-walled offices beyond" },
      { index: "02", audience: "Biophilic Design.", image: "/images/projects/green-hub/slider2.webp", alt: "Green Hub biophilic design — trailing plants and globe lights over a green locker wall, with potted trees on the desks" },
      { index: "03", audience: "Brand Integration.", image: "/images/projects/green-hub/slider3.webp", alt: "Green Hub brand integration — logo panel on timber slats, sunrise mural and orange accent walls framing the workstations" },
      { index: "04", audience: "Flexible Workspaces.", image: "/images/projects/green-hub/slider4.webp", alt: "Green Hub flexible workspaces — open desks, movable cube seats and lockers sharing one bright co-working floor" },
    ],

    imageAlts: {
      card: "Green Hub Co-Working Space, North Dhanmondi, Dhaka — oak bench desks, green-seated mesh chairs and an orange feature wall",
      hero: "Green Hub co-working interior in North Dhanmondi — open-plan desks, green carpet tiles, sunrise mural and colourful poufs",
      bento: [
        "Green Hub breakout corner — sunrise landscape mural, green, yellow and coral cube seats and a planted slatted screen",
        "Green Hub open workspace — oak desks with laptops, grey mesh chairs and glass-walled offices in terracotta and green",
        "Green Hub hot-desking zone — rows of oak desks under black linear pendants, with yellow and blue meeting rooms behind glass",
        "Green Hub workstation cluster — black-framed oak desks, teal-seated chairs, a potted tree and a lime-green room behind",
        "Green Hub co-working floor — shared desks under linear pendants, a sunrise mural and hanging greenery towards reception",
        "Green Hub reception — fluted front desk with under-glow lighting before a slatted wall of potted trailing plants",
        "Green Hub team desks — teal-and-grey mesh chairs at a shared oak table, white pedestals and glazed green and coral offices",
        "Green Hub workspace by the mural — laptops on oak desks facing colourful cube seats, with timber slat panelling beyond",
      ],
      before: "Green Hub before renovation — stripped concrete floor plate with exposed services, gypsum board stacks and paint buckets",
      after: "Green Hub after renovation — finished open-plan office with oak bench desks, teal chairs, slatted wall and glass offices",
      challengesMain: "Green Hub locker wall — stepped dark green lockers with potted plants under 'You get what you work for' lettering",
      challengesBottom: "Green Hub office interior design — four-person oak workstation on chequered green-and-grey carpet beside a locker wall",
    },
  },


  // {
  //   index: "05",
  //   slug: "rakeen-residence",
  //   name: "Rakeen's Residence",
  //   location: "Jolshiri Residential Area",
  //   category: "Residential Design",
  //   image: "/images/projects/rakeen.webp",

  //   year: "2025",
  //   service: "Residential Design",
  //   style: "Contemporary Minimal",
  //   heroImage: "/images/projects/rakeen/hero.webp",
  //   heroDescription: "Rakeen's Residence is a serene sanctuary that embraces minimalism without sacrificing warmth. Clean lines, soft textures, and a neutral palette create a calming retreat from the city.",
  //   testimonial: {
  //     quote: "“They transformed our house into a true home. The attention to detail and understanding of our lifestyle was impeccable.”",
  //     author: "Rakeen's Family",
  //     role: "Homeowners"
  //   },

  //   overview: "Rakeen's Residence focuses on serene minimalism, utilizing a restrained palette and natural textures to create a calming atmosphere. Every element is purposefully placed to enhance spatial flow and daily comfort.",
  //   bentoImages: [
  //     "/images/projects/rakeen/bento1.webp", "/images/projects/rakeen/bento2.webp",
  //     "/images/projects/rakeen/bento3.webp", "/images/projects/rakeen/bento4.webp",
  //     "/images/projects/rakeen/bento-mid.webp", "/images/projects/rakeen/bento6.webp",
  //     "/images/projects/rakeen/bento7.webp", "/images/projects/rakeen/bento8.webp"
  //   ],
  //   videoSrc: "/videos/rakeen.mp4",
  //   videoPoster: "/images/projects/rakeen/bento5.webp",

  //   scopeUnderstanding: "Tranquility, simplicity, and functional elegance.",
  //   scopeMaterials: "Soft linens, light woods, and matte finishes.",
  //   scopeDescription: "Full residential interior design focusing on minimalist aesthetics, custom joinery, and ambient lighting.",

  //   beforeImage: "/images/projects/rakeen/before.webp",
  //   afterImage: "/images/projects/rakeen/after.webp",

  //   challengesMainImage: "/images/projects/rakeen/challenges1.webp",
  //   challengesBottomImage: "/images/projects/rakeen/challenges2.webp",
  //   challengesRows: [
  //     { challenge: "Maintaining Warmth in Minimalism", solution: "Layered textures and warm wood accents." },
  //     { challenge: "Concealed Storage", solution: "Seamless built-in cabinetry throughout." },
  //     { challenge: "Flow Between Spaces", solution: "Consistent flooring and sightlines." },
  //     { challenge: "Child-Friendly Durability", solution: "Stain-resistant fabrics and rounded edges." },
  //   ],

  //   highlightSlides: [
  //     { index: "01", audience: "Minimalist Living.", image: "/images/projects/rakeen/slider1.webp" },
  //     { index: "02", audience: "Hidden Storage.", image: "/images/projects/rakeen/slider2.webp" },
  //     { index: "03", audience: "Soft Textures.", image: "/images/projects/rakeen/slider3.webp" },
  //     { index: "04", audience: "Ambient Lighting.", image: "/images/projects/rakeen/slider4.webp" },
  //   ]
  // },

  // {
  //   index: "06",
  //   slug: "rooftop-pool-area",
  //   name: "Rooftop & Pool Area",
  //   location: "Jolshiri Residential Area",
  //   category: "Residential Design",
  //   image: "/images/projects/pool.webp",

  //   year: "2024",
  //   service: "Landscape & Outdoor Design",
  //   style: "Resort Luxury",
  //   heroImage: "/images/projects/pool/hero.webp",
  //   heroDescription: "An exclusive rooftop oasis designed for relaxation and entertainment. The seamless integration of water features, lush landscaping, and comfortable lounging areas creates a private resort experience.",
  //   testimonial: {
  //     quote: "“Our rooftop is now the favorite spot in the house. It feels like a five-star resort right above the city.”",
  //     author: "The Rahman Family",
  //     role: "Homeowners"
  //   },

  //   overview: "This rooftop transformation turns an unused space into a luxurious outdoor retreat. Featuring a custom pool, ambient lighting, and weather-resistant furnishings, it offers a perfect blend of leisure and aesthetic appeal.",
  //   bentoImages: [
  //     "/images/projects/pool/bento1.webp", "/images/projects/pool/bento2.webp",
  //     "/images/projects/pool/bento3.webp", "/images/projects/pool/bento4.webp",
  //     "/images/projects/pool/bento-mid.webp", "/images/projects/pool/bento6.webp",
  //     "/images/projects/pool/bento7.webp", "/images/projects/pool/bento8.webp"
  //   ],
  //   videoSrc: "/videos/pool.mp4",
  //   videoPoster: "/images/projects/pool/bento5.webp",

  //   scopeUnderstanding: "Leisure, entertainment, and weather resilience.",
  //   scopeMaterials: "Natural stone, teak wood, and water-resistant textiles.",
  //   scopeDescription: "Outdoor landscape design, pool detailing, custom pergolas, and outdoor lighting planning.",

  //   beforeImage: "/images/projects/pool/before.webp",
  //   afterImage: "/images/projects/pool/after.webp",

  //   challengesMainImage: "/images/projects/pool/challenges1.webp",
  //   challengesBottomImage: "/images/projects/pool/challenges2.webp",
  //   challengesRows: [
  //     { challenge: "Weight Load Constraints", solution: "Lightweight materials and structural reinforcement." },
  //     { challenge: "Weather Exposure", solution: "UV-resistant finishes and durable outdoor fabrics." },
  //     { challenge: "Privacy from Neighbors", solution: "Strategic planting and louvered screens." },
  //     { challenge: "Waterproofing", solution: "Multi-layer waterproofing systems for the pool deck." },
  //   ],

  //   highlightSlides: [
  //     { index: "01", audience: "Infinity Edge Pool.", image: "/images/projects/pool/slider1.webp" },
  //     { index: "02", audience: "Lounge Decking.", image: "/images/projects/pool/slider2.webp" },
  //     { index: "03", audience: "Ambient Night Lighting.", image: "/images/projects/pool/slider3.webp" },
  //     { index: "04", audience: "Lush Greenery.", image: "/images/projects/pool/slider4.webp" },
  //   ]
  // },

  {
    index: "07",
    slug: "pti",
    name: "PTI Skyline",
    location: "Kalshi, Mirpur, Dhaka",
    category: "Architectural Design",
    image: "/images/projects/pti.webp",
    hero: true,

    year: "2025",
    service: "Architectural Design",
    style: "Mixed-Use Building",
    heroImage: "/images/projects/pti/hero.webp",
    heroDescription: "PTI Skyline is a proposed mixed-use building in Kalshi, Mirpur. The design places commercial space at street level and homes above, with projecting balconies and planted terraces shaping the residential floors.",
    testimonial: {
      quote: "PTI Skyline explores the transition from the activity of the street to the privacy of home. The building expresses that shift as it rises, from a glazed commercial frontage to the layered balconies and planted terraces above.",
      author: "PTI Skyline",
      role: "Mixed-Use Building"
    },

    overview: "PTI Skyline is organised as a glazed commercial base with a residential tower above. Vertical bays give the base a clear street frontage, while projecting balcony slabs set a horizontal rhythm across the upper floors. The contrast makes the two uses legible within one building.",
    bentoImages: [
      "/images/projects/pti/bento1.webp", "/images/projects/pti/bento2.webp",
      "/images/projects/pti/bento3.webp", "/images/projects/pti/bento4.webp",
      "/images/projects/pti/bento-mid.webp", "/images/projects/pti/bento6.webp",
      "/images/projects/pti/bento7.webp", "/images/projects/pti/bento8.webp"
    ],
    videoSrc: "/videos/pti.mp4",
    videoPoster: "/images/projects/pti/bento5.webp",

    scopeUnderstanding: "The plan brings commercial activity to the street and places the homes above it. Commercial and residential circulation are organised separately to distinguish public access from everyday residential movement.",
    scopeMaterials: "Light-toned façade planes contrast with recessed glazing and darker balcony rails. Planters sit within the balcony composition, while the dusk renders show how lighting picks out the depth of the façade and the terraces above.",
    scopeDescription: "Architectural design for the mixed-use programme, including spatial planning, façade development, material selection, landscape integration and lighting design.",

    afterImage: "/images/projects/pti/after.webp",

    challengesMainImage: "/images/projects/pti/challenges1.webp",
    challengesBottomImage: "/images/projects/pti/challenges2.webp",
    challengesRows: [
      { challenge: "Accommodating two uses", solution: "Separate commercial and residential circulation clearly." },
      { challenge: "Defining the street frontage", solution: "Create distinct commercial floors through tall glazed bays." },
      { challenge: "Articulating the residential elevation", solution: "Repeat balconies and recessed openings for facade rhythm." },
      { challenge: "Integrating outdoor space", solution: "Integrate balcony planting and roof frames for terraces." },
    ],

    highlightSlides: [
      { index: "01", audience: "Contemporary Forms.", image: "/images/projects/pti/slider1.webp", alt: "PTI Skyline contemporary tower at night — clean modern massing among palms and neighbouring blocks" },
      { index: "02", audience: "Green Balconies.", image: "/images/projects/pti/slider2.webp", alt: "PTI Skyline green balconies — planted terraces stacked along the illuminated street façade" },
      { index: "03", audience: "Layered Façade.", image: "/images/projects/pti/slider3.webp", alt: "PTI Skyline layered façade — black-framed glazing set against projecting residential balconies" },
      { index: "04", audience: "Mixed-Use Planning.", image: "/images/projects/pti/slider4.webp", alt: "PTI Skyline mixed-use tower in Kalshi, Mirpur, Dhaka — commercial base and residential floors in one building" },
    ],

    imageAlts: {
      card: "PTI Skyline mixed-use tower in Kalshi, Mirpur, Dhaka — night aerial of the lit rooftop pool and stacked green balconies",
      hero: "PTI Skyline mixed-use building in Kalshi, Mirpur, Dhaka — dusk aerial view of the rooftop pool and planted terraces",
      bento: [
        "PTI Skyline tower by day — full façade with projecting balconies, planters and a glazed commercial base",
        "PTI Skyline at night — low-angle view of cantilevered balconies with hanging greenery",
        "PTI Skyline front elevation in Kalshi, Mirpur — residential tower above a glazed commercial podium",
        "PTI Skyline aerial night view — lit rooftop pool, terrace gardens and the street below",
        "PTI Skyline rooftop amenities at night — swimming pool, open-air garden court and terrace lounge",
        "PTI Skyline night elevation — illuminated commercial floors beneath balconied residential levels",
        "PTI Skyline corner view by day — staggered balconies, planters and the rooftop frame",
        "PTI Skyline street-level entrance at night — lit lobby, glazed commercial bays and landscaped frontage",
      ],
      after: "PTI Skyline final design — glazed commercial base, planted terraces and main entrance at street level",
      challengesMain: "PTI Skyline residential tower — balcony rhythm, planters and rooftop frame against a clear sky",
      challengesBottom: "PTI Skyline façade detail — black-framed glazing on the commercial floors beneath planted balconies",
    },
  },

  {
    index: "08",
    slug: "blue-horizon",
    name: "Blue Horizon",
    location: "Jolshiri Abashan",
    category: "Residential Interiors",
    image: "/images/projects/blue-horizon.webp",

    year: "2025",
    service: "Residential Design",
    style: "Neo-Classical",
    heroImage: "/images/projects/blue-horizon/hero.webp",
    heroDescription: "A neo-classical duplex residence where timeless architectural detailing meets the warmth and richness of natural wood.",
    testimonial: {
      quote: "“Blue Horizon beautifully brings together timeless neo-classical elegance and the natural warmth of wood. Every space feels thoughtfully designed, with a harmonious balance of aesthetics, comfort, and functionality.”",
      author: "Mr. Sheikh Mahmudul Hasan",
      role: "Deputy Director, Centre for Bay of Bengal Studies",
    },

    overview: "Blue Horizon is a neo-classical duplex shaped by understated elegance, natural warmth, and everyday comfort. Rich wood finishes, classical mouldings, and an earthy palette create a cohesive interior language across both levels.",
    bentoImages: [
      "/images/projects/blue-horizon/bento1.webp", "/images/projects/blue-horizon/bento2.webp",
      "/images/projects/blue-horizon/bento3.webp", "/images/projects/blue-horizon/bento4.webp",
      "/images/projects/blue-horizon/bento-mid.webp", "/images/projects/blue-horizon/bento6.webp",
      "/images/projects/blue-horizon/bento7.webp", "/images/projects/blue-horizon/bento8.webp"
    ],
    videoSrc: "/videos/blue-horizon.mp4",
    videoPoster: "/images/projects/blue-horizon/bento5.webp",

    scopeUnderstanding: "Clear zoning separates shared family spaces from private areas.",
    scopeMaterials: "Natural wood, warm neutrals, marble textures, and refined mouldings.",
    scopeDescription: "Complete interior design, space planning, material detailing, and lighting design for the duplex.",

    beforeImage: "/images/projects/blue-horizon/before.webp",
    afterImage: "/images/projects/blue-horizon/after.webp",

    challengesMainImage: "/images/projects/blue-horizon/challenges1.webp",
    challengesBottomImage: "/images/projects/blue-horizon/challenges2.webp",
    challengesIntro: "Four key design considerations shaped the character and functionality of the duplex.",
    challengesRows: [
      { challenge: "Neo-Classical Warmth", solution: "Balanced wood, mouldings, and warm neutrals." },
      { challenge: "Two-Level Cohesion", solution: "Unified finishes and detailing across both levels." },
      { challenge: "Everyday Functionality", solution: "Planned practical spaces for everyday family life." },
      { challenge: "Personalised Detailing", solution: "Tailored finishes to reflect the client's preferences." },
    ],
    enquiryText: "Let's bring your vision to life with thoughtful design.",

    highlightLabel: "Design Highlights",
    highlightSlides: [
      { index: "01", audience: "Rich Wooden Expressions", image: "/images/projects/blue-horizon/slider1.webp", alt: "Blue Horizon master bedroom — grey panelled wall, brass drop pendants, wood-topped nightstand and a curved armchair" },
      { index: "02", audience: "Neo-Classical Detailing", image: "/images/projects/blue-horizon/slider2.webp", alt: "Blue Horizon bespoke display joinery — dress uniforms, ceremonial swords and fluted walnut cabinets beside a glass vitrine" },
      { index: "03", audience: "Warm, Harmonious Materials", image: "/images/projects/blue-horizon/slider3.webp", alt: "Blue Horizon kitchen in a harmonious palette — sage green and white cabinetry, marble-veined splashback and a timber door" },
      { index: "04", audience: "Timeless Two-Level Cohesion", image: "/images/projects/blue-horizon/slider4.webp", alt: "Blue Horizon study nook — L-shaped wood desk, gaming chair and shelving beside a glass screen overlooking the stairwell" },
    ],

    imageAlts: {
      card: "Blue Horizon duplex in Jolshiri — serene master bedroom with low platform bed, panelled wall and linen drapes",
      hero: "Blue Horizon residence in Jolshiri, Dhaka — bedroom with fluted wall panels, teal-and-gold artwork and sheer curtains",
      bento: [
        "Blue Horizon bedroom — upholstered bed, knitted pouf and textured rug framed by fluted panels and a ceiling fan",
        "Blue Horizon dining area — round wooden table with carved shield-back chairs beside sheer curtains and a potted palm",
        "Blue Horizon bedroom media wall — floating console, wall-mounted TV and a glass-fronted timber bookcase",
        "Blue Horizon study corner — wood-and-white desk, open shelving, black task lamp and a white swivel chair",
        "Blue Horizon master suite — cream platform bed, black linear wall lights and an accent armchair by tall windows",
        "Blue Horizon compact bedroom — tufted grey headboard, full-height walnut wardrobe and a slim pendant by the window",
        "Blue Horizon custom wardrobe — floor-to-ceiling wood-veneer cabinetry with a lit display niche and marble floor",
        "Blue Horizon living room — TV wall flanked by geometric display shelves, opening onto a dining nook with oval-back chairs",
      ],
      video: "Blue Horizon kitchen — breakfast bar with fluted timber base, tan leather stools and built-in ovens",
      before: "Blue Horizon before renovation — bare concrete room with exposed wiring, metal stud framing and city-view windows",
      after: "Blue Horizon in Jolshiri after renovation — white wardrobe with slim bar handles, walnut doors and sheer-draped windows",
      challengesMain: "Blue Horizon open-plan space — glass-and-walnut screen, fluted breakfast bar and a brass sputnik chandelier",
      challengesBottom: "Blue Horizon lounge — grey sectional sofa against neo-classical wall mouldings, gold-veined art and glass sconces",
    },
  },
];