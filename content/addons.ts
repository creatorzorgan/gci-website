/**
 * Kiran's add-ons of 30 Nov 2026 (Practical Applications & Planetary Restoration Report,
 * pages 15 to 18), word for word except that the AI-style long dashes are replaced by a comma
 * or colon, as he asked. `refs` are the initiative numbers his text cites, shown as tags.
 *
 * Part II sits after the six councils; Part III opens Restoring nature.
 */

export type Priority = { n: number; name: string; refs: number[]; body: string };
export type Pillar = { n: number; name: string; refs: number[]; body: string; verification: string };

export const priorities = {
  title: "Priority Execution-Gap Technologies",
  subtitle: "Proven physics, stalled rollout",
  intro:
    "A core insight of GCI’s engineering audit is that humanity does not need to wait decades for exotic breakthroughs to reverse severe ecological decline. Across the 100 initiatives above, ten recent-era technologies (developed over the last 10–25 years) already possess validated physics and favorable economics yet remain critically under-executed globally due to municipal silos, legacy contractor inertia, or fragmented procurement. GCI targets these ten for Horizon 1 immediate deployment:",
  items: [
    {
      n: 1,
      name: "Japan-Grade Segregated Stormwater, Tertiary Sewage & Aquifer Recharge",
      refs: [22],
      body: "Eliminates urban river death and monsoon flooding simultaneously using proven civil and MBR/ozone engineering that Indian cities simply lack unified capital structures to execute.",
    },
    {
      n: 2,
      name: "Passive Radiative Solar Cooling Films",
      refs: [7],
      body: "Proven sub-ambient cooling laminates that drop roof and vehicle temperatures without electricity, urgently needed across low-income urban housing and cold chains.",
    },
    {
      n: 3,
      name: "Geopolymer, Calcined-Clay & Bio-Mineral Concrete",
      refs: [9],
      body: "Immediate 70% cement carbon reduction using abundant power-plant fly ash and steel slag, stalled mainly by outdated public-works tender specifications.",
    },
    {
      n: 4,
      name: "Industrial Heat-Pump Thermal Banks & sCO₂ Waste-Heat Turbines",
      refs: [75, 77],
      body: "Turns wasted factory heat into clean process steam and 100-hour firebrick thermal storage, retiring industrial coal boilers rapidly.",
    },
    {
      n: 5,
      name: "Wastewater Struvite Nutrient Recovery & Nanobubble Lake Remediation",
      refs: [23, 56],
      body: "Extracts valuable phosphorus/potash directly from municipal sewage while reviving anoxic urban lakes without toxic chemicals.",
    },
    {
      n: 6,
      name: "Cryo-Ultrasonic Machining & Cold-Spray Remanufacturing",
      refs: [15, 18],
      body: "Eliminates carcinogenic petroleum cutting oils in machine shops and restores heavy turbines/axles without remelting.",
    },
    {
      n: 7,
      name: "Bio-Mineralizing Living Seawalls",
      refs: [60],
      body: "Replaces lifeless concrete coastal riprap with electrified mineral-accretion reefs that grow stronger over time while nursing fish and coral life.",
    },
    {
      n: 8,
      name: "Wing-in-Ground Coastal Craft & Wind-Assisted Hybrid Shipping",
      refs: [81, 84],
      body: "High-speed, zero-wake coastal logistics and automated rotor sails that decarbonize maritime freight immediately.",
    },
    {
      n: 9,
      name: "PUF-Signed Inline Environmental Analyzers Wired to Smart-Contract Escrow",
      refs: [30, 45, 90],
      body: "Replaces easily forged monthly lab grab-samples with continuous, unspoofable hardware telemetry that automatically freezes payouts on violation.",
    },
    {
      n: 10,
      name: "Solar Phase-Change Agricultural Cold Chains with Ethylene Sniffers",
      refs: [59],
      body: "Cuts rural harvest spoilage immediately using off-grid thermal storage rather than diesel generators.",
    },
  ] satisfies Priority[],
};

export const pillars = {
  title: "Expanded Planetary Restoration Architecture",
  subtitle: "14 additional pillars",
  intro:
    "To ensure GCI’s Charter genuinely reverses planetary aging rather than merely slowing damage, the following fourteen operational restoration pillars expand GCI’s ecological framework across every living sphere: watersheds, oceans, soils, pollinators, wildlife, urban microclimates, cryosphere, and biosphere chemistry. Each pillar pairs an enforceable engineering standard with a physical verification metric.",
  items: [
    {
      n: 1,
      name: "Whole-Basin Freshwater & Urban Wetland Resurrection",
      refs: [22],
      body: "Rivers die not only from sewage, but from concrete channelization and vanishing floodplains. Every urban corridor chartered under GCI must restore connected sponge wetlands, oxbow lakes, and riparian vegetative buffers alongside Japan-grade segregated drains (#22), enforcing mandatory minimum environmental base-flows (e-flows) year-round so native fish, amphibians, and freshwater turtles re-establish breeding populations.",
      verification:
        "Continuous inline Dissolved Oxygen (>6 mg/L), BOD (<3 mg/L), and quarterly environmental-DNA (eDNA) aquatic species diversity censuses.",
    },
    {
      n: 2,
      name: "Ocean De-Acidification, Kelp-Forest & Mangrove Blue-Carbon Expansion",
      refs: [60],
      body: "Oceans absorb excess atmospheric heat and CO₂ at severe cost to shellfish, corals, and plankton. Every coastal GCI industrial hub, port, or desalination facility must co-fund coastal alkalinity-enhancement pilots, living mineral-accretion seawalls (#60), and native mangrove, seagrass, and macroalgae (kelp/seaweed) belts that sequester carbon 5–10× faster than terrestrial forests while shielding cities from cyclones.",
      verification: "Benthic pH/aragonite saturation profilers, multispectral drone canopy mapping, and sediment organic-carbon cores.",
    },
    {
      n: 3,
      name: "Living Soil & Mycelial Network Revival (Reversing Topsoil Death)",
      refs: [58],
      body: "Modern tilling, synthetic urea overload, and stubble burning have stripped soil organic carbon below 0.5% across vast farmlands, turning living earth into sterile dust. GCI agricultural and construction zones mandate zero-stubble-burning pyrolysis into microbial-inoculated bio-char, mycorrhizal fungal restoration, and zero-herbicide laser agronomy (#58) to rebuild topsoil water retention and carbon density.",
      verification:
        "In-situ soil-microbiome IoT probes tracking Soil Organic Carbon (SOC >2% target), earthworm/fungal biomass, and rainwater infiltration rates.",
    },
    {
      n: 4,
      name: "Pollinator & Insect-Biodiversity Rescue Corridors",
      refs: [],
      body: "Over 75% of food crops and wild flowering plants depend on bees, butterflies, moths, and beetles currently collapsing under neonicotinoid pesticides and monoculture sprawl. Every GCI industrial park, highway median, solar farm, and maglev corridor must allocate at least 20% of its perimeter to chemical-free native wildflower meadows, nesting soil banks, and uninterrupted pollinator flight paths.",
      verification: "Acoustic insect-wingbeat IoT monitors and automated optical pollinator-count stations linked to site ESG audits.",
    },
    {
      n: 5,
      name: "Urban Microclimate & Albedo Reversal Mandate (Cooling Cities by 4–6°C)",
      refs: [7],
      body: "Asphalt, glass towers, and waste AC heat turn cities into lethal thermal traps for working-class citizens, birds, and stray animals. Every GCI-chartered urban cluster enforces mandatory solar radiative cooling laminates (#7) on roofs and transit shelters, high-albedo permeable mineral pavements, Miyawaki native urban micro-forests, and cooling water-body shading networks.",
      verification: "VLEO satellite thermal-infrared mapping and street-level Wet-Bulb Globe Temperature (WBGT) sensor grids.",
    },
    {
      n: 6,
      name: "Cryosphere, Glacial-Lake & High-Altitude Watershed Protection",
      refs: [48, 50],
      body: "Himalayan glaciers feed the perennial rivers sustaining over a billion humans and vast ecosystems, yet black-carbon soot from brick kilns, diesel trucks, and open fires accelerates glacial melt. GCI enforces a strict Zero-Black-Carbon Buffer across northern plains and mountain transport corridors, deploying hydrogen/electric heavy haulage, clean metallurgy, and HAPS/muon glacial-lake outburst flood (GLOF) early-warning grids (#48, #50).",
      verification:
        "Ultrasonic black-carbon aerosol analyzers across Indo-Gangetic airsheds and real-time glacial albedo/ice-mass satellite telemetry.",
    },
    {
      n: 7,
      name: "Legacy Brownfield, Plastic & Microplastic Eradication Drives",
      refs: [24, 23, 20],
      body: "Restoring Earth requires cleaning yesterday’s industrial wounds, not only building clean new factories. Every greenfield GCI industrial park must adopt and remediate a linked legacy dump, toxic tannery lagoon, or polluted canal, deploying supercritical PFAS reactors (#24), green enzymatic plastic/sludge digesters (#23), and plasma e-waste recovery (#20) to convert hazardous brownfields into safe civic parks or circular hubs.",
      verification: "Inline Raman microplastic/PFAS spectrometers and verified third-party heavy-metal soil clearance certificates.",
    },
    {
      n: 8,
      name: "Multi-Species Sensory Sanctuaries (Noise, Artificial Light, Sonar & Thermal Caps)",
      refs: [8, 81, 54],
      body: "Sensory pollution is an invisible extinction driver: night glare disorients migratory birds and sea-turtle hatchlings, while ship propellers and factory roar fracture animal communication. GCI enforces hard dark-sky shielded amber lighting near coasts and forests, acoustic metasurface noise walls (#8), silent MHD/wind-hybrid vessels (#81), and strict outfall temperature limits on every chartered facility.",
      verification: "Automated acoustic decibel loggers, upward sky-glow photometers, and passive marine hydrophone networks (#54).",
    },
    {
      n: 9,
      name: "Deep-Aquifer Conjunctive Recharge & Paleochannel Restoration",
      refs: [48, 5, 22],
      body: "Groundwater aquifers depleted over fifty years cannot recover through surface ponds alone. Combining quantum gravity gradiometry (#48) and diamond magnetometry (#5) to map ancient buried river paleochannels, GCI pairs Japan-grade silt-filtered urban recharge wells (#22) with treated ZLD industrial surpluses to actively inject pure, pathogen-free water back into stressed deep aquifers.",
      verification: "Piezometric borewell water-table loggers demonstrating net annual water-table rise across chartered districts.",
    },
    {
      n: 10,
      name: "Wildlife-Crossing Architecture & Zero-Fragmentation Infrastructure",
      refs: [88, 27],
      body: "Linear highways, rail tracks, and canals trap wildlife into isolated genetic islands and cause devastating elephant, tiger, and deer collisions. Every GCI mobility or energy corridor must incorporate wide, vegetated wildlife overpasses/underpasses, acoustic-fenced rail crossings integrated with V2X locomotive collision-avoidance telemetry (#88), and buried power lines inside forest buffers.",
      verification:
        "Battery-free neuromorphic wildlife camera traps (#27) confirming safe multi-species passage and zero-fatality corridor KPIs.",
    },
    {
      n: 11,
      name: "One-Health Zoonotic Buffer Zones & Wildlife-Disease Surveillance",
      refs: [61],
      body: "Human health, livestock health, and wild-ecosystem stability are indivisible; forest-edge encroachment triggers deadly pandemics. GCI pairs its environmental nanopore genomic biosensors (#61) with non-invasive wastewater and watering-hole monitoring along agricultural-forest interfaces, catching avian influenza, anthrax, and viral spillovers early, protecting both rural communities and endangered wildlife.",
      verification:
        "Automated metagenomic pathogen early-warning dashboards audited jointly with state veterinary and public-health boards.",
    },
    {
      n: 12,
      name: "Invasive-Species Eradication & Native Seed-Bank Rewilding",
      refs: [55, 49],
      body: "Invasive plants (such as Lantana camara, Prosopis juliflora, and water hyacinth) choke native Indian grasslands, forests, and lakes, starving native herbivores and drying wetlands. GCI integrates biomass harvesting of invasive weeds directly into precision biopolymer fermentation (#55) and bio-char reactors, turning ecological pests into profitable industrial feedstock while reseeding cleared land from regional native seed vaults.",
      verification: "Hyperspectral drone vegetation maps (#49) tracking invasive-cover retreat and native canopy/grassland recovery.",
    },
    {
      n: 13,
      name: "Industrial Symbiosis & Declining Virgin-Extraction Quotas",
      refs: [9, 13, 21, 75, 20, 87, 100],
      body: "True planetary healing requires leaving unmined ore and fossil carbon permanently in the ground. Every GCI industrial park is designed as a closed metabolic loop where one plant’s exhaust CO₂, waste heat, slag, or brine becomes the next plant’s raw feedstock (#9, #13, #21, #75), bound by binding 5-year Virgin-Extraction Reduction Quotas that ratchet up recycled urban-mined inputs (#20, #87) each year.",
      verification:
        "Cryptographically signed facility mass-balance ledgers audited through Council VI’s Ecological Telemetry Exchange (#100).",
    },
    {
      n: 14,
      name: "Biophysical Balance-Sheet & Inter-Species Custodianship Charter",
      refs: [90],
      body: "GDP alone counts cutting down a forest or treating cancer from polluted water as economic growth. Every GCI project charter publishes an annual Biophysical Balance Sheet alongside its financial audit, tracking net groundwater gain, net CO₂ mineralized, net soil carbon restored, and local multi-species biodiversity indices, binding project concession renewals and institutional equity distributions directly to verified planetary regeneration.",
      verification: "Independent satellite + PUF-signed ground-analyzer reconciliation tied directly into Smart-Contract Fiscal Ledgers (#90).",
    },
  ] satisfies Pillar[],
};
