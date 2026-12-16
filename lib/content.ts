export const forestImage =
  "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=2200&q=85";
export const ruralImage =
  "https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=1000&q=80";
export const services = [
  {
    title: "Forestry pest management",
    short: "Protect the next rotation.",
    icon: "trees",
    text: "Targeted management for plantation forests, regenerating vegetation and the land around them.",
    detail:
      "A proposed forestry service shaped around the estate, its access requirements and the pressure from possums, deer, wild goats and wild pigs. Discuss targeted trapping and shooting, sensitive vegetation, contractor movements and appropriate follow-up.",
    items: [
      "Plantation and vegetation protection",
      "Coordination with forest managers",
      "Targeted one-off or scheduled operations",
    ],
  },
  {
    title: "Council & public land services",
    short: "Public spaces. Carefully managed.",
    icon: "map",
    text: "Considered programmes for parks, reserves, recreation areas and publicly managed land.",
    detail:
      "Proposed day and night programmes begin with planning alongside the land manager. Public access, suitable operating windows, notifications and site-specific safety arrangements need to be agreed before work starts.",
    items: [
      "Parks, reserves and recreation areas",
      "Public safety and land-manager coordination",
      "Scheduled day and night programmes",
    ],
  },
  {
    title: "Farms & rural properties",
    short: "Practical help, beyond the fenceline.",
    icon: "fence",
    text: "Property-specific rabbit, possum, pig, goat and deer management for rural landowners.",
    detail:
      "Whether the issue is around paddocks, bush margins or a larger rural block, a property discussion helps identify a practical response. One-off control and ongoing programmes are concept service options, subject to assessment and confirmation.",
    items: [
      "Rabbit and possum management",
      "Wild pig, goat and deer management",
      "One-off visits or ongoing programmes",
    ],
  },
  {
    title: "Thermal & night operations",
    short: "A clearer picture after dark.",
    icon: "scan",
    text: "Thermal-assisted observation and professional field operations, day and night.",
    detail:
      "Thermal equipment detects differences in heat, helping operators locate animals that can be difficult to see in darkness or cover. Heat alone does not identify a target: identification, permission, safe conditions and a suitable backdrop remain essential.",
    items: [
      "Thermal-assisted detection",
      "Planned day and night operations",
      "Site-specific safety and target identification",
    ],
  },
  {
    title: "Pest management programmes",
    short: "A plan, not just a visit.",
    icon: "calendar",
    text: "From an initial assessment to scheduled control, monitoring and practical next steps.",
    detail:
      "A proposed programme brings the work into one agreed plan: assess the property, understand the target species, schedule suitable operations, review monitoring information and recommend follow-up. The final scope and reporting frequency would be agreed with each land manager.",
    items: [
      "Property assessment and planning",
      "Scheduled operations and monitoring",
      "Follow-up recommendations and periodic reporting",
    ],
  },
  {
    title: "Compliance support & reporting",
    short: "A useful record of the work.",
    icon: "report",
    text: "Proposed documentation support for environmental programmes and land-management records.",
    detail:
      "Proposed service — subject to confirmation. Documented operations may help a landowner maintain evidence for regional council requirements or environmental management programmes. Records do not guarantee compliance, and kill counts alone do not establish compliance. Confirm the applicable requirements with the relevant council or adviser.",
    items: [
      "Dates, locations and target species",
      "Control results, photos and monitoring",
      "Periodic reports with clear evidence status",
    ],
  },
];
export const species = [
  {
    name: "Rabbits",
    latin: "Oryctolagus cuniculus",
    file: "European rabbit J1.jpg",
    author: "Jamain",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    text: "Discuss rabbit activity across pasture, banks and rural properties. A site assessment helps identify pressure points and suitable targeted control.",
  },
  {
    name: "Possums",
    latin: "Trichosurus vulpecula",
    file: "Common brushtail possum (Trichosurus vulpecula) with joey Triabunna.jpg",
    author: "Charles J. Sharp",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    text: "Targeted possum management can form part of a wider plan for vegetation, forest margins and managed land. Methods and follow-up would be agreed for the site.",
  },
  {
    name: "Wild goats",
    latin: "Capra hircus",
    file: "Hoapili Trail - feral goat.jpg",
    author: "Rick McCharles",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
    text: "Discuss browsing pressure in forestry, scrub and regenerating areas. Terrain, safe access and surrounding land use shape a suitable response.",
  },
  {
    name: "Wild pigs",
    latin: "Sus scrofa",
    file: "Wild boar (Sus scrofa).jpg",
    author: "Bramans",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    text: "A property-specific approach to pig activity, rooting and land disturbance. Permissions, boundaries and safe operating conditions need to be considered first.",
  },
  {
    name: "Deer",
    latin: "Cervidae",
    file: "Red deer rut.jpg",
    author: "NoNameIsLeft",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    text: "Discuss deer activity and browsing pressure in plantations and rural landscapes. Professional control and authorised recreational hunting are separate activities with separate records.",
  },
];
export const serviceOptions = [
  "One-off pest control",
  "Ongoing pest management",
  "Forestry contract",
  "Council services",
  "Managed hunting enquiry",
  "Compliance reporting",
  "General enquiry",
];
export function speciesImage(file: string) {
  return `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=640`;
}
