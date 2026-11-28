const locales = {
  en: {
    lakeChaptersLabel: "Water body chapters",
    emptyChapter: "This chapter is waiting for Camila's text",
    code: "ENG",
    title: "Miyathara — Water Bodies of Kazakhstan",
    tagline: "Stories of Water: Worlds to Discover",
    hero: ["Explore", " the Kazakhstan’s Water ", "Bodies"],
    mapLink: "Go to map",
    siteInfo: "Site information",
    language: "Language",
    aboutLink: "About",
    guideLink: "How it works",
    mapLabel: "Map of Kazakhstan’s water bodies",
    back: "Back to the top",
    zoom: "Map zoom",
    zoomIn: "Zoom in",
    zoomOut: "Zoom out",
    waterBodies: "Water bodies",
    collapse: "Collapse lake list",
    expand: "Expand lake list",
    search: "Search water bodies",
    placeholder: "Type...",
    noResults: "No water bodies found.",
    close: "Close",
    closeLake: "Close water body",
    country: "Kazakhstan",
    lakes: {
      alakol: ["Alakol", "Jetisu Region"],
      aral: ["Aral Sea", "Kyzylorda Region"],
      balkhash: ["Balkhash", "Balkhash"],
      burabay: ["Burabay", "Akmola Region"],
      caspian: ["Caspian Sea", "Mangystau Region"],
      taldykol: ["Maly Taldykol", "Astana"],
      tengiz: ["Tengiz", "Akmola Region"],
    },
    lakeDetails: {
      alakol: {
        //ALAKOL
        layout: "photo-story",
        title: "The Alakol",
        tagline: "“A traveler's rest”",
        sections: {
          story: {
            hero: { file: "alakol.png", alt: "Lake Alakol and its shoreline" },
            type: "Type: Inland Salt Like",
            blocks: [
              {
                heading: "What is this place?",
                text: "Imagine arriving at Alakol after crossing a land of dry steppes and distant mountains. The salt lake stretches out beneath the sky, fed by rivers flowing down from the Dzungarian Alatau. Beyond it, the Dzungarian Gate opens a route through the mountains towards China. It may look like a quiet corner of Kazakhstan, but its story reaches much farther.",
              },
              {
                heading: "Why does it matter?",
                text: "For a migrating bird, Alakol can mean the chance to stop, find food, and gather strength before flying on. Its wetlands shelter many birds, including the rare relict gull, which breeds in the area. What looks like one lake on a map is, for these travellers, a place they depend on. Protecting it means making sure that when they return, there is still somewhere to land.",
              },
              {
                photo: {
                  file: "alakol-story.png",
                },
              },
            ],
          },
          change: {
            blocks: [
              {
                heading: "Status",
                text: "Environmental changes documented",
              },
              {
                heading: "Current phase",
                text: "Declining lake level; very few relict gull breeding pairs observed",
              },
              {
                stats: {
                  title: "Recorded breeding pairs of relict gulls",
                  items: [
                    { year: "1977", value: "up to 1200" },
                    { year: "2023", value: "3" },
                    { year: "2024", value: "5" },
                  ],
                },
              },
              {
                text: "A bird that once bred here in much greater numbers has become a rare sight in the lake’s nesting grounds. \n\n",
              },
              {
                text: "The lake itself is changing, too. Satellite measurements show that Alakol’s water level declined between 2016 and 2026. Earlier research also documented substantial changes along parts of its shoreline between 1990 and 2018.",
              },
              {
                text: "These changes reflect a complex mix of natural processes and human pressures, but the available evidence does not establish declining water levels as the cause of the gull colony’s decline. Understanding these changes is an important first step towards protecting Alakol’s wildlife.",
              },
            ],
          },
          response: {
            blocks: [
              {
                text: "Keeping a Place for Wildlife",
                bold: true,
              },
              {
                text: "Alakol is home to wildlife that needs protection, especially the relict gull, a rare bird that breeds on the lake’s Araltobe Islands.",
              },
              {
                text: "To protect these birds and their habitats, Kazakhstan established the Alakol State Nature Reserve in 1998. Its protected area includes the Tentek River delta and the islands where the gulls nest.",
              },
              {
                text: "The importance of this lake system goes beyond Kazakhstan. In 2009, the wider Alakol–Sasykkol lake system was recognised under the Ramsar Convention as a wetland of international importance. In 2013, the Alakol Reserve also became part of UNESCO’s World Network of Biosphere Reserves.",
              },
              {
                text: "But protection here means more than simply setting aside land. Reserve staff monitor wildlife and carry out conservation work throughout the area. Access to three protected islands — Kishi, Orta and Ulken Araltobe — is restricted to avoid disturbing birds, especially during the nesting season. Kishi Araltobe is an exception, where ecotourism is permitted.",
              },
              {
                text: "These measures help keep important nesting and breeding areas safe. Continued monitoring also helps researchers understand how bird populations change over time and respond to changes in their environment.",
              },
            ],
          },
          next: {
            blocks: [
              {
                text: "Alakol already has protected areas, international recognition and people working to conserve its wildlife. But protection does not mean that every problem has been solved. The small number of relict gull breeding pairs recorded in recent years and the observed changes in the lake’s water level show why continued research and care matter. ",
              },
              {
                text: "The next chapter will depend on what we learn about these changes, how effectively important habitats are protected, and whether the lake can continue to support the wildlife that depends on it. Alakol’s story is still unfolding. The question is whether future generations of birds will find the same place waiting for them.",
              },
              {
                text: "Protecting Alakol is not only the work of scientists and conservationists. People who care about its future can also help by supporting conservation efforts, learning about local initiatives, or volunteering their time and skills.",
              },
            ],
          },
        },
      },
      aral: {
        layout: "photo-story",
        title: "Aral Sea",
        tagline: "“A Sea That Became a Desert”",
        sections: {
          story: {
            hero: { file: "aral.png", alt: "Lake Aral and its shoreline" },
            type: "Type: Endorheic/terminal lake (saltwater to brackish, split into smaller residual lakes)",
            blocks: [
              {
                heading: "What is this place?",
                text: "Imagine standing on the shore of the Aral Sea. Before you, a vast stretch of blue water reaches towards the horizon, with fishing boats moving across its surface. It seems almost out of place in the dry plains of Central Asia, surrounded by dusty landscapes and distant deserts.",
              },
              {
                text: "Located between Kazakhstan and Uzbekistan, the Aral Sea is an inland lake fed by two major rivers, the Syr Darya and the Amu Darya. Flowing down from distant mountain regions, these rivers once carried water across the arid plains before reaching the sea.\n",
              },
              {
                text: "Today, that familiar landscape has changed dramatically. The shoreline has retreated so far that places once beside the water now stand far inland. In some areas, the sea has given way to the Aralkum — a new desert formed on what used to be the seabed.",
              },
              {
                photo: {
                  file: "aralkum.png",
                  caption: "Aralkum - the world's youngest desert",
                },
              },
              {
                heading: "Why does it matter?",
                text: "The Aral Sea was once the centre of a much larger living landscape. Its waters supported a productive fishing industry, providing food, employment and livelihoods for communities across the region.",
              },
              {
                text: "But the sea’s importance extended beyond the water itself. It connected distant mountain regions, river systems, wetlands and human settlements into one ecological network. When the sea began to disappear, the effects did not remain at its former shoreline - they spread across the surrounding landscape and into people’s everyday lives.",
              },
            ],
          },
          change: {
            blocks: [
              {
                heading: "Status",
                text: "Major ecological transformation documented",
              },
              {
                heading: "Current phase",
                text: "Northern Aral Sea recovering; southern basin largely dried up, with exposed seabed and ongoing salt-dust impacts.",
              },
              {
                text: "There was a time when the Aral Sea was difficult to overlook on a map. In 1960, it covered approximately 68,500 km², making it the fourth-largest lake in the world. Its waters stretched across an area larger than many countries like Latvia or Lithuania.",
              },
              {
                text: "But over the following decades, that vast expanse of water began to disappear.",
              },
              {
                text: "In the 1960s, the Soviet Union began diverting increasing amounts of water from the Syr Darya and Amu Darya to irrigate agricultural fields, particularly cotton. Canals and irrigation systems carried water away before it could reach the sea.",
              },
              {
                text: "At first, the changes might not have seemed dramatic. But year after year, less water arrived than the sea was losing through evaporation. The shoreline began to retreat. Places that had once been underwater became dry land, and fishing boats were left stranded far from the water.",
              },
              {
                areaLoss: {
                  before: { year: 1960, area: 68500 },
                  after: { year: 2018, area: 8300 },
                  caption: "of its original surface are lost",
                  unit: "km²",
                  lostLabel: "Lost",
                  remainingLabel: "Save",
                },
              },
              {
                text: "As the sea shrank, its remaining water became increasingly salty. Many native fish could no longer survive, and the fishing industry that had supported thousands of people collapsed.",
              },
              {
                shoreline: {
                  title: "Shoreline retreat",
                  distance: 150,
                  unit: "kilometers",
                  caption:
                    "The shoreline has retreated up to 150 kilometers, leaving port cities stranded inland.",
                },
              },
              { text: "But the consequences did not stop at the shoreline." },
              {
                text: "The exposed seabed was left behind as a mixture of salt, sand and agricultural residues. Winds began carrying dust from this new desert across surrounding areas. Some of this dust contained residues of pesticides and other agricultural chemicals that had accumulated in the former seabed.",
              },
              {
                text: "A sea that had once helped sustain the surrounding landscape was now leaving behind a new source of environmental pressure.",
              },
              {
                photo: {
                  file: "comparison.png",
                  alt: "Satellite images of the Aral Sea in 1960 and 2018",
                  caption: ["1960", "2018"],
                },
              },
              {
                text: "And perhaps one of the most striking parts of this story is how long the transformation continued before its full consequences were widely recognised. The change was gradual, unfolding over decades, while decisions about water were being made far from the communities living beside the sea.",
              },
              {
                text: "Today, the Aral Sea is divided into separate remnants. The southern part has largely dried up, while the northern part in Kazakhstan has experienced partial recovery.",
              },
            ],
          },
          response: {
            blocks: [
              {
                text: "One of the most important steps was the construction of the Kok-Aral Dam in 2005, supported by the World Bank and the Government of Kazakhstan.",
              },
              {
                text: "The dam separated the northern part of the sea from the southern basin, helping retain water from the Syr Darya in the North Aral Sea instead of allowing it to flow southwards.",
              },
              {
                photo: {
                  file: "aral-nasa.png",
                  caption: "August 22, 2017 by NASA",
                },
              },
              {
                text: "As water levels rose, salinity decreased and conditions improved for fish. Fishing activities gradually returned, giving some local communities an opportunity to rebuild their livelihoods.\n\nOther efforts have focused on restoring parts of the Syr Darya delta, improving water management and planting saxaul trees on exposed sections of the former seabed to help reduce the movement of salt and dust.\n\nThese efforts do not restore the entire sea. They show, however, that targeted environmental action can make a measurable difference.",
              },
            ],
          },
          next: {
            blocks: [
              {
                text: "The northern part of the sea has demonstrated that recovery is possible, but the southern basin faces a much more difficult future. Its remaining ecosystems, exposed seabed and surrounding communities still face the consequences of decades of water diversion.",
              },
              {
                text: "There is also a larger question: how can the rivers that feed the Aral Sea be used without taking away the water needed by the ecosystems downstream?",
              },
              {
                text: "Restoring the sea is more than just about bringing water back. It is also about learning how to manage water differently.",
              },
              {
                text: "The Aral Sea reminds us that environmental changes do not always happen suddenly. Sometimes, they are the result of everyday decisions and actions whose consequences only become clear over time.",
              },
              {
                text: "Its story shows what can happen when nature is treated as an endless resource rather than something we depend on. Decisions made without considering their long-term consequences can transform entire landscapes, disrupt ecosystems and affect generations to come. Some losses may be impossible to reverse.",
              },
              {
                text: "This is a lesson we cannot afford to ignore: we must learn to recognise the value of what we have and take responsibility for protecting it before the consequences reach our own doorsteps.",
              },
              {
                heading: "WANT TO HELP?",
                text: `You can explore these initiatives to learn more and discover ways to contribute.`,
              },
              {
                heading: "1. Join the Aral Tenizi Volunteer Community",
              },
              {
                text: "Support local environmental initiatives in the Aral Sea region.",
              },
              {
                text: "Aral Tenizi community includes hundreds of members and volunteers who are interested in addressing environmental challenges in the region.",
              },
              {
                text: "If you would like to contribute, you can contact the organisation to ask about current activities, local projects and opportunities to volunteer.",
              },
              {
                lead: "How to get involved:",
                text: "Reach out directly to the organisation and ask whether it is currently accepting volunteers.",
              },
              {
                links: [
                  {
                    icon: "web",
                    prefix: "Find Aral Tenizi on the Tadamon platform:",
                    label:
                      "https://tadamon.community/organisations/obshestvennoe-obedinenie-aral-tenizi",
                    url: "https://tadamon.community/organisations/obshestvennoe-obedinenie-aral-tenizi",
                  },
                  {
                    icon: "email",
                    prefix: "Email:",
                    label: "aicyltan.kz@mail.ru",
                    url: "mailto:aicyltan.kz@mail.ru",
                  },
                ],
              },
              {
                heading: "2. Take Part in GREEN ARAL: Volunteers for Life",
              },
              {
                text: "Be part of a growing environmental volunteer movement.",
              },
              {
                text: "GREEN ARAL is an international initiative bringing together young people, volunteers and organisations from Kazakhstan and neighbouring countries to support the environmental protection of the Aral Sea region.",
              },
              {
                text: "Its activities focus on environmental awareness, cooperation and practical initiatives that contribute to the region’s ecological future. The first international volunteer week began in Kyzylorda on 6 November 2026, bringing together volunteers from Kazakhstan, Uzbekistan and Kyrgyzstan.",
              },
              {
                lead: "How to get involved:",
                text: "Follow announcements from the National Volunteer Network and local organisers to learn about future activities and opportunities to participate.",
              },
              {
                links: [
                  {
                    icon: "web",
                    prefix: "Read about GREEN ARAL 2026:",
                    label:
                      "https://www.gov.kz/org/kyzylorda/press/news/details/1313976?lang=ru",
                    url: "https://www.gov.kz/org/kyzylorda/press/news/details/1313976?lang=ru",
                  },
                ],
              },
              {
                heading: "3. Explore the Aral Sea Summer School",
              },
              {
                text: "Learn about water, climate change and the future of Central Asia.",
              },
              {
                text: "Organised by the Kazakhstan-German University (DKU), the Aral Sea Summer School brings together young people interested in environmental challenges across Central Asia.",
              },
              {
                text: "The programme combines lectures, discussions and field visits around the Aral Sea basin. Participants explore topics such as climate change, water management, food security and the social and economic challenges facing local communities. Field visits also provide opportunities to meet local organisations and learn directly from people working in the region.",
              },
              {
                text: "The 2026 edition took place in August, and its application period has closed. However, it is worth following the programme for announcements about future editions.",
              },
              {
                lead: "How to get involved:",
                text: "Contact the Centre for Natural Resources and Sustainable Development at DKU to ask about the next school and its application requirements.",
              },
              {
                links: [
                  {
                    icon: "web",
                    prefix: "Learn more about the Aral Sea Summer School:",
                    label:
                      "https://crs.dku.kz/ru/osnovnye-napravleniya/programma-po-vodnym-resursam-i-klimatu/letnyaya-shkola-na-aralskom-more/",
                    url: "https://crs.dku.kz/ru/osnovnye-napravleniya/programma-po-vodnym-resursam-i-klimatu/letnyaya-shkola-na-aralskom-more/",
                  },
                  {
                    icon: "email",
                    prefix: "Email:",
                    label: "crs@dku.kz",
                    url: "mailto:crs@dku.kz",
                  },
                ],
              },
            ],
          },
        },
      },
      balkhash: {
        layout: "photo-story",
        title: "Balkhash",
        tagline: "“One Lake — Two Personalities”",
        sections: {
          story: {
            type: "Type: Large, endorheic (closed-basin) lake.",
            blocks: [
              {
                heading: "What is this place?",
                text: "At first glance, Lake Balkhash looks like one enormous lake. But look closer, and you will discover something unusual: its western part contains freshwater, while its eastern part is much saltier.",
              },
              {
                text: "The two sections are connected by a narrow strait, yet their waters have very different characteristics. This contrast makes Balkhash one of the most unusual large lakes in Central Asia.",
              },
              {
                text: "Located in southeastern Kazakhstan, the lake sits between the vast Kazakh steppe and the mountain ranges of the Tien Shan and Dzungarian Alatau. Several rivers flow into it, but one has a particularly important role: the Ili River.",
              },
              {
                text: "The Ili begins in the mountains of China, travels through the Ili Valley and Kazakhstan, and eventually spreads into a network of channels and wetlands before reaching Balkhash.",
              },
              {
                stats: {
                  variant: "rank",
                  title: "Rank by surface area",
                  items: [
                    { label: "largest in Asia", value: "03" },
                    { label: "largest worldwide", value: "15" },
                  ],
                },
              },
              {
                photo: {
                  file: "balkhash-story.png",
                },
              },
              {
                heading: "Why does it matter?",
              },
              {
                text: "The lake is part of a much larger natural system. Its water sustains the Ili River Delta, one of the most important wetland landscapes in the region, where reeds, lakes and river channels create habitats for birds, fish and other wildlife.",
              },
              {
                text: "The freshwater flowing into the western part  (the salty one) of Balkhash also helps maintain the lake’s unusual balance between its two halves.",
              },
              {
                text: "What makes this place special is that its identity is not determined by the lake alone. It is shaped by everything connected to it: mountain snow and ice, rivers, wetlands and the surrounding dry landscape.",
              },
            ],
          },
          change: {
            blocks: [
              {
                heading: "Status",
                text: "Water-balance pressures and ecological vulnerabilities documented",
              },
              {
                heading: "Current phase",
                text: "Water level stable as of 2026; long-term vulnerability remains due to dependence on river inflows, water use and changing glacier supplies.",
              },
              {
                text: "Everithing That Reaches the Lake",
                bold: true,
              },
              {
                text: "Imagine following the Ili River upstream, away from Balkhash.",
              },
              {
                text: "You would travel through its delta, across the Kazakh landscape and further towards the mountains. Eventually, you would reach the upper reaches of the river in China.",
              },
              {
                text: "This journey reveals one of Balkhash’s greatest vulnerabilities: the lake depends heavily on water that has already travelled a very long way before reaching it.",
              },
              {
                text: "The Ili supplies roughly 70–80% of the water flowing into Balkhash. That means changes happening hundreds of kilometres upstream can eventually affect the lake itself.",
              },
              {
                text: "Part of this water is formed by snow and glacier melt in the Tien Shan. As temperatures rise, glaciers are shrinking. In the short term, faster melting can temporarily increase river flows. But glaciers are also natural water stores. As they lose their ice, they become less capable of supplying water over the long term, particularly during the summer months when demand is high.",
              },
              {
                text: "There is another part of the journey that takes place beyond Kazakhstan’s borders.",
              },
              {
                text: "The upper Ili flows through China, where growing agricultural, industrial and urban water demands influence how much water continues downstream. Water is also used within Kazakhstan, including for irrigation, and the Kapchagay Reservoir regulates the river before it reaches the lake.",
              },
              {
                lakeShape: {
                  file: "balkhash-outline.svg",
                  alt: "Outline of Lake Balkhash",
                  sides: [
                    {
                      title: "Western Balkhash",
                      subtitle: "Shallow · Freshwater",
                    },
                    { title: "Eastern Balkhash", subtitle: "Deep · Saline" },
                  ],
                },
              },
              {
                waterUse: {
                  highlight: "≈80%",
                  caption: "of Lake Balkhash’s inflow comes from the Ili River",
                  barTitle: "Exploitation rate",
                  parts: [
                    { label: "Kazakhstan", value: 42.7 },
                    { label: "China", value: 36.2 },
                    { label: "Unused", value: 21.1 },
                  ],
                  source:
                    "Source: Chinese Academy of Sciences, 17 November 2020. These are previously published estimates; their calculation method and reference period have not been verified against the UN methodology.",
                },
              },
              {
                text: "This does not mean that one country alone determines Balkhash’s future. It means that decisions made at different points along the same river can accumulate and change how much water eventually reaches the lake.",
              },
              {
                text: "And quantity is only part of the story.",
              },
              {
                text: "As the Ili and other rivers travel through populated and industrial areas, they can also carry pollutants. A 2025 scientific study on the transboundary Ili has examined persistent chemicals, including polychlorinated biphenyls (PCBs), and how their concentrations and distribution change along the river.These substances are particularly concerning because they can persist in the environment and accumulate in living organisms.",
              },
              {
                text: "Pollution also comes from closer to the lake itself. Near the city of Balkhash, a large copper-processing and smelting complex operates along the shore. Research has identified heavy-metal contamination in the surrounding industrial area and raised concerns about pollutants migrating from industrial waste storage sites towards the lake.",
              },
              {
                photo: {
                  file: "balkhash-change-factory.png",
                },
              },
              {
                text: "And industrial activity along the shore may expand further.",
              },
              {
                text: "Kazakhstan has signed a construction contract with Russia’s state-owned company Rosatom for its first nuclear power plant, planned near the village of Ulken on the southern shore of Balkhash. The project includes two reactors with a combined capacity of 2,400 MW.",
              },
              {
                text: "Like other large power plants, a nuclear station needs water for cooling. This raises important questions about how much water the plant will use, how heated water will be managed, and what effects its operation could have on the lake’s ecosystem.",
              },
              {
                text: "These impacts have not yet been fully established. Environmental assessments and further site investigations are part of the project preparation. Understanding the potential effects before the plant begins operating will be essential for protecting the lake.",
              },
              {
                text: "But not all pressure on Balkhash comes from large industrial projects.",
              },
              {
                text: "Every summer, people come to its shores to swim, relax and spend time by the water. Yet everyday activities can also leave a mark. During a cleanup in 2024, divers from the Zhetysu regional emergency department removed more than 360 kg of household waste from the lakebed along a 10-kilometre stretch of the shore, including plastic, plastic bags and glass bottles.",
              },
              {
                photo: {
                  file: "balkhash-change-musor.png",
                },
              },
              {
                text: "It is a reminder that the lake is affected not only by decisions made far upstream or by large industries, but also by what people leave behind during a day by the water.",
              },
            ],
          },
          response: {
            blocks: [
              {
                lead: "Protecting Balkhash means looking beyond its shores.",
                text: "The lake is connected to a much larger system of rivers, wetlands and forests. Protecting it also means looking after these connected ecosystems and the water that flows into the lake.",
              },
              {
                text: "One important step was taken in 2018, when Kazakhstan established the Ile-Balkhash State Nature Reserve.The reserve protects important parts of the Ili River Delta, including wetlands and tugai forests — rare woodlands that grow along rivers.These habitats provide shelter for wildlife and help preserve the region’s biodiversity.The reserve also conducts scientific research and environmental monitoring.",
              },
              {
                text: "Researchers study changes in ecosystems and track biodiversity. Their findings help identify changes in the natural environment and guide conservation decisions.",
              },
              { text: "But protecting wetlands is not enough.", bold: true },
              {
                text: "The lake and its delta depend on the water flowing through the Ili River. And because the river crosses national borders, protecting Balkhash also means working with the countries that share its water.",
              },
              {
                text: "This makes cooperation between Kazakhstan and China especially important. They have been working towards an agreement on the distribution of water from transboundary rivers. In March 2025, the two countries signed a memorandum on cooperation in water management.This marked another step in their efforts to manage shared water resources.",
              },
              { text: "But an important question remains.", bold: true },
              {
                text: "Despite these steps, there is still no binding international agreement setting the exact amount of water that China must allow to flow into Kazakhstan to help sustain the lake.",
              },
              {
                text: "The question of how much water will continue reaching Balkhash therefore remains a key challenge.",
              },
              { text: "Looking towards 2040.", bold: true },
              {
                text: "Another initiative is the development of a long-term Master Plan for the preservation of Lake Balkhash through 2040, with support from French institutions. Its purpose is to improve understanding of the entire lake basin and develop measures to protect the lake and support its sustainable future.",
              },
              {
                text: "Protecting Balkhash takes more than one solution.",
                bold: true,
              },
              {
                text: "It means conserving its natural habitats, understanding how its ecosystems are changing, managing shared water resources and planning for the decades ahead. Each of these efforts plays a part in determining what the lake will look like in the future.",
              },
            ],
          },
          next: {
            blocks: [
              {
                text: "Balkhash’s story raises an important question: how well do we understand the natural systems we depend on before changing them?",
              },
              {
                text: "A lake’s balance can be shaped by decisions made far upstream, sometimes years before their consequences become visible. By the time changes reach the shoreline, preventing them may be much harder than understanding them early.",
              },
              {
                text: "A lake’s balance can be shaped by decisions made far upstream, sometimes years before their consequences become visible. By the time changes reach the shoreline, preventing them may be much harder than understanding them early.",
              },
              { heading: "WANT TO BE INVOLVED?" },
              {
                text: "You don’t have to be a scientist to learn about Balkhash or contribute to its protection. Explore these opportunities to discover more, support conservation and become part of the effort to understand this unique lake.",
              },
              {
                text: "1. Volunteer at the Ile-Balkhash State Nature Reserve - get involved in local conservation activities, where volunteers can take part in activities such as cleaning natural areas, planting young trees, maintaining the reserve’s territory and assisting with environmental monitoring.",
              },
              {
                text: "How to get involved: Contact the reserve’s environmental education department to ask about current volunteering opportunities and participation conditions.",
              },
              {
                links: [
                  {
                    icon: "web",
                    prefix: "Visit the reserve's volunteer page:",
                    label: "https://ile-balkhash.kz/en/for-volunteers",
                    url: "https://ile-balkhash.kz/en/for-volunteers",
                  },
                  {
                    icon: "email",
                    prefix: "Email:",
                    label: "ile-balkhash@mail.ru",
                    url: "mailto:ile-balkhash@mail.ru",
                  },
                ],
              },
              {
                text: "2. Follow Care for Balkhash - learn about the region through research, education and community projects.",
              },
              {
                text: "Its activities include educational events, public discussions, research trips and projects exploring topics such as water management, biodiversity and glacier change.",
              },
              {
                text: "Some programmes are organised through open calls, so opportunities to participate may vary throughout the year.",
              },
              {
                text: "How to get involved: Explore upcoming events and announcements or contact the organisation to ask about future programmes and volunteering opportunities.",
              },
              {
                links: [
                  {
                    icon: "web",
                    prefix: "Explore Care for Balkhash:",
                    label: "https://careforbalkhash.org",
                    url: "https://careforbalkhash.org",
                  },
                  {
                    icon: "email",
                    prefix: "Email:",
                    label: "balqashqa.qamqor@gmail.com",
                    url: "mailto:balqashqa.qamqor@gmail.com",
                  },
                ],
              },
              {
                text: "3. Explore the UNICEF Water and Education Initiative - discover how young people can contribute to water conservation.",
              },
              {
                text: "The initiative includes practical activities, water clubs and educational materials, including the Su Sandygy learning toolkit. Participation is generally organised through schools and educational institutions involved in the programme.",
              },
              {
                text: "How to get involved: Ask your school or educational institution whether it participates in the initiative and whether you can join its water-related activities.",
              },
              {
                links: [
                  {
                    icon: "web",
                    prefix: "Learn more about the initiative:",
                    label: "https://www.unicef.org",
                    url: "https://www.unicef.org",
                  },
                ],
              },
            ],
          },
        },
      },
      burabay: {
        layout: "photo-story",
        title: "Burabay",
        tagline: "“Where the Steppe Changes Character”",
        sections: {
          story: {
            type: "Type: losed (endorheic/drainless-type basin) lake with minor surface inflows (Sary Bulak river, Imanaevskii stream) and an outflow (Kurkureuk river).",
            blocks: [
              {
                heading: "What is this place?",
                text: "The Kazakh steppe can stretch so far that the horizon seems almost uninterrupted. Around Burabay, that familiar landscape takes a different shape. Pine forests rise around blue lakes, and rounded granite rocks emerge among the trees and hills. Some formations stand close to the water, while others overlook the surrounding countryside. Here, the land is not defined by open grassland alone, but by the close meeting of rock, forest, and water.",
              },
              {
                heading: "Why does it matter?",
                text: "Burabay’s lakes and forests form a landscape where steppe and woodland wildlife meet. The wider area supports a rich variety of birds and other animals, while its distinctive scenery has made it one of Kazakhstan’s best-known places for outdoor recreation. People come to walk through the pine forests, climb viewpoints, swim, and explore the lakes. Around Burabay, the natural landscape is not just something to look at from a distance; it is part of how people experience the place itself.",
              },
            ],
          },
          change: {
            blocks: [
              {
                heading: "Status",
                text: "Environmental pressures documented; lake-level fluctuations, local shoreline degradation and high recreational pressure on popular trails.",
              },
              {
                heading: "Current Phase",
                text: "Ongoing ecosystem monitoring and tourism management; some indicators showed partial recovery in 2024, while pressure on vulnerable areas remains.",
              },
              {
                text: "Satellite observations give us one way to see how Burabay’s lakes have changed over time.A study examining images from 1986 to 2016 found that the total surface area of lakes in the Burabay area had decreased by approximately 7%. But this did not happen everywhere in the same way. Some lakes became smaller, while others began to stabilise or showed signs of recovery.",
              },
              {
                text: "But one picture cannot tell the whole story.",
                bold: true,
              },
              {
                text: "More recent satellite research has also recorded changes in the size of Burabay’s lakes, including a partial recovery in 2024 after a period of decline.This shows why a single image or measurement cannot tell us everything about a lake. Its condition becomes clearer when we look at changes over many years.",
              },
              {
                text: "Water is not the only part of Burabay’s landscape that needs attention.",
                bold: true,
              },
              {
                text: "Its forests, rocky slopes and lakeshores attract many visitors looking for places to relax and enjoy nature. As more people visit, the most popular trails and accessible shores experience greater pressure. Walking the same trails and visiting the same shores again and again can gradually damage the landscape. Repeated trampling wears away vegetation, exposes the soil and makes it more vulnerable to erosion. It can also leave plants with less opportunity to grow back. New development around popular areas adds further pressure to a landscape where lakes, forests and surrounding land are closely connected.",
              },
              { text: "The effects are not the same everywhere.", bold: true },
              {
                text: "A change in lake area does not automatically mean that an entire ecosystem is deteriorating, just as a temporary increase in water does not prove that a lake has recovered fully.",
              },
              {
                text: "Burabay’s landscape may still look much as visitors remember it. The harder question is whether its lakeshores, forests and wildlife have enough time and space to recover between visits.",
              },
            ],
          },
          response: {
            blocks: [
              {
                text: "Make Room for Nature.",
                bold: true,
              },
              {
                text: "Burabay’s challenge is not to keep people away from nature, but to make sure that visiting it does not gradually damage what people came to experience.",
              },
              {
                text: "In 2025, the park received more than 1.2 million visitors, according to regional tourism authorities. To manage this pressure, officials have been developing organised ecological routes and working to distribute visitors across a wider area. The aim is to reduce the concentration of people in the most vulnerable places.",
              },
              {
                text: "Monitoring and enforcement are also part of the response. Park staff conduct patrols, remove waste and remind visitors to follow protected-area rules. In June 2026, for example, staff removed around 336 tonnes of household waste from the park during the month, illustrating the scale of the challenge during the busy season.",
              },
              {
                text: "These measures can reduce local damage, but they cannot solve every problem on their own.",
              },
              {
                text: "The longer-term task is to understand how water availability, forest regeneration, tourism and development interact—and to use that evidence when deciding how much pressure different parts of the park can sustain.",
              },
              {
                lead: "What is important to know:",
                runs: [
                  {
                    text: "Garbage collection shows that the problem requires ongoing effort, but ",
                  },
                  {
                    text: "does not prove that pollution in the lakes has decreased",
                    underline: true,
                  },
                ],
              },
            ],
          },
          next: {
            blocks: [
              {
                text: "Can Burabay Remain a Place to Return To?",
                bold: true,
              },
              {
                text: "People return to Burabay for its familiar details: the pine forests, the clear shape of the rocks above the water, the paths that lead to a viewpoint, and the quiet of the lakes beyond the busiest shores.",
              },
              {
                text: "But a landscape can look unchanged during a short visit while the conditions beneath that view are shifting. Water levels fluctuate, vegetation along heavily used trails can wear away, and the pressure of millions of visits accumulates in places that have little room to absorb it.",
              },
              {
                text: "The question is not whether people should come to Burabay. It is whether the forests, lakes and shorelines will continue to withstand the way the area is used—and whether decisions today will leave enough room for nature to recover.",
              },
              {
                text: "Research and monitoring can help answer that question, but everyday choices matter too. Visitors can stay on marked trails, use designated picnic areas, take their waste away and avoid disturbing wildlife. Those who want to contribute more can look for organised clean-ups and environmental activities through the national park or local conservation initiatives.",
              },
              {
                text: "One example is the annual March of Parks campaign, during which the Burabay Biosphere Reserve has organised educational events and environmental actions with schools and local communities. Visitors can contact the reserve to ask about upcoming activities and whether members of the public can take part.",
              },
              {
                text: "Burabay’s future is not only about keeping a beautiful landscape open for visitors. It is about making sure that the forests can regenerate, the lakes retain their ecological value and the next visit still offers something worth protecting.",
              },
              {
                heading: "WANT TO HELP?",
              },
              {
                text: "• The Burabay Biosphere Reserve has organised environmental and educational activities involving local communities and schools.  If you would like to take part in similar initiatives:\n\n",
                links: [
                  {
                    icon: "web",
                    prefix: "Visit the websute:",
                    label:
                      "https://www.kazmab.kz/index.php/en/biosphere-reserves/current-proposals/burabay/description",
                    url: "https://www.kazmab.kz/index.php/en/biosphere-reserves/current-proposals/burabay/description",
                  },
                  {
                    icon: "email",
                    prefix: "Email",
                    label: "rjashenko@kazmab.kz",
                    url: "mailto:rjashenko@kazmab.kz",
                    suffix:
                      "to ask about upcoming events and opportunities for public participation.",
                  },
                ],
              },
              {
                text: "• Burabay State National Nature Park  is responsible for protecting Burabay’s forests, lakes and wildlife.\n\n",
                links: [
                  {
                    icon: "web",
                    prefix: "Contact its administration:",
                    label: "https://parkburabay.kz/contacts",
                    url: "https://parkburabay.kz/contacts",
                  },
                  {
                    icon: "email",
                    prefix: "Email",
                    label: "parkburabay@parkburabay.kz",
                    url: "mailto:parkburabay@parkburabay.kz",
                    suffix:
                      "to ask about upcoming environmental activities, organised clean-ups or other ways members of the public can support conservation in the area.",
                  },
                ],
              },
            ],
          },
        },
      },
      caspian: {
        layout: "photo-story",
        title: "The Caspian Sea",
        tagline: "“An Inland Sea with Its Own World”",
        sections: {
          story: {
            surfaceComparison: {
              rank: "№1",
              fact: ["The world’s ", "largest lake", " by surface area"],
              caption: "A lake larger than an entire country — Germany.",
              items: [
                {
                  file: "caspian-silhouette.svg",
                  label: "Caspian Sea",
                  area: "≈371,000 km²",
                },
                {
                  file: "germany-silhouette.svg",
                  label: "Germany",
                  area: "≈357,700 km²",
                },
              ],
            },

            type: "Type: Endorheic basin (an enclosed inland body of water with no natural outflow to the ocean)",

            blocks: [
              {
                heading: "What is this place?",
                text: "The Caspian Sea is so vast that its opposite shore can disappear from view, making it feel almost like an ocean. Yet it has no connection to the world’s oceans. Despite its enormous size — larger than Germany — it is completely enclosed by land and shared by five countries.",
              },
              {
                text: "But the Caspian is not the same everywhere. In the north, shallow waters spread into bays, reed beds and wetlands, while farther south the sea becomes much deeper. Its waters are fed by rivers flowing from distant lands, including the Volga, the largest river in Europe. All of this makes the Caspian a remarkable ecosystem, shaped by both its vast size and the many landscapes connected to it.",
              },
              {
                heading: "Why does it matter?",
                text: "The Caspian Sea is home to wildlife found nowhere else on Earth. One example is the Caspian seal, the only marine mammal living in the sea. Each year, seals gather on the ice in the northern Caspian to give birth to their pups. As the seasons change, they move through different parts of the sea.",
              },
              {
                text: "The Caspian is also home to sturgeon, ancient fish that have lived in these waters for millions of years. Some species travel upstream into rivers to spawn, making the health of those rivers closely connected to the future of the fish — and the sea itself.",
              },
              {
                text: "Beyond its wildlife, the Caspian supports communities across five countries. Fishing has provided food and livelihoods for generations, while ports and shipping routes connect coastal cities and link the region to international trade.",
              },
              {
                text: "For millions of people and countless plants and animals, the Caspian Sea is not just a beautiful landscape. It is part of the world they depend on every day.",
              },
              {
                photo: {
                  file: "caspian-seal.png",
                  caption: "Caspian seal",
                },
              },
            ],
          },
          change: {
            blocks: [
              {
                heading: "Status",
                text: "Rapidly declining sea level; coastal habitats and wetlands shrinking.",
              },
              {
                heading: "Current phase",
                text: "Ongoing water-level decline, driven by increased evaporation and changes in river inflow; ecological impacts are being documented.",
              },
              {
                text: "The Caspian has always risen and fallen. Its level responds to the balance between river water flowing in, precipitation and water lost through evaporation. But the changes now being recorded are more than a small shift along the shore.",
              },
              {
                text: "During the twentieth century, the Caspian experienced both major rises and prolonged falls in water level. After a period of rising water in the late twentieth century, the level began falling again in the mid-1990s. Satellite observations show that this decline accelerated in recent years.",
              },
              {
                text: "A 2025 study of the northern Caspian coastline found that, in the area it examined, the water-covered surface had shrunk by 46% between 2001 and the end of 2024. In some places, the shoreline had moved more than 56 kilometres from its earlier position. These figures describe a particular coastal area, not the entire Caspian Sea, but they show how dramatically a shallow coast can change when the water retreats.",
              },
              {
                text: "Why is this happening?",
                bold: true,
              },
              {
                text: "The answer involves more than one process. Higher temperatures can increase evaporation, while changes in the amount of water carried by rivers reduce the sea’s supply. A 2026 study found that declining river inflow, particularly from the Volga, contributed significantly to recent water loss, alongside increased evaporation. The relative contribution of climate and human water use remains an active area of research.",
              },
              {
                text: "For the Caspian seal, the changing shoreline means that familiar coastal and island habitats can become inaccessible or disappear. Research in Komsomol Bay, an important spring moulting area, found that by 2024 much of the previously water-covered habitat had dried out. Seals were observed using newly formed islands farther north instead, at lower densities than those previously recorded in the bay.",
              },
              {
                text: "The consequences reach beyond seals. Shallow waters, wetlands and river mouths provide feeding and breeding habitat for many species. Sturgeon also depend on rivers connected to the sea to complete their life cycle. As the shoreline shifts, the places where these different parts of the ecosystem meet will change too.",
              },
            ],
          },
          response: {
            blocks: [
              {
                text: "One Sea. Five Countries. Can They Protect It Together?",
                bold: true,
              },
              {
                text: "The Caspian Sea connects five countries. But protecting it takes more than individual efforts. Here’s how they are trying to work together — and what still needs to be done.",
              },
              {
                text: "The Caspian doesn’t stop at borders.",
                bold: true,
              },
              {
                text: "Water, rivers, wildlife and pollution move across national boundaries. This means that decisions made in one country can affect the entire sea.That’s why its future depends partly on whether all five countries can work together:",
              },
              {
                text: `• Azerbaijan
                • Iran
                • Kazakhstan
                • Russia
                • Turkmenistan`,
              },
              {
                text: "A shared sea needs shared rules.",
                bold: true,
              },
              {
                text: "In 2003, all five countries signed the Tehran Convention. It came into force in 2006. Its purpose was to give countries a common framework for:",
              },
              {
                text: `• Preventing pollution
                • Protecting biodiversity (the variety of life in the sea) 
                • Working together to monitor environmental conditions`,
              },
              {
                text: "It was an important step towards protecting the Caspian as one connected ecosystem.\n\n",
              },
              {
                text: "But only one agreement wasn’t enough. Over time, the five countries adopted additional protocols — agreements focused on specific environmental challenges, where each agreement addresses a different part of the problem.",
              },
              {
                text: "They cover:",
              },
              {
                text: `• Responding to oil spill emergencies
                • Reducing pollution coming from land
                • Protecting wildlife and biodiversity
                • Assessing how human activities and major projects could affect the environment`,
              },
              {
                text: "What happens when one country’s project affects another?",
                bold: true,
              },
              {
                text: "In November 2025, a new protocol on environmental impact assessments in a transboundary context came into force. In simple terms, it means that when a major infrastructure project in one country could affect the environment of another, its potential consequences should be assessed. This creates a framework for countries to consider environmental impacts that go beyond their own borders.",
              },
              {
                text: "The Caspian Sea is also home to a species that needs urgent attention.",
                bold: true,
              },
              {
                text: "For example, the Caspian seal is classified as Endangered on the IUCN Red List, meaning it faces a high risk of extinction in the wild. Scientists have developed a regional conservation action plan to address several threats:",
              },
              {
                text: `• Seals being killed as a result of human activities,
                • Accidentally getting caught in fishing nets (bycatch)
                • Losing important natural habitats where they live and rest`,
              },
              {
                text: "What is being done closer to home?",
                bold: true,
              },
              {
                text: "In Aktau, Kazakhstan, the Caspian Seal Research and Rehabilitation Center helps injured seals and animals found stranded along the coast. Its work includes:",
              },
              {
                text: `• Rescuing seals
                • Providing care and rehabilitation to help them recover
                • Sharing instructions on how to report a seal in distress`,
              },
              {
                text: "The centre also has a volunteer programme, so people can contact it directly to find out how they can get involved.",
              },
              {
                text: "But can all these efforts stop the sea from shrinking?",
                bold: true,
              },
              {
                text: "Not on their own. International agreements, wildlife protection and rescue programmes are important, but they cannot independently stop the Caspian’s water level from falling.",
              },
              {
                text: "Its future also depends on long-term decisions about:",
              },
              {
                text: `• How water resources are used
                • How much water reaches the sea through rivers
                • How natural habitats are protected
                • How development along the coastline is managed`,
              },
              {
                text: "Progress matters. But there is still a long way to go.",
                bold: true,
              },
              {
                text: "International agreements create rules and opportunities for countries to cooperate. But signing an agreement does not automatically restore a damaged ecosystem. The same goes for Caspian seal conservation: programmes are helping protect the species, but they have not yet solved the problem of habitat loss.",
              },
              {
                text: "That is why protecting the Caspian requires more than individual projects. It requires long-term cooperation and decisions that address the causes of environmental change.",
              },
            ],
          },
          next: {
            blocks: [
              { text: "A Shoreline Still in Motion.", bold: true },
              {
                text: "The Caspian’s future is not only a question of how far the water will retreat. It is also a question of what will remain connected when it does.",
              },
              {
                text: "Will seals find suitable places to rest and reproduce as familiar islands and coastal habitats change? How will shallower water affect wetlands, fish and the communities that depend on the sea? And can the five countries coordinate water management and environmental protection quickly enough to respond to a change that does not stop at national borders?\n\n",
              },
              {
                text: "There are no clear answers to these questions yet. But one thing is clear: although the Caspian Sea is shared by five countries, its future depends not only on governments and environmental agreements, but also on the choices ordinary people make along its shores and rivers.",
              },
              { heading: "WANT TO BE INVOLVED?" },
              {
                runs: [
                  { text: "• " },
                  {
                    text: "Caspian Seal Research and Rehabilitation Center",
                    bold: true,
                  },
                  {
                    text: " — The center welcomes inquiries from people interested in volunteering and supporting its work. You can learn more on its ",
                  },
                  {
                    text: "volunteer page",
                    url: "https://caspiansealrrc.com/volunteer/",
                  },
                  { text: " or contact the team at " },
                  {
                    text: "caspianseals@saby.kz",
                    url: "mailto:caspianseals@saby.kz",
                  },

                  { text: ".\n• " },
                  { text: "IDEA (Azerbaijan)", bold: true },
                  {
                    text: " — join a volunteer network that takes part in regular beach clean-ups. ",
                  },
                  {
                    text: "Become a volunteer",
                    url: "https://caspiansealrrc.com/volunteer/",
                  },

                  { text: ".\n• " },
                  { text: "EcoHub (Azerbaijan)", bold: true },
                  { text: " — follow the annual " },
                  { text: "Protect the Caspian", italic: true },
                  {
                    text: " campaign and ask about upcoming clean-up events. ",
                  },
                  {
                    text: "Visit EcoHub",
                    url: "https://ecohub.az/eng/projects",
                  },

                  { text: ".\n• " },
                  { text: "Caspian Sea Action Week (Kazakhstan)", bold: true },
                  {
                    text: " — follow announcements for future environmental actions along Kazakhstan’s Caspian coast. ",
                  },
                  { text: "Official updates", url: "https://www.gov.kz/" },
                  { text: "." },
                ],
              },
            ],
          },
        },
      },
      // taldykol: {
      //   layout: "photo-story",
      //   title: "The Caspian Sea",
      //   tagline: "“An Inland Sea with Its Own World”",
      //   sections: {
      //     story: {
      //       blocks: [
      //         {
      //           heading: "What is this place?",
      //           text: `Сюда вставь новый текст из макета.`,
      //         },
      //       ],
      //     },
      //     change: { blocks: [] },
      //     response: { blocks: [] },
      //     next: { blocks: [] },
      //   },
      // },
      tengiz: {
        // TENGIZ
        layout: "photo-story",
        title: "The Tengiz",
        tagline: "“A Place to Raise the Next Generation”",
        sections: {
          story: {
            hero: { file: "tengiz.jpg", alt: "Lake Tengiz and its shoreline" },
            type: "Type: Bitter-saline, endorheic (landlocked/non-flowing) lake",
            blocks: [
              {
                heading: "What is this place?",
                text: "Every year, flamingos arrive at Lake Tengiz, far from the sea, in the open steppe of central Kazakhstan. The lake is salty and shallow, with low islands and muddy shores that can seem almost bare against the wide horizon. Yet these unassuming islands offer something essential: places where flamingos can gather and nest, including at one of the northernmost breeding sites of the species.",
              },
              {
                heading: "Why does it matter?",
                text: "For flamingos, Tengiz is not simply somewhere to find food along the way. It is a place to raise their young. During the breeding season, the lake’s islands become nesting grounds, with flamingos gathering in colonies and feeding in the surrounding waters. The wider Tengiz–Korgalzhyn wetlands also support pelicans, ducks, geese, and many other waterbirds, each relying on different parts of this network of lakes and marshes.",
              },
            ],
          },
          change: {
            blocks: [
              {
                heading: "Status",
                text: "Declining water-level trend documented; wetland habitats and flamingo nesting conditions require continued attention.",
              },
              {
                heading: "Current phase",
                text: "Water-management measures ongoing in 2026 to support wetland habitats and flamingo breeding areas; long-term monitoring continues.\n\nLocated in the dry steppe, Tengiz lake naturally expands and shrinks depending on how much snow melts, how much rain falls and how much water evaporates. As the water level changes, so does the landscape: open water, muddy shores and the low islands where birds build their nests.",
              },
              {
                text: "But not all changes in Tengiz's history were caused by nature.",
                bold: true,
              },
              {
                text: "During the 1950s and 1960s, dams built across waterways in Central Kazakhstan changed how water reached the region’s lakes. These changes contributed to the drying of Tengiz and other wetlands. As suitable places for feeding and nesting disappeared or shifted, flamingo numbers declined sharply, and their breeding colonies moved to different locations.",
              },
              {
                photo: {
                  file: "flamingo-tengiz.png",
                },
              },
              {
                text: "But, Tengiz’s story did not end with these changes. Over the following decades, the lake became an established breeding centre for flamingos in northern Eurasia. Yet its water levels continued to rise and fall.\n\n",
              },
              {
                text: "What satellite images reveal:",
                bold: true,
              },
              {
                text: "A scientific study published in 2024 examined satellite observations of the region from 2006 to 2019.\nIt identified several periods when the area covered by water changed. The combined surface area of the lakes decreased between 2006 and 2013, then increased again in the years that followed. For the salty Tengiz lakes, these changes were influenced not only by natural conditions but also by human activities, including occasional breaches in the dams that hold water back.",
              },
              {
                text: "Why the amount of water matters?",
                bold: true,
              },
              {
                text: "Changes in water levels can affect flamingos in different ways.\nToo little water can reduce the areas where birds find food or change the availability of what they eat. But too much water can also create problems by flooding the low islands where flamingos build their nests. Even changes in salinity matter. They can affect the small aquatic organisms that waterbirds depend on for food.",
              },
              {
                text: "What changing water levels do not tell us?",
                bold: true,
              },
              {
                text: "There is an important distinction between changes in the lake’s size and changes in its wildlife. A smaller area of water does not automatically mean fewer flamingos or less successful breeding. The same applies when the lake expands.\nTo understand what is happening to the birds, scientists also need separate data on their populations, nests and chicks. Satellite images can show us how the lake changes. But understanding how those changes affect its wildlife requires looking beyond the water alone.",
              },
            ],
          },
          response: {
            blocks: [
              {
                text: "The Korgalzhyn State Nature Reserve was established in 1968 to protect the region’s steppe and wetland ecosystems. In 1976, the Tengiz–Korgalzhyn lake system received international recognition under the Ramsar Convention, which focuses on the conservation and wise use of wetlands. The area later became part of the UNESCO World Heritage property Saryarka – Steppe and Lakes of Northern Kazakhstan, inscribed in 2008.",
              },
              {
                text: "Protection also depends on research.",
                bold: true,
              },
              {
                text: "Reserve specialists monitor wildlife and ecosystems, including through bird counts. In autumn 2026, the reserve announced a seasonal survey of migratory birds, running from 21 September to 23 October. Such observations help document how birds use the wetland over time.",
              },
              {
                photo: {
                  file: "tengiz-response.png",
                },
              },
            ],
          },
          next: {
            blocks: [
              {
                text: "What will the Next Generation find?",
                bold: true,
              },
              {
                text: "The future of Tengiz will not be decided by a single water level or one season of successful nesting. It will depend on whether the lake can continue to provide the right conditions across changing years.",
              },
              {
                heading: "Some questions remain open.\n",
                text: "When islands become flooded or feeding conditions shift, do the birds move to other parts of the lake? And how much of the change comes from natural climate variability, compared with human alterations to the flow of water?",
                text: "Answering these questions takes more than a photograph of the lake or a count of the birds in one year. It requires observations collected over time, comparisons between seasons and evidence that connects water conditions with breeding outcomes.",
              },
              {
                heading: "WANT TO DO MORE THAN LEARN ABOUT TENGIZ?",
                text: `You can start by connecting with organisations that work to protect Kazakhstan’s wildlife and wetlands:`,
              },
              {
                text: `• Korgalzhyn State Nature Reserve — contact the reserve to ask about approved conservation activities, educational initiatives or opportunities to support its work.`,
                links: [
                  {
                    icon: "web",
                    label: "https://korgalzhynkorygy.kz/",
                    url: "https://korgalzhynkorygy.kz/",
                  },
                ],
              },
              {
                text: `• Association for the Conservation of Biodiversity of Kazakhstan — volunteers can contribute to bird surveys, habitat monitoring, wildlife photography and environmental education. Membership is required for its volunteer programme.`,
                links: [
                  {
                    icon: "email",
                    prefix: "Email:",
                    label: "acbk@acbk.kz",
                    url: "mailto:acbk@acbk.kz",
                  },
                ],
              },
            ],
          },
        },
      },
    },
    info: {
      about: {
        title: "About Miyathara",
        paragraphs: [
          "Water has more stories than we see on a map.",
          "Miyathara is an interactive space for exploring the stories of water. Beginning with Kazakhstan, it brings together the history of water bodies, the changes affecting them, and the efforts shaping their future.",
          "By looking beyond the surface, we hope to turn curiosity into understanding — and understanding into a deeper sense of care for the water and the world around us.",
        ],
      },
      guide: {
        title: "How it works",
        paragraphs: [
          "Explore water bodies through an interactive map. Each place opens a window into its story — from its significance and different changes to ongoing efforts and what may come next.",
          ["Discover", "Choose a water body and learn why it matters."],
          ["Explore", "Follow its history and discover how it has changed."],
          [
            "Understand",
            "Learn about the responses, research, and efforts connected to it.",
          ],
          [
            "Look ahead",
            "Explore what remains unresolved and find meaningful ways to learn more or take action.",
          ],
        ],
      },
    },
    caspian: {
      title: "The Caspian Sea",
      tagline: "“An Inland Sea with Its Own World”",
      chaptersLabel: "Caspian Sea chapters",
      storyLabel: "The Caspian Sea story",
      chapters: ["The story", "The Change", "The response", "Next chapter"],
      fact: ["The world’s ", "largest lake", " by surface area"],
      caption: "A lake larger than an entire country — Germany.",
      germany: "Germany",
      seal: "Caspian seal",
      unit: "km²",
      story:
        "Type: Endorheic basin (an enclosed inland body of water with no natural outflow to the ocean)\n\nWhat is this place?\nThe Caspian Sea is so vast that its opposite shore can disappear from view, making it feel almost like an ocean. Yet it has no connection to the world’s oceans. Despite its enormous size — larger than Germany — it is completely enclosed by land and shared by five countries.\n\nBut the Caspian is not the same everywhere. In the north, shallow waters spread into bays, reed beds and wetlands, while farther south the sea becomes much deeper. Its waters are fed by rivers flowing from distant lands, including the Volga, the largest river in Europe. All of this makes the Caspian a remarkable ecosystem, shaped by both its vast size and the many landscapes connected to it.\n\nWhy does it matter?\nThe Caspian Sea is home to wildlife found nowhere else on Earth. One example is the Caspian seal, the only marine mammal living in the sea. Each year, seals gather on the ice in the northern Caspian to give birth to their pups. As the seasons change, they move through different parts of the sea.\n\nThe Caspian is also home to sturgeon, ancient fish that have lived in these waters for millions of years. Some species travel upstream into rivers to spawn, making the health of those rivers closely connected to the future of the fish — and the sea itself.\n\nBeyond its wildlife, the Caspian supports communities across five countries. Fishing has provided food and livelihoods for generations, while ports and shipping routes connect coastal cities and link the region to international trade. \n\nFor millions of people and countless plants and animals, the Caspian Sea is not just a beautiful landscape. It is part of the world they depend on every day.",
      change: "Lalala",
    },
  },
  ru: {
    lakeChaptersLabel: "Главы о водоёме",
    emptyChapter: "В этой главе пока нет материалов.",
    code: "РУС",
    title: "Miyathara — Водоёмы Казахстана",
    tagline: "Истории воды: миры, которые стоит открыть",
    hero: ["Откройте", " для себя ", "водоёмы Казахстана"],
    mapLink: "К карте",
    siteInfo: "Информация о проекте",
    language: "Язык",
    aboutLink: "О проекте",
    guideLink: "Как это работает",
    mapLabel: "Карта водоёмов Казахстана",
    back: "В начало страницы",
    zoom: "Масштаб карты",
    zoomIn: "Увеличить масштаб",
    zoomOut: "Уменьшить масштаб",
    waterBodies: "Водоёмы",
    collapse: "Свернуть список водоёмов",
    expand: "Открыть список водоёмов",
    search: "Поиск водоёмов",
    placeholder: "Найти водоём",
    noResults: "Водоёмы не найдены.",
    close: "Закрыть",
    closeLake: "Закрыть карточку водоёма",
    country: "Казахстан",
    lakes: {
      alakol: ["Алаколь", "Жетысуская область"],
      aral: ["Аральское море", "Кызылординская область"],
      balkhash: ["Балхаш", "Балхаш"],
      burabay: ["Бурабай", "Акмолинская область"],
      caspian: ["Каспийское море", "Мангистауская область"],
      taldykol: ["Малый Талдыколь", "Астана"],
      tengiz: ["Тенгиз", "Акмолинская область"],
    },
    lakeDetails: {
      alakol: {
        layout: "photo-story",
        title: "Озеро Алаколь",
        tagline: "«Передышка в пути»",
        sections: {
          story: {
            hero: { file: "alakol.png", alt: "Озеро Алаколь и его берег" },
            type: "Тип: внутреннее солёное озеро",
            blocks: [
              {
                heading: "Что это за место?",
                text: "Представьте, что вы добрались до Алаколя, миновав сухие степи и далёкие горы. Под открытым небом раскинулось солёное озеро, которое питают реки с Джунгарского Алатау. За ним Джунгарские ворота открывают путь через горы в Китай. На первый взгляд это тихий уголок Казахстана, но его история выходит далеко за его пределы.",
              },
              {
                heading: "Почему это важно?",
                text: "Для перелётной птицы Алаколь — возможность остановиться, найти корм и набраться сил перед дальнейшим полётом. Водно-болотные угодья дают приют многим птицам, в том числе редкой реликтовой чайке, которая здесь гнездится. На карте это всего одно озеро, а для этих путешественников оно жизненно важно. Сохранить его — значит позаботиться о том, чтобы птицам было где приземлиться по возвращении.",
              },
              {
                photo: { file: "alakol-story.png" },
              },
            ],
          },
          change: {
            blocks: [
              {
                heading: "Статус",
                text: "Изменения окружающей среды зафиксированы",
              },
              {
                heading: "Текущая ситуация",
                text: "Уровень озера снижается. Зафиксировано очень мало гнездящихся пар реликтовой чайки.",
              },
              {
                stats: {
                  title: "Зафиксированные гнездящиеся пары реликтовых чаек",
                  items: [
                    { year: "1977", value: "до 1200" },
                    { year: "2023", value: "3" },
                    { year: "2024", value: "5" },
                  ],
                },
              },
              {
                text: "Птица, которая когда-то гнездилась здесь в гораздо большем количестве, теперь редко встречается в местах гнездования на озере.\n\n",
              },
              {
                text: "Меняется и само озеро. Спутниковые измерения показывают, что с 2016 по 2026 год уровень воды в Алаколе снизился. Более ранние исследования также зафиксировали заметные изменения на отдельных участках береговой линии с 1990 по 2018 год.",
              },
              {
                text: "Эти изменения связаны со сложным сочетанием природных процессов и человеческого воздействия. При этом имеющиеся данные не позволяют установить, что снижение уровня воды стало причиной сокращения колонии чаек. Понимание этих изменений — важный первый шаг к защите природы Алаколя.",
              },
            ],
          },
          response: {
            blocks: [
              {
                text: "Сохранить место для дикой природы",
                bold: true,
              },
              {
                text: "Алаколь — дом для животных, которым нужна защита. Среди них реликтовая чайка, редкая птица, которая гнездится на островах Аралтобе.",
              },
              {
                text: "Чтобы защитить этих птиц и их местообитания, в 1998 году Казахстан создал Алакольский государственный природный заповедник. В охраняемую зону входят дельта реки Тентек и острова, где гнездятся чайки.",
              },
              {
                text: "Значение этой озёрной системы выходит за пределы Казахстана. В 2009 году систему озёр Алаколь–Сасыкколь признали водно-болотным угодьем международного значения по Рамсарской конвенции. В 2013 году Алакольский заповедник также вошёл во Всемирную сеть биосферных резерватов ЮНЕСКО.",
              },
              {
                text: "Охрана не сводится к выделению территории. Сотрудники заповедника наблюдают за животными и проводят природоохранную работу по всей территории. Доступ на три охраняемых острова — Киши, Орта и Улькен Аралтобе — ограничен, чтобы не тревожить птиц, особенно в период гнездования. Исключение — Киши Аралтобе, где разрешён экотуризм.",
              },
              {
                text: "Эти меры защищают важные места гнездования и размножения. Постоянные наблюдения также помогают исследователям понять, как со временем меняется численность птиц и как они реагируют на перемены в окружающей среде.",
              },
            ],
          },
          next: {
            blocks: [
              {
                text: "У Алаколя уже есть охраняемые территории, международное признание и люди, которые берегут его природу. Однако проблемы остаются. Малое число гнездящихся пар реликтовых чаек в последние годы и изменения уровня воды показывают, почему так важно продолжать исследования и природоохранную работу.",
              },
              {
                text: "Будущее зависит от того, что мы узнаем об этих изменениях, насколько эффективно защитим важные местообитания и сможет ли озеро и дальше поддерживать жизнь зависящих от него животных. История Алаколя продолжается. Найдут ли следующие поколения птиц здесь прежнее место для отдыха?",
              },
              {
                text: "Беречь Алаколь могут не только учёные и природоохранные специалисты. Всем, кому небезразлично его будущее, под силу поддержать природоохранную работу, узнать о местных инициативах или стать волонтёром.",
              },
            ],
          },
        },
      },
      aral: {
        layout: "photo-story",
        title: "Аральское море",
        tagline: "«Море, ставшее пустыней»",
        sections: {
          story: {
            hero: { file: "aral.png", alt: "Аральское море и его берег" },
            type: "Тип: бессточное озеро с солёной и солоноватой водой, распавшееся на меньшие остаточные водоёмы",
            blocks: [
              {
                heading: "Что это за место?",
                text: "Представьте, что вы стоите на берегу Аральского моря. Впереди до горизонта тянется синяя гладь, по которой идут рыбацкие лодки. Среди пыльных равнин и далёких пустынь Центральной Азии такая картина кажется почти невероятной.",
              },
              {
                text: "Между Казахстаном и Узбекистаном лежит Аральское море — внутреннее озеро, которое питают две крупные реки, Сырдарья и Амударья. Спускаясь с далёких гор, эти реки когда-то несли воду через засушливые равнины к морю.\n",
              },
              {
                text: "Сегодня знакомый пейзаж изменился до неузнаваемости. Берег отступил настолько, что места, прежде стоявшие у воды, теперь оказались далеко в глубине суши. Местами море уступило место Аралкуму — новой пустыне, возникшей на бывшем морском дне.",
              },
              {
                photo: {
                  file: "aralkum.png",
                  caption: "Аралкум — самая молодая пустыня в мире",
                },
              },
              {
                heading: "Почему это важно?",
                text: "Когда-то вокруг Аральского моря кипела жизнь. Его воды поддерживали развитое рыболовство, давали жителям региона пищу, работу и средства к существованию.",
              },
              {
                text: "Значение моря выходило далеко за пределы самой воды. Оно связывало далёкие горы, речные системы, водно-болотные угодья и поселения в единую экологическую сеть. Когда море стало исчезать, последствия распространились за пределы прежнего берега и затронули окружающую природу и повседневную жизнь людей.",
              },
            ],
          },
          change: {
            blocks: [
              {
                heading: "Статус",
                text: "Зафиксированы масштабные экологические изменения",
              },
              {
                heading: "Текущая ситуация",
                text: "Северный Арал восстанавливается. Южный бассейн в основном высох, а с обнажённого дна по-прежнему разносится солёная пыль.",
              },
              {
                text: "Когда-то Аральское море было трудно не заметить на карте. В 1960 году оно занимало около 68 500 км² и было четвёртым по величине озером мира. Площадь его вод превышала площадь многих стран, например Латвии или Литвы.",
              },
              {
                text: "Но за следующие десятилетия эта огромная водная гладь начала исчезать.",
              },
              {
                text: "В 1960-е годы Советский Союз стал отводить всё больше воды из Сырдарьи и Амударьи для орошения полей, прежде всего хлопковых. Каналы и оросительные системы забирали воду, прежде чем она успевала дойти до моря.",
              },
              {
                text: "Сначала изменения могли выглядеть незначительными. Но из года в год в море поступало меньше воды, чем испарялось. Берег начал отступать. Прежнее дно стало сушей, а рыбацкие лодки остались далеко от воды.",
              },
              {
                areaLoss: {
                  before: { year: 1960, area: 68500 },
                  after: { year: 2018, area: 8300 },
                  caption: "первоначальной площади утрачено",
                  unit: "км²",
                  lostLabel: "Утрачено",
                  remainingLabel: "Осталось",
                },
              },
              {
                text: "По мере усыхания моря оставшаяся вода становилась всё солонее. Многие местные виды рыб перестали выживать, и рыболовство, которое кормило тысячи людей, пришло в упадок.",
              },
              {
                shoreline: {
                  title: "Отступление береговой линии",
                  distance: 150,
                  unit: "километров",
                  caption:
                    "Береговая линия отступила на расстояние до 150 километров, и портовые города оказались вдали от воды.",
                },
              },
              {
                text: "Последствия распространились далеко за пределы береговой линии.",
              },
              {
                text: "На обнажившемся дне осталась смесь соли, песка и остатков сельскохозяйственных веществ. Ветер начал разносить пыль с новой пустыни по окрестностям. В ней обнаруживались остатки пестицидов и других агрохимикатов, накопившихся на бывшем дне.",
              },
              {
                text: "Море, которое прежде поддерживало жизнь вокруг себя, теперь оставляло после себя новый источник нагрузки на окружающую среду.",
              },
              {
                photo: {
                  file: "comparison.png",
                  alt: "Спутниковые снимки Аральского моря в 1960 и 2018 годах",
                  caption: ["1960", "2018"],
                },
              },
              {
                text: "Пожалуй, особенно поражает, как долго продолжались изменения, прежде чем их полные последствия стали широко известны. Море менялось постепенно, десятилетиями, а решения о воде принимались далеко от людей, живших на его берегах.",
              },
              {
                text: "Сегодня Аральское море распалось на отдельные остаточные водоёмы. Южная часть в основном пересохла, а северная, расположенная в Казахстане, частично восстановилась.",
              },
            ],
          },
          response: {
            blocks: [
              {
                text: "Одним из важнейших шагов стало строительство Кокаральской плотины в 2005 году при поддержке Всемирного банка и правительства Казахстана.",
              },
              {
                text: "Плотина отделила северную часть моря от южного бассейна и помогла удерживать воду Сырдарьи в Северном Арале, ограничив её сток на юг.",
              },
              {
                photo: {
                  file: "aral-nasa.png",
                  caption: "22 августа 2017 года, NASA",
                },
              },
              {
                text: "С подъёмом уровня воды её солёность снизилась, а условия для рыб улучшились. Рыболовство постепенно возродилось, и часть местных жителей получила возможность восстановить свои источники дохода.\n\nДругие меры включают восстановление участков дельты Сырдарьи, улучшение управления водными ресурсами и посадку саксаула на обнажившемся дне, чтобы уменьшить перенос соли и пыли.\n\nЭти меры не восстанавливают всё море, но показывают, что целенаправленные природоохранные действия дают измеримый результат.",
              },
            ],
          },
          next: {
            blocks: [
              {
                text: "Северная часть моря показала, что восстановление возможно, но южный бассейн ждёт гораздо более трудное будущее. Оставшиеся экосистемы, обнажившееся дно и местные жители всё ещё сталкиваются с последствиями многолетнего отвода воды.",
              },
              {
                text: "Остаётся и более широкий вопрос: как пользоваться реками, питающими Аральское море, сохраняя при этом достаточно воды для экосистем ниже по течению?",
              },
              {
                text: "Чтобы восстановить море, нужно и вернуть воду, и научиться по-новому ею распоряжаться.",
              },
              {
                text: "История Арала напоминает, что перемены в природе не всегда происходят внезапно. Иногда их вызывают привычные решения и действия, последствия которых становятся очевидными лишь со временем.",
              },
              {
                text: "Эта история показывает, к чему приводит отношение к природе как к неисчерпаемому ресурсу. Решения, принятые без учёта долгосрочных последствий, способны изменить целые ландшафты, нарушить работу экосистем и затронуть будущие поколения. Некоторые потери могут оказаться необратимыми.",
              },
              {
                text: "Этот урок нельзя игнорировать: важно ценить то, что у нас есть, и брать на себя ответственность за его сохранение, пока последствия не затронули нас самих.",
              },
              {
                heading: "ХОТИТЕ ПОМОЧЬ?",
                text: "Узнайте больше об этих инициативах и о том, как можно внести свой вклад.",
              },
              {
                heading:
                  "1. Присоединитесь к волонтёрскому сообществу Aral Tenizi",
              },
              {
                text: "Поддержите местные экологические инициативы в Приаралье.",
              },
              {
                text: "Сообщество Aral Tenizi объединяет сотни участников и волонтёров, которым небезразличны экологические проблемы региона.",
              },
              {
                text: "Если хотите помочь, свяжитесь с организацией и узнайте о текущих мероприятиях, местных проектах и возможностях для волонтёров.",
              },
              {
                lead: "Как принять участие:",
                text: "Свяжитесь с организацией напрямую и спросите, набирают ли сейчас волонтёров.",
              },
              {
                links: [
                  {
                    icon: "web",
                    prefix: "Aral Tenizi на платформе Tadamon:",
                    label:
                      "https://tadamon.community/organisations/obshestvennoe-obedinenie-aral-tenizi",
                    url: "https://tadamon.community/organisations/obshestvennoe-obedinenie-aral-tenizi",
                  },
                  {
                    icon: "email",
                    prefix: "Эл. почта:",
                    label: "aicyltan.kz@mail.ru",
                    url: "mailto:aicyltan.kz@mail.ru",
                  },
                ],
              },
              {
                heading: "2. Примите участие в GREEN ARAL: Volunteers for Life",
              },
              { text: "Станьте частью растущего движения эковолонтёров." },
              {
                text: "GREEN ARAL — международная инициатива, которая объединяет молодёжь, волонтёров и организации из Казахстана и соседних стран ради охраны природы Приаралья.",
              },
              {
                text: "Инициатива занимается экологическим просвещением, сотрудничеством и практическими проектами в интересах региона. Первая международная волонтёрская неделя началась в Кызылорде 6 ноября 2026 года и объединила волонтёров из Казахстана, Узбекистана и Кыргызстана.",
              },
              {
                lead: "Как принять участие:",
                text: "Следите за объявлениями Национальной волонтёрской сети и местных организаторов о будущих мероприятиях и возможностях принять участие.",
              },
              {
                links: [
                  {
                    icon: "web",
                    prefix: "Подробнее о GREEN ARAL 2026:",
                    label:
                      "https://www.gov.kz/org/kyzylorda/press/news/details/1313976?lang=ru",
                    url: "https://www.gov.kz/org/kyzylorda/press/news/details/1313976?lang=ru",
                  },
                ],
              },
              { heading: "3. Узнайте о Летней школе Аральского моря" },
              {
                text: "Узнайте больше о воде, изменении климата и будущем Центральной Азии.",
              },
              {
                text: "Летняя школа Аральского моря, которую организует Казахстанско-Немецкий университет (DKU), объединяет молодых людей, интересующихся экологическими проблемами Центральной Азии.",
              },
              {
                text: "Программа сочетает лекции, дискуссии и выезды по бассейну Аральского моря. Участники изучают изменение климата, управление водными ресурсами, продовольственную безопасность и социально-экономические трудности местных жителей. На выездах можно познакомиться с местными организациями и напрямую пообщаться с людьми, работающими в регионе.",
              },
              {
                text: "Школа 2026 года прошла в августе, и приём заявок завершён. За объявлениями о следующих школах можно следить на странице программы.",
              },
              {
                lead: "Как принять участие:",
                text: "Обратитесь в Центр природных ресурсов и устойчивого развития DKU, чтобы узнать о следующей школе и требованиях к заявке.",
              },
              {
                links: [
                  {
                    icon: "web",
                    prefix: "Подробнее о Летней школе Аральского моря:",
                    label:
                      "https://crs.dku.kz/ru/osnovnye-napravleniya/programma-po-vodnym-resursam-i-klimatu/letnyaya-shkola-na-aralskom-more/",
                    url: "https://crs.dku.kz/ru/osnovnye-napravleniya/programma-po-vodnym-resursam-i-klimatu/letnyaya-shkola-na-aralskom-more/",
                  },
                  {
                    icon: "email",
                    prefix: "Эл. почта:",
                    label: "crs@dku.kz",
                    url: "mailto:crs@dku.kz",
                  },
                ],
              },
            ],
          },
        },
      },

      balkhash: {
        layout: "photo-story",
        title: "Балхаш",
        tagline: "«Одно озеро — два характера»",
        sections: {
          story: {
            type: "Тип: крупное бессточное озеро",
            blocks: [
              {
                heading: "Что это за место?",
                text: "На первый взгляд Балхаш выглядит как единое огромное озеро. Но если присмотреться, обнаружится необычная особенность: в западной части вода пресная, а в восточной — намного солонее.",
              },
              {
                text: "Две части соединены узким проливом, хотя свойства воды в них сильно различаются. Благодаря этому контрасту Балхаш — одно из самых необычных крупных озёр Центральной Азии.",
              },
              {
                text: "Озеро находится на юго-востоке Казахстана между обширной казахской степью и горными хребтами Тянь-Шаня и Джунгарского Алатау. В него впадает несколько рек, и особенно важную роль играет Или.",
              },
              {
                text: "Или берёт начало в горах Китая, течёт по Илийской долине и территории Казахстана, а перед впадением в Балхаш разветвляется на сеть протоков и водно-болотных угодий.",
              },
              {
                stats: {
                  variant: "rank",
                  title: "Место по площади поверхности",
                  items: [
                    { label: "по величине в Азии", value: "03" },
                    { label: "по величине в мире", value: "15" },
                  ],
                },
              },
              { photo: { file: "balkhash-story.png" } },
              { heading: "Почему это важно?" },
              {
                text: "Озеро — часть гораздо более обширной природной системы. Его вода поддерживает дельту Или, один из важнейших водно-болотных ландшафтов региона. Камыши, озёра и речные протоки создают здесь места обитания для птиц, рыб и других животных.",
              },
              {
                text: "Пресная вода, поступающая в западную часть Балхаша, тоже помогает поддерживать необычный баланс между двумя половинами озера.",
              },
              {
                text: "Облик этого места формирует и само озеро, и всё, с чем оно связано: горный снег и лёд, реки, водно-болотные угодья и окружающие засушливые земли.",
              },
            ],
          },
          change: {
            blocks: [
              {
                heading: "Статус",
                text: "Зафиксированы нагрузки на водный баланс и уязвимость экосистем",
              },
              {
                heading: "Текущая ситуация",
                text: "По состоянию на 2026 год уровень воды стабилен. В долгосрочной перспективе озеро остаётся уязвимым из-за зависимости от речного притока, водопользования и изменений в питании рек ледниками.",
              },
              { text: "Всё, что доходит до озера", bold: true },
              {
                text: "Представьте, что вы идёте от Балхаша вверх по течению Или.",
              },
              {
                text: "Вы пройдёте через дельту, пересечёте казахстанские земли и направитесь к горам. В конце концов вы доберётесь до верховьев реки в Китае.",
              },
              {
                text: "Этот путь показывает одну из главных уязвимостей Балхаша: озеро сильно зависит от воды, которая проходит огромное расстояние, прежде чем в него попасть.",
              },
              {
                text: "Или даёт примерно 70–80% воды, поступающей в Балхаш. Значит, перемены за сотни километров выше по течению в конечном итоге могут сказаться на самом озере.",
              },
              {
                text: "Часть этой воды образуется при таянии снега и ледников Тянь-Шаня. С повышением температуры ледники сокращаются. Ускоренное таяние может временно увеличить речной сток. Но ледники служат естественными запасами воды, и по мере потери льда их способность питать реки в долгосрочной перспективе уменьшается, особенно летом, когда спрос на воду высок.",
              },
              {
                text: "Ещё одна часть этого пути проходит за пределами Казахстана.",
              },
              {
                text: "Верхнее течение Или проходит по Китаю, где растущий спрос на воду со стороны сельского хозяйства, промышленности и городов влияет на объём стока ниже по течению. В Казахстане воду тоже используют, в том числе для орошения, а Капчагайское водохранилище регулирует сток до впадения реки в озеро.",
              },
              {
                lakeShape: {
                  file: "balkhash-outline.svg",
                  alt: "Контур озера Балхаш",
                  sides: [
                    {
                      title: "Западный Балхаш",
                      subtitle: "Мелководный · Пресный",
                    },
                    {
                      title: "Восточный Балхаш",
                      subtitle: "Глубокий · Солёный",
                    },
                  ],
                },
              },
              {
                waterUse: {
                  highlight: "≈80%",
                  caption: "притока воды в Балхаш обеспечивает река Или",
                  barTitle: "Использование воды",
                  parts: [
                    { label: "Казахстан", value: 42.7 },
                    { label: "Китай", value: 36.2 },
                    { label: "Не используется", value: 21.1 },
                  ],
                  source:
                    "Источник: Китайская академия наук, 17 ноября 2020 года. Эти оценки были опубликованы ранее. Метод их расчёта и отчётный период не были сверены с методологией ООН.",
                },
              },
              {
                text: "Будущее Балхаша зависит от решений в разных странах. Их последствия могут накапливаться на разных участках одной реки и менять объём воды, который в итоге достигает озера.",
              },
              { text: "Объём воды — лишь часть истории." },
              {
                text: "Протекая через населённые и промышленные районы, Или и другие реки могут переносить загрязняющие вещества. В исследовании трансграничной Или, опубликованном в 2025 году, изучали стойкие химические вещества, в том числе полихлорированные бифенилы (ПХБ), и изменения их концентрации и распределения вдоль реки. Эти вещества особенно опасны тем, что могут долго сохраняться в среде и накапливаться в живых организмах.",
              },
              {
                text: "Источники загрязнения есть и рядом с озером. На берегу, близ города Балхаш, работает крупный комплекс по переработке и выплавке меди. Исследователи обнаружили загрязнение тяжёлыми металлами в прилегающей промышленной зоне и указали на риск переноса загрязняющих веществ от мест хранения отходов к озеру.",
              },
              { photo: { file: "balkhash-change-factory.png" } },
              {
                text: "Промышленная деятельность на берегу может расшириться.",
              },
              {
                text: "Казахстан подписал с российской государственной компанией «Росатом» контракт на строительство своей первой атомной электростанции. Её планируют разместить у села Улькен на южном берегу Балхаша. Проект предусматривает два реактора суммарной мощностью 2 400 МВт.",
              },
              {
                text: "Как и другим крупным электростанциям, АЭС нужна вода для охлаждения. Возникают вопросы: сколько воды будет использовать станция, как будут обращаться с нагретой водой и как работа АЭС может повлиять на экосистему озера?",
              },
              {
                text: "Эти последствия ещё не установлены в полной мере. Подготовка проекта включает экологическую оценку и дальнейшие исследования площадки. Для защиты озера важно разобраться в возможных последствиях до начала работы станции.",
              },
              {
                text: "Нагрузку на Балхаш создают и повседневные действия людей.",
              },
              {
                text: "Каждое лето люди приезжают купаться и отдыхать на берегу. Такой отдых тоже оставляет след. Во время уборки в 2024 году водолазы департамента по чрезвычайным ситуациям области Жетісу подняли со дна озера вдоль десятикилометрового участка берега более 360 кг бытовых отходов, включая пластик, пакеты и стеклянные бутылки.",
              },
              { photo: { file: "balkhash-change-musor.png" } },
              {
                text: "Это напоминает, что на озеро влияют решения далеко вверх по течению, крупная промышленность и то, что люди оставляют после отдыха у воды.",
              },
            ],
          },
          response: {
            blocks: [
              {
                lead: "Чтобы защитить Балхаш, нужно смотреть за пределы его берегов.",
                text: "Озеро связано с гораздо более обширной системой рек, водно-болотных угодий и лесов. Чтобы его сохранить, нужно заботиться об этих экосистемах и о воде, которая поступает в озеро.",
              },
              {
                text: "Важный шаг был сделан в 2018 году, когда Казахстан создал Иле-Балхашский государственный природный резерват. Он охраняет ключевые участки дельты Или, в том числе водно-болотные угодья и тугайные леса — редкие леса вдоль рек. Эти места дают приют диким животным и помогают сохранять биоразнообразие региона. В резервате также проводят научные исследования и экологический мониторинг.",
              },
              {
                text: "Исследователи изучают изменения в экосистемах и следят за биоразнообразием. Их результаты помогают замечать изменения в природной среде и принимать решения о её охране.",
              },
              {
                text: "Одной охраны водно-болотных угодий недостаточно.",
                bold: true,
              },
              {
                text: "Озеро и его дельта зависят от вод Или. Река пересекает государственные границы, поэтому защита Балхаша требует сотрудничества стран, которые пользуются её водой.",
              },
              {
                text: "Поэтому особенно важно сотрудничество Казахстана и Китая. Страны работают над соглашением о распределении воды трансграничных рек. В марте 2025 года они подписали меморандум о сотрудничестве в управлении водными ресурсами. Это стало ещё одним шагом в управлении общими водами.",
              },
              {
                text: "Однако один важный вопрос остаётся открытым.",
                bold: true,
              },
              {
                text: "До сих пор нет обязательного международного соглашения, которое точно определяло бы, какой объём воды Китай должен пропускать в Казахстан, чтобы поддерживать озеро.",
              },
              {
                text: "Поэтому вопрос о том, сколько воды продолжит поступать в Балхаш, остаётся ключевым.",
              },
              { text: "Взгляд на 2040 год", bold: true },
              {
                text: "Ещё одна инициатива — разработка долгосрочного генерального плана сохранения Балхаша до 2040 года при поддержке французских организаций. Его цель — лучше понять работу всего бассейна озера и разработать меры по его защите и устойчивому развитию.",
              },
              {
                text: "Для защиты Балхаша нужно несколько решений.",
                bold: true,
              },
              {
                text: "Нужно сохранять природные местообитания, понимать изменения экосистем, управлять общими водными ресурсами и планировать на десятилетия вперёд. От каждого из этих усилий зависит, каким будет озеро в будущем.",
              },
            ],
          },
          next: {
            blocks: [
              {
                text: "История Балхаша поднимает важный вопрос: насколько хорошо мы понимаем природные системы, от которых зависим, прежде чем их менять?",
              },
              {
                text: "На равновесие озера могут влиять решения, принятые далеко вверх по течению, порой за годы до того, как их последствия станут видны. Когда изменения достигают берегов, предотвратить их куда труднее, чем заранее разобраться в их причинах.",
              },
              {
                text: "На равновесие озера могут влиять решения, принятые далеко вверх по течению, порой за годы до того, как их последствия станут видны. Когда изменения достигают берегов, предотвратить их куда труднее, чем заранее разобраться в их причинах.",
              },
              { heading: "ХОТИТЕ ПРИНЯТЬ УЧАСТИЕ?" },
              {
                text: "Чтобы больше узнать о Балхаше и помочь его сохранить, необязательно быть учёным. Познакомьтесь с этими возможностями, чтобы поддержать охрану природы и принять участие в изучении уникального озера.",
              },
              {
                text: "1. Станьте волонтёром Иле-Балхашского государственного природного резервата. Волонтёры могут убирать природные территории, высаживать саженцы, ухаживать за территорией резервата и помогать с экологическим мониторингом.",
              },
              {
                text: "Как принять участие: свяжитесь с отделом экологического просвещения резервата и узнайте о возможностях для волонтёров и условиях участия.",
              },
              {
                links: [
                  {
                    icon: "web",
                    prefix: "Страница для волонтёров резервата:",
                    label: "https://ile-balkhash.kz/en/for-volunteers",
                    url: "https://ile-balkhash.kz/en/for-volunteers",
                  },
                  {
                    icon: "email",
                    prefix: "Эл. почта:",
                    label: "ile-balkhash@mail.ru",
                    url: "mailto:ile-balkhash@mail.ru",
                  },
                ],
              },
              {
                text: "2. Следите за Care for Balkhash. Узнайте больше о регионе через исследования, образование и общественные проекты.",
              },
              {
                text: "Инициатива проводит образовательные мероприятия, открытые дискуссии, исследовательские поездки и проекты о водопользовании, биоразнообразии и изменении ледников.",
              },
              {
                text: "На некоторые программы объявляют открытый набор, поэтому возможности участвовать меняются в течение года.",
              },
              {
                text: "Как принять участие: следите за объявлениями и предстоящими мероприятиями или свяжитесь с организацией и спросите о будущих программах и волонтёрстве.",
              },
              {
                links: [
                  {
                    icon: "web",
                    prefix: "Подробнее о Care for Balkhash:",
                    label: "https://careforbalkhash.org",
                    url: "https://careforbalkhash.org",
                  },
                  {
                    icon: "email",
                    prefix: "Эл. почта:",
                    label: "balqashqa.qamqor@gmail.com",
                    url: "mailto:balqashqa.qamqor@gmail.com",
                  },
                ],
              },
              {
                text: "3. Узнайте об инициативе ЮНИСЕФ по воде и образованию. Посмотрите, как молодёжь может помочь сохранять водные ресурсы.",
              },
              {
                text: "В инициативу входят практические занятия, кружки и учебные материалы о воде, в том числе набор Su Sandygy. Участие обычно организуют школы и другие учебные заведения, вовлечённые в программу.",
              },
              {
                text: "Как принять участие: спросите в своей школе или учебном заведении, участвует ли оно в инициативе и можно ли присоединиться к занятиям о воде.",
              },
              {
                links: [
                  {
                    icon: "web",
                    prefix: "Подробнее об инициативе:",
                    label: "https://www.unicef.org",
                    url: "https://www.unicef.org",
                  },
                ],
              },
            ],
          },
        },
      },
      burabay: {
        layout: "photo-story",
        title: "Бурабай",
        tagline: "«Там, где степь меняет свой характер»",
        sections: {
          story: {
            type: "Тип: озеро в замкнутой котловине. В него впадают небольшие водотоки — река Сарыбулак и ручей Иманайский, а вытекает река Куркуреук.",
            blocks: [
              {
                heading: "Что это за место?",
                text: "Казахская степь простирается так далеко, что линия горизонта порой кажется непрерывной. В окрестностях Бурабая знакомый пейзаж меняется: вокруг синих озёр растут сосновые леса, а среди деревьев и холмов выступают округлые гранитные скалы. Одни стоят у самой воды, другие возвышаются над окрестностями. Облик этих мест создаёт соседство скал, леса и воды среди открытой степи.",
              },
              {
                heading: "Почему это важно?",
                text: "Среди озёр и лесов Бурабая соседствуют животные степей и лесов. Здесь обитает множество видов птиц и других животных. Благодаря своим пейзажам Бурабай стал одним из самых известных мест отдыха на природе в Казахстане. Сюда приезжают гулять по сосновым лесам, подниматься на смотровые площадки, купаться и исследовать озёра. Знакомство с природой вблизи — часть впечатления от поездки.",
              },
            ],
          },
          change: {
            blocks: [
              {
                heading: "Статус",
                text: "Зафиксированы колебания уровня воды в озёрах, ухудшение состояния отдельных участков берега и высокая нагрузка на популярные тропы.",
              },
              {
                heading: "Текущая ситуация",
                text: "Продолжаются мониторинг экосистем и регулирование туризма. По некоторым показателям в 2024 году наблюдалось частичное восстановление, однако нагрузка на уязвимые участки сохраняется.",
              },
              {
                text: "Спутниковые снимки помогают увидеть, как менялись озёра Бурабая. Исследование снимков за 1986–2016 годы показало, что суммарная площадь озёр в этом районе уменьшилась примерно на 7%. Изменения шли по-разному: одни озёра уменьшились, а площадь других постепенно перестала сокращаться или начала восстанавливаться.",
              },
              { text: "Одного снимка для полной картины мало.", bold: true },
              {
                text: "Более свежие спутниковые исследования тоже зафиксировали изменение площади озёр Бурабая, в том числе частичное восстановление в 2024 году после периода сокращения. Один снимок или замер даёт лишь часть информации. Состояние озера яснее видно по изменениям за много лет.",
              },
              {
                text: "Внимания в Бурабае требуют и другие части ландшафта.",
                bold: true,
              },
              {
                text: "Леса, каменистые склоны и берега озёр привлекают тех, кто хочет отдохнуть на природе. Чем больше посетителей, тем выше нагрузка на популярные тропы и доступные участки берега. Там, где люди часто ходят и отдыхают, растительность вытаптывается, почва оголяется и становится уязвимой для эрозии. Растениям сложнее восстановиться. Новое строительство в популярных местах усиливает нагрузку там, где озёра, леса и прилегающие земли тесно связаны.",
              },
              {
                text: "Последствия различаются от участка к участку.",
                bold: true,
              },
              {
                text: "По одному лишь изменению площади озера нельзя судить о состоянии всей экосистемы. Временный подъём уровня воды тоже не доказывает, что озеро полностью восстановилось.",
              },
              {
                text: "Бурабай может выглядеть так же, как запомнился посетителям. Сложнее понять, хватает ли берегам, лесам и диким животным времени и пространства для восстановления между визитами.",
              },
            ],
          },
          response: {
            blocks: [
              { text: "Оставить место для природы", bold: true },
              {
                text: "Задача Бурабая — организовать отдых так, чтобы сохранить природу, ради которой сюда приезжают.",
              },
              {
                text: "По данным региональных органов туризма, в 2025 году парк принял более 1,2 млн посетителей. Чтобы справиться с нагрузкой, здесь разрабатывают экологические маршруты и распределяют поток посетителей по большей территории. Цель — снизить нагрузку на самые уязвимые участки.",
              },
              {
                text: "Сотрудники патрулируют парк, убирают мусор и напоминают посетителям о правилах охраняемой территории. Например, за июнь 2026 года из парка вывезли около 336 тонн бытовых отходов. Это показывает, с какой нагрузкой парк сталкивается в разгар сезона.",
              },
              {
                text: "Эти меры помогают уменьшить ущерб на отдельных участках. Для решения остальных проблем нужна более длительная работа.",
              },
              {
                text: "Долгосрочная задача — понять, как связаны доступность воды, восстановление лесов, туризм и строительство. Эти данные помогут определить, какую нагрузку выдерживают разные части парка.",
              },
              {
                lead: "Что важно знать:",
                runs: [
                  {
                    text: "Объём собранного мусора показывает, что работа нужна постоянно, однако ",
                  },
                  {
                    text: "не доказывает, что загрязнение озёр уменьшилось",
                    underline: true,
                  },
                ],
              },
            ],
          },
          next: {
            blocks: [
              {
                text: "Останется ли Бурабай местом, куда хочется возвращаться?",
                bold: true,
              },
              {
                text: "Люди возвращаются в Бурабай ради знакомых пейзажей: сосновых лесов, силуэтов скал над водой, троп к смотровым площадкам и тишины озёр вдали от самых людных берегов.",
              },
              {
                text: "Во время короткой поездки пейзаж может казаться прежним. Тем временем уровень воды колеблется, растительность на оживлённых тропах вытаптывается, а нагрузка от миллионов посещений накапливается там, где природе трудно восстановиться.",
              },
              {
                text: "Главный вопрос — выдержат ли леса, озёра и берега нынешнюю нагрузку и оставят ли сегодняшние решения природе достаточно пространства для восстановления.",
              },
              {
                text: "На этот вопрос помогают ответить исследования и мониторинг. Важны и повседневные привычки. Посетители могут ходить по размеченным тропам, устраивать пикники в отведённых местах, забирать мусор и обходить места, где можно потревожить животных. Желающие сделать больше могут узнать об уборках и экологических мероприятиях у сотрудников национального парка или организаторов местных инициатив.",
              },
              {
                text: "Один из примеров — ежегодная акция «Марш парков». В её рамках биосферный резерват «Бурабай» проводил просветительские и экологические мероприятия со школами и местными жителями. В резервате можно узнать, какие события запланированы и открыты ли они для всех желающих.",
              },
              {
                text: "Будущее Бурабая зависит от того, удастся ли сохранить эти места открытыми для посетителей и при этом дать лесам восстановиться, а озёрам — сохранить свою экологическую ценность. От этого зависит, что мы увидим в следующую поездку.",
              },
              { heading: "ХОТИТЕ ПОМОЧЬ?" },
              {
                text: "• Биосферный резерват «Бурабай» проводил экологические и образовательные мероприятия с местными жителями и школами. Если хотите принять участие в подобных инициативах:\n\n",
                links: [
                  {
                    icon: "web",
                    prefix: "Посетите сайт:",
                    label:
                      "https://www.kazmab.kz/index.php/en/biosphere-reserves/current-proposals/burabay/description",
                    url: "https://www.kazmab.kz/index.php/en/biosphere-reserves/current-proposals/burabay/description",
                  },
                  {
                    icon: "email",
                    prefix: "Эл. почта:",
                    label: "rjashenko@kazmab.kz",
                    url: "mailto:rjashenko@kazmab.kz",
                    suffix:
                      "чтобы узнать о ближайших мероприятиях и возможностях для участия.",
                  },
                ],
              },
              {
                text: "• Государственный национальный природный парк «Бурабай» отвечает за охрану лесов, озёр и диких животных Бурабая.\n\n",
                links: [
                  {
                    icon: "web",
                    prefix: "Свяжитесь с администрацией:",
                    label: "https://parkburabay.kz/contacts",
                    url: "https://parkburabay.kz/contacts",
                  },
                  {
                    icon: "email",
                    prefix: "Эл. почта:",
                    label: "parkburabay@parkburabay.kz",
                    url: "mailto:parkburabay@parkburabay.kz",
                    suffix:
                      "чтобы узнать о ближайших экологических мероприятиях, уборках и других способах помочь охране природы в этом районе.",
                  },
                ],
              },
            ],
          },
        },
      },
      caspian: {
        layout: "photo-story",
        title: "Каспийское море",
        tagline: "«Внутреннее море со своим особым миром»",
        sections: {
          story: {
            surfaceComparison: {
              rank: "№1",
              fact: [
                "По площади поверхности это ",
                "крупнейшее озеро",
                " в мире",
              ],
              caption: "Озеро больше целой страны — Германии.",
              items: [
                {
                  file: "caspian-silhouette.svg",
                  label: "Каспийское море",
                  area: "≈371 000 км²",
                },
                {
                  file: "germany-silhouette.svg",
                  label: "Германия",
                  area: "≈357 700 км²",
                },
              ],
            },
            type: "Тип: бессточный водоём, у которого нет естественного стока в океан.",
            blocks: [
              {
                heading: "Что это за место?",
                text: "Каспийское море так велико, что противоположный берег скрывается за горизонтом, и кажется, будто перед вами океан. Однако Каспий не связан с Мировым океаном. Он больше Германии, со всех сторон окружён сушей, а на его берегах расположены пять стран.",
              },
              {
                text: "В разных частях Каспий выглядит по-разному. На севере мелководья переходят в заливы, камышовые заросли и водно-болотные угодья, а к югу море становится гораздо глубже. Его питают реки, которые текут издалека, в том числе Волга — крупнейшая река Европы. Масштаб Каспия и разнообразие связанных с ним ландшафтов сформировали его необычную экосистему.",
              },
              {
                heading: "Почему это важно?",
                text: "В Каспии обитают животные, которых больше нигде нет. Среди них каспийский тюлень — единственное морское млекопитающее этого водоёма. Каждый год тюлени собираются на льду северного Каспия, где у них рождаются детёныши. В разные сезоны они перемещаются между частями моря.",
              },
              {
                text: "В Каспии также обитают осетровые — древние рыбы, которые живут в этих водах миллионы лет. Некоторые виды поднимаются по рекам на нерест. Поэтому от состояния этих рек зависит будущее рыб и самого моря.",
              },
              {
                text: "Каспий важен для жителей пяти стран. Рыболовство поколениями обеспечивало людей пищей и заработком. Порты и морские пути связывают прибрежные города и дают региону выход на международные рынки.",
              },
              {
                text: "От Каспийского моря зависит повседневная жизнь миллионов людей и множества видов растений и животных.",
              },
              {
                photo: {
                  file: "caspian-seal.png",
                  caption: "Каспийский тюлень",
                },
              },
            ],
          },
          change: {
            blocks: [
              {
                heading: "Статус",
                text: "Уровень моря быстро снижается, прибрежные местообитания и водно-болотные угодья сокращаются.",
              },
              {
                heading: "Текущая ситуация",
                text: "Уровень воды продолжает падать из-за усиления испарения и изменений речного притока. Исследователи уже фиксируют экологические последствия.",
              },
              {
                text: "Уровень Каспия всегда поднимался и падал. Он зависит от соотношения речного притока, осадков и потерь воды при испарении. Сейчас береговая линия меняется особенно заметно.",
              },
              {
                text: "В XX веке Каспий переживал и значительные подъёмы, и длительные спады уровня воды. После подъёма в конце XX века уровень вновь начал падать в середине 1990-х годов. Спутниковые наблюдения показывают, что в последние годы снижение ускорилось.",
              },
              {
                text: "Исследование северного побережья Каспия в 2025 году показало, что на изученном участке площадь водной поверхности сократилась на 46% с 2001 года до конца 2024-го. Местами береговая линия отступила более чем на 56 километров. Эти цифры относятся к конкретному участку побережья. Они показывают, насколько сильно может измениться мелководный берег при отступлении воды.",
              },
              { text: "Почему это происходит?", bold: true },
              {
                text: "Причин несколько. Более высокая температура может усилить испарение, а изменения речного стока уменьшают приток воды в море. Исследование 2026 года установило, что наряду с усилением испарения существенную роль в недавней потере воды сыграло сокращение речного притока, особенно из Волги. Вклад климата и водопользования в эти изменения ещё изучается.",
              },
              {
                text: "Из-за изменений береговой линии привычные прибрежные и островные местообитания каспийских тюленей могут стать недоступными или исчезнуть. Исследование залива Комсомолец, важного места весенней линьки, показало, что к 2024 году значительная часть прежде покрытых водой участков высохла. Тюленей наблюдали на новых островах дальше к северу, где их плотность была ниже, чем прежде в заливе.",
              },
              {
                text: "Последствия затрагивают и другие виды. Мелководья, водно-болотные угодья и устья рек служат местами кормления и размножения для множества животных. Осетровым для завершения жизненного цикла нужны реки, связанные с морем. По мере смещения берега будут меняться и места, где соприкасаются эти части экосистемы.",
              },
            ],
          },
          response: {
            blocks: [
              {
                text: "Одно море. Пять стран. Смогут ли они защитить его вместе?",
                bold: true,
              },
              {
                text: "Каспийское море связывает пять стран. Чтобы его защитить, нужны совместные усилия. Как страны уже сотрудничают и что ещё предстоит сделать?",
              },
              { text: "Каспий не знает границ.", bold: true },
              {
                text: "Вода, животные и загрязняющие вещества пересекают государственные границы. Решения одной страны могут отразиться на всём море. Поэтому его будущее отчасти зависит от сотрудничества всех пяти стран:",
              },
              {
                text: "• Азербайджан\n• Иран\n• Казахстан\n• Россия\n• Туркменистан",
              },
              { text: "Общему морю нужны общие правила.", bold: true },
              {
                text: "В 2003 году все пять стран подписали Тегеранскую конвенцию. Она вступила в силу в 2006 году. Её цель — создать общую основу для следующих действий:",
              },
              {
                text: "• Предотвращение загрязнения\n• Защита биоразнообразия, то есть разнообразия жизни в море\n• Совместное наблюдение за состоянием окружающей среды",
              },
              {
                text: "Это был важный шаг к защите Каспия как единой экосистемы.\n\n",
              },
              {
                text: "Одной конвенции оказалось мало. Со временем пять стран приняли дополнительные протоколы. Каждый из них посвящён отдельной экологической проблеме.",
              },
              { text: "В них предусмотрены:" },
              {
                text: "• Реагирование на аварийные разливы нефти\n• Сокращение загрязнения из наземных источников\n• Защита дикой природы и биоразнообразия\n• Оценка воздействия деятельности человека и крупных проектов на окружающую среду",
              },
              {
                text: "Что происходит, когда проект одной страны затрагивает другую?",
                bold: true,
              },
              {
                text: "В ноябре 2025 года вступил в силу новый протокол об оценке воздействия на окружающую среду в трансграничном контексте. Если крупный инфраструктурный проект в одной стране может повлиять на природу другой, его возможные последствия следует оценить. Протокол создаёт основу для учёта воздействий, выходящих за пределы государственных границ.",
              },
              {
                text: "В Каспийском море есть вид, которому срочно нужна защита.",
                bold: true,
              },
              {
                text: "Каспийский тюлень внесён в Красный список МСОП как вид под угрозой исчезновения. Это значит, что риск его исчезновения в дикой природе высок. Учёные разработали региональный план действий по сохранению вида, который учитывает несколько угроз:",
              },
              {
                text: "• Гибель тюленей из-за деятельности человека\n• Случайное попадание в рыболовные сети (прилов)\n• Потеря природных мест обитания и отдыха",
              },
              { text: "Что делают на местах?", bold: true },
              {
                text: "В казахстанском городе Актау Центр исследования и реабилитации каспийского тюленя помогает раненым тюленям и животным, оказавшимся на берегу. Его работа включает:",
              },
              {
                text: "• Спасение тюленей\n• Уход и реабилитацию\n• Распространение инструкций о том, как сообщить о тюлене, которому нужна помощь",
              },
              {
                text: "У центра также есть волонтёрская программа. О том, как присоединиться, можно узнать напрямую у команды.",
              },
              {
                text: "Могут ли все эти усилия остановить обмеление моря?",
                bold: true,
              },
              {
                text: "Сами по себе — нет. Международные соглашения, охрана природы и программы спасения животных важны, но их недостаточно, чтобы остановить падение уровня Каспия.",
              },
              {
                text: "Будущее моря зависит и от долгосрочных решений по таким вопросам:",
              },
              {
                text: "• Как используются водные ресурсы\n• Сколько речной воды доходит до моря\n• Как охраняют естественные местообитания\n• Как регулируют освоение побережья",
              },
              {
                text: "Первые шаги сделаны. Впереди ещё много работы.",
                bold: true,
              },
              {
                text: "Международные соглашения создают общие правила и возможности для сотрудничества. Подписание соглашения само по себе не восстанавливает пострадавшую экосистему. Программы охраны каспийского тюленя помогают сохранить вид, однако проблема исчезновения его местообитаний остаётся.",
              },
              {
                text: "Поэтому для защиты Каспия нужны долгосрочное сотрудничество и решения, которые устраняют причины экологических изменений. Отдельных проектов для этого недостаточно.",
              },
            ],
          },
          next: {
            blocks: [
              { text: "Береговая линия всё ещё меняется", bold: true },
              {
                text: "Будущее Каспия зависит от того, насколько далеко отступит вода и какие связи в экосистеме сохранятся после этого.",
              },
              {
                text: "Найдут ли тюлени подходящие места для отдыха и размножения, если привычные острова и прибрежные местообитания изменятся? Как обмеление повлияет на водно-болотные угодья, рыбу и местных жителей, которые зависят от моря? Смогут ли пять стран вовремя согласовать управление водными ресурсами и меры по охране природы в ответ на изменения, которые затрагивают весь регион?\n\n",
              },
              {
                text: "Пока ясных ответов нет. Каспий делят пять стран, и будущее моря зависит от действий правительств, природоохранных соглашений и повседневного выбора тех, кто живёт у моря и на берегах питающих его рек.",
              },
              { heading: "ХОТИТЕ ПРИНЯТЬ УЧАСТИЕ?" },
              {
                runs: [
                  { text: "• " },
                  {
                    text: "Центр исследования и реабилитации каспийского тюленя",
                    bold: true,
                  },
                  {
                    text: " — центр открыт для обращений тех, кто хочет стать волонтёром или поддержать его работу. Подробности на странице ",
                  },
                  {
                    text: "для волонтёров",
                    url: "https://caspiansealrrc.com/volunteer/",
                  },
                  { text: ". Также можно написать команде на " },
                  {
                    text: "caspianseals@saby.kz",
                    url: "mailto:caspianseals@saby.kz",
                  },
                  { text: ".\n• " },
                  { text: "IDEA (Азербайджан)", bold: true },
                  {
                    text: " — присоединяйтесь к волонтёрской сети, которая регулярно убирает пляжи. ",
                  },
                  {
                    text: "Стать волонтёром",
                    url: "https://caspiansealrrc.com/volunteer/",
                  },
                  { text: ".\n• " },
                  { text: "EcoHub (Азербайджан)", bold: true },
                  { text: " — следите за ежегодной кампанией " },
                  { text: "Protect the Caspian", italic: true },
                  { text: " и узнавайте о ближайших уборках. " },
                  {
                    text: "Сайт EcoHub",
                    url: "https://ecohub.az/eng/projects",
                  },
                  { text: ".\n• " },
                  {
                    text: "Неделя действий в защиту Каспия (Казахстан)",
                    bold: true,
                  },
                  {
                    text: " — следите за объявлениями о будущих природоохранных акциях на казахстанском побережье Каспия. ",
                  },
                  { text: "Официальные новости", url: "https://www.gov.kz/" },
                  { text: "." },
                ],
              },
            ],
          },
        },
      },
      taldykol: { text: "", photos: [], links: [] },

      tengiz: {
        layout: "photo-story",
        title: "Озеро Тенгиз",
        tagline: "«Место, где растёт новое поколение»",
        sections: {
          story: {
            hero: { file: "tengiz.jpg", alt: "Озеро Тенгиз и его берег" },
            type: "Тип: горько-солёное бессточное озеро",
            blocks: [
              {
                heading: "Что это за место?",
                text: "Каждый год фламинго прилетают на озеро Тенгиз, которое лежит далеко от моря, среди открытых степей Центрального Казахстана. Озеро мелкое и солёное. На фоне широкого горизонта его низкие острова и илистые берега кажутся почти голыми. Но именно на этих неприметных островах фламинго собираются и строят гнёзда. Здесь находится одно из самых северных мест гнездования этого вида.",
              },
              {
                heading: "Почему это важно?",
                text: "На Тенгизе фламинго кормятся и выращивают птенцов. В сезон размножения птицы собираются колониями, гнездятся на островах и добывают корм в окружающих водах. Водно-болотные угодья Тенгиз-Коргалжынской системы также служат домом для пеликанов, уток, гусей и многих других водоплавающих птиц. Каждый вид использует разные участки этой сети озёр и болот.",
              },
            ],
          },
          change: {
            blocks: [
              {
                heading: "Статус",
                text: "Зафиксирована тенденция к снижению уровня воды. Состояние водно-болотных угодий и условия гнездования фламинго требуют дальнейшего внимания.",
              },
              {
                heading: "Текущая ситуация",
                text: "В 2026 году продолжаются меры по регулированию водного режима, чтобы сохранить водно-болотные угодья и места гнездования фламинго. Долгосрочные наблюдения продолжаются.\n\nТенгиз лежит в сухой степи, и его площадь естественным образом меняется в зависимости от того, сколько снега тает, сколько выпадает дождя и сколько воды испаряется. Вместе с уровнем воды меняется и пейзаж: площадь открытой воды, границы илистых берегов и очертания низких островов, где птицы строят гнёзда.",
              },
              {
                text: "На Тенгиз влияли и действия человека.",
                bold: true,
              },
              {
                text: "В 1950–1960-х годах плотины на водотоках Центрального Казахстана изменили поступление воды в озёра региона. Это способствовало обмелению Тенгиза и высыханию других водно-болотных угодий. По мере того как подходящие места для кормления и гнездования исчезали или смещались, численность фламинго резко сократилась, а гнездовые колонии переместились в другие места.",
              },
              { photo: { file: "flamingo-tengiz.png" } },
              {
                text: "В последующие десятилетия Тенгиз стал одним из постоянных мест размножения фламинго в северной Евразии. Уровень воды при этом продолжал колебаться.\n\n",
              },
              {
                text: "Что показывают спутниковые снимки?",
                bold: true,
              },
              {
                text: "В исследовании, опубликованном в 2024 году, учёные проанализировали спутниковые наблюдения за регионом с 2006 по 2019 год.\nОни выделили несколько периодов, когда менялась площадь водной поверхности. Общая площадь озёр уменьшалась с 2006 по 2013 год, а в последующие годы снова выросла. На площадь солёных озёр Тенгиза влияли природные условия и деятельность человека, в том числе отдельные прорывы плотин, которые удерживали воду.",
              },
              {
                text: "Почему уровень воды важен?",
                bold: true,
              },
              {
                text: "Колебания уровня воды по-разному влияют на фламинго.\nПри низком уровне воды становится меньше мест, где птицы могут кормиться, и меняется доступность корма. При высоком уровне затапливает низкие острова, где фламинго строят гнёзда. Важна и солёность воды. Её изменения влияют на мелкие водные организмы, которыми питаются водоплавающие птицы.",
              },
              {
                text: "О чём нельзя судить по одному лишь уровню воды?",
                bold: true,
              },
              {
                text: "По изменению площади озера нельзя напрямую судить о том, что происходит с фламинго. Когда водная поверхность сокращается, численность птиц и успешность гнездования могут меняться по-разному. То же относится и к периодам, когда озеро расширяется.\nЧтобы понять, что происходит с птицами, учёным нужны отдельные данные об их численности, гнёздах и птенцах. Спутниковые снимки показывают, как меняется озеро. Наблюдения за птицами помогают понять, как эти изменения на них отражаются.",
              },
            ],
          },
          response: {
            blocks: [
              {
                text: "Коргалжынский государственный природный заповедник был создан в 1968 году для охраны степных и водно-болотных экосистем региона. В 1976 году Тенгиз-Коргалжынская система озёр получила международное признание в рамках Рамсарской конвенции, которая направлена на сохранение и рациональное использование водно-болотных угодий. Позднее эта территория вошла в состав объекта Всемирного наследия ЮНЕСКО «Сарыарка — степи и озёра Северного Казахстана», включённого в список в 2008 году.",
              },
              {
                text: "Охрана природы опирается и на исследования.",
                bold: true,
              },
              {
                text: "Специалисты заповедника наблюдают за дикой природой и экосистемами, в том числе проводят учёт птиц. Осенью 2026 года заповедник объявил о сезонном учёте перелётных птиц с 21 сентября по 23 октября. Такие наблюдения помогают понять, как птицы используют водно-болотные угодья с течением времени.",
              },
              { photo: { file: "tengiz-response.png" } },
            ],
          },
          next: {
            blocks: [
              {
                text: "Каким увидит Тенгиз следующее поколение?",
                bold: true,
              },
              {
                text: "Будущее Тенгиза зависит от того, сможет ли озеро из года в год обеспечивать птицам подходящие условия для гнездования. Один замер уровня воды или один удачный сезон дают лишь часть картины.",
              },
              {
                heading: "Некоторые вопросы остаются открытыми.",
                text: "Перемещаются ли птицы в другие части озера, когда острова затапливает или меняются условия кормления? Какая доля этих изменений связана с естественными колебаниями климата, а какая — с тем, как человек изменил водный сток?",
              },
              {
                text: "Чтобы ответить на эти вопросы, нужно собирать наблюдения в течение нескольких лет, сравнивать сезоны и сопоставлять состояние водоёма с результатами гнездования. Один снимок озера или учёт птиц за один год дают для этого слишком мало данных.",
              },
              {
                heading: "ХОТИТЕ ПОМОЧЬ СОХРАНИТЬ ТЕНГИЗ?",
                text: "Можно начать с организаций, которые работают над охраной дикой природы и водно-болотных угодий Казахстана:",
              },
              {
                text: "• Коргалжынский государственный природный заповедник — свяжитесь с заповедником, чтобы узнать о согласованных природоохранных мероприятиях, образовательных инициативах и способах поддержать его работу.",
                links: [
                  {
                    icon: "web",
                    label: "https://korgalzhynkorygy.kz/",
                    url: "https://korgalzhynkorygy.kz/",
                  },
                ],
              },
              {
                text: "• Казахстанская ассоциация сохранения биоразнообразия — волонтёры могут участвовать в учёте птиц, наблюдении за их местообитаниями, фотосъёмке дикой природы и экологическом просвещении. Для участия в волонтёрской программе нужно быть членом ассоциации.",
                links: [
                  {
                    icon: "email",
                    prefix: "Эл. почта:",
                    label: "acbk@acbk.kz",
                    url: "mailto:acbk@acbk.kz",
                  },
                ],
              },
            ],
          },
        },
      },
    },
    info: {
      about: {
        title: "О проекте Miyathara",
        paragraphs: [
          "За каждым водоёмом стоит больше историй, чем можно увидеть на карте.",
          "Miyathara — интерактивный проект об историях водоёмов. Мы начинаем с Казахстана и рассказываем об истории его водоёмов, о переменах, которые с ними происходят, и о том, что люди делают, чтобы их сохранить.",
          "Мы надеемся, что эти истории помогут лучше понять мир воды и внимательнее относиться к водоёмам и окружающей природе.",
        ],
      },
      guide: {
        title: "Как это работает",
        paragraphs: [
          "Изучайте водоёмы на интерактивной карте. У каждого водоёма своя история. Узнайте, почему он важен, как менялся, что для него делают сейчас и что его может ждать в будущем.",
          ["Знакомство", "Выберите водоём и узнайте, почему он важен."],
          ["История", "Проследите, как он менялся со временем."],
          [
            "Исследования и действия",
            "Узнайте, как люди реагируют на перемены, что изучают учёные и какие меры уже принимаются.",
          ],
          [
            "Будущее",
            "Посмотрите, какие вопросы ещё открыты и как можно узнать больше или принять участие.",
          ],
        ],
      },
    },
    caspian: {
      title: "Каспийское море",
      tagline: "«Внутреннее море со своим особым миром»",
      chaptersLabel: "Главы о Каспийском море",
      storyLabel: "История Каспийского моря",
      chapters: ["История", "Перемены", "Ответные меры", "Следующая глава"],
      fact: ["", "Крупнейшее в мире озеро", " по площади поверхности"],
      caption: "Площадь этого озера больше площади всей Германии.",
      germany: "Германия",
      seal: "Каспийский тюлень",
      unit: "км²",
      story: `Тип: бессточный водоём, у которого нет естественного стока в океан.

Что это за место?
Каспийское море так велико, что противоположный берег скрывается за горизонтом, и кажется, будто перед вами океан. Однако Каспий не связан с Мировым океаном. Он больше Германии, со всех сторон окружён сушей, а на его берегах расположены пять стран.

В разных частях Каспий выглядит по-разному. На севере мелководья переходят в заливы, камышовые заросли и водно-болотные угодья, а к югу море становится гораздо глубже. Его питают реки, которые текут издалека, в том числе Волга — крупнейшая река Европы. Масштаб Каспия и разнообразие связанных с ним ландшафтов сформировали его необычную экосистему.

Почему это важно?
В Каспии обитают животные, которых больше нигде нет. Среди них каспийский тюлень — единственное морское млекопитающее этого водоёма. Каждый год тюлени собираются на льду северного Каспия, где у них рождаются детёныши. В разное время года они перемещаются между разными частями моря.

В Каспии также обитают осетровые — древние рыбы, которые живут в этих водах миллионы лет. Некоторые виды поднимаются по рекам на нерест. Поэтому от состояния этих рек зависит будущее и самих рыб, и моря.

Каспий важен и для жителей пяти прибрежных стран. Рыболовство из поколения в поколение обеспечивало людей пищей и заработком. Порты и морские пути связывают прибрежные города и дают региону выход на международные рынки.

Для миллионов людей и множества видов растений и животных Каспийское море — часть среды, от которой каждый день зависит их жизнь.`,
    },
  },
  kk: {
    lakeChaptersLabel: "Су айдыны туралы тараулар",
    emptyChapter: "Бұл тарауда әзірге материал жоқ.",
    code: "ҚАЗ",
    title: "Miyathara — Қазақстанның су айдындары",
    tagline: "Су хикаялары: ашылмаған әлемдер",
    hero: ["Қазақстанның", " су айдындарымен ", "танысыңыз"],
    mapLink: "Картаға өту",
    siteInfo: "Жоба туралы ақпарат",
    language: "Тіл",
    aboutLink: "Жоба туралы",
    guideLink: "Қалай жұмыс істейді",
    mapLabel: "Қазақстанның су айдындары картасы",
    back: "Беттің басына оралу",
    zoom: "Карта масштабы",
    zoomIn: "Масштабты үлкейту",
    zoomOut: "Масштабты кішірейту",
    waterBodies: "Су айдындары",
    collapse: "Су айдындарының тізімін жию",
    expand: "Су айдындарының тізімін ашу",
    search: "Су айдындарын іздеу",
    placeholder: "Атауы немесе өңірі",
    noResults: "Су айдындары табылмады.",
    close: "Жабу",
    closeLake: "Су айдынының карточкасын жабу",
    country: "Қазақстан",
    lakes: {
      alakol: ["Алакөл", "Жетісу облысы"],
      aral: ["Арал теңізі", "Қызылорда облысы"],
      balkhash: ["Балқаш", "Балқаш"],
      burabay: ["Бурабай", "Ақмола облысы"],
      caspian: ["Каспий теңізі", "Маңғыстау облысы"],
      taldykol: ["Кіші Талдыкөл", "Астана"],
      tengiz: ["Теңіз", "Ақмола облысы"],
    },
    lakeDetails: {
      alakol: {
        layout: "photo-story",
        title: "Алакөл",
        tagline: "«Жолаушының аялдайтын жері»",
        sections: {
          story: {
            hero: { file: "alakol.png", alt: "Алакөл және оның жағалауы" },
            type: "Түрі: құрлық ішіндегі тұзды көл",
            blocks: [
              {
                heading: "Бұл қандай жер?",
                text: "Қуаң дала мен алыстағы тауларды артқа тастап, Алакөлге жеткеніңізді елестетіңіз. Ашық аспан астында Жетісу Алатауынан ағып түсетін өзендермен қоректенетін тұзды көл созылып жатыр. Одан әрі Жоңғар қақпасы таулар арасымен Қытайға жол ашады. Бұл Қазақстанның тыныш бір бұрышы болып көрінгенімен, оның тарихы әлдеқайда кең.",
              },
              {
                heading: "Бұл неліктен маңызды?",
                text: "Қоныс аударатын құстар Алакөлге аялдап, қоректеніп, әрі қарай ұшуға күш жинайды. Сулы-батпақты алқаптар талай құсқа пана болады. Солардың бірі — осы маңда ұялайтын сирек кездесетін реликті шағала. Картада бұл бір ғана көл болып көрінеді, ал қанатты жолаушылардың тіршілігі соған байланысты. Көлді қорғау — құстар қайтып келгенде қонатын жері болуын қамтамасыз ету.",
              },
              {
                photo: { file: "alakol-story.png" },
              },
            ],
          },
          change: {
            blocks: [
              {
                heading: "Жағдайы",
                text: "Қоршаған ортадағы өзгерістер тіркелген",
              },
              {
                heading: "Қазіргі ахуал",
                text: "Көл деңгейі төмендеп келеді. Реликті шағаланың ұялайтын жұптары өте аз тіркелген.",
              },
              {
                stats: {
                  title: "Тіркелген реликті шағала жұптарының саны",
                  items: [
                    { year: "1977", value: "1200-ге дейін" },
                    { year: "2023", value: "3" },
                    { year: "2024", value: "5" },
                  ],
                },
              },
              {
                text: "Бір кездері мұнда көптеп ұя салатын құс қазір көлдегі ұялайтын жерлерінде сирек кездеседі.\n\n",
              },
              {
                text: "Көлдің өзі де өзгеріп жатыр. Спутниктік өлшеулер 2016–2026 жылдар аралығында Алакөлдегі су деңгейі төмендегенін көрсетеді. Бұрынғы зерттеулер де 1990–2018 жылдары жағалау сызығының кей бөліктерінде елеулі өзгерістер болғанын тіркеген.",
              },
              {
                text: "Бұл өзгерістерге табиғи үдерістер мен адам әрекеті қатар әсер етеді. Алайда қолдағы деректер су деңгейінің төмендеуі шағала колониясының азаюына себеп болғанын дәлелдемейді. Осы өзгерістерді түсіну — Алакөлдің жануарлар дүниесін қорғаудағы маңызды алғашқы қадам.",
              },
            ],
          },
          response: {
            blocks: [
              {
                text: "Жабайы табиғаттың мекенін сақтау",
                bold: true,
              },
              {
                text: "Алакөлді қорғауды қажет ететін жануарлар мекендейді. Солардың бірі — көлдегі Аралтөбе аралдарында ұялайтын сирек құс, реликті шағала.",
              },
              {
                text: "Осы құстар мен олардың мекенін қорғау үшін Қазақстан 1998 жылы Алакөл мемлекеттік табиғи қорығын құрды. Қорық аумағына Тентек өзенінің атырауы мен шағалалар ұялайтын аралдар кіреді.",
              },
              {
                text: "Бұл көлдер жүйесінің маңызы Қазақстан шекарасынан асып түседі. 2009 жылы Рамсар конвенциясы бойынша Алакөл–Сасықкөл жүйесі халықаралық маңызы бар сулы-батпақты алқап деп танылды. 2013 жылы Алакөл қорығы ЮНЕСКО-ның Дүниежүзілік биосфералық резерваттар желісіне енді.",
              },
              {
                text: "Қорғау ісі аумақ бөлумен шектелмейді. Қорық қызметкерлері бүкіл аумақта жануарларды бақылап, табиғатты қорғау жұмыстарын жүргізеді. Құстарды, әсіресе ұялау маусымында, мазаламау үшін Кіші, Орта және Үлкен Аралтөбе аралдарына кіру шектелген. Кіші Аралтөбеде экотуризмге рұқсат етіледі.",
              },
              {
                text: "Бұл шаралар құстардың маңызды ұялайтын және көбейетін жерлерін сақтайды. Үздіксіз бақылау зерттеушілерге құс санының уақыт өте қалай өзгеретінін және олардың ортадағы өзгерістерге қалай бейімделетінін түсінуге көмектеседі.",
              },
            ],
          },
          next: {
            blocks: [
              {
                text: "Алакөлде қорғалатын аумақтар бар, ол халықаралық деңгейде танылған, табиғатын сақтауға адамдар атсалысып жүр. Дегенмен мәселелер әлі бар. Соңғы жылдары реликті шағаланың аз ұялауы мен су деңгейінің өзгеруі зерттеу мен қамқорлықты жалғастырудың маңызын көрсетеді.",
              },
              {
                text: "Көлдің келесі тарауы осы өзгерістер туралы не білетінімізге, маңызды мекендерді қаншалықты тиімді қорғайтынымызға және көл өзіне тәуелді тіршілік иелерін қолдай ала ма дегенге байланысты. Алакөлдің тарихы әлі жалғасып жатыр. Құстардың келесі ұрпағы осы жерге қайта аялдай ала ма?",
              },
              {
                text: "Алакөлді қорғауға ғалымдар мен табиғат қорғаушылардан бөлек, оның болашағына алаңдайтын әр адам үлес қоса алады. Табиғатты қорғау жұмыстарын қолдауға, жергілікті бастамалармен танысуға немесе ерікті ретінде уақыт пен дағдыны жұмсауға болады.",
              },
            ],
          },
        },
      },

      aral: {
        layout: "photo-story",
        title: "Арал теңізі",
        tagline: "«Шөлге айналған теңіз»",
        sections: {
          story: {
            hero: { file: "aral.png", alt: "Арал теңізі және оның жағалауы" },
            type: "Түрі: тұзды және тұздауыт суы бар, бірнеше шағын қалдық су айдынына бөлінген тұйық көл",
            blocks: [
              {
                heading: "Бұл қандай жер?",
                text: "Арал теңізінің жағасында тұрғаныңызды елестетіңіз. Алдыңызда көкжиекке дейін созылған көк айдын, үстінде балықшылардың қайықтары жүзіп жүр. Орталық Азияның шаңды жазықтары мен алыстағы шөлдерінің арасында мұндай көрініс тосын сезіледі.",
              },
              {
                text: "Қазақстан мен Өзбекстанның арасында орналасқан Арал теңізі — Сырдария мен Әмудария атты екі ірі өзен қоректендіретін құрлық ішіндегі көл. Алыстағы таулардан бастау алатын бұл өзендер бір кезде қуаң жазықтар арқылы теңізге су жеткізетін.\n",
              },
              {
                text: "Бүгінде сол таныс көрініс түбегейлі өзгерді. Жағалау соншалық шегінді, бір кезде су іргесінде тұрған жерлер қазір құрлықтың тереңінде қалды. Кей тұста теңіздің бұрынғы табанында Аралқұм атты жаңа шөл пайда болды.",
              },
              {
                photo: {
                  file: "aralkum.png",
                  caption: "Аралқұм — әлемдегі ең жас шөл",
                },
              },
              {
                heading: "Бұл неліктен маңызды?",
                text: "Бір кездері Арал теңізі айналасындағы тіршіліктің өзегі болды. Оның суы балық шаруашылығын өркендетіп, өңір тұрғындарын азық-түлікпен, жұмыспен және табыспен қамтамасыз етті.",
              },
              {
                text: "Теңіздің маңызы оның суымен шектелген жоқ. Ол алыстағы тауларды, өзен жүйелерін, сулы-батпақты алқаптар мен елді мекендерді бір экологиялық желіге біріктірді. Теңіз тартыла бастағанда, өзгерістің салдары бұрынғы жағалаудан асып, айналадағы табиғат пен адамдардың күнделікті өміріне жетті.",
              },
            ],
          },
          change: {
            blocks: [
              {
                heading: "Жағдайы",
                text: "Ауқымды экологиялық өзгерістер тіркелген",
              },
              {
                heading: "Қазіргі ахуал",
                text: "Солтүстік Арал қалпына келіп жатыр. Оңтүстік алаптың басым бөлігі құрғап, ашылған табаннан тұзды шаң әлі де тарайды.",
              },
              {
                text: "Бір кездері Арал теңізін картадан байқамау қиын еді. 1960 жылы оның ауданы шамамен 68 500 км² болды. Ол әлемдегі төртінші ірі көл еді. Су айдынының ауданы Латвия немесе Литва сияқты көптеген елдердің аумағынан үлкен болатын.",
              },
              {
                text: "Кейінгі онжылдықтарда осы ұлан-ғайыр айдын тартыла бастады.",
              },
              {
                text: "1960-жылдары Кеңес Одағы егістіктерді, әсіресе мақта алқаптарын суару үшін Сырдария мен Әмудариядан барған сайын көп су бұра бастады. Су теңізге жетпей, каналдар мен суару жүйелеріне кетіп отырды.",
              },
              {
                text: "Алғашында өзгерістер аса үлкен болып көрінбеуі мүмкін. Бірақ жыл сайын теңізге келетін су буланатын мөлшерден аз болды. Жағалау шегіне бастады. Бұрын су астында жатқан жерлер құрлыққа айналып, балықшылардың қайықтары судан алыс қалды.",
              },
              {
                areaLoss: {
                  before: { year: 1960, area: 68500 },
                  after: { year: 2018, area: 8300 },
                  caption: "бастапқы ауданы жоғалған",
                  unit: "км²",
                  lostLabel: "Жоғалған",
                  remainingLabel: "Қалған",
                },
              },
              {
                text: "Теңіз тартылған сайын қалған судың тұздылығы артты. Жергілікті балықтардың көптеген түрі мұндай жағдайда тіршілік ете алмай, мыңдаған адамды асыраған балық шаруашылығы күйреді.",
              },
              {
                shoreline: {
                  title: "Жағалау сызығының шегінуі",
                  distance: 150,
                  unit: "километр",
                  caption:
                    "Жағалау сызығы 150 километрге дейін шегініп, порт қалалары судан алыс қалды.",
                },
              },
              { text: "Оның салдары жағалау сызығымен шектелген жоқ." },
              {
                text: "Ашылған теңіз табанында тұз, құм және ауыл шаруашылығында қолданылған заттардың қалдықтары араласып жатты. Жел жаңа шөлдің шаңын айналаға тарата бастады. Шаңның бір бөлігінде бұрынғы теңіз табанында жиналған пестицидтер мен басқа агрохимикаттардың қалдықтары болды.",
              },
              {
                text: "Бір кезде айналасындағы тіршілікке дем берген теңіздің орнында енді қоршаған ортаға қысым түсіретін жаңа ошақ пайда болды.",
              },
              {
                photo: {
                  file: "comparison.png",
                  alt: "Арал теңізінің 1960 және 2018 жылдардағы спутниктік суреттері",
                  caption: ["1960", "2018"],
                },
              },
              {
                text: "Бұл оқиғадағы ең таңғаларлық жайттардың бірі — өзгерістің толық салдары жұртқа мәлім болғанша қаншама уақыт өткені. Теңіз ондаған жыл бойы біртіндеп өзгерді, ал суға қатысты шешімдер жағалаудағы тұрғындардан алыс жерде қабылданды.",
              },
              {
                text: "Бүгінде Арал теңізі бірнеше бөлек қалдық су айдынына бөлінген. Оңтүстік бөлігі негізінен құрғап қалды, ал Қазақстандағы солтүстік бөлігі ішінара қалпына келді.",
              },
            ],
          },
          response: {
            blocks: [
              {
                text: "Ең маңызды қадамдардың бірі — Дүниежүзілік банк пен Қазақстан үкіметінің қолдауымен 2005 жылы Көкарал бөгетінің салынуы.",
              },
              {
                text: "Бөгет теңіздің солтүстік бөлігін оңтүстік алаптан бөліп, Сырдария суын оңтүстікке ағызбай, Солтүстік Аралда ұстап қалуға көмектесті.",
              },
              {
                photo: {
                  file: "aral-nasa.png",
                  caption: "2017 жылғы 22 тамыз, NASA",
                },
              },
              {
                text: "Су деңгейі көтерілгенде тұздылық төмендеп, балықтарға қолайлы жағдай қалыптасты. Балық аулау біртіндеп жанданып, кейбір жергілікті тұрғындар күнкөріс көзін қайта қалпына келтіре алды.\n\nБасқа шаралар Сырдария атырауының кей бөліктерін қалпына келтіруге, суды басқаруды жақсартуға және тұз бен шаңның таралуын азайту үшін бұрынғы теңіз табанына сексеуіл егуге бағытталды.\n\nБұл жұмыстар теңізді тұтас қалпына келтірмейді. Дегенмен нақты мақсатқа бағытталған экологиялық шаралар өлшеуге болатын нәтиже беретінін көрсетеді.",
              },
            ],
          },
          next: {
            blocks: [
              {
                text: "Теңіздің солтүстік бөлігі қалпына келудің мүмкін екенін көрсетті, ал оңтүстік алаптың болашағы әлдеқайда күрделі. Қалған экожүйелер, құрғаған теңіз табаны және айналадағы тұрғындар суды ондаған жыл бойы басқа жаққа бұрудың салдарын әлі сезініп келеді.",
              },
              {
                text: "Бұдан да ауқымды сұрақ бар: Аралға құятын өзендерді пайдалана отырып, төменгі ағыстағы экожүйелерге қажетті суды қалай сақтауға болады?",
              },
              {
                text: "Теңізді қалпына келтіру үшін суды қайтарумен қатар, оны басқаша басқаруды үйрену қажет.",
              },
              {
                text: "Арал оқиғасы табиғаттағы өзгерістер әрдайым бірден бола бермейтінін еске салады. Кейде олар күнделікті шешімдер мен әрекеттерден туындайды, ал салдары уақыт өте ғана байқалады.",
              },
              {
                text: "Бұл оқиға өзіміз тәуелді табиғатқа сарқылмайтын қор деп қараудың салдарын көрсетеді. Ұзақ мерзімді салдары ескерілмеген шешімдер тұтас ландшафттарды өзгертіп, экожүйелердің тепе-теңдігін бұзып, келер ұрпаққа әсер етуі мүмкін. Кей жоғалтулардың орнын толтыру мүмкін болмай қалуы ықтимал.",
              },
              {
                text: "Бұл сабаққа бейжай қарауға болмайды: салдары өзімізге жетпей тұрып, қолдағының қадірін біліп, оны қорғау жауапкершілігін мойнымызға алуымыз керек.",
              },
              {
                heading: "КӨМЕКТЕСКІҢІЗ КЕЛЕ МЕ?",
                text: "Осы бастамалармен танысып, қандай үлес қоса алатыныңызды біліңіз.",
              },
              { heading: "1. Aral Tenizi еріктілер қауымдастығына қосылыңыз" },
              {
                text: "Арал өңіріндегі жергілікті экологиялық бастамаларды қолдаңыз.",
              },
              {
                text: "Aral Tenizi қауымдастығы өңірдің экологиялық мәселелерін шешуге мүдделі жүздеген қатысушы мен еріктіні біріктіреді.",
              },
              {
                text: "Үлес қосқыңыз келсе, ұйымға хабарласып, қазіргі іс-шаралар, жергілікті жобалар және еріктілік мүмкіндіктері туралы сұраңыз.",
              },
              {
                lead: "Қалай қатысуға болады:",
                text: "Ұйымға тікелей хабарласып, қазір еріктілер қабылдай ма деп сұраңыз.",
              },
              {
                links: [
                  {
                    icon: "web",
                    prefix: "Tadamon платформасындағы Aral Tenizi:",
                    label:
                      "https://tadamon.community/organisations/obshestvennoe-obedinenie-aral-tenizi",
                    url: "https://tadamon.community/organisations/obshestvennoe-obedinenie-aral-tenizi",
                  },
                  {
                    icon: "email",
                    prefix: "Эл. пошта:",
                    label: "aicyltan.kz@mail.ru",
                    url: "mailto:aicyltan.kz@mail.ru",
                  },
                ],
              },
              {
                heading:
                  "2. GREEN ARAL: Volunteers for Life бастамасына қатысыңыз",
              },
              {
                text: "Дамып келе жатқан экологиялық еріктілер қозғалысына қосылыңыз.",
              },
              {
                text: "GREEN ARAL — Арал өңірінің табиғатын қорғау үшін Қазақстан мен көрші елдердің жастарын, еріктілерін және ұйымдарын біріктіретін халықаралық бастама.",
              },
              {
                text: "Бастама экологиялық сауаттылыққа, ынтымақтастыққа және өңірдің экологиялық болашағына үлес қосатын нақты жобаларға бағытталған. Алғашқы халықаралық еріктілер апталығы 2026 жылғы 6 қарашада Қызылордада басталып, Қазақстан, Өзбекстан және Қырғызстан еріктілерін біріктірді.",
              },
              {
                lead: "Қалай қатысуға болады:",
                text: "Алдағы іс-шаралар мен қатысу мүмкіндіктері туралы Ұлттық волонтерлік желінің және жергілікті ұйымдастырушылардың хабарландыруларын қадағалаңыз.",
              },
              {
                links: [
                  {
                    icon: "web",
                    prefix: "GREEN ARAL 2026 туралы толығырақ:",
                    label:
                      "https://www.gov.kz/org/kyzylorda/press/news/details/1313976?lang=ru",
                    url: "https://www.gov.kz/org/kyzylorda/press/news/details/1313976?lang=ru",
                  },
                ],
              },
              { heading: "3. Арал теңізі жазғы мектебімен танысыңыз" },
              {
                text: "Су, климаттың өзгеруі және Орталық Азияның болашағы туралы көбірек біліңіз.",
              },
              {
                text: "Қазақстан-Неміс университеті (DKU) ұйымдастыратын Арал теңізі жазғы мектебі Орталық Азияның экологиялық мәселелеріне қызығатын жастарды біріктіреді.",
              },
              {
                text: "Бағдарлама дәрістерді, талқылауларды және Арал теңізі алабына сапарларды қамтиды. Қатысушылар климаттың өзгеруін, су ресурстарын басқаруды, азық-түлік қауіпсіздігін және жергілікті тұрғындар кездесетін әлеуметтік-экономикалық қиындықтарды зерделейді. Сапарлар жергілікті ұйымдармен танысып, өңірде жұмыс істейтін адамдардан тікелей үйренуге мүмкіндік береді.",
              },
              {
                text: "2026 жылғы мектеп тамызда өтті, өтінім қабылдау аяқталды. Кейінгі мектептер туралы хабарландыруларды бағдарлама бетінен қадағалауға болады.",
              },
              {
                lead: "Қалай қатысуға болады:",
                text: "Келесі мектеп пен өтінім талаптарын білу үшін DKU-дың Табиғи ресурстар және тұрақты даму орталығына хабарласыңыз.",
              },
              {
                links: [
                  {
                    icon: "web",
                    prefix: "Арал теңізі жазғы мектебі туралы толығырақ:",
                    label:
                      "https://crs.dku.kz/ru/osnovnye-napravleniya/programma-po-vodnym-resursam-i-klimatu/letnyaya-shkola-na-aralskom-more/",
                    url: "https://crs.dku.kz/ru/osnovnye-napravleniya/programma-po-vodnym-resursam-i-klimatu/letnyaya-shkola-na-aralskom-more/",
                  },
                  {
                    icon: "email",
                    prefix: "Эл. пошта:",
                    label: "crs@dku.kz",
                    url: "mailto:crs@dku.kz",
                  },
                ],
              },
            ],
          },
        },
      },
      balkhash: {
        layout: "photo-story",
        title: "Балқаш",
        tagline: "«Бір көл — екі мінез»",
        sections: {
          story: {
            type: "Түрі: ірі тұйық көл",
            blocks: [
              {
                heading: "Бұл қандай жер?",
                text: "Бір қарағанда Балқаш біртұтас алып көл сияқты. Жақынырақ қарасаңыз, ерекше қасиетін байқайсыз: батыс бөлігінің суы тұщы, ал шығыс бөлігінің суы әлдеқайда тұзды.",
              },
              {
                text: "Екі бөлікті тар бұғаз жалғайды, бірақ суының қасиеттері бір-бірінен айтарлықтай өзгеше. Осы айырмашылық Балқашты Орталық Азиядағы ең ерекше ірі көлдердің қатарына қосады.",
              },
              {
                text: "Көл Қазақстанның оңтүстік-шығысында, кең қазақ даласы мен Тянь-Шань және Жетісу Алатауы жоталарының арасында орналасқан. Оған бірнеше өзен құяды, солардың ішінде Іленің орны ерекше.",
              },
              {
                text: "Іле Қытай тауларынан бастау алып, Іле аңғары мен Қазақстан аумағы арқылы ағады. Балқашқа құяр алдында ол тармақталып, арналар мен сулы-батпақты алқаптар жүйесін құрайды.",
              },
              {
                stats: {
                  variant: "rank",
                  title: "Ауданы бойынша орны",
                  items: [
                    { label: "Азия бойынша", value: "03" },
                    { label: "әлем бойынша", value: "15" },
                  ],
                },
              },
              { photo: { file: "balkhash-story.png" } },
              { heading: "Бұл неліктен маңызды?" },
              {
                text: "Көл әлдеқайда ауқымды табиғи жүйенің бөлігі. Оның суы өңірдегі аса маңызды сулы-батпақты жерлердің бірі — Іле атырауының тіршілігін қолдайды. Мұндағы қамыс, көлдер мен өзен арналары құстарға, балықтарға және басқа жануарларға мекен болады.",
              },
              {
                text: "Балқаштың батыс бөлігіне келетін тұщы су да көлдің екі жартысы арасындағы ерекше тепе-теңдікті сақтауға көмектеседі.",
              },
              {
                text: "Бұл жердің сипатын көлдің өзі де, онымен байланысқан тау қары мен мұзы, өзендер, сулы-батпақты алқаптар және айналадағы қуаң жерлер де қалыптастырады.",
              },
            ],
          },
          change: {
            blocks: [
              {
                heading: "Жағдайы",
                text: "Су теңгеріміне түсетін қысым мен экожүйелердің осалдығы тіркелген",
              },
              {
                heading: "Қазіргі ахуал",
                text: "2026 жылғы жағдай бойынша су деңгейі тұрақты. Ұзақ мерзімде көл өзен ағынына, су пайдалануға және мұздықтардан келетін су мөлшерінің өзгеруіне тәуелді болғандықтан осал күйінде қалады.",
              },
              { text: "Көлге жететін судың жолы", bold: true },
              {
                text: "Балқаштан Іле өзенін бойлай жоғары қарай жүргеніңізді елестетіңіз.",
              },
              {
                text: "Атыраудан өтіп, Қазақстан жерін кесіп, тауларға қарай бет алар едіңіз. Ақырында Қытайдағы өзеннің жоғарғы ағысына жетер едіңіз.",
              },
              {
                text: "Бұл жол Балқаштың басты осал тұстарының бірін көрсетеді: көл өзіне жеткенше өте ұзақ жол жүретін суға қатты тәуелді.",
              },
              {
                text: "Балқашқа келетін судың шамамен 70–80%-ын Іле береді. Демек, ағыстың жоғарғы жағында жүздеген километр қашықтықта болған өзгерістер көлдің өзіне де әсер етуі мүмкін.",
              },
              {
                text: "Бұл судың бір бөлігі Тянь-Шаньдағы қар мен мұздықтардың еруінен пайда болады. Температура көтерілген сайын мұздықтар кішірейіп барады. Тез еру өзен ағынын уақытша арттыруы мүмкін. Алайда мұздықтар — табиғи су қоры. Мұзы азайған сайын олардың өзендерді ұзақ мерзім бойы сумен қамтамасыз ету мүмкіндігі төмендейді, әсіресе суға сұраныс жоғары жаз айларында.",
              },
              {
                text: "Бұл жолдың тағы бір бөлігі Қазақстан шекарасынан тыс өтеді.",
              },
              {
                text: "Іленің жоғарғы ағысы Қытай арқылы өтеді. Онда ауыл шаруашылығының, өнеркәсіптің және қалалардың суға өсіп келе жатқан сұранысы төменге қанша су ағатынына әсер етеді. Қазақстанда да су, соның ішінде егіс суаруға пайдаланылады, ал Қапшағай су қоймасы өзен көлге құйғанға дейін оның ағынын реттейді.",
              },
              {
                lakeShape: {
                  file: "balkhash-outline.svg",
                  alt: "Балқаш көлінің сұлбасы",
                  sides: [
                    { title: "Батыс Балқаш", subtitle: "Таяз · Тұщы" },
                    { title: "Шығыс Балқаш", subtitle: "Терең · Тұзды" },
                  ],
                },
              },
              {
                waterUse: {
                  highlight: "≈80%",
                  caption: "Балқашқа келетін судың осы үлесін Іле өзені береді",
                  barTitle: "Суды пайдалану үлесі",
                  parts: [
                    { label: "Қазақстан", value: 42.7 },
                    { label: "Қытай", value: 36.2 },
                    { label: "Пайдаланылмайды", value: 21.1 },
                  ],
                  source:
                    "Дереккөз: Қытай ғылым академиясы, 2020 жылғы 17 қараша. Бұл бағалар бұрын жарияланған. Оларды есептеу тәсілі мен есептік кезеңі БҰҰ әдістемесімен салыстырылып тексерілмеген.",
                },
              },
              {
                text: "Балқаштың болашағына бірнеше елдегі шешімдер әсер етеді. Бір өзеннің әр тұсында қабылданған шешімдердің салдары жиналып, ақырында көлге жететін су көлемін өзгерте алады.",
              },
              { text: "Су көлемі — мәселенің бір бөлігі ғана." },
              {
                text: "Іле және басқа өзендер елді мекендер мен өнеркәсіптік аумақтардан өткенде ластаушы заттарды да тасымалдауы мүмкін. 2025 жылғы трансшекаралық Іле туралы зерттеу тұрақты химиялық заттарды, соның ішінде полихлорланған бифенилдерді (ПХБ), және өзен бойымен олардың шоғырлануы мен таралуы қалай өзгеретінін қарастырды. Бұл заттар ортада ұзақ сақталып, тірі ағзаларда жинала алатындықтан ерекше алаңдатады.",
              },
              {
                text: "Ластану көздері көлдің маңында да бар. Балқаш қаласының жанындағы жағалауда мыс өңдейтін және балқытатын ірі кешен жұмыс істейді. Зерттеулер маңайдағы өнеркәсіптік аумақта ауыр металдармен ластану барын анықтап, қалдық сақтау орындарынан ластаушы заттар көлге қарай таралуы мүмкін екенін көрсетті.",
              },
              { photo: { file: "balkhash-change-factory.png" } },
              { text: "Жағалаудағы өнеркәсіп ауқымы бұдан әрі ұлғаюы мүмкін." },
              {
                text: "Қазақстан «Росатом» ресейлік мемлекеттік компаниясымен елдегі алғашқы атом электр станциясын салу туралы келісімшарт жасасты. Станция Балқаштың оңтүстік жағалауындағы Үлкен ауылының маңына жоспарланған. Жоба жиынтық қуаты 2 400 МВт болатын екі реакторды қамтиды.",
              },
              {
                text: "Басқа ірі электр станциялары сияқты, АЭС-ке де салқындату үшін су қажет. Станция қанша су пайдаланады, қызған су қалай басқарылады және оның жұмысы көл экожүйесіне қалай әсер етуі мүмкін деген маңызды сұрақтар туындайды.",
              },
              {
                text: "Бұл әсерлер әлі толық анықталған жоқ. Жобаны әзірлеу экологиялық бағалауды және құрылыс алаңын қосымша зерттеуді қамтиды. Көлді қорғау үшін станция жұмысын бастамай тұрып ықтимал әсерлерді түсіну маңызды.",
              },
              { text: "Балқашқа күнделікті адам әрекеті де қысым түсіреді." },
              {
                text: "Жаз сайын адамдар көл жағасына шомылып, демалуға келеді. Күнделікті әрекеттер де із қалдырады. 2024 жылғы тазалық жұмыстары кезінде Жетісу облысының төтенше жағдайлар департаментінің сүңгуірлері жағалаудың 10 километрлік бөлігіндегі көл түбінен пластик, пакеттер мен шыны бөтелкелерді қоса алғанда, 360 кг-нан астам тұрмыстық қалдық шығарды.",
              },
              { photo: { file: "balkhash-change-musor.png" } },
              {
                text: "Бұл көлге ағыстың жоғарғы жағындағы шешімдер мен ірі өнеркәсіптің ғана емес, адамдар су жағасында демалғаннан кейін қалдыратын заттардың да әсер ететінін еске салады.",
              },
            ],
          },
          response: {
            blocks: [
              {
                lead: "Балқашты қорғау үшін оның жағалауынан әрі қарау керек.",
                text: "Көл әлдеқайда кең өзендер, сулы-батпақты алқаптар мен ормандар жүйесімен байланысқан. Оны қорғау осы экожүйелерге және көлге келетін суға қамқорлық жасауды да білдіреді.",
              },
              {
                text: "2018 жылы Қазақстан Іле-Балқаш мемлекеттік табиғи резерватын құрды. Бұл маңызды қадам болды. Резерват Іле атырауының маңызды бөліктерін, соның ішінде сулы-батпақты алқаптар мен өзен бойында өсетін сирек тоғайлы ормандарды қорғайды. Бұл мекендер жабайы жануарларға пана болып, өңірдің биоалуантүрлілігін сақтауға көмектеседі. Резерватта ғылыми зерттеу мен экологиялық мониторинг те жүргізіледі.",
              },
              {
                text: "Зерттеушілер экожүйелердегі өзгерістерді зерделеп, биоалуантүрлілікті бақылап отырады. Нәтижелері табиғи ортадағы өзгерістерді анықтауға және қорғау шараларын жоспарлауға көмектеседі.",
              },
              {
                text: "Сулы-батпақты алқаптарды қорғау ғана жеткіліксіз.",
                bold: true,
              },
              {
                text: "Көл мен оның атырауы Іле суына тәуелді. Өзен мемлекеттік шекарадан өтетіндіктен, Балқашты қорғау оның суын ортақ пайдаланатын елдермен бірлесіп жұмыс істеуді қажет етеді.",
              },
              {
                text: "Сондықтан Қазақстан мен Қытайдың ынтымақтастығы ерекше маңызды. Екі ел трансшекаралық өзендердің суын бөлу жөніндегі келісімге келу үшін жұмыс істеп келеді. 2025 жылғы наурызда су ресурстарын басқарудағы ынтымақтастық туралы меморандумға қол қойылды. Бұл ортақ су ресурстарын басқару жолындағы тағы бір қадам болды.",
              },
              { text: "Дегенмен бір маңызды сұрақ әлі ашық.", bold: true },
              {
                text: "Осы қадамдарға қарамастан, көлдің тіршілігін сақтау үшін Қытай Қазақстанға нақты қанша су өткізуге тиіс екенін белгілейтін міндетті халықаралық келісім әлі жоқ.",
              },
              {
                text: "Сондықтан Балқашқа алдағы уақытта қанша су жететіні негізгі мәселе болып қала береді.",
              },
              { text: "2040 жылға көзқарас", bold: true },
              {
                text: "Тағы бір бастама — француз ұйымдарының қолдауымен Балқаш көлін 2040 жылға дейін сақтау жөніндегі ұзақ мерзімді бас жоспарды әзірлеу. Оның мақсаты — көлдің бүкіл алабын жақсырақ түсіну, көлді қорғау және тұрақты болашағын қолдау шараларын әзірлеу.",
              },
              {
                text: "Балқашты қорғау үшін бірнеше бағытта жұмыс істеу қажет.",
                bold: true,
              },
              {
                text: "Табиғи мекендерді сақтау, экожүйелердің қалай өзгеретінін түсіну, ортақ су ресурстарын басқару және ондаған жылға жоспар құру қажет. Көлдің болашақтағы жағдайы осы жұмыстардың әрқайсысына байланысты.",
              },
            ],
          },
          next: {
            blocks: [
              {
                text: "Балқаш тарихы маңызды сұрақ қояды: өзіміз тәуелді табиғи жүйелерді өзгертпей тұрып, оларды қаншалықты жақсы түсінеміз?",
              },
              {
                text: "Көлдің тепе-теңдігіне ағыстың жоғарғы жағында қабылданған шешімдер әсер етуі мүмкін. Кейде олардың салдары бірнеше жылдан кейін ғана байқалады. Өзгерістер жағалауға жеткенде, олардың алдын алу ертерек түсінуден әлдеқайда қиын болуы мүмкін.",
              },
              {
                text: "Көлдің тепе-теңдігіне ағыстың жоғарғы жағында қабылданған шешімдер әсер етуі мүмкін. Кейде олардың салдары бірнеше жылдан кейін ғана байқалады. Өзгерістер жағалауға жеткенде, олардың алдын алу ертерек түсінуден әлдеқайда қиын болуы мүмкін.",
              },
              { heading: "ҚАТЫСҚЫҢЫЗ КЕЛЕ МЕ?" },
              {
                text: "Балқашты танып, оны қорғауға үлес қосу үшін ғалым болу міндетті емес. Көбірек білуге, табиғатты қорғауды қолдауға және осы ерекше көлді зерттеу ісіне қатысуға мүмкіндік беретін бастамалармен танысыңыз.",
              },
              {
                text: "1. Іле-Балқаш мемлекеттік табиғи резерватында ерікті болыңыз. Еріктілер табиғи аумақтарды тазалауға, көшет отырғызуға, резерват аумағын күтіп ұстауға және экологиялық мониторингке көмектесе алады.",
              },
              {
                text: "Қалай қатысуға болады: резерваттың экологиялық ағарту бөліміне хабарласып, еріктілік мүмкіндіктері мен қатысу шарттарын сұраңыз.",
              },
              {
                links: [
                  {
                    icon: "web",
                    prefix: "Резерваттың еріктілерге арналған парағы:",
                    label: "https://ile-balkhash.kz/en/for-volunteers",
                    url: "https://ile-balkhash.kz/en/for-volunteers",
                  },
                  {
                    icon: "email",
                    prefix: "Эл. пошта:",
                    label: "ile-balkhash@mail.ru",
                    url: "mailto:ile-balkhash@mail.ru",
                  },
                ],
              },
              {
                text: "2. Care for Balkhash бастамасын қадағалаңыз. Зерттеу, білім беру және қоғамдық жобалар арқылы өңірмен танысыңыз.",
              },
              {
                text: "Бастама су ресурстарын басқару, биоалуантүрлілік және мұздықтардың өзгеруі жөніндегі білім беру іс-шараларын, ашық талқылауларды, зерттеу сапарлары мен жобаларды өткізеді.",
              },
              {
                text: "Кейбір бағдарламаларға ашық қабылдау жарияланады, сондықтан қатысу мүмкіндіктері жыл бойы өзгеріп отырады.",
              },
              {
                text: "Қалай қатысуға болады: алдағы іс-шаралар мен хабарландыруларды қарап шығыңыз немесе ұйымға хабарласып, болашақ бағдарламалар мен еріктілік мүмкіндіктерін сұраңыз.",
              },
              {
                links: [
                  {
                    icon: "web",
                    prefix: "Care for Balkhash туралы толығырақ:",
                    label: "https://careforbalkhash.org",
                    url: "https://careforbalkhash.org",
                  },
                  {
                    icon: "email",
                    prefix: "Эл. пошта:",
                    label: "balqashqa.qamqor@gmail.com",
                    url: "mailto:balqashqa.qamqor@gmail.com",
                  },
                ],
              },
              {
                text: "3. ЮНИСЕФ-тің су және білім беру бастамасымен танысыңыз. Жастар суды үнемдеуге қалай үлес қоса алатынын біліңіз.",
              },
              {
                text: "Бастама практикалық сабақтарды, су тақырыбындағы үйірмелерді және оқу материалдарын, соның ішінде Su Sandygy оқу жинағын қамтиды. Қатысу әдетте бағдарламаға қосылған мектептер мен басқа оқу орындары арқылы ұйымдастырылады.",
              },
              {
                text: "Қалай қатысуға болады: мектебіңізден немесе оқу орныңыздан бастамаға қатыса ма және суға қатысты іс-шараларға қосыла аласыз ба деп сұраңыз.",
              },
              {
                links: [
                  {
                    icon: "web",
                    prefix: "Бастама туралы толығырақ:",
                    label: "https://www.unicef.org",
                    url: "https://www.unicef.org",
                  },
                ],
              },
            ],
          },
        },
      },
      burabay: {
        layout: "photo-story",
        title: "Бурабай",
        tagline: "«Дала келбеті өзгеретін жер»",
        sections: {
          story: {
            type: "Түрі: тұйық ойыстағы көл. Оған шағын су ағындары — Сарыбұлақ өзені мен Иманай бұлағы құяды, ал көлден Күркіреуік өзені ағып шығады.",
            blocks: [
              {
                heading: "Бұл қандай жер?",
                text: "Қазақ даласы көз жеткенше созылып, көкжиек кейде тұтас сызықтай көрінеді. Бурабай маңында осы таныс көрініс өзгереді. Көгілдір көлдерді қарағайлы орман қоршап, ағаштар мен төбелер арасынан жұмыр гранит жартастар бой көтереді. Бірі су жиегінде тұрса, енді бірі айналадан биік көрінеді. Ашық далада жартас, орман мен судың тоғысуы бұл жерге ерекше келбет береді.",
              },
              {
                heading: "Бұл неліктен маңызды?",
                text: "Бурабайдың көлдері мен ормандары дала мен орман жануарлары қатар тіршілік ететін орта қалыптастырады. Бұл өңірде құстар мен басқа жануарлардың көптеген түрі мекендейді. Ерекше табиғатының арқасында Бурабай Қазақстандағы табиғат аясында демалатын ең танымал жерлердің біріне айналды. Адамдар мұнда қарағайлы орманда серуендеуге, шолу алаңдарына көтерілуге, шомылуға және көлдерді аралауға келеді. Табиғатты жақыннан тану — Бурабайға сапардың бір бөлігі.",
              },
            ],
          },
          change: {
            blocks: [
              {
                heading: "Жағдайы",
                text: "Көлдердегі су деңгейінің ауытқуы, жағалаудың кей бөліктерінің нашарлауы және танымал соқпақтарға түсетін жоғары жүктеме тіркелген.",
              },
              {
                heading: "Қазіргі ахуал",
                text: "Экожүйелерді бақылау және туризмді реттеу жалғасып жатыр. 2024 жылы кей көрсеткіштер ішінара қалпына келу белгілерін көрсетті. Осал аумақтарға түсетін жүктеме әлі де жоғары.",
              },
              {
                text: "Спутниктік бақылаулар Бурабай көлдерінің уақыт өте қалай өзгергенін көруге көмектеседі. 1986–2016 жылдардағы суреттерді зерттеу Бурабай аумағындағы көлдердің жалпы ауданы шамамен 7%-ға қысқарғанын көрсетті. Кей көлдер кішірейсе, басқаларының ауданы біртіндеп тұрақтана бастады немесе қалпына келу белгілерін көрсетті.",
              },
              { text: "Бір сурет жағдайды толық көрсете алмайды.", bold: true },
              {
                text: "Кейінгі спутниктік зерттеулер де Бурабай көлдерінің ауданы өзгергенін көрсетті. Біраз уақыт қысқарған көлдер 2024 жылы ішінара қалпына келген. Бір сурет немесе бір өлшем көлдің жағдайы туралы толық мәлімет бермейді. Оны түсіну үшін бірнеше жылдағы өзгерістерді салыстыру қажет.",
              },
              {
                text: "Бурабайдың орманы мен жағалауы да назар аударуды қажет етеді.",
                bold: true,
              },
              {
                text: "Ормандар, тасты беткейлер мен көл жағалаулары табиғат аясында демалғысы келетіндерді тартады. Келушілер көбейген сайын танымал соқпақтар мен оңай жетуге болатын жағалауларға жүктеме артады. Бір соқпақпен қайта-қайта жүріп, бір жағалауға жиі барғанда өсімдіктер тапталады. Өсімдігі сиреген топырақ ашылып, эрозияға бейім болады. Өсімдіктердің қайта өсуі де қиындайды. Көлдер, ормандар және айналасындағы жерлер өзара тығыз байланысты. Танымал жерлердегі жаңа құрылыс осы ортаға қосымша салмақ түсіреді.",
              },
              { text: "Әр жерде салдары әртүрлі.", bold: true },
              {
                text: "Көл ауданының өзгеруіне қарап, бүкіл экожүйенің жағдайын бағалау қиын. Су деңгейінің уақытша көтерілуі де көлдің толық қалпына келгенін дәлелдемейді.",
              },
              {
                text: "Бурабай келушілердің есінде қалған күйінде көрінуі мүмкін. Жағалау, орман және жабайы жануарларға келушілер легінің арасында қалпына келу үшін жеткілікті уақыт пен кеңістік бар ма?",
              },
            ],
          },
          response: {
            blocks: [
              { text: "Табиғатқа орын қалдыру", bold: true },
              {
                text: "Бурабайдың міндеті — демалысты адамдар осы жерге іздеп келген табиғатты сақтайтындай етіп ұйымдастыру.",
              },
              {
                text: "Өңірлік туризм органдарының мәліметінше, 2025 жылы саябаққа 1,2 миллионнан астам адам келді. Жүктемені реттеу үшін экологиялық бағыттар әзірленіп, келушілер ағынын кеңірек аумаққа тарату жұмыстары жүріп жатыр. Мақсат — ең осал жерлерде адамдардың тым көп шоғырлануын азайту.",
              },
              {
                text: "Саябақ қызметкерлері аумақты аралап, қоқыс жинайды және келушілерге қорғалатын аумақтың ережелерін еске салады. Мысалы, 2026 жылғы маусым айында саябақтан шамамен 336 тонна тұрмыстық қалдық шығарылды. Бұл демалыс маусымының қызған шағында саябаққа түсетін жүктеменің ауқымын көрсетеді.",
              },
              {
                text: "Бұл шаралар жекелеген жерлердегі залалды азайтуға көмектеседі. Қалған мәселелерді шешу үшін ұзақ мерзімді жұмыс қажет.",
              },
              {
                text: "Ұзақ мерзімді міндет — судың қолжетімділігі, орманның қалпына келуі, туризм мен құрылыстың бір-біріне қалай әсер ететінін түсіну. Бұл деректер саябақтың әр бөлігі қанша жүктемені көтере алатынын анықтауға көмектеседі.",
              },
              {
                lead: "Білу маңызды:",
                runs: [
                  {
                    text: "Жиналған қоқыс көлемі тазалық жұмысын үздіксіз жүргізу қажет екенін көрсетеді, бірақ ",
                  },
                  {
                    text: "көлдердің ластануы азайғанын дәлелдемейді",
                    underline: true,
                  },
                ],
              },
            ],
          },
          next: {
            blocks: [
              {
                text: "Бурабай қайта оралғың келетін жер болып қала ма?",
                bold: true,
              },
              {
                text: "Адамдар Бурабайға таныс көріністерді қайта көру үшін келеді: қарағайлы орман, су үстіндегі жартас сұлбалары, шолу алаңдарына апаратын соқпақтар, адам көп жағалаулардан алыстағы көл тыныштығы.",
              },
              {
                text: "Қысқа сапарда табиғат бұрынғы қалпында көрінуі мүмкін. Ал су деңгейі ауытқып, жиі жүрілетін соқпақтардағы өсімдіктер тапталып жатыр. Табиғаттың қалпына келуі қиын жерлерде миллиондаған сапардың әсері уақыт өте жинала береді.",
              },
              {
                text: "Басты сұрақ — ормандар, көлдер мен жағалаулар қазіргі жүктемеге төтеп бере ала ма және бүгінгі шешімдер табиғаттың қалпына келуіне жеткілікті мүмкіндік қалдыра ма?",
              },
              {
                text: "Бұл сұраққа зерттеу мен бақылау жауап табуға көмектеседі. Күнделікті әдеттер де маңызды. Келушілер белгіленген соқпақпен жүре алады, пикникті арнайы орындарда өткізіп, қоқысын өзімен бірге алып кетіп, жабайы жануарлардан арақашықтық сақтай алады. Көбірек үлес қосқысы келетіндер ұлттық саябақ қызметкерлерінен немесе жергілікті бастама ұйымдастырушыларынан тазалық жұмыстары мен экологиялық іс-шаралар туралы біле алады.",
              },
              {
                text: "Соның бір мысалы — жыл сайынғы «Саябақтар шеруі» акциясы. Оның аясында «Бурабай» биосфералық резерваты мектептермен және жергілікті тұрғындармен бірлесіп, ағарту және экологиялық іс-шаралар өткізген. Резерваттан алдағы іс-шаралар туралы және оларға кімдер қатыса алатынын сұрауға болады.",
              },
              {
                text: "Бурабайдың болашағы осы көрікті жерлердің келушілерге ашық болуына, ормандардың қалпына келуіне және көлдердің экологиялық құндылығын сақтауына байланысты. Сонда келесі сапарда да қорғауға тұрарлық табиғатты көре аламыз.",
              },
              { heading: "КӨМЕКТЕСКІҢІЗ КЕЛЕ МЕ?" },
              {
                text: "• «Бурабай» биосфералық резерваты жергілікті тұрғындар мен мектептердің қатысуымен экологиялық және білім беру іс-шараларын өткізген. Осындай бастамаларға қатысқыңыз келсе:\n\n",
                links: [
                  {
                    icon: "web",
                    prefix: "Сайтқа өтіңіз:",
                    label:
                      "https://www.kazmab.kz/index.php/en/biosphere-reserves/current-proposals/burabay/description",
                    url: "https://www.kazmab.kz/index.php/en/biosphere-reserves/current-proposals/burabay/description",
                  },
                  {
                    icon: "email",
                    prefix: "Эл. пошта:",
                    label: "rjashenko@kazmab.kz",
                    url: "mailto:rjashenko@kazmab.kz",
                    suffix:
                      "алдағы іс-шаралар және оларға қалай қатысуға болатыны туралы білу үшін.",
                  },
                ],
              },
              {
                text: "• «Бурабай» мемлекеттік ұлттық табиғи паркі Бурабайдың ормандарын, көлдері мен жабайы жануарларын қорғауға жауапты.\n\n",
                links: [
                  {
                    icon: "web",
                    prefix: "Әкімшілікке хабарласыңыз:",
                    label: "https://parkburabay.kz/contacts",
                    url: "https://parkburabay.kz/contacts",
                  },
                  {
                    icon: "email",
                    prefix: "Эл. пошта:",
                    label: "parkburabay@parkburabay.kz",
                    url: "mailto:parkburabay@parkburabay.kz",
                    suffix:
                      "алдағы экологиялық іс-шаралар, тазалық жұмыстары және жергілікті табиғатты қорғауға үлес қосудың басқа жолдары туралы білу үшін.",
                  },
                ],
              },
            ],
          },
        },
      },
      caspian: {
        layout: "photo-story",
        title: "Каспий теңізі",
        tagline: "«Өзіндік әлемі бар ішкі теңіз»",
        sections: {
          story: {
            surfaceComparison: {
              rank: "№1",
              fact: ["Ауданы бойынша әлемдегі ", "ең үлкен көл", ""],
              caption: "Бұл көлдің ауданы бүкіл Германияның аумағынан үлкен.",
              items: [
                {
                  file: "caspian-silhouette.svg",
                  label: "Каспий теңізі",
                  area: "≈371 000 км²",
                },
                {
                  file: "germany-silhouette.svg",
                  label: "Германия",
                  area: "≈357 700 км²",
                },
              ],
            },
            type: "Түрі: суы мұхитқа ағып шықпайтын тұйық су айдыны.",
            blocks: [
              {
                heading: "Бұл қандай жер?",
                text: "Каспий теңізінің кеңдігі сонша, арғы жағалауы көкжиектен көрінбей, мұхиттай әсер қалдырады. Алайда Каспий дүниежүзілік мұхитпен жалғаспайды. Ауданы Германияның аумағынан үлкен. Оны құрлық жан-жағынан қоршап жатыр, ал жағалауында бес мемлекет орналасқан.",
              },
              {
                text: "Каспийдің әр бөлігінің табиғаты әртүрлі. Солтүстігінде суы тайыз, шығанақтар, қалың қамыс пен сулы-батпақты алқаптар көп. Оңтүстікке қарай теңіз тереңдей түседі. Оған алыстан ағып келетін өзендер, соның ішінде Еуропадағы ең ірі өзен Еділ құяды. Каспийдің кеңдігі мен онымен байланысқан алуан түрлі табиғи орталар оның ерекше экожүйесін қалыптастырған.",
              },
              {
                heading: "Бұл неліктен маңызды?",
                text: "Каспийде жер жүзінің басқа еш жерінде кездеспейтін жануарлар бар. Солардың бірі — Каспий итбалығы. Ол осы теңіздегі жалғыз теңіз сүтқоректісі. Итбалықтар жыл сайын Солтүстік Каспийдің мұзына жиналып, сол жерде күшіктейді. Жыл мезгіліне қарай олар теңіздің әр бөлігіне ауысып отырады.",
              },
              {
                text: "Каспийде осы суларда миллиондаған жыл бойы тіршілік етіп келе жатқан бекіре тұқымдас балықтар да бар. Олардың кей түрі уылдырық шашу үшін өзен ағысымен жоғары көтеріледі. Сондықтан өзендердің жағдайы балықтардың да, теңіздің де болашағына әсер етеді.",
              },
              {
                text: "Каспий жағалауындағы бес елдің тұрғындары үшін де маңызды. Балық аулау талай ұрпаққа азық пен табыс көзі болып келеді. Порттар мен теңіз жолдары жағалаудағы қалаларды байланыстырып, өңірге халықаралық саудаға жол ашады.",
              },
              {
                text: "Миллиондаған адамның және сан алуан өсімдік пен жануардың күнделікті тіршілігі Каспий теңізіне байланысты.",
              },
              {
                photo: { file: "caspian-seal.png", caption: "Каспий итбалығы" },
              },
            ],
          },
          change: {
            blocks: [
              {
                heading: "Жағдайы",
                text: "Теңіз деңгейі тез төмендеп, жағалаудағы табиғи мекендер мен сулы-батпақты алқаптар азайып барады.",
              },
              {
                heading: "Қазіргі ахуал",
                text: "Буланудың күшеюі мен өзен ағынының өзгеруіне байланысты су деңгейі төмендеп келеді. Зерттеушілер оның экологиялық салдарын тіркеп жатыр.",
              },
              {
                text: "Каспийдің су деңгейі бұрыннан бірде көтеріліп, бірде төмендеп отырған. Ол өзендерден келетін су, жауын-шашын және буланатын су арасындағы тепе-теңдікке байланысты. Қазір жағалау сызығы едәуір өзгеріп жатыр.",
              },
              {
                text: "ХХ ғасырда Каспий суының деңгейі едәуір көтерілген де, ұзақ уақыт төмендеген де кезеңдер болды. ХХ ғасырдың соңындағы көтерілу кезеңінен кейін су деңгейі 1990-жылдардың ортасында қайта төмендей бастады. Спутниктік бақылаулар соңғы жылдары бұл үдерістің жылдамдағанын көрсетеді.",
              },
              {
                text: "2025 жылы Каспийдің солтүстік жағалауында жүргізілген зерттеу қарастырылған аумақта 2001 жылдан 2024 жылдың соңына дейін су бетінің ауданы 46%-ға қысқарғанын анықтады. Кей тұста жағалау сызығы бұрынғы орнынан 56 километрден астам шегінген. Бұл көрсеткіштер жағалаудың зерттелген бөлігіне қатысты. Олар су тартылғанда тайыз жағалау қаншалықты өзгеретінін көрсетеді.",
              },
              { text: "Бұл неліктен болып жатыр?", bold: true },
              {
                text: "Бұған бірнеше үдеріс әсер етеді. Температура көтерілгенде булану күшеюі мүмкін, ал өзен ағынының өзгеруі теңізге келетін суды азайтады. 2026 жылғы зерттеу соңғы жылдары су деңгейінің төмендеуіне буланудың күшеюі де, өзендерден, әсіресе Еділден келетін судың азаюы да елеулі ықпал еткенін көрсетті. Климат пен су пайдаланудың бұл өзгерістерге қаншалықты әсер еткені әлі зерттеліп жатыр.",
              },
              {
                text: "Жағалау сызығы өзгергенде Каспий итбалықтары үйреншікті жағалаулар мен аралдарға жете алмай қалуы мүмкін, ал кейбір мекендері мүлде жоғалуы ықтимал. Комсомолец шығанағы — итбалықтар көктемде түлейтін маңызды орын. Зерттеу 2024 жылға қарай шығанақтың бұрын су астында болған едәуір бөлігі құрғағанын көрсетті. Итбалықтар солтүстікке қарай жаңадан пайда болған аралдарда байқалды. Ондағы шоғырлану тығыздығы шығанақтағы бұрынғы көрсеткіштен төмен болды.",
              },
              {
                text: "Бұл өзгерістер басқа түрлерге де әсер етеді. Тайыз сулар, сулы-батпақты алқаптар мен өзен сағалары көптеген түрдің қоректенетін және көбейетін мекені. Бекірелер тіршілік айналымын аяқтау үшін теңізбен жалғасқан өзендерге тәуелді. Жағалау жылжыған сайын экожүйенің осы бөліктері түйісетін жерлер де өзгереді.",
              },
            ],
          },
          response: {
            blocks: [
              {
                text: "Бір теңіз. Бес ел. Олар оны бірге қорғай ала ма?",
                bold: true,
              },
              {
                text: "Каспий теңізі бес елді байланыстырады. Оны қорғау үшін бірлескен күш қажет. Елдер қазір қалай ынтымақтасып жүр және әлі не істеу керек?",
              },
              { text: "Каспий мемлекеттік шекарамен шектелмейді.", bold: true },
              {
                text: "Су, жануарлар мен ластаушы заттар мемлекеттік шекарадан өтеді. Бір елдің шешімі бүкіл теңізге әсер етуі мүмкін. Сондықтан оның болашағы осы бес елдің ынтымақтастығына да байланысты:",
              },
              {
                text: "• Әзербайжан\n• Иран\n• Қазақстан\n• Ресей\n• Түрікменстан",
              },
              { text: "Ортақ теңізге ортақ ереже қажет.", bold: true },
              {
                text: "2003 жылы бес ел Тегеран конвенциясына қол қойды. Ол 2006 жылы күшіне енді. Мақсаты — мынадай жұмыстарға ортақ негіз қалыптастыру:",
              },
              {
                text: "• Ластанудың алдын алу\n• Биоалуантүрлілікті, яғни теңіздегі тіршілік алуан түрлілігін қорғау\n• Қоршаған ортаны бірлесіп бақылау",
              },
              {
                text: "Бұл Каспийді біртұтас экожүйе ретінде қорғауға бағытталған маңызды қадам болды.\n\n",
              },
              {
                text: "Бір келісім жеткіліксіз болды. Уақыт өте бес ел қосымша хаттамалар қабылдады. Әр хаттама белгілі бір экологиялық мәселеге арналған.",
              },
              { text: "Олар мына мәселелерді қамтиды:" },
              {
                text: "• Мұнай төгілгенде шұғыл шара қолдану\n• Құрлықтағы көздерден келетін ластануды азайту\n• Жабайы табиғат пен биоалуантүрлілікті қорғау\n• Адам әрекеті мен ірі жобалардың қоршаған ортаға әсерін бағалау",
              },
              {
                text: "Бір елдің жобасы екінші елге әсер етсе, не болады?",
                bold: true,
              },
              {
                text: "2025 жылғы қарашада қоршаған ортаға трансшекаралық әсерді бағалау туралы жаңа хаттама күшіне енді. Бір елдегі ірі инфрақұрылымдық жоба екінші елдің табиғатына әсер етуі мүмкін болса, оның ықтимал салдарын бағалау қажет. Хаттама елдерге мемлекеттік шекарадан асатын экологиялық әсерді ескеруге негіз береді.",
              },
              {
                text: "Каспий теңізінде шұғыл қорғауды қажет ететін түр бар.",
                bold: true,
              },
              {
                text: "Каспий итбалығы Халықаралық табиғатты қорғау одағының Қызыл тізіміне жойылып кету қаупі бар түр ретінде енгізілген. Демек, оның жабайы табиғатта жойылу қаупі жоғары. Ғалымдар түрді қорғауға арналған өңірлік іс-қимыл жоспарын әзірледі. Онда мына қауіптер ескерілген:",
              },
              {
                text: "• Адам әрекетінен итбалықтардың қырылуы\n• Балық аулау торына кездейсоқ түсуі\n• Тіршілік ететін және тынығатын маңызды табиғи мекендердің жоғалуы",
              },
              { text: "Жергілікті жерде не істеліп жатыр?", bold: true },
              {
                text: "Қазақстанның Ақтау қаласында Каспий итбалығын зерттеу және оңалту орталығы жараланған және жағалауда қалып қойған итбалықтарға көмектеседі. Орталықтың жұмысы мыналарды қамтиды:",
              },
              {
                text: "• Итбалықтарды құтқару\n• Күтім жасау және оңалту\n• Көмекке мұқтаж итбалық туралы қалай хабарлау керегін түсіндіру",
              },
              {
                text: "Орталықтың еріктілер бағдарламасы да бар. Қалай қатысуға болатынын орталыққа тікелей хабарласып білуге болады.",
              },
              {
                text: "Осы жұмыстар теңіздің тартылуын тоқтата ала ма?",
                bold: true,
              },
              {
                text: "Бұл шаралар өздігінен жеткіліксіз. Халықаралық келісімдер, табиғатты қорғау және жануарларды құтқару бағдарламалары маңызды. Алайда осы шаралардың өзі Каспийдегі су деңгейінің төмендеуін тоқтата алмайды.",
              },
              {
                text: "Теңіздің болашағы мына мәселелерге қатысты ұзақ мерзімді шешімдерге де байланысты:",
              },
              {
                text: "• Су ресурстары қалай пайдаланылады\n• Өзендер арқылы теңізге қанша су жетеді\n• Табиғи мекендер қалай қорғалады\n• Жағалауды игеру қалай реттеледі",
              },
              {
                text: "Алғашқы қадамдар жасалды. Алда әлі көп жұмыс бар.",
                bold: true,
              },
              {
                text: "Халықаралық келісімдер ортақ ережелер белгілеп, елдердің ынтымақтасуына мүмкіндік береді. Келісімге қол қою зардап шеккен экожүйені өздігінен қалпына келтірмейді. Каспий итбалығын қорғау бағдарламалары түрді сақтауға көмектесіп жатыр, бірақ оның табиғи мекендері әлі де азайып барады.",
              },
              {
                text: "Сондықтан Каспийді қорғау үшін елдер ұзақ мерзім бойы ынтымақтасып, экологиялық өзгерістердің себептеріне бағытталған шаралар қабылдауы қажет. Бұған жекелеген жобалар жеткіліксіз.",
              },
            ],
          },
          next: {
            blocks: [
              { text: "Жағалау әлі де өзгеріп жатыр", bold: true },
              {
                text: "Каспийдің болашағы судың қаншалықты шегінетініне және содан кейін экожүйедегі қандай байланыстар сақталатынына тәуелді.",
              },
              {
                text: "Үйреншікті аралдар мен жағалау мекендері өзгергенде, итбалықтар тынығып, көбеюге қолайлы жер таба ма? Теңіздің тайыздануы сулы-батпақты алқаптарға, балықтарға және теңізге тәуелді тұрғындарға қалай әсер етеді? Өңірге ортақ осы өзгерістерге дер кезінде жауап беру үшін бес ел су ресурстарын басқару мен табиғатты қорғау шараларын үйлестіре ала ма?\n\n",
              },
              {
                text: "Әзірге бұл сұрақтардың нақты жауабы жоқ. Каспий бес елге ортақ. Оның болашағы үкіметтердің әрекетіне, табиғатты қорғау жөніндегі келісімдерге және теңіз бен оған құятын өзендердің жағасында тұратын адамдардың күнделікті таңдауына байланысты.",
              },
              { heading: "ҚАТЫСҚЫҢЫЗ КЕЛЕ МЕ?" },
              {
                runs: [
                  { text: "• " },
                  {
                    text: "Каспий итбалығын зерттеу және оңалту орталығы",
                    bold: true,
                  },
                  {
                    text: " — орталық ерікті болғысы немесе оның жұмысын қолдағысы келетін адамдардың өтініштерін қабылдайды. Толығырақ ",
                  },
                  {
                    text: "еріктілерге арналған беттен",
                    url: "https://caspiansealrrc.com/volunteer/",
                  },
                  {
                    text: " біле аласыз. Орталыққа мына мекенжай бойынша да хат жазуға болады: ",
                  },
                  {
                    text: "caspianseals@saby.kz",
                    url: "mailto:caspianseals@saby.kz",
                  },
                  { text: ".\n• " },
                  { text: "IDEA (Әзербайжан)", bold: true },
                  {
                    text: " — жағажайларды тұрақты тазалайтын еріктілер желісіне қосылыңыз. ",
                  },
                  {
                    text: "Ерікті болу",
                    url: "https://caspiansealrrc.com/volunteer/",
                  },
                  { text: ".\n• " },
                  { text: "EcoHub (Әзербайжан)", bold: true },
                  { text: " — жыл сайынғы " },
                  { text: "Protect the Caspian", italic: true },
                  {
                    text: " науқанын қадағалап, алдағы жағалау тазалау шаралары туралы біліңіз. ",
                  },
                  {
                    text: "EcoHub сайты",
                    url: "https://ecohub.az/eng/projects",
                  },
                  { text: ".\n• " },
                  { text: "Каспийді қорғау апталығы (Қазақстан)", bold: true },
                  {
                    text: " — Қазақстанның Каспий жағалауындағы алдағы табиғат қорғау шаралары туралы хабарландыруларды қадағалаңыз. ",
                  },
                  { text: "Ресми жаңалықтар", url: "https://www.gov.kz/" },
                  { text: "." },
                ],
              },
            ],
          },
        },
      },
      taldykol: { text: "", photos: [], links: [] },
      tengiz: {
        layout: "photo-story",
        title: "Теңіз көлі",
        tagline: "«Жаңа ұрпақ өсетін мекен»",
        sections: {
          story: {
            hero: { file: "tengiz.jpg", alt: "Теңіз көлі мен оның жағалауы" },
            type: "Түрі: ащы-тұзды, ағынсыз көл",
            blocks: [
              {
                heading: "Бұл қандай жер?",
                text: "Жыл сайын қоқиқаздар теңізден шалғайда, Орталық Қазақстанның ашық даласында жатқан Теңіз көліне ұшып келеді. Бұл — суы тайыз, тұзды көл. Көлдің аласа аралдары мен лайлы жағалаулары кең көкжиектің аясында жалаңаштай көрінеді. Қоқиқаздар дәл осы көзге түсе бермейтін аралдарға жиналып, ұя салады. Бұл — осы құс түрінің ең солтүстікте орналасқан ұялайтын мекендерінің бірі.",
              },
              {
                heading: "Бұл неліктен маңызды?",
                text: "Қоқиқаздар Теңіз көлінде қоректеніп, балапан өсіреді. Көбею маусымында олар топтасып, аралдарға ұя салады да, маңайдағы судан қорек табады. Теңіз–Қорғалжынның сулы-батпақты алқаптарын бірқазандар, үйректер, қаздар және басқа да көптеген су құстары мекендейді. Әр түр осы көлдер мен батпақтар жүйесінің әртүрлі бөлігін пайдаланады.",
              },
            ],
          },
          change: {
            blocks: [
              {
                heading: "Жағдайы",
                text: "Су деңгейінің төмендеу үрдісі тіркелген. Сулы-батпақты мекендердің жай-күйі мен қоқиқаздардың ұя салу жағдайы әлі де назар аударуды қажет етеді.",
              },
              {
                heading: "Қазіргі ахуал",
                text: "2026 жылы сулы-батпақты алқаптар мен қоқиқаздардың ұялайтын жерлерін сақтау үшін су режимін реттеу шаралары жалғасып жатыр. Ұзақ мерзімді бақылау да жалғасуда.\n\nҚуаң далада жатқан Теңіз көлінің ауданы қардың қанша ерігеніне, жаңбырдың мөлшеріне және судың қанша буланғанына қарай табиғи түрде өзгеріп отырады. Су деңгейімен бірге ашық су айдынының көлемі, лайлы жағалаулардың шекарасы және құстар ұя салатын аласа аралдардың пішіні де өзгереді.",
              },
              {
                text: "Теңіз көлінің өзгеруіне адам әрекеті де әсер етті.",
                bold: true,
              },
              {
                text: "1950–1960 жылдары Орталық Қазақстанның су арналарына салынған бөгеттер өңірдегі көлдерге құятын су ағынын өзгертті. Соның салдарынан Теңіз көлі тартылып, басқа сулы-батпақты алқаптар да құрғай бастады. Қоректенуге және ұя салуға қолайлы жерлер жоғалып немесе ауысқан кезде, қоқиқаздар саны күрт азайды, ал ұялайтын топтары басқа жерлерге көшті.",
              },
              { photo: { file: "flamingo-tengiz.png" } },
              {
                text: "Кейінгі онжылдықтарда Теңіз көлі Еуразияның солтүстігіндегі қоқиқаздар тұрақты көбейетін мекендердің біріне айналды. Көлдегі су деңгейі бірде көтеріліп, бірде төмендеп отырды.\n\n",
              },
              {
                text: "Спутниктік суреттер нені көрсетеді?",
                bold: true,
              },
              {
                text: "2024 жылы жарияланған зерттеуде ғалымдар өңірдің 2006–2019 жылдар аралығындағы спутниктік деректерін талдады.\nОлар су бетінің ауданы өзгерген бірнеше кезеңді анықтады. 2006 жылдан 2013 жылға дейін көлдердің жалпы ауданы азайып, кейінгі жылдары қайта ұлғайған. Теңіздің тұзды көлдеріне табиғи жағдайлармен бірге адам әрекеті де әсер етті. Мысалы, суды ұстап тұрған бөгеттер кейде бұзылып, су босап отырған.",
              },
              {
                text: "Су деңгейі неліктен маңызды?",
                bold: true,
              },
              {
                text: "Су деңгейінің өзгеруі қоқиқаздарға әртүрлі әсер етеді.\nСу азайғанда құстар қоректенетін жерлер тарылып, қорек табу қиындауы мүмкін. Су тым көтерілсе, қоқиқаздар ұя салатын аласа аралдарды су басады. Судың тұздылығы да маңызды. Ол өзгергенде су құстары қоректенетін ұсақ су ағзаларына әсер етеді.",
              },
              {
                text: "Су деңгейіне қарап нені біле алмаймыз?",
                bold: true,
              },
              {
                text: "Көл ауданының өзгеруіне қарап қоқиқаздардың жағдайын бірден бағалау қиын. Су бетінің ауданы кішірейгенде құстардың саны міндетті түрде азаймайды, ұя басу нәтижесі де бірден нашарлай бермейді. Көлдің ауданы ұлғайғанда да осыны ескеру керек.\nҚұстардың жағдайын түсіну үшін ғалымдарға олардың саны, ұялары мен балапандары туралы бөлек деректер қажет. Спутниктік суреттер көлдің қалай өзгергенін көрсетеді. Ал бұл өзгерістердің құстарға қалай әсер еткенін білу үшін оларды тікелей бақылау керек.",
              },
            ],
          },
          response: {
            blocks: [
              {
                text: "Қорғалжын мемлекеттік табиғи қорығы өңірдің дала және сулы-батпақты экожүйелерін қорғау үшін 1968 жылы құрылды. 1976 жылы Теңіз–Қорғалжын көлдер жүйесі сулы-батпақты алқаптарды сақтауға және ұтымды пайдалануға бағытталған Рамсар конвенциясы аясында халықаралық деңгейде танылды. Кейін бұл аумақ 2008 жылы ЮНЕСКО-ның Дүниежүзілік мұра тізіміне енген «Сарыарқа — Солтүстік Қазақстанның далалары мен көлдері» нысанының құрамына кірді.",
              },
              {
                text: "Табиғатты қорғау зерттеуге де сүйенеді.",
                bold: true,
              },
              {
                text: "Қорық мамандары жабайы табиғат пен экожүйелерді бақылайды, соның ішінде құстарды санайды. 2026 жылдың күзінде қорық 21 қыркүйек пен 23 қазан аралығында жыл құстарын маусымдық есепке алатынын хабарлады. Мұндай бақылаулар құстардың сулы-батпақты алқаптарды уақыт өте қалай пайдаланатынын анықтауға көмектеседі.",
              },
              { photo: { file: "tengiz-response.png" } },
            ],
          },
          next: {
            blocks: [
              {
                text: "Келесі ұрпақ Теңіз көлін қандай күйде көреді?",
                bold: true,
              },
              {
                text: "Теңіз көлінің болашағы әр жылдың жағдайы әртүрлі болса да, құстардың ұя салуына қолайлы орта сақтала ма дегенге байланысты. Су деңгейінің бір реттік өлшемі немесе құстар сәтті ұялаған бір маусым жағдайды толық көрсетпейді.",
              },
              {
                heading: "Кей сұрақтар әлі ашық.",
                text: "Аралдарды су басқанда немесе қоректену жағдайы өзгергенде, құстар көлдің басқа бөлігіне ауыса ма? Бұл өзгерістерге климаттың табиғи ауытқуы қаншалықты әсер етеді, ал адам әрекетінен су ағынының өзгеруі қаншалықты ықпал етеді?",
              },
              {
                text: "Бұл сұрақтарға жауап беру үшін бірнеше жыл бойы бақылау жүргізіп, маусымдарды салыстыру және су жағдайы мен құстардың көбею нәтижесі арасындағы байланысты анықтау қажет. Көлдің бір суреті немесе бір жылғы құс санағы бұған жеткіліксіз.",
              },
              {
                heading: "ТЕҢІЗ КӨЛІН ҚОРҒАУҒА ҮЛЕС ҚОСҚЫҢЫЗ КЕЛЕ МЕ?",
                text: "Қазақстанның жабайы табиғаты мен сулы-батпақты алқаптарын қорғайтын ұйымдармен байланысудан бастауға болады:",
              },
              {
                text: "• Қорғалжын мемлекеттік табиғи қорығы — келісілген табиғат қорғау шаралары, білім беру бастамалары және қорықтың жұмысын қолдау жолдары туралы білу үшін қорыққа хабарласыңыз.",
                links: [
                  {
                    icon: "web",
                    label: "https://korgalzhynkorygy.kz/",
                    url: "https://korgalzhynkorygy.kz/",
                  },
                ],
              },
              {
                text: "• Қазақстанның биоалуантүрлілікті сақтау қауымдастығы — еріктілер құстарды есепке алуға, олардың мекендерін бақылауға, жабайы табиғатты суретке түсіруге және экологиялық ағарту жұмысына қатыса алады. Еріктілер бағдарламасына қатысу үшін қауымдастыққа мүше болу қажет.",
                links: [
                  {
                    icon: "email",
                    prefix: "Эл. пошта:",
                    label: "acbk@acbk.kz",
                    url: "mailto:acbk@acbk.kz",
                  },
                ],
              },
            ],
          },
        },
      },
    },
    info: {
      about: {
        title: "Miyathara жобасы туралы",
        paragraphs: [
          "Әр су айдынының картадан көріне бермейтін өз тарихы бар.",
          "Miyathara — су айдындарының тарихын зерттеуге арналған интерактивті жоба. Біз Қазақстаннан бастап, су айдындарының өткені, оларда болып жатқан өзгерістер және болашағына әсер ететін бастамалар туралы әңгімелейміз.",
          "Осы оқиғалар су әлемін тереңірек түсінуге және су айдындары мен айналамыздағы табиғатқа ұқыпты қарауға көмектеседі деп үміттенеміз.",
        ],
      },
      guide: {
        title: "Қалай жұмыс істейді",
        paragraphs: [
          "Интерактивті карта арқылы су айдындарымен танысыңыз. Әр су айдынының өз тарихы бар. Оның неліктен маңызды екенін, қалай өзгергенін, қазір қандай жұмыстар атқарылып жатқанын және алда не болуы мүмкін екенін біліңіз.",
          [
            "Танысыңыз",
            "Су айдынын таңдап, оның неліктен маңызды екенін біліңіз.",
          ],
          [
            "Зерттеңіз",
            "Тарихымен танысып, уақыт өте қалай өзгергенін көріңіз.",
          ],
          [
            "Түсініңіз",
            "Өзгерістерге байланысты қандай шаралар қабылданғанын, қандай зерттеулер мен бастамалар барын біліңіз.",
          ],
          [
            "Болашаққа көз салыңыз",
            "Қандай мәселелер әлі шешілмегенін, олар туралы қайдан көбірек білуге және қалай үлес қосуға болатынын көріңіз.",
          ],
        ],
      },
    },
    caspian: {
      title: "Каспий теңізі",
      tagline: "«Өзіндік әлемі бар ішкі теңіз»",
      chaptersLabel: "Каспий теңізі туралы тараулар",
      storyLabel: "Каспий теңізінің тарихы",
      chapters: ["Тарихы", "Өзгерістер", "Қабылданған шаралар", "Келесі тарау"],
      fact: ["Ауданы бойынша әлемдегі ", "ең үлкен көл", ""],
      caption: "Бұл көлдің ауданы бүкіл Германияның аумағынан үлкен.",
      germany: "Германия",
      seal: "Каспий итбалығы",
      unit: "км²",
      story: `Түрі: мұхитқа табиғи ағысы жоқ тұйық су айдыны.

Бұл қандай жер?
Каспий теңізінің кеңдігі сонша, арғы жағалауы көкжиектен көрінбей, мұхиттай әсер қалдырады. Алайда Каспий дүниежүзілік мұхитпен жалғаспайды. Ауданы Германияның аумағынан үлкен болса да, оны құрлық жан-жағынан қоршап жатыр, ал жағалауында бес мемлекет орналасқан.

Каспийдің әр бөлігі әртүрлі. Солтүстігінде суы тайыз, шығанақтар, қалың қамыс пен сулы-батпақты алқаптар көп. Оңтүстікке қарай теңіз тереңдей түседі. Оған алыстан ағып келетін өзендер, соның ішінде Еуропадағы ең ірі өзен — Еділ су құяды. Каспийдің кеңдігі мен онымен байланысқан алуан түрлі табиғи жерлер оның ерекше экожүйесін қалыптастырған.

Бұл неліктен маңызды?
Каспийде жер жүзінің басқа еш жерінде кездеспейтін жануарлар бар. Солардың бірі — осы теңіздегі жалғыз теңіз сүтқоректісі Каспий итбалығы. Итбалықтар жыл сайын Солтүстік Каспийдің мұзына жиналып, сол жерде күшіктейді. Жыл мезгіліне қарай олар теңіздің әр бөлігіне ауысып отырады.

Каспийде осы суларда миллиондаған жыл бойы тіршілік етіп келе жатқан бекіре тұқымдас балықтар да бар. Олардың кейбір түрі уылдырық шашу үшін өзеннің жоғары ағысына қарай жүзеді. Сондықтан бұл өзендердің жағдайы балықтардың да, теңіздің де болашағына тікелей әсер етеді.

Каспий жағалауындағы бес елдің тұрғындары үшін де маңызды. Балық аулау ұрпақтан ұрпаққа азық пен табыс көзі болып келеді. Порттар мен теңіз жолдары жағалаудағы қалаларды байланыстырып, өңірге халықаралық саудаға жол ашады.

Миллиондаған адам мен сан алуан өсімдік пен жануардың тіршілігі күн сайын Каспий теңізіне байланысты.`,
    },
  },
};
