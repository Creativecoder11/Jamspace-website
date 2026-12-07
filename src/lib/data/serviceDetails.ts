import type { ServiceDetailContent } from "@/lib/types";

/** Contact page link that opens the enquiry form for a service. */
const enquiryHref = (service: string) =>
  `/contact?enquiry=design&service=${service}#start-your-project`;


export const serviceDetails = {
  "interior-design": {
    name: "Interior Design",
    meta: {
      title: "Interior Design Services",
      description:
        "Residential and commercial interior design in Dhaka — space planning, materials, lighting and furniture, designed around how you live, work and use a space.",
    },
    hero: {
      titleLines: ["Interior", "Design."],
      intro:
        "We design homes and commercial spaces around everyday routines, the way teams work and how customers use a space.",
      cta: { label: "Discuss Your Project", href: enquiryHref("interiors") },
      // Alternates residential and commercial work.
      stripImages: [
        "/images/services/interior-design/carousel/Mask group-1.webp",
        "/images/services/interior-design/carousel/Mask group-2.webp",
        "/images/services/interior-design/carousel/Mask group-3.webp",
        "/images/services/interior-design/carousel/Mask group-4.webp",
        "/images/services/interior-design/carousel/Mask group-5.webp",
        "/images/services/interior-design/carousel/Mask group-6.webp",
        "/images/services/interior-design/carousel/Mask group-7.webp",
        "/images/services/interior-design/carousel/Mask group-8.webp",
        "/images/services/interior-design/carousel/Mask group-9.webp",
        "/images/services/interior-design/carousel/Mask group.webp",
      ],
      stripImageAlts: [
        "Taqwaa Residence interior design — curved modular sofa, chaise and slatted timber divider beneath a cove-lit ceiling",
        "Residential lounge interior design — ring chandelier over beige sofas, bouclé armchairs and a round timber coffee table",
        "Blue Horizon bedroom interior design — upholstered bed, white slatted wall panels, abstract art and a white pouf",
        "Vibrant café lounge interior design — colourful ceiling discs, fluted bar counter with stools and an arched orange bookcase",
        "Taqwaa Residence dining room — marble table, grey upholstered chairs and a crystal chandelier, with the kitchen beyond",
        "Residential interior design in Dhaka — living room with globe chandelier, cream and tan sofas and timber bookshelves",
        "Office interior design — twin workstations and mesh chairs beneath Focus Hustle Grow wall lettering and timber slats",
        "Family lounge interior — bouclé armchair, beige sofa and round timber table framed by bronze and sheer curtains",
        "Co-working interior design — long timber desks with laptops, green-seat mesh chairs and linear pendants by slatted screens",
        "Casa Zaheen bedroom interior design — chevron headboard wall with brass inlays, tufted bench and twin pendant lights",
      ],
      about:
        "Jam Space designs residential and commercial interiors, from individual rooms to full homes, workplaces and retail spaces. We plan layouts, finishes and details around how people use the space and what the project needs to achieve.",
    },
    included: {
      intro:
        "Your scope can include layouts, lighting, finishes, furniture and visualisation, depending on what your project needs.",
      cta: { label: "Start a Project", href: enquiryHref("interiors") },
      items: [
        { title: "Space Planning", image: "/images/services/interior-design/included/Mask group.webp", alt: "Space planning for interior design — dimensioned apartment floor plan peeling back to a furnished 3D three-bedroom layout" },
        { title: "Interior Concepts", image: "/images/services/interior-design/included/Mask group-1.webp", alt: "Interior design concept for open-plan living and dining — fireplace, oak shelving and floor-to-ceiling garden views" },
        { title: "Furniture & Joinery", image: "/images/services/interior-design/included/Mask group-2.webp", alt: "Furniture and joinery design — exploded view of a bespoke desk with black stone top, drawer runners and brass legs" },
        { title: "Lighting Design", image: "/images/services/interior-design/included/Mask group-3.webp", alt: "Interior lighting design — warm cove-lit ceiling, recessed spotlights and a drum pendant over a curved-sofa living room" },
        { title: "Materials & Finishes", image: "/images/services/interior-design/included/Mask group-4.webp", alt: "Materials and finishes for interior design — fan of fluted timber, green marble and stone-effect panels with brass inlays" },
        { title: "3D Visualisation", image: "/images/services/interior-design/included/Mask group-5.webp", alt: "3D visualisation of a living room interior — overhead view of cream and tan sofas around layered timber and stone tables" },
        
      ],
    },
    approach: {
      intro:
        "We start with how the space will be used, develop a design direction and refine it with your feedback.",
      cta: { label: "Discuss Your Project", href: enquiryHref("interiors") },
      projectsLink: { label: "See Our Projects", href: "/projects" },
      image: "/images/services/interior-design/our approach.webp",
      imageAlt: "Bedroom interior design at night — upholstered bed, armchair and slim pendants, with city lights through sheer curtains",
      steps: [
        {
          title: "Understand",
          description: "We listen to your goals and how the space needs to work.",
        },
        {
          title: "Create",
          description: "We develop layouts, concepts and material directions for your brief.",
        },
        {
          title: "Refine",
          description: "We review the design with you and prepare the agreed deliverables.",
        },
      ],
    },
    relatedProjects: {
      intro:
        "See how we’ve approached the needs of a home, a retail space and a workplace.",
      cta: { label: "View All Projects", href: "/projects" },
      cardLabel: "View Project",
      projects: [
        {
          slug: "taqwaa-residence",
          name: "Taqwaa Residence",
          location: "Jolshiri Abashan, Narayanganj",
          category: "Residential Interiors",
        },
        {
          slug: "eleni",
          name: "Eleni",
          location: "Banani, Dhaka",
          category: "Commercial Interiors",
        },
        {
          slug: "green-hub-co-working-space",
          name: "Greenhub Workspace",
          location: "Dhanmondi, Dhaka",
          category: "Commercial Interiors",
        },
      ],
    },
    whyChoose: {
      intro:
        "We make design decisions with you, from how the space should work to which details are worth investing in.",
      cta: { label: "View All Services", href: "/services" },
      reasons: [
        {
          title: "Designed Around Use",
          description:
            "We plan for daily routines at home and the practical needs of teams and customers.",
        },
        {
          title: "Clear Design Guidance",
          description:
            "We explain the options and trade-offs so you can make informed decisions.",
        },
        {
          title: "Coordinated Details",
          description:
            "We develop layouts, lighting, finishes and built-in elements together.",
        },
        {
          title: "Practical Planning",
          description:
            "We consider materials, budget and how the design can be carried out.",
        },
      ],
    },
    audience: {
      label: "Ideal For",
      // Two residential, two commercial.
      slides: [
        { audience: "New Homeowners", image: "/images/services/interior-design/scroll-image/design highlights image.webp", alt: "Interior design for new homeowners in Dhaka — bedroom with padded headboard wall, abstract art and a floating TV unit" },
        { audience: "Homeowners Renovating", image: "/images/services/interior-design/scroll-image/design highlights image-2.webp", alt: "Home renovation interior design — marble dining table, tan chairs and a fluted bar with hanging glass rack beside the lounge" },
        { audience: "Workplace Teams", image: "/images/services/interior-design/scroll-image/design highlights image-1.webp", alt: "Workplace interior design for teams — desk rows with green-seat chairs, an illustrated city mural and hanging planters" },
        { audience: "Retail & Hospitality Businesses", image: "/images/services/interior-design/scroll-image/design highlights image-3.webp", alt: "Hospitality interior design for a restaurant — paper lantern pendants, flared ribbed columns, gold ceiling and red arches" },
      ],
    },
    faq: {
      intro:
        "Find out what we design, what your engagement can include and how to get started.",
      items: [
        {
          question: "What kinds of interiors do you design?",
          answer:
            "We design homes, offices, shops and hospitality spaces. The scope can range from one room to a complete interior.",
        },
        {
          question: "How do I get started?",
          answer:
            "Start with a complimentary project discussion. We’ll learn about your space and agree on the scope and fee before detailed design begins.",
        },
        {
          question: "Are drawings and 3D visuals included?",
          answer:
            "Your design agreement specifies which drawings, visuals and other deliverables are included. We confirm these with you before detailed design begins.",
        },
        {
          question: "Can Jam Space also carry out the work?",
          answer:
            "Yes. If you commission execution, we prepare a separate proposal and agreement covering the approved scope, specifications, cost and timeline.",
        },
      ],
    },
    closing: {
      titleLines: ["Tell Us What", "You’re Planning."],
      cta: { label: "Discuss Your Project", href: enquiryHref("interiors") },
    },
  },

  "architectural-design": {
    name: "Architectural Design",
    meta: {
      title: "Architectural Design Services",
      description:
        "Architectural design for homes and commercial buildings in Dhaka — concepts, layouts, façades and outdoor spaces shaped by the site and how it will be used.",
    },
    hero: {
      titleLines: ["Architectural", "Design."],
      intro:
        "We design homes and commercial buildings, starting with what the site can accommodate and what the building needs to do.",
      cta: { label: "Discuss Your Project", href: enquiryHref("architecture") },
      // PTI Skyline renders (residential tower + commercial base).
      // TODO: add residential building images (e.g. The Regent, Aranya) once verified.
      stripImages: [
        "/images/services/architectural-design/carousel/Mask group.webp",
        "/images/services/architectural-design/carousel/Mask group-1.webp",
        "/images/services/architectural-design/carousel/Mask group-2.webp",
        "/images/services/architectural-design/carousel/Mask group-3.webp",
        "/images/services/architectural-design/carousel/Mask group-4.webp",
        "/images/services/architectural-design/carousel/Mask group-5.webp",
        "/images/services/architectural-design/carousel/Mask group-6.webp",
        "/images/services/architectural-design/carousel/Mask group-7.webp",
      ],
      stripImageAlts: [
        "Architectural design for a covered terrace — black-framed sliding glazing, built-in sofa, timber deck and a rattan chair",
        "Residential architectural design — white tiled apartment block with stacked planter balconies and a patterned side wall",
        "Architectural design for a mid-rise home — exposed brick panels in a pale concrete frame, black-framed windows and roof deck",
        "PTI Skyline architectural design — night aerial of the rooftop pool, courtyard tree and lit cantilevered balconies",
        "Architectural design of a shaded terrace — lit timber steps under a circular roof opening, with a lounger and glass railing",
        "Residential tower architecture at dusk — low-angle view of timber-lined cantilevered balconies spilling with greenery",
        "PTI Skyline high-rise in Kalshi, Mirpur, Dhaka — slender tower of stacked balconies and planters rising above palms",
        "Rooftop pool architectural design — mosaic-tiled pool with a cascading water feature, raised spa tub and palm planting",
      ],
      about:
        "Jam Space develops building concepts and floor plans for residential, commercial and mixed-use projects. We study the site and brief, then explore the building’s footprint, overall form and how space is allocated across floors before refining the design.",
    },
    included: {
      intro:
        "We can develop floor plans, façades and outdoor layouts. Your agreement specifies which drawings and visuals you’ll receive.",
      cta: { label: "Start a Project", href: enquiryHref("architecture") },
      items: [
        { title: "Site & Brief Review", image: "/images/services/architectural-design/included/Mask group.webp", alt: "Site review for architectural design — cleared sandy plot beside a new road and river, with the city skyline beyond" },
        { title: "Building Concepts", image: "/images/services/architectural-design/included/Mask group-1.webp", alt: "Architectural building concept — slim residential tower with offset planter balconies, a street lamp and a wet road" },
        { title: "Spatial Planning", image: "/images/services/architectural-design/included/Mask group-2.webp", alt: "Spatial planning drawings for architectural design — exploded floor stack, typical floor plan, site plan and section" },
        { title: "Facade & Exterior Design", image: "/images/services/architectural-design/included/Mask group-3.webp", alt: "Façade and exterior design for PTI Skyline — night view of black-framed glazing, planted ledges and the lit entrance" },
        { title: "Rooftop & Outdoor Design", image: "/images/services/architectural-design/included/Mask group-4.webp", alt: "Rooftop and outdoor design — timber deck with a raised tree planter, rattan chairs and a dining set behind glass railings" },
        { title: "Architectural Visualisation", image: "/images/services/architectural-design/included/Mask group-5.webp", alt: "Architectural visualisation of PTI Skyline — full tower lit at dusk under heavy cloud, with cars on the street below" },
      ],
    },
    approach: {
      intro:
        "We compare building concepts, testing how each uses the site and accommodates the spaces the project needs.",
      cta: { label: "Discuss Your Project", href: enquiryHref("architecture") },
      projectsLink: { label: "See Our Projects", href: "/projects" },
      image: "/images/services/architectural-design/our approach.webp",
      imageAlt: "Architectural design approach — PTI Skyline lower floors at night, glazed commercial levels and planted bays among palms",
      steps: [
        {
          title: "Understand",
          description: "We review the site, intended use and your priorities.",
        },
        {
          title: "Create",
          description: "We explore building forms, layouts and exterior treatments.",
        },
        {
          title: "Refine",
          description: "We review the chosen direction and prepare the agreed deliverables.",
        },
      ],
    },
    relatedProjects: {
      intro:
        "Explore PTI Skyline, a proposed mixed-use building with commercial space at street level and homes above.",
      cta: { label: "View All Projects", href: "/projects" },
      cardLabel: "View Project",
      projects: [
        {
          slug: "pti",
          name: "PTI Skyline",
          location: "Kalshi, Mirpur",
          category: "Mixed-Use Architecture",
        },
        // Brochure references — enable once their case studies are published
        // in src/lib/data/projects.ts (cards only show for published slugs).
        // { slug: "the-regent", name: "The Regent", location: "Jolshiri, Dhaka", category: "Residential Architecture" },
        // { slug: "aranya", name: "Aranya", location: "Basail, Tangail", category: "Residential Architecture" },
      ],
    },
    whyChoose: {
      intro:
        "We compare the trade-offs between building options early, including how much space each gives to the project’s main uses.",
      cta: { label: "View All Services", href: "/services" },
      reasons: [
        {
          title: "Site-Led Design",
          description:
            "We consider access, orientation and the building’s relationship to its surroundings.",
        },
        {
          title: "Clear Circulation",
          description:
            "We plan how residents, visitors and teams move through the building.",
        },
        {
          title: "Coherent Exteriors",
          description:
            "We develop façades, openings and materials in relation to the building layout.",
        },
        {
          title: "Practical Decisions",
          description:
            "We consider feasibility and explain trade-offs as we refine the design.",
        },
      ],
    },
    audience: {
      label: "Ideal For",
      slides: [
        { audience: "Homeowners Planning a Build", image: "/images/services/architectural-design/scroll-image/design highlights image.webp", alt: "Architectural design for homeowners planning a build — slender planted apartment building on a walled street at dusk" },
        { audience: "Commercial Property Owners", image: "/images/services/architectural-design/scroll-image/design highlights image-1.webp", alt: "Commercial building design — PTI Skyline glazed shopfronts lit at night, planted bays above and a cyclist on the street" },
        { audience: "Mixed-Use Developers", image: "/images/services/architectural-design/scroll-image/design highlights image-2.webp", alt: "Mixed-use architectural design — PTI Skyline from above at night, rooftop pool and terraces beside a light-trailed road" },
        { audience: "Owners Updating Exteriors", image: "/images/services/architectural-design/scroll-image/design highlights image-3.webp", alt: "Exterior architectural design for building owners — slim tower with dark fin-framed façade, timber balconies and greenery" },
      ],
    },
    faq: {
      intro:
        "What to bring to the first discussion and what to agree on before detailed design begins.",
      items: [
        {
          question: "What kinds of buildings do you design?",
          answer:
            "We develop architectural designs for residential, commercial and mixed-use projects. We also take on façade and outdoor-space assignments where the scope is agreed separately.",
        },
        {
          question: "What should I bring to the first discussion?",
          answer:
            "Share the site location, intended use and any available plot dimensions, survey drawings or existing plans. We’ll discuss what else is needed before design begins.",
        },
        {
          question: "Are technical drawings and approvals included?",
          answer:
            "Your agreement specifies the drawings and technical documentation included, along with any regulatory coordination or professional certification responsibilities. We clarify these before detailed design begins.",
        },
        {
          question: "Can I commission design separately from construction?",
          answer:
            "Yes. You can engage Jam Space for architectural design alone. If execution is offered for your scope, we’ll discuss it under a separate proposal and agreement.",
        },
      ],
    },
    closing: {
      titleLines: ["Tell Us What", "You’re Planning."],
      cta: { label: "Discuss Your Project", href: enquiryHref("architecture") },
    },
  },

  "custom-furniture": {
    name: "Custom Furniture",
    meta: {
      title: "Custom Furniture Services",
      description:
        "Bespoke furniture, cabinetry and built-in storage designed and built for homes and businesses in Dhaka — from a single piece to a fully coordinated set.",
    },
    hero: {
      titleLines: ["Bespoke", "Furniture."],
      intro:
        "We design and build custom furniture and fitted storage for homes and businesses, from a single piece to a coordinated set.",
      cta: { label: "Discuss Your Project", href: enquiryHref("furniture") },
      // Alternates residential and commercial furniture.
      stripImages: [
        "/images/services/custom-furniture/carousel/Mask group.webp",
        "/images/services/custom-furniture/carousel/Mask group-1.webp",
        "/images/services/custom-furniture/carousel/Mask group-2.webp",
        "/images/services/custom-furniture/carousel/Mask group-3.webp",
        "/images/services/custom-furniture/carousel/Mask group-4.webp",
        "/images/services/custom-furniture/carousel/Mask group-5.webp",
        "/images/services/custom-furniture/carousel/Mask group-6.webp",
        "/images/services/custom-furniture/carousel/Mask group-7.webp",
        "/images/services/custom-furniture/carousel/Mask group-8.webp",
        "/images/services/custom-furniture/carousel/Mask group-9.webp",

      ],
      stripImageAlts: [
        "Custom lounge chairs at Taqwaa Residence, Dhaka — cane-sided armchairs on a round rug beside a lit floating timber staircase",
        "Taqwaa Residence living room with bespoke furniture — linen daybed, tub chair, storage coffee table and slatted divider",
        "Custom-made dressing table — white drawer pedestal, dark marble top and brass leg beneath a round gold-framed mirror",
        "Bespoke marble-effect coffee table with open timber shelving — set before a grey sofa and a book-matched marble wall",
        "Custom furniture for a denim showroom lounge — patchwork armchair, organic timber coffee table and a digital display stand",
        "Built-in black fluted wardrobe with lit open shelving — compact study desk, green swivel chair and black pendant lamp",
        "Custom TV wall unit at Taqwaa Residence — backlit timber panels framed by cream and olive cabinets above a low media console",
        "Bedroom joinery with arched wall mouldings — floating timber bedside drawers, wall-hung desk and plum velvet bedding",
        "Bespoke curved sofa in taupe upholstery — round dark coffee table, lit shelving niche and a fluted wall panel with LED strip",
        "Custom sideboard with fluted doors and rounded ends — matt white cabinet, dark top and brass-tipped legs beneath abstract art",
      ],
      about:
        "Jam Space designs and builds freestanding furniture, cabinetry and built-in storage. We consider what each piece needs to do, how it fits the room and how it will be made. Production and installation are separately commissioned, with scope, quotation and timeline agreed before work begins.",
    },
    included: {
      intro:
        "Commission a standalone piece or a coordinated set. We agree on the design deliverables before work begins.",
      cta: { label: "Start a Project", href: enquiryHref("furniture") },
      items: [
        { title: "Bespoke Freestanding Furniture", image: "/images/services/custom-furniture/included/Mask group.webp", alt: "Bespoke freestanding furniture in a Dhaka living room — cream modular sofa, tan leather sofa and layered marble coffee tables" },
        { title: "Wardrobes & Fitted Storage", image: "/images/services/custom-furniture/included/Mask group-1.webp", alt: "Fitted dressing unit with built-in storage — sage-green floating vanity, arched mirror and glass-fronted tall cabinet" },
        { title: "Kitchen Cabinetry", image: "/images/services/custom-furniture/included/Mask group-2.webp", alt: "Custom kitchen cabinetry at Taqwaa Residence — matt black units, marble-top island with stools and black cone pendants" },
        { title: "Shelving & Display Units", image: "/images/services/custom-furniture/included/Mask group-3.webp", alt: "Built-in display unit at Blue Horizon — lit niches with framed uniforms above walnut cabinets and glass-fronted shelving" },
        { title: "Materials & Hardware", image: "/images/services/custom-furniture/included/Mask group-4.webp", alt: "Furniture materials and hardware samples — fanned grooved panels in walnut, charcoal, stone and green marble on a pivot" },
        { title: "Furniture Drawings & Detailing", image: "/images/services/custom-furniture/included/Mask group-5.webp", alt: "Exploded detailing drawing of a custom coffee table — marble-effect panels, timber dividers, brass-framed glass, fittings" },
      ],
    },
    approach: {
      intro:
        "We establish what the furniture must do, develop options and agree on the details before any production begins.",
      cta: { label: "Discuss Your Project", href: enquiryHref("furniture") },
      projectsLink: { label: "See Our Projects", href: "/projects" },
      image: "/images/services/custom-furniture/our approach.webp",
      imageAlt: "Overhead view of a living room with custom-made furniture — cream modular sofa, tan leather sofa, layered coffee tables",
      steps: [
        {
          title: "Understand",
          description: "We review the room dimensions, storage needs and intended use.",
        },
        {
          title: "Create",
          description:
            "We develop layouts and compare freestanding and fitted options where relevant.",
        },
        {
          title: "Refine",
          description:
            "We confirm dimensions, finishes and hardware, then prepare the agreed drawings.",
        },
      ],
    },
    relatedProjects: {
      intro:
        "See how custom furniture can solve different needs, from relocatable storage to cabinetry and product displays.",
      cta: { label: "View All Projects", href: "/projects" },
      cardLabel: "View Project",
      // The section stays hidden until at least one card has a published case study.
      projects: [
        // Brochure suggestions — confirm details, publish the case studies in
        // src/lib/data/projects.ts, then uncomment with the matching slugs.
        // { slug: "nafiur-residence", name: "Nafiur Residence", location: "Bashundhara", category: "Modular Furniture" },
        // { slug: "springville-kitchen", name: "Springville Kitchen", location: "Niketon, Gulshan", category: "Kitchen Cabinetry" },
        // { slug: "fotile-experience-center", name: "FOTILE Experience Center", location: "Uttara, Dhaka", category: "Product Displays" },
      ],
    },
    whyChoose: {
      intro:
        "We work through the decisions that determine what you can store, how much floor space you keep and whether a piece can move with you.",
      cta: { label: "View All Services", href: "/services" },
      reasons: [
        {
          title: "Fitted or Freestanding",
          description:
            "We compare built-ins and movable pieces based on the room and how you expect to use it.",
        },
        {
          title: "Storage That Fits",
          description:
            "We plan compartments around what you need to store, display or reach regularly.",
        },
        {
          title: "Coordinated Pieces",
          description:
            "We plan furniture alongside the room layout so doors, drawers and walkways have the space they need.",
        },
        {
          title: "Defined Production Scope",
          description:
            "If commissioned, production and installation are quoted against the approved design and specifications.",
        },
      ],
    },
    audience: {
      label: "Ideal For",
      // Two residential, two commercial.
      slides: [
        { audience: "Homeowners Planning Built-Ins", image: "/images/services/custom-furniture/scroll-image/design highlights image.webp", alt: "Homeowner's living room with built-in wall panelling — stone-effect slabs and olive inlays behind a cream sectional sofa" },
        { audience: "Renters Who Need Movable Furniture", image: "/images/services/custom-furniture/scroll-image/design highlights image-1.webp", alt: "Freestanding timber shelving that can move with renters — chain-hung live-edge shelves with folded denim and fabrics" },
        { audience: "Workplaces Planning Storage", image: "/images/services/custom-furniture/scroll-image/design highlights image-2.webp", alt: "Bespoke garment storage at Eleni bridal boutique — arched timber wardrobes, tufted sofa and round ottoman under a chandelier" },
        { audience: "Retailers Planning Displays", image: "/images/services/custom-furniture/scroll-image/design highlights image-3.webp", alt: "Custom product display units in the FOTILE kitchen showroom — oak-clad towers with built-in ovens and a slatted island" },
      ],
    },
    faq: {
      intro: "Find out what you can commission and what to share before we start.",
      items: [
        {
          question: "Can I commission a single piece?",
          answer:
            "Yes. You can commission an individual piece or a set of furniture. Furniture design can also form part of a larger interiors project.",
        },
        {
          question: "What should I share at the first discussion?",
          answer:
            "Share what you need the piece to do, where it will sit and any photos or approximate dimensions you have. We’ll confirm what measurements are needed.",
        },
        {
          question: "Can you design furniture for a rental property?",
          answer:
            "Yes. We can explore freestanding or demountable options where the brief calls for furniture that can move to another space.",
        },
        {
          question: "Can Jam Space make and install the furniture?",
          answer:
            "Yes. We build and install the approved furniture where separately commissioned. Production and installation have their own agreed scope, quotation and timeline.",
        },
      ],
    },
    closing: {
      titleLines: ["Tell Us What", "You’re Planning."],
      cta: { label: "Discuss Your Project", href: enquiryHref("furniture") },
    },
  },

  "consultancy-visualisation": {
    name: "Consultancy & Visualisation",
    meta: {
      title: "Consultancy & Visualisation Services",
      description:
        "Expert design advice, space planning and 2D and 3D visualisation in Dhaka. Compare layouts and see how your space will look before you commit.",
    },
    hero: {
      titleLines: ["Consultancy &", "Visualisation."],
      intro:
        "Get professional advice on a design decision, compare layouts or see how a proposal could look before committing.",
      cta: { label: "Discuss Your Project", href: enquiryHref("consultancy-visualisation") },
      // Consultation, then commercial / residential / commercial renders.
      stripImages: [
        "/images/services/consultancy/carousel/Mask group.webp",
        "/images/services/consultancy/carousel/Mask group-1.webp",
        "/images/services/consultancy/carousel/Mask group-2.webp",
        "/images/services/consultancy/carousel/Mask group-3.webp",
        "/images/services/consultancy/carousel/Mask group-4.webp",
        "/images/services/consultancy/carousel/Mask group-5.webp",
        "/images/services/consultancy/carousel/Mask group-6.webp",
        "/images/services/consultancy/carousel/Mask group-7.webp",
        "/images/services/consultancy/carousel/Mask group-8.webp",
        "/images/services/consultancy/carousel/Mask group-9.webp",
      ],
      stripImageAlts: [
        "Casa Zaheen bedroom visualisation — chevron wall panels with brass inlay, tufted bench, grey bedding and a swivel desk chair",
        "3D visualisation of the Taqwaa Residence living room — curved cream sofa, daybed and slatted timber bar divider",
        "Interior design visualisation of a formal lounge — beige sofas and round armchairs beneath a ring chandelier and gold drapes",
        "Blue Horizon bedroom concept visualised in 3D — white slatted panels, abstract art above the bed and a soft leather pouf",
        "Commercial lounge concept rendered in 3D — orange arched bookshelf, pink accents, colourful ceiling discs and bar stools",
        "Dining room visualisation for Taqwaa Residence — long marble table, grey upholstered chairs and a crystal chandelier",
        "Living room design consultation render — globe chandelier, built-in walnut shelving, cream sectional and tan leather sofa",
        "Kitchen layout visualisation — timber breakfast peninsula with marble top and two stools, black pendant and oven column",
        "Sitting room 3D render — gold and sheer drapes, curved bouclé armchair, beige sofa and round walnut coffee table",
        "Green Hub Co-Working Space visualisation — long oak desks, teal mesh task chairs and linear pendants by an orange wall",
      ],
      about:
        "Jam Space helps homeowners and businesses assess design options before committing to a direction. Commission advice, space planning or visualisation for a specific brief. We agree whether you need a written summary, 2D drawings, 3D visuals or a combination.",
    },
    included: {
      intro:
        "Choose the support you need, from an initial consultation to drawings and visuals for a defined brief.",
      cta: { label: "Start a Project", href: enquiryHref("consultancy-visualisation") },
      items: [
        { title: "Design Consultation", image: "/images/services/consultancy/included/Mask group.webp", alt: "Jam Space design consultation in Dhaka — hands reviewing a printed floor plan beside an interior design brochure" },
        { title: "Concept Development", image: "/images/services/consultancy/included/Mask group-1.webp", alt: "Concept development at the design desk — CAD floor plans on screen, tablet sketch mark-ups and a residential façade render" },
        { title: "Space Planning", image: "/images/services/consultancy/included/Mask group-2.webp", alt: "Space planning diagram of an apartment — colour-coded bedroom, living, dining, kitchen and veranda zones in a 3D floor plan" },
        { title: "Material & Finish Guidance", image: "/images/services/consultancy/included/Mask group-3.webp", alt: "2D design drawing of a residential typical floor — two mirrored apartment layouts around a central lift and stair core" },
        { title: "2D Design Drawings", image: "/images/services/consultancy/included/Mask group-4.webp", alt: "Material and finish guidance samples — fanned grooved swatches in walnut, dark oak, grey stone and green marble finishes" },
        { title: "3D Visualisation", image: "/images/services/consultancy/included/Mask group-5.webp", alt: "3D visualisation of a kitchen appliance showroom — oak display towers with built-in ovens, black cooktops and hoods" },
      ],
    },
    approach: {
      intro:
        "We identify the decision you need to make, review what you already have and agree what will help.",
      cta: { label: "Discuss Your Project", href: enquiryHref("consultancy-visualisation") },
      projectsLink: { label: "See Our Projects", href: "/projects" },
      image: "/images/services/consultancy/our approach.webp",
      imageAlt: "Office interior consultancy concept — low timber stage, yellow brand panels and arch, black task chairs and potted plants",
      steps: [
        {
          title: "Understand",
          description: "We review your plans, priorities and the decisions you’re weighing.",
        },
        {
          title: "Create",
          description: "We develop the agreed advice, layout options or visuals.",
        },
        {
          title: "Refine",
          description: "We review the output with you and clarify your next steps.",
        },
      ],
    },
    relatedProjects: {
      intro: "Explore selected Jam Space projects and the ideas that shaped their design.",
      cta: { label: "View All Projects", href: "/projects" },
      cardLabel: "View Project",
      // Published case studies with renders; name, location and category come
      // from each case study.
      projects: [
        { slug: "casa-zaheen" },
        { slug: "green-hub-co-working-space" },
        { slug: "pti" },
      ],
    },
    whyChoose: {
      intro:
        "A focused brief can help you test whether a layout works or see how a material choice changes the space.",
      cta: { label: "View All Services", href: "/services" },
      reasons: [
        {
          title: "Focused Advice",
          description:
            "Bring a specific decision, such as whether to replan a room or keep its existing layout.",
        },
        {
          title: "Comparable Layouts",
          description:
            "Use 2D plans to compare how different arrangements handle space, storage and movement.",
        },
        {
          title: "Visual Decisions",
          description:
            "Use agreed 3D views to assess proportions, finishes and lighting together.",
        },
        {
          title: "Defined Deliverables",
          description: "We agree on the outputs and review scope before work starts.",
        },
      ],
    },
    audience: {
      label: "Ideal For",
      // Two residential, two commercial.
      slides: [
        { audience: "Homeowners Weighing Layouts", image: "/images/services/consultancy/scroll-image/design highlights image.webp", alt: "Bedroom layout option for homeowners — tall channel-tufted headboard, floating lit bedside tables and a built-in desk" },
        { audience: "Businesses Planning a Space", image: "/images/services/consultancy/scroll-image/design highlights image-1.webp", alt: "Open-plan office planned for a business at Green Hub — oak bench desks, teal chairs and green-grey checked carpet" },
        { audience: "Owners Reviewing a Concept", image: "/images/services/consultancy/scroll-image/design highlights image-2.webp", alt: "Living room concept for owners to review — book-matched marble wall, grey sofa, marble coffee table and linen daybed" },
        { audience: "Teams Needing 3D Visuals", image: "/images/services/consultancy/scroll-image/design highlights image-3.webp", alt: "3D visual of Eleni bridal boutique — carved timber arches, garment rails, chandeliers and grey armchairs on a patterned rug" },
      ],
    },
    faq: {
      intro: "Find out how to book advice or commission drawings and visuals.",
      items: [
        {
          question: "What does a Jam Session include?",
          answer:
            "Jam Session costs BDT 3,000 for a 60-minute professional consultation. It includes personalised guidance and a brief written action summary. Custom layouts and drawings are excluded.",
        },
        {
          question: "Can I commission drawings or visuals separately?",
          answer:
            "Yes. We can scope 2D drawings or 3D visualisation separately. Share your brief and any available plans or references so we can confirm the deliverables and fee.",
        },
        {
          question: "What should I share before we start?",
          answer:
            "Share your goals, available dimensions or plans, relevant photos and the decisions you need to make. We’ll tell you if the work needs more information.",
        },
        {
          question: "How do I choose between consultancy and a full design engagement?",
          answer:
            "Choose consultancy for focused advice or a defined output. If you need a coordinated design developed across the whole project, discuss a full design engagement with us.",
        },
      ],
    },
    closing: {
      titleLines: ["Let’s Review", "Your Options."],
      cta: { label: "Discuss Your Project", href: enquiryHref("consultancy-visualisation") },
      // TODO: add the dedicated Jam Session scheduler URL, then uncomment.
      // secondaryCta: { label: "Book a Jam Session", href: "https://…" },
    },
  },
} satisfies Record<string, ServiceDetailContent>;

export type ServiceDetailSlug = keyof typeof serviceDetails;
