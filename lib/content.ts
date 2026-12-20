export const forestImage = "/images/forest-road-pines.webp";
export const ruralImage = "/images/rural-pasture.webp";
export const services = [
  {
    title: "Forestry and plantations",
    short: "Protect the next rotation.",
    icon: "trees",
    text: "Specialist mammalian pest management for plantation forests, regenerating vegetation and surrounding land.",
    detail:
      "Targeted pest management for forestry and plantations, tailored to species, terrain and operational objectives. Mainland has the experience and equipment for ground-based shooting, trapping, professional hunting dogs and helicopter-supported operations where suited to the job. Methods, access, permissions and coordination with forest managers are agreed for each site. Helicopter support does not imply aerial poisoning.",
    items: [
      "Plantation and vegetation protection",
      "Coordination with forest managers",
      "Specialist targeted pest management",
    ],
  },
  {
    title: "Farms and rural properties",
    short: "Practical help, beyond the fenceline.",
    icon: "fence",
    text: "Property-specific mammalian pest control for farmland, rural blocks and bush margins.",
    detail:
      "An approach tailored to the pest activity, property and landowner’s objectives. Trapping, ground-based shooting, professional hunting dogs, thermal imaging and poisoning programmes are available methods, selected according to site suitability. Day and night operations are planned around livestock, neighbours, access and safe operating conditions. Any poisoning programme requires an agreed scope and applicable permissions.",
    items: [
      "Rabbit, possum, wild pig, goat and deer management",
      "Methods suited to the property and target species",
      "One-off or ongoing pest-management programmes",
    ],
  },
  {
    title: "Councils, parks and reserves",
    short: "Public spaces. Carefully managed.",
    icon: "map",
    text: "Mammalian pest-management programmes suited to parks, reserves and publicly managed land.",
    detail:
      "Site-specific mammalian pest control for councils, parks and reserves. Methods are selected around public access, neighbours and the land manager’s objectives. Operating windows, permissions, notifications and reporting are agreed before work begins. Listing this capability does not imply an existing council contract.",
    items: [
      "Parks, reserves and recreation areas",
      "Public safety and land-manager coordination",
      "Targeted control with agreed operating windows",
    ],
  },
  {
    title: "Urban and residential environments",
    short: "A considered approach, close to home.",
    icon: "map",
    text: "Targeted mammalian pest control for urban and residential sites—not general insect extermination.",
    detail:
      "Urban mammalian pest management starts with the species, property and surrounding activity. Suitable methods, which may include trapping or poisoning programmes, are agreed following a site assessment, with attention to residents, neighbours, pets and public access. Not every operational method is suitable for every environment. Mainland’s specialist focus is mammalian pests, not general insect extermination.",
    items: [
      "Urban and residential mammalian pests",
      "Site-appropriate methods and permissions",
      "Consideration for people, pets and neighbouring properties",
    ],
  },
  {
    title: "Specialist and difficult-access locations",
    short: "The right approach to challenging ground.",
    icon: "scan",
    text: "Specialist targeted pest management for challenging terrain and difficult-access sites.",
    detail:
      "Mainland has the experience and equipment to plan work for challenging pest-management requirements. Helicopter-supported operations, professional hunting dogs and thermal-assisted day and night work provide options alongside trapping and ground-based shooting. The combination depends on species, terrain, objectives, permissions and safety. Helicopter-supported operations and poisoning programmes are separate capabilities; aerial poisoning is not advertised without separate confirmation.",
    items: [
      "Helicopter-supported operations where suitable",
      "Thermal imaging and day and night operations",
      "Access planning and specialist targeted control",
    ],
  },
  {
    title: "Compliance support & reporting",
    short: "A useful record of the work.",
    icon: "report",
    text: "Operational reporting, with proposed compliance support kept distinct from future integrations.",
    detail:
      "Operational reporting records the work and supports review and follow-up. Compliance-support services remain proposed and subject to confirmation. Records do not guarantee compliance, and kill counts alone do not establish compliance. Confirm applicable requirements with the relevant council or adviser. The report shown here contains fictional demonstration data; proposed RAMS/FCM integrations are not connected.",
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
    image: "/images/goats-forestry-road.webp",
    author: "Rick McCharles",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
    text: "Discuss browsing pressure in forestry, scrub and regenerating areas. Terrain, safe access and surrounding land use shape a suitable response.",
  },
  {
    name: "Wild pigs",
    latin: "Sus scrofa",
    file: "Wild boar (Sus scrofa).jpg",
    image: "/images/pigs-forestry-skid.webp",
    author: "Bramans",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    text: "A property-specific approach to pig activity, rooting and land disturbance. Permissions, boundaries and safe operating conditions need to be considered first.",
  },
  {
    name: "Deer",
    latin: "Cervidae",
    file: "Red deer rut.jpg",
    image: "/images/deer-herd-trail-camera.webp",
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
