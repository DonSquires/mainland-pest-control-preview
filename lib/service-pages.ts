export type ServicePage = {
  slug: string;
  title: string;
  category: string;
  description: string;
  intro: string;
  image: string;
  imageAlt: string;
  sections: { title: string; text: string }[];
  checklist: string[];
  questions: { question: string; answer: string }[];
  related: string[];
};

export const servicePages: ServicePage[] = [
  {
    slug: "trapping-and-monitoring",
    title: "Trapping & monitoring",
    category: "CONTROL METHODS",
    description:
      "Targeted pest trapping and monitoring across New Zealand. Property-specific programmes, scheduled inspections and follow-up for farms, forests and reserves.",
    intro:
      "Understand the activity. Put a practical programme around it. Mainland plans trapping and monitoring around the species, property and what you want to protect.",
    image: "/images/trapping-monitoring-primary.webp",
    imageAlt: "Cage trap in a forestry and farmland environment",
    sections: [
      {
        title: "A programme shaped by your property",
        text: "A useful trapping programme starts with the problem, not just the equipment. Discuss the pest activity you are seeing, the areas affected and the constraints around access, livestock, pets and native wildlife. Field observations and cameras can help inform the scope and suitable control methods.",
      },
      {
        title: "Inspections, records and follow-up",
        text: "Trap programmes can include scheduled checks, resets and recorded visits. Camera observations can help identify activity and inform follow-up. Equipment, connectivity, inspection arrangements and response expectations are agreed for each property; camera alerts do not mean an instant response is guaranteed.",
      },
      {
        title: "Part of a longer-term plan",
        text: "Trapping can sit alongside other suitable methods in an initial control programme or ongoing maintenance. Monitoring helps inform the next review, but a camera sighting or recorded control count alone does not establish a population estimate or a verified reduction.",
      },
    ],
    checklist: [
      "Location and approximate property size",
      "Species seen or signs of pest activity",
      "Existing traps, cameras or previous control work",
      "Access, pets, livestock and non-target wildlife",
    ],
    questions: [
      {
        question: "Can you maintain an existing trapping programme?",
        answer:
          "Contact Mainland with the existing layout, equipment and inspection arrangements. Continued servicing or changes can be scoped following a review of the site and programme.",
      },
      {
        question: "Do you offer ongoing monitoring?",
        answer:
          "Monitoring and planned follow-up can form part of an agreed programme. Frequency, equipment and reporting depend on the property and objectives.",
      },
    ],
    related: [
      "ongoing-pest-management",
      "forestry-pest-control",
      "conservation-pest-control",
    ],
  },
  {
    slug: "ground-shooting",
    title: "Ground-based pest control",
    category: "CONTROL METHODS",
    description:
      "Professional ground-based shooting and thermal-assisted pest control in New Zealand, scoped around target species, terrain, permissions and landowner needs.",
    intro:
      "Targeted ground-based shooting, with day, night and thermal-assisted capability where suitable for the species and environment.",
    image: "/images/woodland-ground-operations.webp",
    imageAlt: "Field operator with equipment in woodland",
    sections: [
      {
        title: "Targeted work, clearly defined",
        text: "Ground operations are planned around the pest problem and the landowner’s objectives. Forestry, rural and specialist environments each bring different access, terrain and coordination requirements. Mainland discusses the site before agreeing appropriate work.",
      },
      {
        title: "Day, night and thermal-assisted capability",
        text: "Thermal imaging can support detection in low-light conditions. Technology supports the operator; it does not replace judgement, positive identification or safe operating conditions. Operating windows and equipment are agreed for the property rather than assumed to be suitable everywhere.",
      },
      {
        title: "Professional control is not recreational access",
        text: "Contracted pest-control work and managed recreational hunting are separate activities. Scope, permissions and records should reflect that distinction. Where ongoing pressure remains, ground work can be considered within a broader programme of monitoring and follow-up.",
      },
    ],
    checklist: [
      "Target species and observed activity",
      "Property boundaries and authorised access",
      "Neighbouring land use and public access",
      "Operational objectives and preferred timeframes",
    ],
    questions: [
      {
        question: "Is shooting suitable for every property?",
        answer:
          "No. Suitability depends on the site, permissions, surrounding activity and operating conditions. Urban or public-access sites may require other methods.",
      },
      {
        question: "Can ground control be part of an ongoing contract?",
        answer:
          "Yes, subject to an agreed scope. Mainland can discuss targeted ground work alongside monitoring and other suitable control methods.",
      },
    ],
    related: [
      "forestry-pest-control",
      "farm-pest-control",
      "managed-hunting-and-permits",
    ],
  },
  {
    slug: "helicopter-supported-operations",
    title: "Helicopter-supported operations",
    category: "SPECIALIST CAPABILITY",
    description:
      "Helicopter-supported pest-management operations for remote and challenging New Zealand terrain. Discuss access, objectives, permissions and project requirements.",
    intro:
      "Specialist support for difficult-access country, remote blocks and projects where terrain shapes the operational plan.",
    image: "/images/helicopter-supported-flight.webp",
    imageAlt:
      "Helicopter over rugged terrain with identifying markings obscured",
    sections: [
      {
        title: "Start with the terrain and objective",
        text: "Some properties require a different approach to access and coordination. Mainland undertakes helicopter-supported operations where the terrain, access or operational requirements call for specialist support. Suitability is assessed for the specific project.",
      },
      {
        title: "A coordinated part of the programme",
        text: "Helicopter support can form part of a targeted pest-management programme alongside suitable ground-based work. Discuss the location, target species, land-manager requirements and access constraints so the requirements can be assessed before a scope is agreed.",
      },
      {
        title: "Clear capability boundaries",
        text: "Helicopter support and poisoning programmes are distinct capabilities. This service does not advertise aerial poisoning, guarantee aircraft availability or claim Mainland owns the aircraft pictured. Project requirements, applicable permissions and safety arrangements need to be agreed before work proceeds.",
      },
    ],
    checklist: [
      "Location, terrain and access constraints",
      "Project objectives and target species",
      "Landowner or land-manager authorisation",
      "Indicative timing and coordination requirements",
    ],
    questions: [
      {
        question: "Can you discuss remote or offshore-island work?",
        answer:
          "Yes. Mainland welcomes enquiries across New Zealand, including offshore islands. Access, logistics, environmental requirements and the project scope determine feasibility and availability.",
      },
      {
        question: "Does this include aerial poisoning?",
        answer:
          "No. Helicopter-supported operations and poisoning are separate capabilities; aerial poisoning is not advertised.",
      },
    ],
    related: [
      "forestry-pest-control",
      "conservation-pest-control",
      "ground-shooting",
    ],
  },
  {
    slug: "forestry-pest-control",
    title: "Forestry pest control",
    category: "LAND & ENVIRONMENTS",
    description:
      "New Zealand forestry pest management for plantations and regeneration. Targeted control, monitoring and ongoing programmes tailored to forest-manager objectives.",
    intro:
      "Practical pest management for plantations, forest margins and regeneration, planned around the land and the people managing it.",
    image: "/images/plantation-forestry.webp",
    imageAlt: "Plantation forestry landscape",
    sections: [
      {
        title: "Protect what you are growing",
        text: "Browsing, bark stripping and ground disturbance can create different priorities across a forest estate. Mainland discusses goat, deer, pig and possum activity in the context of the site, vegetation and forest-manager objectives. Observed activity informs the work; it is not treated as a verified population estimate.",
      },
      {
        title: "Coordinate with forest operations",
        text: "Access permissions, forest activity, operating windows and reporting expectations need to be clear. Suitable methods may include trapping, ground-based shooting, professional hunting dogs or helicopter support. Methods are selected for the job, not automatically combined.",
      },
      {
        title: "From initial control to continuing management",
        text: "A programme can address the immediate problem and define follow-up monitoring or recurring control work. Agree what will be recorded, how activity will be reviewed and when the scope should be revisited as conditions change.",
      },
    ],
    checklist: [
      "Forest location and areas of concern",
      "Target species and observed vegetation damage",
      "Access rules and operational constraints",
      "Existing control work and reporting requirements",
    ],
    questions: [
      {
        question: "Can you work with forest managers on recurring programmes?",
        answer:
          "Mainland can discuss one-off work or ongoing management, with access, coordination, methods and records agreed for the site.",
      },
      {
        question: "Can managed hunting replace professional control?",
        answer:
          "They are separate activities. Any landowner-authorised recreational access needs its own conditions and records; hunter returns are not automatically professional control evidence.",
      },
    ],
    related: [
      "ground-shooting",
      "trapping-and-monitoring",
      "ongoing-pest-management",
    ],
  },
  {
    slug: "farm-pest-control",
    title: "Farm & rural pest control",
    category: "LAND & ENVIRONMENTS",
    description:
      "Property-specific mammalian pest control for New Zealand farms and rural land. Discuss rabbits, possums, wild pigs, goats and deer, with one-off or ongoing work.",
    intro:
      "Practical support for pest activity affecting pasture, vegetation and rural properties, scoped around your land and livestock.",
    image: "/images/rural-pasture.webp",
    imageAlt: "Rural pasture bordered by scrub and hills",
    sections: [
      {
        title: "Start with the pressure on your land",
        text: "Tell Mainland what you are seeing and what you want to protect. Rabbit activity, possum presence, pig disturbance and browsing by goats or deer call for property-specific assessment rather than a standard treatment package.",
      },
      {
        title: "Plan around a working property",
        text: "Livestock, neighbours, access and everyday farm activity shape suitable methods and operating windows. Options can include trapping, ground control, professional hunting dogs, thermal imaging and appropriately authorised poisoning programmes where suitable. Not every method is appropriate for every site.",
      },
      {
        title: "One-off work or a continuing programme",
        text: "Discuss the immediate problem alongside ongoing inspection, monitoring and control needs. If pest damage has left remediation work to consider, include it in the enquiry so the required scope and whether Mainland can undertake it can be confirmed. Replanting, repairs or restoration are not assumed to be included.",
      },
    ],
    checklist: [
      "Property location and approximate area",
      "Species or signs of activity",
      "Livestock, pets and neighbouring land use",
      "Immediate priorities and follow-up needs",
    ],
    questions: [
      {
        question: "Do you provide nationwide rural services?",
        answer:
          "Mainland welcomes enquiries throughout New Zealand and offshore islands. Availability, access, logistics and the agreed project scope determine the work that can be offered.",
      },
      {
        question: "Do you treat general insect problems?",
        answer:
          "Mainland specialises in mammalian pest management, not general insect extermination.",
      },
    ],
    related: [
      "trapping-and-monitoring",
      "ground-shooting",
      "ongoing-pest-management",
    ],
  },
  {
    slug: "conservation-pest-control",
    title: "Conservation, parks & reserves",
    category: "LAND & ENVIRONMENTS",
    description:
      "Site-specific mammalian pest management for conservation land, parks and reserves in New Zealand. Monitoring and control with attention to access and native wildlife.",
    intro:
      "Pest-management planning for land where native vegetation, wildlife and shared access need careful consideration.",
    image: "/images/native-ferns.webp",
    imageAlt: "Native fern fronds in sunlight",
    sections: [
      {
        title: "Define the protection objective",
        text: "Conservation-focused work starts with the land manager’s objectives and the pest pressure affecting the site. Mainland can discuss targeted mammalian pest management for parks, reserves, regenerating areas and other sensitive environments. Listing this service does not imply a DOC or council contract.",
      },
      {
        title: "Consider the wider environment",
        text: "Site planning needs to consider native and other non-target animals, public access, neighbouring properties and applicable permissions. Methods and operating windows are agreed for each site. Protected native wildlife shown on this website illustrates what makes New Zealand unique; it is not a control target.",
      },
      {
        title: "Review activity and follow-up",
        text: "Monitoring, recorded visits and agreed reporting can support ongoing decisions. Recorded control counts do not by themselves demonstrate ecological recovery, population reduction or regulatory compliance. Discuss any remediation objectives separately so responsibilities and the proposed work can be confirmed.",
      },
    ],
    checklist: [
      "Land-manager objectives and site boundaries",
      "Known pest activity and monitoring history",
      "Sensitive areas, wildlife and public access",
      "Permissions, notifications and reporting needs",
    ],
    questions: [
      {
        question: "Does your service include government permits?",
        answer:
          "Required permissions depend on the land and activity. An enquiry or service listing is not a permit, approval or claim of government endorsement.",
      },
      {
        question: "Can you discuss an island project?",
        answer:
          "Yes. Offshore-island enquiries are welcome, subject to access, logistics, permissions and an agreed scope. No eradication outcome is guaranteed.",
      },
    ],
    related: [
      "trapping-and-monitoring",
      "helicopter-supported-operations",
      "ongoing-pest-management",
    ],
  },
  {
    slug: "urban-pest-management",
    title: "Urban mammalian pest management",
    category: "LAND & ENVIRONMENTS",
    description:
      "Targeted mammalian pest management for New Zealand homes, businesses and urban properties. Site-specific options with attention to people, pets and neighbours.",
    intro:
      "A considered approach close to home, with methods selected around the species, property and surrounding activity.",
    image: "/images/coastal-outlook.webp",
    imageAlt:
      "New Zealand coastal landscape, illustrative rather than an urban client site",
    sections: [
      {
        title: "Identify the problem first",
        text: "Describe the animal activity or signs you have noticed, where they occur and how they affect the property. Mainland’s specialist focus is mammalian pest management. This is not a general insect-extermination service.",
      },
      {
        title: "A site-appropriate response",
        text: "Urban work needs to account for residents, pets, neighbouring properties and public access. Suitable options may include trapping or appropriately authorised poisoning programmes following an assessment. Rural methods are not automatically suitable around homes or businesses.",
      },
      {
        title: "Agree the next steps",
        text: "Contact Mainland to discuss the location, access and likely requirements. Inspection arrangements, follow-up visits and any monitoring are scoped for the property. Availability and timing are confirmed directly; the website does not promise emergency or round-the-clock attendance.",
      },
    ],
    checklist: [
      "Town or city and property type",
      "Animal sightings or other signs",
      "Pets, children and shared-access areas",
      "Previous control work and access arrangements",
    ],
    questions: [
      {
        question: "Do you handle insects such as ants or wasps?",
        answer:
          "No general insect-extermination service is advertised. Mainland’s focus is mammalian pest management.",
      },
      {
        question: "Can I book a visit on this website?",
        answer:
          "Use the enquiry form, call or email Mainland to discuss your property. Submitting an enquiry does not book a visit; there is no online booking or payment facility on this website.",
      },
    ],
    related: [
      "trapping-and-monitoring",
      "ongoing-pest-management",
      "farm-pest-control",
    ],
  },
  {
    slug: "managed-hunting-and-permits",
    title: "Managed hunting & permit enquiries",
    category: "ACCESS & ACCOUNTABILITY",
    description:
      "Discuss landowner-authorised hunting access, permit requirements and managed-hunting pathways with Mainland Pest Control. No online permit issuing or booking.",
    intro:
      "Clear permission, agreed expectations and separate records. Start a conversation about managed hunting on participating properties.",
    image: "/images/alpine-valley-panorama.webp",
    imageAlt: "Alpine valley landscape, not an advertised hunting property",
    sections: [
      {
        title: "For landowners and land managers",
        text: "Participating landowners may authorise managed hunting on their properties. Discuss the access objectives, boundaries, proposed conditions and relationship to any professional pest-control programme. A service enquiry does not authorise access to any land.",
      },
      {
        title: "For hunters",
        text: "Contact Mainland to discuss authorised access, permit requirements and the appropriate booking pathway. No properties, dates or permits are offered for purchase here. A Mainland enquiry does not replace any required landowner permission, DOC permit or other applicable approval.",
      },
      {
        title: "Keep the records distinct",
        text: "Recreational hunter returns and professional control records serve different purposes and should remain separate. Existing RAMS capabilities include permits, area bookings and hunter returns, but this website is not connected to RAMS and does not issue permits, take payments or confirm bookings.",
      },
    ],
    checklist: [
      "Whether you are a landowner or hunter",
      "The property or area you want to discuss",
      "Access objectives and proposed timing",
      "Known permissions or permit requirements",
    ],
    questions: [
      {
        question: "Can I buy a hunting permit here?",
        answer:
          "No. This website does not issue permits, accept payment or confirm hunting access. Contact Mainland to discuss the appropriate pathway; availability and authorisation must be confirmed separately.",
      },
      {
        question: "Are you issuing DOC hunting permits?",
        answer:
          "No DOC permit-issuing authority is claimed. Any required DOC permissions must be obtained through the appropriate official process.",
      },
    ],
    related: [
      "forestry-pest-control",
      "ground-shooting",
      "ongoing-pest-management",
    ],
  },
  {
    slug: "ongoing-pest-management",
    title: "Initial control & ongoing management",
    category: "PROGRAMMES & FOLLOW-UP",
    description:
      "New Zealand pest-management programmes from initial assessment and targeted control to ongoing monitoring, follow-up and discussion of remediation requirements.",
    intro:
      "Address the immediate pressure. Plan the follow-up. Build a property-specific programme around clear objectives and recorded work.",
    image: "/images/forest-road-pines.webp",
    imageAlt: "Road through plantation forest",
    sections: [
      {
        title: "Establish the starting point",
        text: "Discuss the property, observed activity, previous control work and the outcomes you want to work towards. A site-specific assessment helps shape the target species, appropriate methods, access requirements and initial scope. No fixed treatment or reduction outcome is assumed before assessment.",
      },
      {
        title: "Move from initial control to maintenance",
        text: "Ongoing programmes can include planned inspections, trap servicing, monitoring and targeted follow-up. Review points help decide whether the scope needs to change. Methods and visit schedules are agreed for the site rather than presented as a one-size-fits-all package.",
      },
      {
        title: "Useful records, without overstated results",
        text: "Agree the operational dates, work undertaken, target species, recorded results and supporting evidence needed for the programme. Control counts are not by themselves population-reduction or compliance evidence. The report shown on the homepage is fictional, not a customer result.",
      },
      {
        title: "Discuss remediation as a separate scope",
        text: "If pest activity has left damage or a need for remedial work, raise this at the outset. Mainland can discuss the requirements and confirm what work it can offer. Habitat restoration, replanting, building repairs and specialist remediation are not represented as confirmed services or automatically included in a pest-control contract.",
      },
    ],
    checklist: [
      "Immediate pest activity and long-term priorities",
      "Previous work and available monitoring records",
      "Required visit, reporting and review arrangements",
      "Any damage or remediation requirements to assess",
    ],
    questions: [
      {
        question: "Can you discuss both initial and ongoing control?",
        answer:
          "Yes. Mainland can discuss an initial programme, follow-up monitoring and ongoing control tailored to the property and agreed objectives.",
      },
      {
        question: "Is remediation automatically included?",
        answer:
          "No. Explain the damage and the work required so suitability, availability and a separate scope can be confirmed before anything is promised.",
      },
    ],
    related: [
      "trapping-and-monitoring",
      "forestry-pest-control",
      "farm-pest-control",
    ],
  },
];

export const getServicePage = (slug: string) =>
  servicePages.find((service) => service.slug === slug);
