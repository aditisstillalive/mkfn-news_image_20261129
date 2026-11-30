// Every story below happened, or was first reported, on Sunday 29 November 2026, and each source is dated 29 or 30 Nov.
// badge: '2+' = two or more independent outlets; 'official' = official result or statement; 'reported' = one outlet.
// time: approximate UTC time of the event (or its first report), only where a source states it.
// Claims by one side are worded as that side's claim ("Iran says", "Moscow says").
export default {
  kicker: 'The world on one page · all times UTC',
  title: 'Sunday 29 November 2026',
  footer: '2+ OUTLETS = two or more independent outlets · OFFICIAL = official result or statement · REPORTED = one outlet so far · numbers match map pins and timeline',
  layout: { map: { w: 452, h: 228 } },

  numbers: [
    { value: '184/350', label: 'seats for PP + Vox in Spain', story: 'spain' },
    { value: '54.3%', label: 'Swiss yes to easier arms exports', story: 'swiss' },
    { value: '3', label: 'tankers Iran says hit mines in Hormuz', story: 'hormuz' },
    { value: '70+', label: 'killed in Myanmar airstrikes, opposition says', story: 'myanmar' },
    { value: '6,025', label: 'Ebola deaths in DR Congo, govt data', story: 'ebola' },
    { value: '1,017', label: 'Ukrainian drones Moscow says it downed', story: 'ukraine' },
  ],

  heroes: [
    {
      id: 'spain', art: 'hemicycle', region: 'EUR', place: 'Madrid', lat: 40.42, lon: -3.70, time: '21:56', badge: 'official',
      headline: 'Spain votes in a right-wing majority',
      fact: 'Snap election: PP 132, Vox 52, PSOE 116 seats (99.97% counted). Turnout 79.5%. Sánchez concedes.',
      sources: [
        { outlet: 'Interior Ministry via Anadolu', url: 'https://www.bernama.com/en/world/news.php?id=2641375', date: '2026-11-30' },
        { outlet: 'AP', url: 'https://www.crbcnews.com/articles/spain-s-pp-and-vox-secure-majority-as-sanchez-concedes-defeat', date: '2026-11-30' },
        { outlet: 'France 24', url: 'https://www.france24.com/en/europe/20261129-live-results-spain-snap-election-mass-turnout-far-right-sight-power-sanchez', date: '2026-11-29' },
      ],
    },
    {
      id: 'gaza', art: 'gaza', region: 'MEA', place: 'Jerusalem', lat: 31.5, lon: 34.45, time: '20:20', badge: '2+',
      headline: 'Israel clears first foreign force for Gaza',
      fact: 'Security cabinet approves a pilot of the international stabilisation force, with one task: disarming Hamas. Troops likely in January.',
      sources: [
        { outlet: 'Times of Israel', url: 'https://www.timesofisrael.com/liveblog_entry/after-weeks-of-us-pressure-israel-to-allow-international-force-into-gaza-to-disarm-hamas/', date: '2026-11-29' },
        { outlet: 'Axios', url: 'https://www.axios.com/2026/11/29/israel-approves-deployment-gaza-international-force', date: '2026-11-29' },
        { outlet: 'Al Jazeera', url: 'https://www.aljazeera.com/news/2026/11/30/israel-approves-pilot-entry-of-foreign-force-in-gaza-for-disarming-hamas', date: '2026-11-30' },
      ],
    },
    {
      id: 'yemen', art: 'redsea', region: 'MEA', place: 'Ras Isa, Yemen', lat: 15.22, lon: 42.85, time: '19:20', badge: '2+',
      headline: 'Saudi coalition hits Houthi port after missile fire',
      fact: 'Coalition says it downed 3 cruise missiles and a drone, then struck Ras Isa port. Houthis claim hits on Jeddah port; Riyadh has not confirmed.',
      sources: [
        { outlet: 'Arab News', url: 'https://www.arabnews.pk/middle-east/coalition-says-it-struck-houthi-targets-in-yemen-after-attempted-attacks-on-civilians-3008456', date: '2026-11-29' },
        { outlet: 'Reuters', url: 'https://theprint.in/world/yemens-houthis-say-they-attacked-saudi-arabias-jeddah-port/3112646/', date: '2026-11-29' },
        { outlet: 'CNBC', url: 'https://www.cnbc.com/2026/11/29/saudi-houthi-ras-isa-jeddah-hormuz-tanker.html', date: '2026-11-29' },
      ],
    },
  ],

  stories: [
    // ---- tier 2: numbered cards ----
    {
      id: 'swiss', tier: 2, region: 'EUR', place: 'Bern', lat: 46.95, lon: 7.45, time: '13:10', badge: 'official',
      headline: 'Swiss vote to ease arms exports',
      fact: '54.3% yes to sales to 36 partner states.',
      sources: [
        { outlet: 'Federal Council via AFP', url: 'https://www.freemalaysiatoday.com/category/world/2026/11/30/neutral-switzerland-narrowly-backs-easing-arms-export-rules', date: '2026-11-30' },
        { outlet: 'swissinfo', url: 'https://www.swissinfo.ch/eng/votes/november-29-2026-votes-the-results-from-across-switzerland/92368582', date: '2026-11-29' },
      ],
    },
    {
      id: 'ukraine', tier: 2, region: 'EUR', place: 'Zaporizhzhia', lat: 47.84, lon: 35.14, badge: '2+',
      headline: 'Russia and Ukraine trade strikes',
      fact: '4+ dead in Ukraine; Moscow claims 1,017 drones.',
      sources: [
        { outlet: 'AP', url: 'https://www.washingtontimes.com/news/2026/nov/29/attacks-kill-least-4-ukraine-russia-moscow-says-downed-1000-drones/', date: '2026-11-29' },
        { outlet: 'France 24', url: 'https://www.france24.com/en/europe/20261129-russia-continues-to-hammer-ukraine-with-deadly-strikes-kyiv-presses-on-with-drone-attacks', date: '2026-11-29' },
      ],
    },
    {
      id: 'hormuz', tier: 2, region: 'MEA', place: 'Strait of Hormuz', lat: 26.37, lon: 56.38, badge: '2+',
      headline: 'Iran: 3 tankers hit mines in Hormuz',
      fact: 'IRGC says all caught fire; unconfirmed.',
      sources: [
        { outlet: 'Anadolu', url: 'https://aa.com.tr/en/middle-east/iran-says-third-oil-tanker-caught-fire-after-hitting-mine-in-strait-of-hormuz/4142383', date: '2026-11-30' },
        { outlet: 'Al Jazeera', url: 'https://www.aljazeera.com/news/liveblog/2026/11/29/iran-war-live-tanker-on-fire-in-hormuz-as-fighting-in-yemen-continues', date: '2026-11-29' },
      ],
    },
    {
      id: 'myanmar', tier: 2, region: 'ASIA', place: 'Rakhine', lat: 20.59, lon: 93.19, time: '12:55', badge: 'reported',
      headline: 'Myanmar raids killed 70+, groups say',
      fact: 'Opposition tally of junta strikes this week.',
      sources: [{ outlet: 'AP', url: 'https://www.thestar.com.my/aseanplus/aseanplus-news/2026/11/29/myanmar-opposition-groups-report-more-than-70-killed-in-military-airstrikes', date: '2026-11-29' }],
    },
    {
      id: 'taiwan', tier: 2, region: 'ASIA', place: 'Beijing', lat: 39.9, lon: 116.4, time: '01:00', badge: '2+',
      headline: 'Beijing rebuffs Taiwan vote result',
      fact: 'Says “reunification” can’t be stopped.',
      sources: [
        { outlet: 'Reuters', url: 'https://www.koreatimes.co.kr/world/20261129/china-says-reunification-cannot-be-stopped-after-taiwan-election', date: '2026-11-29' },
        { outlet: 'Asia Daily', url: 'https://asiadaily.org/news/21732/', date: '2026-11-29' },
      ],
    },
    {
      id: 'ebola', tier: 2, region: 'MEA', place: 'Ituri, DR Congo', lat: 1.56, lon: 30.25, badge: 'reported',
      headline: 'DR Congo Ebola deaths pass 6,000',
      fact: '6,025 dead: the country’s worst outbreak.',
      sources: [{ outlet: 'Al Jazeera, govt data', url: 'https://www.aljazeera.com/news/2026/11/29/ebola-deaths-surpass-6000-in-dr-congos-worst-outbreak', date: '2026-11-29' }],
    },
    {
      id: 'ecuador', tier: 2, region: 'AMER', place: 'Quito', lat: -0.18, lon: -78.47, time: '23:30', badge: '2+',
      headline: 'Ecuador votes early for local leaders',
      fact: '5,749 posts; turnout over 80%, CNE says.',
      sources: [
        { outlet: 'Primicias', url: 'https://www.primicias.ec/politica/elecciones/seccionales-adelantadas-2027/resultados-cne-quito-alcalde-conteo-29noviembre-candidatos-138176/', date: '2026-11-29' },
        { outlet: 'Vistazo', url: 'https://www.vistazo.com/politica/2026-11-29-en-vivo-resultados-elecciones-seccionales-ecuador-alcades-prefectos-cpccs-oficiales-conteo-votos-cne-IH11343128', date: '2026-11-29' },
      ],
    },
    {
      id: 'opec', tier: 2, region: 'GLOB', place: 'Online meeting', badge: '2+', time: '15:00',
      headline: 'OPEC+ ends meeting, no 2027 targets',
      fact: 'Seven key producers give no 2027 quotas.',
      sources: [
        { outlet: 'AP', url: 'https://abcnews.com/Business/wireStory/major-opec-members-end-meeting-disclosing-2027-production-138518175', date: '2026-11-29' },
        { outlet: 'BNN Bloomberg', url: 'https://www.bnnbloomberg.ca/business/international/2026/11/29/major-opec-members-end-meeting-without-disclosing-2027-production-targets/', date: '2026-11-29' },
      ],
    },
    {
      id: 'albania', tier: 2, region: 'EUR', place: 'Tirana', lat: 41.33, lon: 19.82, badge: '2+',
      headline: 'Albania: second day of clashes',
      fact: 'Protesters demand PM Rama quit; 12 hurt.',
      sources: [
        { outlet: 'Reuters', url: 'https://www.businessday.co.za/world/europe/2026-11-29-albanian-capital-rocked-by-violence-on-second-day-of-anti-government-protests/', date: '2026-11-29' },
        { outlet: 'Euronews', url: 'https://www.euronews.com/video/2026/11/29/albania-clashes-erupt-for-second-day-as-protesters-demand-pms-resignation', date: '2026-11-29' },
      ],
    },
    {
      id: 'bangladesh', tier: 2, region: 'ASIA', place: 'Shariatpur', lat: 23.43, lon: 90.26, time: '03:00', badge: '2+',
      headline: 'Two killed in Bangladesh lockdown',
      fact: 'Awami League shutdown turns violent.',
      sources: [
        { outlet: 'Al Jazeera', url: 'https://www.aljazeera.com/news/2026/11/29/two-killed-in-bangladesh-violence-amid-tensions-over-hasinas-return-plan', date: '2026-11-29' },
        { outlet: 'OrissaPOST', url: 'https://www.orissapost.com/awami-league-activist-killed-in-bangladesh-clashes-amid-two-day-lockdown/', date: '2026-11-29' },
      ],
    },
    {
      id: 'miners', tier: 2, region: 'ASIA', place: 'Kohlu, Pakistan', lat: 29.9, lon: 69.25, badge: '2+',
      headline: 'Gunmen kill 11 Pakistani miners',
      fact: 'Ambush in Balochistan; no group claims it.',
      sources: [
        { outlet: 'AP', url: 'https://abcnews.com/Business/wireStory/gunmen-kill-11-ambush-vehicles-carrying-coal-miners-138512656', date: '2026-11-29' },
        { outlet: 'Al Jazeera', url: 'https://www.aljazeera.com/news/2026/11/29/gunmen-kill-11-coal-miners-in-southwestern-pakistan', date: '2026-11-29' },
      ],
    },
    {
      id: 'astronaut', tier: 2, region: 'ASIA', place: 'Dongfeng, China', lat: 41.5, lon: 100.3, time: '21:21', badge: '2+',
      headline: 'Pakistan’s first astronaut lands',
      fact: 'Zeeshan Ali back from China’s Tiangong.',
      sources: [
        { outlet: 'Space.com', url: 'https://www.space.com/space-exploration/human-spaceflight/pakistan-astronaut-returns-earth-from-tiangong-space-station-china-shenzhou-23-mission', date: '2026-11-29' },
        { outlet: 'CTV News', url: 'https://www.ctvnews.ca/sci-tech/article/china-spacecraft-with-pakistani-astronaut-returns-safely-state-media/', date: '2026-11-29' },
      ],
    },

    // ---- tier 3: briefs ----
    {
      id: 'eisenkot', tier: 3, region: 'MEA', place: 'Tel Aviv', lat: 32.07, lon: 34.79, badge: '2+',
      headline: 'Israel unity talks stall:', fact: 'Eisenkot and Netanyahu meet, no deal.',
      sources: [
        { outlet: 'Al Jazeera', url: 'https://www.aljazeera.com/news/2026/11/29/eisenkot-plays-down-prospect-of-forming-unity-government-with-netanyahu', date: '2026-11-29' },
        { outlet: 'Times of Israel', url: 'https://www.timesofisrael.com/liveblog-november-29-2026/', date: '2026-11-29' },
      ],
    },
    {
      id: 'aden', tier: 3, region: 'MEA', place: 'Riyadh', lat: 24.71, lon: 46.68, badge: 'official',
      headline: 'Coalition:', fact: 'Yemen war "can end tomorrow"; Aden a red line.',
      sources: [{ outlet: 'Al Jazeera', url: 'https://www.aljazeera.com/news/2026/11/29/war-can-end-tomorrow-saudi-led-coalition-urges-houthis-to-join-un-plan', date: '2026-11-29' }],
    },
    {
      id: 'rial', tier: 3, region: 'MEA', place: 'Tehran', lat: 35.69, lon: 51.39, badge: 'reported',
      headline: 'Iran’s rial', fact: 'passes 3 million to the dollar.',
      sources: [{ outlet: 'Al Jazeera', url: 'https://www.aljazeera.com/economy/2026/11/29/irans-currency-hits-new-grim-milestone-of-3-million-rials-to-the-dollar', date: '2026-11-29' }],
    },
    {
      id: 'baby', tier: 3, region: 'MEA', place: 'Beni, DR Congo', lat: 0.49, lon: 29.47, badge: '2+',
      headline: 'Newborn survives Ebola', fact: 'after mother dies in DRC.',
      sources: [
        { outlet: 'Africanews', url: 'http://www.africanews.com/2026/11/29/baby-hema-survives-ebola-after-being-born-in-treatment-center/', date: '2026-11-29' },
        { outlet: 'The Mirror', url: 'https://www.mirror.co.uk/news/world-news/ebola-killed-mum-newborn-baby-37926193', date: '2026-11-29' },
      ],
    },
    {
      id: 'utj', tier: 3, region: 'MEA', place: 'Jerusalem', lat: 31.78, lon: 35.22, time: '21:15', badge: 'reported',
      headline: 'Yashar–UTJ talks', fact: 'end after 5 hours, no deal.',
      sources: [{ outlet: 'Times of Israel', url: 'https://www.timesofisrael.com/liveblog-november-29-2026/', date: '2026-11-29' }],
    },
    {
      id: 'zelensky', tier: 3, region: 'EUR', place: 'Kyiv', lat: 50.45, lon: 30.52, badge: 'official',
      headline: 'Zelensky:', fact: '3,500+ Russian drones, bombs, missiles in a week.',
      sources: [
        { outlet: 'Kyiv Independent', url: 'https://kyivindependent.com/russia-attacked-ukraine-with-over-3-500-drones-bombs-missiles-in-past-week-zelensky-says/', date: '2026-11-29' },
        { outlet: 'UA.news', url: 'https://ua.news/en/war-vs-rf/rf-za-tizhden-zastosuvala-8-raket-ponad-1960-droniv-i-bilsh-iak-1600-aviabomb-zelenskii', date: '2026-11-29' },
      ],
    },
    {
      id: 'swiss2', tier: 3, region: 'EUR', place: 'Bern', badge: '2+',
      headline: 'Swiss also', fact: 'back fireworks curbs, reject VAT rise.',
      sources: [
        { outlet: 'swissinfo', url: 'https://www.swissinfo.ch/eng/votes/november-29-2026-votes-the-results-from-across-switzerland/92368582', date: '2026-11-29' },
        { outlet: 'AFP', url: 'https://www.freemalaysiatoday.com/category/world/2026/11/30/neutral-switzerland-narrowly-backs-easing-arms-export-rules', date: '2026-11-30' },
      ],
    },
    {
      id: 'crete', tier: 3, region: 'EUR', place: 'Crete', lat: 35.34, lon: 25.14, badge: '2+',
      headline: 'Crete:', fact: '190 more migrants rescued; ~2,500 on island.',
      sources: [
        { outlet: 'Reuters', url: 'https://www.aljazeera.com/news/2026/11/29/rescuers-save-over-1000-refugees-and-migrants-off-greeces-crete', date: '2026-11-29' },
        { outlet: 'GreekReporter', url: 'https://greekreporter.com/2026/11/29/migrants-rescued-off-crete/', date: '2026-11-29' },
      ],
    },
    {
      id: 'lee', tier: 3, region: 'ASIA', place: 'Seoul', lat: 37.57, lon: 126.98, badge: '2+',
      headline: 'S. Korea’s Lee:', fact: 'US alliance and autonomy "not in conflict".',
      sources: [
        { outlet: 'Korea Herald', url: 'https://koreaherald.com/article/10953012', date: '2026-11-29' },
        { outlet: 'Seoul Economic Daily', url: 'https://en.sedaily.com/politics/2026/11/30/lee-signals-he-will-appoint-special-counsel-himself', date: '2026-11-30' },
      ],
    },
    {
      id: 'nz', tier: 3, region: 'ASIA', place: 'Auckland', lat: -36.85, lon: 174.76, badge: '2+',
      headline: 'NZ’s Luxon', fact: 'courts Opportunity party for a majority.',
      sources: [
        { outlet: 'Reuters', url: 'https://www.brecorder.com/news/40451232/new-zealand-pm-luxon-holds-constructive-coalition-talks-with-opportunitys-wong', date: '2026-11-29' },
        { outlet: 'The Post', url: 'https://www.thepost.co.nz/politics/361126305/christopher-luxon-meets-qiulae-wong-coalition-talks-get-under-way', date: '2026-11-29' },
      ],
    },
    {
      id: 'scarborough', tier: 3, region: 'ASIA', place: 'Scarborough Shoal', lat: 15.15, lon: 117.76, badge: 'official',
      headline: 'China', fact: 'patrols round disputed Scarborough Shoal.',
      sources: [{ outlet: 'PLA via Bloomberg', url: 'https://www.bloomberg.com/news/articles/2026-11-29/china-s-military-conducts-patrols-near-scarborough-shoal', date: '2026-11-29' }],
    },
    {
      id: 'travel', tier: 3, region: 'AMER', place: 'United States', lat: 39.8, lon: -98.6, time: '23:00', badge: '2+',
      headline: 'US storms', fact: 'snarl Thanksgiving return: 5,400+ delays.',
      sources: [
        { outlet: 'CNN', url: 'https://www.cnn.com/2026/11/29/us/holiday-travel', date: '2026-11-29' },
        { outlet: 'CBS', url: 'https://www.cbsnews.com/sanfrancisco/news/flights-bound-for-sfo-san-francisco-departure-delays/', date: '2026-11-29' },
      ],
    },
    {
      id: 'cortez', tier: 3, region: 'AMER', place: 'Cortez, Colorado', lat: 37.35, lon: -108.59, time: '08:00', badge: '2+',
      headline: 'Colorado:', fact: '3 shot dead at a McDonald’s; suspect found dead.',
      sources: [
        { outlet: 'KOAT', url: 'https://www.koat.com/article/three-people-shot-and-killed-sunday-in-cortez-colorado-suspect-found-dead/74557680', date: '2026-11-29' },
        { outlet: 'Colorado Sun', url: 'https://coloradosun.com/2026/11/29/cortez-mcdonalds-mass-shooting/', date: '2026-11-29' },
      ],
    },
    {
      id: 'huang', tier: 3, region: 'AMER', place: 'Washington', lat: 38.9, lon: -77.04, badge: '2+',
      headline: 'US Rep. McCaul', fact: 'expects bipartisan probe of Nvidia’s Huang.',
      sources: [
        { outlet: 'ABC News', url: 'https://abcnews.com/Politics/house-republican-trump-intervention-jensen-huang-nvidia-reinstatement/story?id=138512296', date: '2026-11-29' },
        { outlet: 'The Hill', url: 'https://thehill.com/policy/national-security/6247542-mccaul-predicts-strong-bipartisan-support-on-huang-investigation/', date: '2026-11-29' },
      ],
    },
    {
      id: 'cygnus', tier: 3, region: 'AMER', place: 'Cape Canaveral', lat: 28.49, lon: -80.58, time: '15:47', badge: '2+',
      headline: 'Cygnus XL', fact: 'launches 4,990 kg of cargo to the ISS.',
      sources: [
        { outlet: 'Space.com', url: 'https://space.com/space-exploration/launches-spacecraft/spacex-falcon-9-launch-cygnus-xl-cargo-spacecraft-crs-ng-25', date: '2026-11-29' },
        { outlet: 'Inquisitr', url: 'https://dailydigest.com/story/spacex-falcon-9-rocket-launching-private-cygnus-xl-cargo-craft-to-the-iss-today-810114/', date: '2026-11-29' },
      ],
    },
    {
      id: 'sheinbaum', tier: 3, region: 'AMER', place: 'Villahermosa', lat: 17.99, lon: -92.93, badge: 'reported',
      headline: 'Sheinbaum:', fact: '1 trillion pesos for welfare in 2026.',
      sources: [{ outlet: 'La Jornada', url: 'https://www.jornada.com.mx/noticia/2026/11/29/politica/sheinbaum-en-2026-se-entregara-1-billon-de-pesos-a-beneficiarios-de-programas-del-bienestar', date: '2026-11-29' }],
    },
    {
      id: 'qatar', tier: 3, region: 'MEA', place: 'Lusail', lat: 25.49, lon: 51.45, time: '17:30', badge: '2+',
      headline: 'F1:', fact: 'Antonelli wins Qatar GP, his 10th win of 2026.',
      sources: [
        { outlet: 'Formula1.com', url: 'https://www.formula1.com/en/latest/article/antonelli-wins-qatar-grand-prix-as-car-damage-denies-mercedes-team-mate-russell-a-shot-at-victory.61oCN0LccWDDdxuxJJo8nT', date: '2026-11-29' },
        { outlet: 'Sky Sports', url: 'https://www.skysports.com/f1/news/13617913/qatar-gp-kimi-antonelli-wins-after-george-russell-slowed-by-debris-and-damage-on-mercedes-car-in-lusail-race', date: '2026-11-29' },
      ],
    },
    {
      id: 'davis', tier: 3, region: 'EUR', place: 'Bologna', lat: 44.49, lon: 11.34, badge: '2+',
      headline: 'Tennis:', fact: 'Italy beat Spain 2-1, 4th Davis Cup in a row.',
      sources: [
        { outlet: 'AP', url: 'https://ny1.com/nyc/all-boroughs/ap-top-news/2026/11/29/italy-wins-davis-cup-tennis-final', date: '2026-11-29' },
        { outlet: 'ATP', url: 'https://www.atptour.com/en/news/spain-italy-davis-cup-2026-final-doubles', date: '2026-11-29' },
      ],
    },
    {
      id: 'rugby', tier: 3, region: 'EUR', place: 'Twickenham', lat: 51.46, lon: -0.34, badge: '2+',
      headline: 'Rugby:', fact: 'France beat S. Africa 40-34 in Nations final.',
      sources: [
        { outlet: 'Sky Sports', url: 'https://www.skysports.com/rugby-union/news/13617577/nations-championship-france-40-34-south-africa-theo-attissogbe-try-in-final-play-beats-springboks-in-epic-final-at-allianz-stadium-twickenham', date: '2026-11-29' },
        { outlet: 'ABC (AU)', url: 'https://www.abc.net.au/news/2026-11-30/france-defeat-south-africa-springboks-nations-championship-final/107439860', date: '2026-11-30' },
      ],
    },
    {
      id: 'arsenal', tier: 3, region: 'EUR', place: 'London', lat: 51.55, lon: -0.11, badge: '2+',
      headline: 'Football:', fact: 'Arsenal 2-2 Man City after VAR row.',
      sources: [
        { outlet: 'ESPN', url: 'https://africa.espn.com/football/match/_/gameId/401878753', date: '2026-11-29' },
        { outlet: 'Sky Sports', url: 'https://www.skysports.com/football/news/12040/13618120/', date: '2026-11-29' },
      ],
    },
    {
      id: 'cricket', tier: 3, region: 'ASIA', place: 'Sydney', lat: -33.89, lon: 151.22, time: '11:00', badge: '2+',
      headline: 'Cricket:', fact: 'England win T20 series in Australia.',
      sources: [
        { outlet: 'Guardian', url: 'https://www.theguardian.com/sport/live/2026/nov/29/australia-v-england-fourth-cricket-t20-international-live', date: '2026-11-29' },
        { outlet: 'Straits Times', url: 'https://www.straitstimes.com/sport/england-clinch-t20-series-win-in-australia-despite-marsh-century', date: '2026-11-29' },
      ],
    },
    {
      id: 'shiffrin', tier: 3, region: 'AMER', place: 'Killington', lat: 43.62, lon: -72.8, badge: '2+',
      headline: 'Skiing:', fact: 'Shiffrin’s 100th World Cup slalom podium.',
      sources: [
        { outlet: 'Guardian', url: 'https://www.theguardian.com/sport/2026/nov/29/mikaela-shiffrin-100th-world-cup-slalom-podium-camille-rast-killington', date: '2026-11-29' },
        { outlet: 'Boston Globe', url: 'https://www.bostonglobe.com/2026/11/29/sports/world-cup-killington-slalom-mikaela-shiffrin/', date: '2026-11-29' },
      ],
    },
    {
      id: 'neymar', tier: 3, region: 'AMER', place: 'Salvador', lat: -12.92, lon: -38.47, badge: '2+',
      headline: 'Neymar', fact: 'scores his 500th career goal for Santos.',
      sources: [
        { outlet: 'OneFootball', url: 'https://onefootball.com/en/news/neymar-scores-his-500th-career-goal-see-the-goal-and-breakdown-43866710', date: '2026-11-29' },
        { outlet: 'SI', url: 'https://www.si.com/mx/internacional/neymar-supera-los-500-goles-como-profesional', date: '2026-11-29' },
      ],
    },
  ],

  dateCheck: {
    intro: 'left out because they happened on another day:',
    items: [
      'M5.0 Los Angeles quake: 28 Nov',
      'Victoria and Taiwan local elections: 28 Nov',
      'Georgia pro-EU mass rally: 28 Nov',
      'Falklands drilling ruling vs Argentina: 28 Nov',
      'Putin unveils nuclear submarine: 27 Nov',
      'Amazon global strike began: 27 Nov',
      'Victoria’s new premier sworn in: 30 Nov',
    ],
  },
};
