/** Original UPSC-Prelims-style MCQs batch 12: Environment (team cycle C3). */
import { SubjectId } from './subjects';

type Raw = [string, 1 | 2 | 3, string, string[], number, string];
const S2 = ['1 only', '2 only', 'Both 1 and 2', 'Neither 1 nor 2'];
const S3 = ['1 and 2 only', '2 and 3 only', '1 and 3 only', '1, 2 and 3'];

const ECO = 'Ecology & ecosystems';
const BIO = 'Biodiversity & conservation (PAs, hotspots)';
const CLI = 'Climate change & conventions';
const POL = 'Pollution & waste';
const LAW = 'Environmental laws & bodies';
const SD = 'Sustainable development & SDGs';
const Q2 = '\nWhich of the statements given above is/are correct?';

export const MORE12: Partial<Record<SubjectId, Raw[]>> = {
  envgs: [
    // Ecology & ecosystems
    [ECO, 2, 'Net Primary Productivity (NPP) of an ecosystem is equal to:', ['Gross primary productivity plus respiration of producers', 'Gross primary productivity minus respiration of producers', 'Total biomass of all consumers', 'Energy lost as heat at each trophic level'], 1, 'GPP में से producers की respiration घटाओ, बचा हुआ NPP = consumers को उपलब्ध ऊर्जा।'],
    [ECO, 1, 'A detritus food chain begins with:', ['Green plants', 'Herbivores', 'Dead organic matter', 'Top carnivores'], 2, 'Detritus chain मृत पत्तियों/जीवों से शुरू होती है, decomposers इसे तोड़ते हैं।'],
    [ECO, 3, 'Consider the following statements:\n1. The pyramid of biomass in an open-ocean ecosystem can be inverted.\n2. The pyramid of numbers in a single large tree ecosystem can be inverted.' + Q2, S2, 2, 'समुद्र में phytoplankton का biomass कम पर तेज़ी से बढ़ता है; एक पेड़ पर बहुत सारे कीट — दोनों उलटे पिरामिड।'],
    [ECO, 2, 'The tendency of an ecotone to have greater species variety and density than the adjoining communities is called:', ['Edge effect', 'Biomagnification', 'Ecological succession', 'Founder effect'], 0, 'दो ecosystems की सीमा पर दोनों तरफ़ की प्रजातियाँ मिलती हैं, इसलिए edge effect।'],
    [ECO, 2, 'Consider the following statements:\n1. Lichens are a symbiotic association of an alga (or cyanobacterium) and a fungus.\n2. Lichens are good indicators of sulphur dioxide pollution because they are sensitive to it.' + Q2, S2, 2, 'Lichen = alga + fungus; SO2 वाले इलाकों में lichens नहीं उगते, इसलिए bioindicator।'],
    [ECO, 2, 'An orchid growing on the branch of a mango tree, without harming it, is an example of:', ['Parasitism', 'Commensalism', 'Predation', 'Amensalism'], 1, 'Orchid (epiphyte) को सहारा मिलता है, आम के पेड़ को न फ़ायदा न नुकसान।'],
    [ECO, 2, 'Which of the following biogeochemical cycles has no significant gaseous phase in the atmosphere?', ['Carbon cycle', 'Nitrogen cycle', 'Phosphorus cycle', 'Oxygen cycle'], 2, 'Phosphorus sedimentary cycle है — मुख्य भंडार चट्टानें, हवा नहीं।'],
    [ECO, 2, 'Consider the following statements about mangroves:\n1. Many mangrove species show vivipary, i.e., seeds germinate while still attached to the parent tree.\n2. Mangroves grow only in freshwater lakes.' + Q2, S2, 0, 'Mangroves खारे (saline) तटीय पानी में उगते हैं; vivipary उनका अनुकूलन है।'],
    [ECO, 2, 'Secondary succession is generally faster than primary succession because:', ['It occurs only in water', 'Soil and some seed bank are already present', 'It starts on bare rock', 'No pioneer species are involved'], 1, 'पहले से मिट्टी मौजूद है, इसलिए दोबारा हरियाली जल्दी आती है।'],

    // Biodiversity & conservation
    [BIO, 2, 'Diversity measured as the change in species composition between two different communities or habitats is called:', ['Alpha diversity', 'Beta diversity', 'Gamma diversity', 'Genetic diversity'], 1, 'Alpha = एक community के अंदर, beta = communities के बीच, gamma = पूरे क्षेत्र की।'],
    [BIO, 2, 'Consider the following statements:\n1. Biosphere reserves are a form of in-situ conservation.\n2. Cryopreservation of gametes is a form of ex-situ conservation.' + Q2, S2, 2, 'Biosphere reserve = प्राकृतिक घर में; cryopreservation = लैब में, घर से बाहर।'],
    [BIO, 1, 'Consider the following statements:\n1. Kaziranga National Park is located in Assam.\n2. It is well known for the greater one-horned rhinoceros.' + Q2, S2, 2, 'Kaziranga (Assam) एक सींग वाले गैंडे का सबसे प्रसिद्ध घर है।'],
    [BIO, 2, 'Keoladeo National Park at Bharatpur is best known for:', ['Asiatic lions', 'Resident and migratory water birds', 'Wild asses', 'Snow leopards'], 1, 'Bharatpur (Rajasthan) का wetland — पक्षियों के लिए प्रसिद्ध, World Heritage site।'],
    [BIO, 1, 'The only natural wild habitat of the Asiatic lion is in:', ['Gir forest, Gujarat', 'Sundarbans, West Bengal', 'Jim Corbett, Uttarakhand', 'Periyar, Kerala'], 0, 'Asiatic lion जंगल में सिर्फ़ Gujarat के Gir क्षेत्र में मिलता है।'],
    [BIO, 2, 'Which of the following animals is endemic to the Western Ghats?', ['Nilgiri tahr', 'Snow leopard', 'Hangul', 'Wild ass'], 0, 'Nilgiri tahr सिर्फ़ Western Ghats (Kerala–TN) में; बाकी Himalaya/Kutch के हैं।'],
    [BIO, 3, 'Consider the following statements:\n1. Keibul Lamjao National Park floats on phumdis in Loktak Lake.\n2. It is the natural home of the Sangai (brow-antlered deer).' + Q2, S2, 2, 'Manipur का Keibul Lamjao — तैरते phumdis पर, Sangai का घर।'],
    [BIO, 3, 'Consider the following criteria for declaring a biodiversity hotspot:\n1. At least 1,500 species of endemic vascular plants.\n2. Loss of at least 70% of the original natural vegetation.' + Q2, S2, 2, 'Conservation International के दोनों मापदंड: ज़्यादा endemism + ज़्यादा खतरा।'],
    [BIO, 2, 'A species with a large home range whose protection automatically protects many other species of the same area is called:', ['Keystone species', 'Umbrella species', 'Invasive species', 'Pioneer species'], 1, 'Umbrella species (जैसे tiger) बचाओ तो पूरा habitat और उसकी प्रजातियाँ बचती हैं।'],
    [BIO, 1, 'The National Aquatic Animal of India is the:', ['Olive Ridley turtle', 'Gangetic river dolphin', 'Dugong', 'Gharial'], 1, 'Gangetic dolphin को national aquatic animal घोषित किया गया; साफ़ नदी का संकेतक।'],
    [BIO, 2, 'Consider the following statements:\n1. Nanda Devi and Valley of Flowers National Parks are in Uttarakhand.\n2. Together they are inscribed as a UNESCO World Heritage Site.' + Q2, S2, 2, 'दोनों Uttarakhand में, एक संयुक्त natural World Heritage site के रूप में।'],

    // Climate change & conventions
    [CLI, 2, 'Consider the following statements about the Kyoto Protocol:\n1. It was adopted in 1997.\n2. It set binding emission-reduction targets for developing countries as well as developed countries.' + Q2, S2, 0, 'Kyoto (1997) ने binding targets सिर्फ़ Annex-I (विकसित) देशों पर डाले।'],
    [CLI, 2, 'Consider the following statements:\n1. The ozone hole over Antarctica is most pronounced during the southern spring (September–October).\n2. A single chlorine atom released from CFCs can destroy many ozone molecules.' + Q2, S2, 2, 'Polar stratospheric clouds + वसंत की धूप से ozone टूटता है; chlorine catalyst की तरह बार-बार काम करता है।'],
    [CLI, 2, 'Among the following, which gas has the highest Global Warming Potential (GWP)?', ['Carbon dioxide', 'Methane', 'Nitrous oxide', 'Sulphur hexafluoride'], 3, 'SF6 का GWP हज़ारों गुना (CO2 = 1), इसलिए Kyoto basket में शामिल।'],
    [CLI, 2, '“Blue carbon” refers to carbon captured and stored by:', ['Coal deposits', 'Coastal and marine ecosystems like mangroves, seagrasses and salt marshes', 'Glaciers', 'Urban parks'], 1, 'तटीय-समुद्री ecosystems का carbon = blue carbon।'],
    [CLI, 2, 'Consider the following statements about the IPCC:\n1. It was set up in 1988 by the WMO and UNEP.\n2. It carries out its own original climate monitoring and research.' + Q2, S2, 0, 'IPCC मौजूदा research का assessment करता है, ख़ुद monitoring/original research नहीं।'],
    [CLI, 2, 'The Cartagena Protocol under the Convention on Biological Diversity deals with:', ['Access and benefit sharing', 'Safe handling and transfer of living modified organisms', 'Trade in endangered species', 'Wetland conservation'], 1, 'Cartagena = biosafety (GMO/LMO); benefit sharing Nagoya का विषय है।'],
    [CLI, 2, 'Consider the following statements:\n1. The Convention on Migratory Species is also known as the Bonn Convention.\n2. It deals only with migratory birds.' + Q2, S2, 0, 'CMS (Bonn) पक्षी, स्तनधारी, मछली आदि सभी प्रवासी जीवों के लिए है।'],
    [CLI, 3, 'Consider the following statements about the Kunming-Montreal Global Biodiversity Framework:\n1. It was adopted at the CBD COP15 in 2022.\n2. One of its targets is to conserve 30% of the world’s land and oceans by 2030.' + Q2, S2, 2, 'COP15 (2022) का “30 by 30” लक्ष्य।'],
    [CLI, 2, 'The Rotterdam Convention is concerned with:', ['Persistent organic pollutants', 'Prior Informed Consent for trade in certain hazardous chemicals and pesticides', 'Transboundary movement of hazardous wastes', 'Mercury emissions'], 1, 'Rotterdam = PIC procedure; POPs Stockholm, waste Basel।'],

    // Pollution & waste
    [POL, 2, 'Consider the following statements about photochemical smog:\n1. It requires sunlight for its formation.\n2. Peroxyacetyl nitrate (PAN) is one of its constituents.' + Q2, S2, 2, 'NOx + hydrocarbons + धूप → ozone, PAN; इसलिए गर्म धूप वाले शहरों में।'],
    [POL, 2, 'Itai-itai disease is caused by chronic poisoning from:', ['Mercury', 'Cadmium', 'Lead', 'Arsenic'], 1, 'Japan में cadmium से हड्डियाँ कमज़ोर — itai-itai (“दर्द-दर्द”)।'],
    [POL, 1, '“Blue baby syndrome” is linked to excess of which substance in drinking water?', ['Fluoride', 'Nitrate', 'Iron', 'Calcium'], 1, 'Nitrate खून की oxygen ले जाने की क्षमता घटाता है (methaemoglobinaemia)।'],
    [POL, 2, 'Consider the following statements:\n1. Long-term arsenic exposure is linked to blackfoot disease.\n2. Excess fluoride in groundwater causes fluorosis.' + Q2, S2, 2, 'दोनों सही — भूजल प्रदूषण के क्लासिक उदाहरण।'],
    [POL, 1, 'The use of micro-organisms to break down or remove pollutants from soil or water is called:', ['Biomagnification', 'Bioremediation', 'Bioaccumulation', 'Eutrophication'], 1, 'Microbes से प्रदूषण साफ़ करना = bioremediation (जैसे oil spill)।'],
    [POL, 3, 'Consider the following statements:\n1. For the same water sample, COD is usually higher than BOD.\n2. BOD measures the oxygen needed by microbes to decompose organic matter.' + Q2, S2, 2, 'COD में chemical oxidation से non-biodegradable भी गिना जाता है, इसलिए COD ≥ BOD।'],
    [POL, 2, 'Thermal pollution of rivers by hot effluents harms aquatic life mainly because warm water:', ['Holds less dissolved oxygen', 'Holds more dissolved oxygen', 'Becomes more acidic always', 'Increases salinity'], 0, 'तापमान बढ़े तो पानी में घुली oxygen घटती है, मछलियाँ मरती हैं।'],
    [POL, 1, 'In the waste-management hierarchy, the most preferred option is:', ['Landfilling', 'Incineration', 'Prevention or reduction of waste', 'Recycling'], 2, 'सबसे अच्छा कचरा वो जो बने ही नहीं — reduce > reuse > recycle > disposal।'],

    // Environmental laws & bodies
    [LAW, 2, 'Arrange the following Acts in chronological order of enactment:\n1. Water (Prevention and Control of Pollution) Act\n2. Wildlife (Protection) Act\n3. Environment (Protection) Act\n4. Forest (Conservation) Act', ['2-1-4-3', '1-2-4-3', '2-4-1-3', '1-2-3-4'], 0, 'WPA 1972 → Water 1974 → FCA 1980 → EPA 1986।'],
    [LAW, 2, 'Consider the following statements about the Biological Diversity Act:\n1. It was enacted in 2002 to give effect to the Convention on Biological Diversity.\n2. It provides for Biodiversity Management Committees at the local body level.' + Q2, S2, 2, 'तीन-स्तरीय ढाँचा: NBA, State Biodiversity Boards, BMCs।'],
    [LAW, 2, 'The Forest Rights Act, 2006 recognises forest rights of:', ['Only Scheduled Tribes', 'Scheduled Tribes and other traditional forest dwellers', 'Only state forest departments', 'Private plantation owners'], 1, 'FRA 2006 ST और other traditional forest dwellers दोनों के अधिकार मानता है; Gram Sabha की अहम भूमिका।'],
    [LAW, 2, 'Consider the following statements:\n1. Article 48A directs the State to protect and improve the environment.\n2. Article 51A(g) makes protecting the natural environment a fundamental duty of citizens.\n3. Both these provisions were added by the 42nd Amendment, 1976.\nWhich of the statements given above are correct?', S3, 3, '48A (DPSP) और 51A(g) (FD) — दोनों 42वें संशोधन से जुड़े।'],
    [LAW, 2, 'The Compensatory Afforestation Fund Act, which gave statutory status to CAMPA funds, was enacted in:', ['2006', '2010', '2016', '2019'], 2, 'CAF Act 2016 — forest land diversion के बदले वनीकरण का पैसा।'],
    [LAW, 3, 'The Public Liability Insurance Act, 1991 was enacted mainly to:', ['Insure forests against fire', 'Provide immediate relief to victims of accidents while handling hazardous substances', 'Regulate vehicle insurance', 'Fund wildlife sanctuaries'], 1, 'Bhopal गैस त्रासदी के बाद — hazardous substance दुर्घटना पर तुरंत राहत।'],
    [LAW, 2, 'Eco-Sensitive Zones around protected areas are notified under the:', ['Wildlife (Protection) Act, 1972', 'Environment (Protection) Act, 1986', 'Indian Forest Act, 1927', 'Biological Diversity Act, 2002'], 1, 'ESZ notification MoEFCC, EP Act 1986 के तहत करता है।'],

    // Sustainable development & SDGs
    [SD, 1, 'The widely used definition of sustainable development comes from the Brundtland Commission report titled:', ['Limits to Growth', 'Our Common Future', 'Agenda 21', 'Silent Spring'], 1, '“Our Common Future” (1987): आज की ज़रूरतें, भविष्य से समझौता किए बिना।'],
    [SD, 2, 'Consider the following statements:\n1. Agenda 21 was adopted at the Rio Earth Summit, 1992.\n2. The Rio+20 conference was held in Johannesburg.' + Q2, S2, 0, 'Rio+20 (2012) Rio de Janeiro में; Johannesburg में 2002 का WSSD था।'],
    [SD, 1, 'Sustainable Development Goal 14 is about:', ['Life on land', 'Life below water', 'Climate action', 'Clean water and sanitation'], 1, 'SDG 13 climate, 14 life below water, 15 life on land।'],
    [SD, 2, 'An economic model that keeps products and materials in use for as long as possible through reuse, repair and recycling is called:', ['Linear economy', 'Circular economy', 'Command economy', 'Gig economy'], 1, 'Linear = take-make-dispose; circular = loop बंद, कचरा कम।'],
    [SD, 2, 'Consider the following statements:\n1. UNEP was established following the 1972 Stockholm Conference on the Human Environment.\n2. UNEP is headquartered in Nairobi.' + Q2, S2, 2, 'Stockholm 1972 → UNEP; HQ Nairobi (Kenya)।'],
    [SD, 2, 'Consider the following statements:\n1. The Millennium Development Goals had 8 goals for the period 2000–2015.\n2. The Sustainable Development Goals are legally binding on all countries.' + Q2, S2, 0, 'SDGs राजनीतिक प्रतिबद्धता हैं, कानूनी बाध्यता नहीं।'],
  ],
};
