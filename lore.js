// Veslandia lore data: statues, banners, posters, NPC chatter.
// Lore version 1.5. Source of truth for the story: LORE.md (bump LORE_VERSION and LORE.md together)
// Usage: VESLANDIA_LORE.randomChatter('guard')  -> a random line
//        VESLANDIA_LORE.posters / .banners / .statues for placing props

(function (root) {
  const LORE = {
    LORE_VERSION: '1.5',
    year: 'AD 1000',
    // The Northern Tongue (Old Norse) and its runes. See LORE.md section 16.
    // phrases: exact English text the game shows -> how it is said/carved in Veslandia.
    // script: 'younger' = Dawn-staves (everyday, 16 runes), 'elder' = Long Staves (sacred and ancient, 24 runes),
    //         'twig' = Hushed staves (the Unlit's cipher; drawn by RUNES.drawTwig, not the font).
    // English with no entry here is spelled out in Dawn-staves letter by letter.
    tongue: {
      name: 'the Northern Tongue',
      native: 'norrœnt mál',
      scripts: {
        younger: { name: 'Dawn-staves', runes: 16, use: 'signs, cairns, trade marks, everyday carving' },
        elder: { name: 'Long Staves', runes: 24, use: 'the oldest statues, Kindler plaques, the Rime Gate, Frostmaw' },
        twig: { name: 'Hushed staves', runes: 16, use: 'the Unlit; secret marks only the initiated can read', hidden: true }
      },
      // Rune names and meanings for the Journal (historical Old Norse / Proto-Norse names). [glyph]: [name, meaning]
      runeNames: {
        younger: { 'ᚠ':['fé','wealth'], 'ᚢ':['úr','drizzle'], 'ᚦ':['þurs','giant'], 'ᚬ':['óss','river mouth'], 'ᚱ':['reið','riding'], 'ᚴ':['kaun','sore'],
                   'ᚼ':['hagall','hail'], 'ᚾ':['nauðr','need'], 'ᛁ':['íss','ice'], 'ᛅ':['ár','good harvest'], 'ᛋ':['sól','sun'], 'ᛏ':['týr','the guiding star'],
                   'ᛒ':['bjarkan','birch'], 'ᛘ':['maðr','person'], 'ᛚ':['lǫgr','water'], 'ᛦ':['ýr','yew'] },
        elder:   { 'ᚠ':['fehu','cattle, wealth'], 'ᚢ':['ūruz','aurochs'], 'ᚦ':['þurisaz','giant'], 'ᚨ':['ansuz','breath, mouth'], 'ᚱ':['raidō','journey'], 'ᚲ':['kaunan','torch'],
                   'ᚷ':['gebō','gift'], 'ᚹ':['wunjō','joy'], 'ᚺ':['hagalaz','hail'], 'ᚾ':['naudiz','need'], 'ᛁ':['īsaz','ice'], 'ᛃ':['jēra','year, harvest'],
                   'ᛇ':['eihwaz','yew'], 'ᛈ':['perþō','(meaning lost)'], 'ᛉ':['algiz','elk, shelter'], 'ᛊ':['sōwilō','sun'], 'ᛏ':['tīwaz','the guiding star'], 'ᛒ':['berkanan','birch'],
                   'ᛖ':['ehwaz','horse'], 'ᛗ':['mannaz','person'], 'ᛚ':['laguz','water'], 'ᛜ':['ingwaz','seed'], 'ᛞ':['dagaz','day'], 'ᛟ':['ōþalan','home, inheritance'] }
      },
      phrases: {
        // signs (LORE.world.signs)
        'Bank of Brightvale': { norse: 'Fjárhirzla Bjartdals' },
        'Smithy': { norse: 'Smiðja' },
        'Tailor': { norse: 'Saumastofa' },
        'Mage': { norse: 'Galdrastofa' },
        'The Mead Hall': { norse: 'Mjaðarhǫll' },
        'Brightvale': { norse: 'Bjartdalr' },
        'Shadecrypt': { norse: 'Skuggagrǫf' },
        'Holt Farm': { norse: 'Holtsbœr' },
        'To the surface': { norse: 'Upp til ljóss' },
        'Up to the Shadecrypt': { norse: 'Upp til Skuggagrafar' },
        'Deeper still': { norse: 'Dýpra enn' },
        // statue and cairn inscriptions (one entry per line of LORE.statues[].inscription)
        'VESLA EVERDAWN': { norse: 'Vesla hin eilífa dagrenning', script: 'elder' },
        'SHE CARRIED THE SUN UP HIMMELFJALL': { norse: 'Hon bar sól upp Himmelfjall', script: 'elder' },
        'AND CARRIES IT STILL': { norse: 'ok berr hana enn', script: 'elder' },
        'BENEATH HER SHADOW HE SLEEPS': { norse: 'Undir skugga hennar sefr hann', script: 'elder' },
        'WAKE HIM NOT': { norse: 'Vek hann eigi', script: 'elder' },
        'WALK IN THE SUN, TRAVELER': { norse: 'Gakk í sólu, ferðamaðr' },
        'SHE SANG, AND THE COLD ONES SLEPT': { norse: 'Hon kvað, ok hinir kǫldu sváfu', script: 'elder' },
        // sayings (LORE.sayings)
        "By Vesla's light.": { norse: 'Við ljós Veslu.' },
        'Walk in the sun.': { norse: 'Gakk í sólu.' },
        'Keep your hearth lit.': { norse: 'Lát arin þinn loga.' },
        'May your shadow fall behind you.': { norse: 'Falli skuggi þinn á bak þér.' },
        'The King dreams.': { norse: 'Konunginn dreymir.' },
        'Night take it!': { norse: 'Nótt taki þat!' },
        'Colder than the Rime Gate.': { norse: 'Kaldara en Hrímhlið.' },
        "Don't go dark on me.": { norse: 'Slokna eigi frá mér.' },
        // banner mottos (LORE.banners[].motto)
        'Where the light falls, we are home.': { norse: 'Þar er ljósit fellr, erum vér heima.' },
        'The flame does not sleep.': { norse: 'Loginn sefr eigi.' },
        'We stand where the light ends.': { norse: 'Vér stǫndum þar er ljósit þrýtr.' },
        'All things rest.': { norse: 'Allir hlutir hvílask.', script: 'elder' },
        // galdr: spell and caster words (already in the Northern Tongue); en = English meaning, logged in the journal
        'Græð ljós': { norse: 'Græð ljós', script: 'elder', galdr: true, en: 'Heal, light' },
        'Kveik neista': { norse: 'Kveik neista', script: 'elder', galdr: true, en: 'Kindle a spark' },
        'Veik afl': { norse: 'Veik afl', script: 'elder', galdr: true, en: 'Weaken strength' },
        'Kom matr': { norse: 'Kom matr', script: 'elder', galdr: true, en: 'Come, food' },
        'Mein þér': { norse: 'Mein þér', script: 'elder', galdr: true, en: 'Harm to you' },
        'Hlíf mér': { norse: 'Hlíf mér', script: 'elder', galdr: true, en: 'Shield me' },
        'Eldr mikill': { norse: 'Eldr mikill', script: 'elder', galdr: true, en: 'Great fire' },
        'Fljúg brott': { norse: 'Fljúg brott', script: 'elder', galdr: true, en: 'Fly away' },
        'Græð mikit': { norse: 'Græð mikit', script: 'elder', galdr: true, en: 'Heal much' },
        'Slá elding': { norse: 'Slá elding', script: 'elder', galdr: true, en: 'Strike, lightning' },
        'Heim aptr': { norse: 'Heim aptr', script: 'elder', galdr: true, en: 'Home again' },
        'Langa nótt, kom!': { norse: 'Langa nótt, kom!', script: 'elder', galdr: true, en: 'Long Night, come!' },
        'Frost bíti!': { norse: 'Frost bíti!', script: 'elder', galdr: true, en: 'May the frost bite!' },
        'Skuggi, bít!': { norse: 'Skuggi, bít!', script: 'elder', galdr: true, en: 'Shadow, bite!' },
        // the Unlit (hidden: only for later story events)
        'Rest comes.': { norse: 'Hvíld kemr.', script: 'twig', hidden: true },
        'And the dark is kind.': { norse: 'Ok myrkrit er milt.', script: 'twig', hidden: true },
        'REST COMES': { norse: 'Hvíld kemr', script: 'twig', hidden: true },
        'AND THE DARK IS KIND': { norse: 'Ok myrkrit er milt', script: 'twig', hidden: true }
      },
      // place and people names in the Northern Tongue (for maps, plaques and future towns)
      names: {
        Veslandia: 'Veslaland', Brightvale: 'Bjartdalr', 'Holt Farm': 'Holtsbœr', Shadecrypt: 'Skuggagrǫf',
        'The Frostdeep': 'Frostdjúp', 'Rime Gate': 'Hrímhlið', Himmelfjall: 'Himmelfjall', Frostmaw: 'Frostmaw',
        'the Hollow King': 'Holi konungr', 'the Sunsworn': 'Sólsvarnir', 'the Unlit': 'Ólýstir', 'Ember Wardens': 'Glóðverðir'
      }
    },


    // Names and story text the game shows (index.html reads these; never write them inline there)
    world: {
      realm: 'Veslandia',
      places: {
        overworld: 'Veslandia: the Brightvale lands',
        town: 'Brightvale',
        farm: 'Holt Farm',
        crypt: 'Shadecrypt',
        frost: 'The Frostdeep',
        bank: 'the Bank of Brightvale'
      },
      signs: {
        bank: 'Bank of Brightvale', smithy: 'Smithy', tailor: 'Tailor', mage: 'Mage', hall: 'The Mead Hall',
        town: 'Brightvale', crypt: 'Shadecrypt', farm: 'Holt Farm',
        cryptUp: 'To the surface', frostUp: 'Up to the Shadecrypt', cryptDown: 'Deeper still'
      },
      npcs: {
        banker: { name: 'Tobias', body: 'm', title: 'the Banker', greet: 'Welcome to the Bank of Brightvale. Your coin is safe with us.' },
        smith: { name: 'Garrick', body: 'm', title: 'the Blacksmith', greet: 'Steel for the brave! Have a look.' },
        tailor: { name: 'Mira', body: 'f', title: 'the Tailor', greet: 'Fine cloth in every color. Dye tubs too!' },
        mage: { name: 'Aldous', body: 'm', title: 'the Mage', greet: 'Reagents, scrolls and spellbooks. Knowledge is power.' },
        inn: { name: 'Sigrun', body: 'f', title: 'the Alewife', greet: 'Welcome to the Mead Hall! Bread, cheese and good mead.' },
        healer: { name: 'Ellen', body: 'f', title: 'the Healer', greet: 'Peace be with you. Bandages and potions here, friend.' }
      },
      // job titles for shopkeepers in future towns: any role can be any person
      roleTitles: { banker: 'the Banker', smith: 'the Blacksmith', tailor: 'the Tailor', mage: 'the Mage', inn: 'the Innkeeper', healer: 'the Healer', guard: 'the Ember Warden', farmer: 'the Farmer' },
      townsfolkTitles: { guard: 'the Ember Warden', farmer: 'the Farmer', child: '' },
      bosses: {
        boneking: { name: 'the Bone King', death: 'The Bone King crumbles! A great treasure awaits.' },
        jarl: { name: 'the Draugr Jarl', death: 'The Draugr Jarl falls! The Frostdeep is quiet at last.' }
      },
      // galdr shouted by monsters when casting, in the Northern Tongue (LORE.md §16)
      // boneking: a prayer to the Long Night; frost: ice wraiths; shadow: bone mages
      casterWords: { boneking: 'Langa nótt, kom!', frost: 'Frost bíti!', shadow: 'Skuggi, bít!' },
      // galdr: words of power the player sings when casting, in the Northern Tongue (LORE.md §16)
      spellWords: {
        heal: 'Græð ljós', spark: 'Kveik neista', weaken: 'Veik afl', food: 'Kom matr', harm: 'Mein þér',
        protect: 'Hlíf mér', fireball: 'Eldr mikill', teleport: 'Fljúg brott', gheal: 'Græð mikit',
        lightning: 'Slá elding', recall: 'Heim aptr'
      },
      uniques: {
        frostbite: { name: 'Frostbite', desc: 'Legendary blade of the Draugr Jarl' }
      },
      messages: {
        titleSub: 'The Brightvale lands await. Make your adventurer.',
        welcome: 'Welcome to Veslandia, {name}.',
        welcomeBack: 'Welcome back, {name}.',
        townSafe: 'Brightvale is safe. Beyond its walls, beware.',
        healerWelcome: 'Welcome, traveler! Visit the shops, then test your mettle outside the walls.',
        revive: 'Rise, friend. Your corpse still holds your belongings.',
        enterCrypt: 'You enter the Shadecrypt. It is cold and dark.',
        enterFrost: 'You descend into the Frostdeep. Your breath turns to mist.',
        surface: 'You return to the surface.',
        mapHint: 'Brightvale is the walled town, Holt Farm lies west, and the Shadecrypt entrance is in the rocky hills to the southeast.'
      }
    },

    sayings: [
      "By Vesla's light.",
      'Walk in the sun.',
      'Keep your hearth lit.',
      'May your shadow fall behind you.',
      'The King dreams.',
      'Night take it!',
      'Colder than the Rime Gate.',
      "Don't go dark on me."
    ],

    banners: [
      { id: 'realm', name: 'Banner of Veslandia', field: '#1d3557', primary: '#e9b949', secondary: '#f1f1ee',
        design: 'Golden eight-rayed sun rising behind a white longship under sail', motto: 'Where the light falls, we are home.',
        placement: ['town_gate', 'bank', 'castle'] },
      { id: 'sunsworn', name: 'Banner of the Sunsworn', field: '#f1f1ee', primary: '#e9b949', secondary: '#c8452c',
        design: 'Red-gold flame inside a gold ring', motto: 'The flame does not sleep.',
        placement: ['shrine', 'hearth_flame', 'temple'] },
      { id: 'wardens', name: 'Banner of the Ember Wardens', field: '#1d3557', primary: '#e9b949', secondary: '#1d3557',
        design: 'Blue and gold quartered, crossed axes under a small sun', motto: 'We stand where the light ends.',
        placement: ['guard_post', 'barracks'] },
      { id: 'unlit', name: 'Mark of the Unlit', field: '#6b6b6b', primary: '#111111', secondary: null,
        design: 'Hollow black ring (painted, crude)', motto: null, hidden: true,
        placement: ['alley', 'sewer', 'dungeon', 'graffiti'] },
      { id: 'hollow_king', name: 'Sigil of the Hollow King', field: '#0b0b10', primary: '#a8d8ea', secondary: null,
        design: 'Cracked crown in pale ice-blue', motto: 'All things rest.',
        placement: ['dungeon', 'frostmaw'] }
    ],

    statues: [
      { id: 'sun_bearer', name: 'The Sun-Bearer', placement: 'town_square',
        description: 'Vesla holding the Ember aloft, Dawnsplitter at her hip. A real flame burns in the stone Ember at night.',
        inscription: 'VESLA EVERDAWN\nSHE CARRIED THE SUN UP HIMMELFJALL\nAND CARRIES IT STILL',
        onInspect: 'Her stone hand is worn smooth where countless people have touched it for luck.' },
      { id: 'rime_gate', name: 'Vesla at the Rime Gate', placement: 'graveyard_or_north_gate',
        description: 'Vesla stands with one foot upon a cracked crown.',
        inscription: 'BENEATH HER SHADOW HE SLEEPS\nWAKE HIM NOT',
        onInspect: 'The statue is angled so its shadow never falls to the north.' },
      { id: 'sun_cairn', name: 'Roadside Sun-Cairn', placement: 'roadside',
        description: 'Stacked stones topped by a bronze sun disk. Candle stubs, coins, and a carved wooden wolf.',
        inscription: 'WALK IN THE SUN, TRAVELER',
        onInspect: 'Someone left a fresh wildflower here this morning.' },
      { id: 'wolf_singer', name: 'The Wolf-Singer', placement: 'farmland',
        description: 'Vesla seated, a great wolf resting its head on her knee.',
        inscription: 'SHE SANG, AND THE COLD ONES SLEPT',
        onInspect: 'A farm dog is curled up asleep at the statue’s base.' },
      { id: 'defaced', name: 'Defaced Sun-Bearer', placement: 'story_event', hidden: true,
        description: 'A black ring is painted over her face. The Hearth-Flame is out.',
        inscription: 'VESLA EVERDAWN\n(beneath it, scratched: REST COMES)',
        onInspect: 'The paint is still wet.' }
    ],

    posters: [
      { id: 'watches', style: 'sunsworn', title: 'VESLA WATCHES OVER YOU', body: 'Keep your hearth lit.', footer: '— The Sunsworn' },
      { id: 'hymn', style: 'sunsworn', title: 'HAVE YOU SUNG THE DAWN-HYMN TODAY?', body: 'All are welcome at first bell.', footer: '— The Sunsworn' },
      { id: 'wanted_unlit', style: 'wanted', title: 'WANTED: AGENTS OF THE UNLIT',
        body: 'Report snuffed candles, black rings, and those who shun the sun to any Ember Warden.', footer: 'REWARD: 500 GOLD' },
      { id: 'hollow_king', style: 'warning', title: 'BEWARE THE HOLLOW KING',
        body: 'He sleeps. He dreams. Stay out of the graveyard after dark.', footer: '— By order of the Ember Wardens' },
      { id: 'recruit', style: 'wardens', title: 'JOIN THE EMBER WARDENS',
        body: 'We stand where the light ends. Inquire at the guard post.', footer: 'Steady pay. Warm boots.' },
      { id: 'vigil', style: 'sunsworn', title: 'LONGNIGHT VIGIL', body: 'All hearths burn till dawn.', footer: 'By order of High Kindler Oswin Brandt' },
      { id: 'thousandth', style: 'festival', title: 'THE THOUSANDTH DAWN APPROACHES',
        body: 'AD 1000. Celebrate a thousand years of light!', footer: 'Feast in the square at Dawnfeast' },
      // vandalized variants: render the base poster plus overlay
      { id: 'watches_vandal', style: 'sunsworn', vandalized: true, base: 'watches', overlay: 'black_ring',
        title: 'VESLA WATCHES OVER YOU', body: 'Keep your hearth lit.', footer: '— The Sunsworn', scrawl: 'REST COMES' },
      { id: 'wanted_vandal', style: 'wanted', vandalized: true, base: 'wanted_unlit', overlay: 'torn',
        title: 'WANTED: AGENTS OF THE UNLIT', body: '(torn away)', footer: '', scrawl: 'AND THE DARK IS KIND' }
    ],

    chatter: {
      guard: [
        'Keep your blade sheathed in town, stranger.',
        'Skeletons in the graveyard again. The King dreams restless tonight.',
        "If you see a black ring chalked anywhere, you tell a Warden. Understood?",
        'We stand where the light ends. Most nights, anyway.',
        'Third snuffed candle on a doorstep this week. Someone’s getting bold.',
        'Walk in the sun, citizen.',
        'Colder than the Rime Gate on this wall at night, I tell you.'
      ],
      merchant: [
        "Finest wool this side of Himmelfjall! By Vesla's light, I swear it.",
        'Candles! Hearth-candles! Don’t be the dark window on your street.',
        'Emberday tithe took a tenth again. A tenth! The flame eats well, I’ll say that.',
        'Sun-charms, carved by hand. Keeps the frost from your door.',
        'Prices go up every winter. And the winters keep getting longer.',
        'Buying wolf pelts. Frost-wolves, mind you. Blue eyes, if you can manage.'
      ],
      farmer: [
        'Saw her on the ridge at dawn, I did. Tall as a tree, all in gold. Gone when I blinked.',
        'My dog’s great-great-grandmother was one of the Wolf-Song wolves. Says so in the family.',
        'Frost came early again this year. Late harvest, thin harvest.',
        'Keep your hearth lit, friend.',
        "Chickens won't lay when the King dreams. Everyone knows that.",
        'May your shadow fall behind you.'
      ],
      kindler: [
        'The Dawn-Hymn begins at first bell. Vesla notices who comes.',
        'The Hearth-Flame was lit from the Ember itself. It has never gone out. Never.',
        'Where her light falls, we are home.',
        'Doubt is the first candle snuffed, child.',
        'The High Kindler prays alone in the sanctum. It is not our place to ask why.',
        'A thousand years of Dawn this year. Imagine it.'
      ],
      child: [
        'Did Vesla really cut a glacier in half? With one swing?!',
        'I touched the statue’s hand! Now I get good luck all week!',
        "Mama says if I don't sleep, the Hollow King will come freeze my toes.",
        "I'm gonna be an Ember Warden when I grow up!",
        'There was a black circle on the well. I rubbed it off. Was that bad?',
        'Is it true she carries the sun? Doesn’t her arm get tired?'
      ],
      tavern: [
        'Night take it, my cup’s empty again.',
        'Old Harald swears the oldest songs never say her name. Just "the woman with the coal."',
        "Don't go dark on me now, have another!",
        'Heard a whole village up north went quiet. No smoke from the chimneys. Nothing.',
        "To Vesla! And to the poor fool who has to sweep up after Dawnfeast!",
        'Longer winters, shorter days. My grandfather says it was never like this.'
      ],
      elder: [
        'In the Grey Winter, a Hearth-Flame went out. The town is still out there, empty.',
        'The Kindlers exiled half their own priests once, back in 712. Nobody talks about why.',
        'Vesla walked into the sun. That is what we are told. That is what we tell.',
        'I am old enough to remember when the sun stayed up later in summer.',
        'Respect the cairns on the road. Leave a coin. It costs you little.'
      ],
      traveler: [
        'Came down from the north. Doors there have rings painted on them. Black ones.',
        'Walk in the sun, friend. The roads are not what they were.',
        'Saw the Rime Gate once from a distance. The air hums near it. Like something breathing.',
        "They say Frostmaw's still up there in the ice. Empty. Waiting."
      ],
      // subtle hints that this NPC might be one of the Unlit; use sparingly
      suspicious: [
        'Do you ever get tired? Of all of it? The work, the cold, the endless days?',
        'Rest comes, friend. ...I mean. Good evening.',
        'The sun is very bright today. Too bright. I prefer the evening.',
        'They say the dark is cruel. I find it rather kind.',
        'I missed the Dawn-Hymn again. Overslept. Don’t tell the Kindlers.'
      ]
    },

    // ---------------------------------------------------------------------------
    // PEOPLE: who Brightvale's folk are (personality cards). Read by PERS in index.html.
    // hexaco: six everyday traits, 0-100 (50 = average): H honesty-humility, E emotionality,
    //   X extraversion, A agreeableness, C conscientiousness, O openness.
    // pid5: five strained or unhealthy tendencies (DSM-5 alternative model), 0 = none, 100 = severe:
    //   NA negative affect, DET detachment, ANT antagonism, DIS disinhibition, PSY odd beliefs.
    // lpfs: how much those tendencies get in the way of life, 0 healthy to 4 extreme (no one here above 2).
    // faith: devout | observant | doubting | lapsed. hint: 0-1 chance of an Unlit-flavoured line (lore call; all 0 for now).
    // slot: for wandering townsfolk, which generated spot they fill (guard0..3, farmer0..3, child0..2).
    // ---------------------------------------------------------------------------
    people: {
      tobias: { name: 'Tobias', body: 'm', role: 'banker', age: 56,
        hexaco: { H: 52, E: 62, X: 34, A: 38, C: 90, O: 28 }, pid5: { NA: 42, DET: 35, ANT: 25, DIS: 4, PSY: 4 }, lpfs: 1,
        attach: 'avoidant', faith: 'observant', hint: 0,
        history: 'Son of a debtor who lost his farm in the hard winter of AD 973; has kept ledgers since he was fourteen. Widowed eight years. Took Halvard\'s family field for debt after three bad harvests, and has never been easy about it.',
        wounds: ['poverty', 'grief', 'guilt'], values: ['security', 'order', 'reputation'],
        quirk: 'Checks the vault three times before bed. Lights his late wife\'s candle in the counting-room window.',
        bonds: { garrick: 'old friend; keeps his savings', halvard: 'took his field; guilt', sigrun: 'her tab at the bank is long' } },
      garrick: { name: 'Garrick', body: 'm', role: 'smith', age: 44,
        hexaco: { H: 72, E: 26, X: 74, A: 56, C: 70, O: 40 }, pid5: { NA: 28, DET: 14, ANT: 15, DIS: 30, PSY: 5 }, lpfs: 1,
        attach: 'secure', faith: 'observant', hint: 0,
        history: 'Stood the Frost-watch on the northern wall for eleven winters as an Ember Warden and saw draugr on the Rime Gate road. Came home, lit a forge, and has not let it go cold since. Trained Thordis with the axe.',
        wounds: ['war'], values: ['craft', 'loyalty', 'courage'],
        quirk: 'Loud and laughing by day; quiet and sleepless on still nights, when he sharpens things that are already sharp.',
        bonds: { thordis: 'his student', tobias: 'old friend', sigrun: 'tells her the same story every Emberday', ingvar: 'served the north together' } },
      mira: { name: 'Mira', body: 'f', role: 'tailor', age: 31,
        hexaco: { H: 58, E: 64, X: 68, A: 70, C: 46, O: 86 }, pid5: { NA: 36, DET: 4, ANT: 8, DIS: 38, PSY: 26 }, lpfs: 1,
        attach: 'anxious', faith: 'observant', hint: 0,
        history: 'Grew up by the Sundering Sea; came inland six years ago after a betrothal ended. Colour-mad. Has asked the Kindlers twice to let her make the Thousandth Dawn banners.',
        wounds: ['abandonment'], values: ['beauty', 'friendship', 'being seen'],
        quirk: 'Believes every dye carries a kind of luck. Always losing her good shears in the wool.',
        bonds: { sigrun: 'best friend', aldous: 'begs him for a violet that never fades', ellen: 'mends her robes for free' } },
      aldous: { name: 'Aldous', body: 'm', role: 'mage', age: 71,
        hexaco: { H: 55, E: 38, X: 24, A: 42, C: 60, O: 96 }, pid5: { NA: 24, DET: 46, ANT: 24, DIS: 8, PSY: 42 }, lpfs: 1,
        attach: 'avoidant', faith: 'doubting', hint: 0,
        history: 'Copied books for the Sunsworn library until he asked one question too many. Studied in the north afterwards; will not say with whom. Reads the Long Staves better than any Kindler in Brightvale.',
        wounds: ['exile'], values: ['truth', 'knowledge', 'independence'],
        quirk: 'Talks to his crystals. Claims they hum at night.',
        bonds: { ellen: 'friendly rival: faith against inquiry', mira: 'fond of her, teases her' } },
      sigrun: { name: 'Sigrun', body: 'f', role: 'inn', age: 48,
        hexaco: { H: 50, E: 48, X: 86, A: 76, C: 50, O: 56 }, pid5: { NA: 32, DET: 10, ANT: 12, DIS: 40, PSY: 8 }, lpfs: 1,
        attach: 'secure', faith: 'observant', hint: 0,
        history: 'Her husband stood the north wall with the Wardens and did not come home, ten winters ago. Runs the Mead Hall alone, mothers half the town, and is more tired than she lets on. Often misses the Dawn-Hymn after late nights.',
        wounds: ['grief'], values: ['hospitality', 'community', 'a full hall'],
        quirk: 'Keeps her husband\'s cup on the shelf. Sits by the fire after closing and listens to it.',
        bonds: { mira: 'best friend', garrick: 'pours while he tells old stories', ellen: 'makes her sit down' } },
      ellen: { name: 'Ellen', body: 'f', role: 'healer', age: 38,
        hexaco: { H: 86, E: 72, X: 40, A: 86, C: 78, O: 50 }, pid5: { NA: 50, DET: 14, ANT: 4, DIS: 4, PSY: 12 }, lpfs: 1,
        attach: 'anxious', faith: 'devout', hint: 0,
        history: 'Kindler-trained healer. Six winters ago the coughing fever came; she saved who she could and still counts the ones she couldn\'t. Tends the sick by day and helps tend the Hearth-Flame by night.',
        wounds: ['guilt', 'exhaustion'], values: ['compassion', 'duty', 'faith'],
        quirk: 'Cannot sleep until every window candle on her street is lit.',
        bonds: { oddny: 'watches over her; honey cake', aldous: 'argues faith with him every Emberday', solveig: 'friend; brings her eggs' } },
      thordis: { name: 'Thordis', body: 'f', role: 'guard', slot: 'guard0', age: 26,
        hexaco: { H: 76, E: 30, X: 54, A: 44, C: 82, O: 34 }, pid5: { NA: 18, DET: 14, ANT: 22, DIS: 8, PSY: 4 }, lpfs: 0,
        attach: 'secure', faith: 'devout', hint: 0,
        history: 'A farmer\'s daughter from past the ridge who took the Warden\'s oath at nineteen. Garrick taught her the axe. Holds the north gate and means to prove she belongs there.',
        wounds: [], values: ['duty', 'faith', 'proving herself'],
        quirk: 'Sings the Dawn-Hymn under her breath on watch.',
        bonds: { garrick: 'her teacher', erik: 'despairs of him', geir: 'looks out for him', gunnhild: 'her biggest admirer' } },
      erik: { name: 'Erik', body: 'm', role: 'guard', slot: 'guard1', age: 34,
        hexaco: { H: 48, E: 34, X: 72, A: 62, C: 28, O: 46 }, pid5: { NA: 14, DET: 6, ANT: 18, DIS: 56, PSY: 4 }, lpfs: 1,
        attach: 'secure', faith: 'lapsed', hint: 0,
        history: 'A second son with no land, who joined the Wardens for the steady pay and the warm boots. Good company, poor watchman.',
        wounds: [], values: ['comfort', 'friends', 'a good joke'],
        quirk: 'Finds the one patch of shade on any wall.',
        bonds: { thordis: 'she scolds him; he likes her', sigrun: 'best customer' } },
      ingvar: { name: 'Ingvar', body: 'm', role: 'guard', slot: 'guard2', age: 51,
        hexaco: { H: 66, E: 56, X: 18, A: 50, C: 72, O: 30 }, pid5: { NA: 56, DET: 58, ANT: 10, DIS: 8, PSY: 20 }, lpfs: 2,
        attach: 'avoidant', faith: 'doubting', hint: 0,
        history: 'The only one of twenty-two Wardens who walked home from a northern watch-post the night the draugr came. Startles at sudden sounds, sleeps little and says less. Still on the wall because he does not know what else to do.',
        wounds: ['war', 'survivor guilt'], values: ['vigilance', 'keeping the young ones alive'],
        quirk: 'Never lets anyone stand behind him. Checks the gate three times at dusk.',
        bonds: { geir: 'teaching him to breathe through fear', garrick: 'served the north together' } },
      geir: { name: 'Geir', body: 'm', role: 'guard', slot: 'guard3', age: 19,
        hexaco: { H: 72, E: 72, X: 50, A: 72, C: 56, O: 64 }, pid5: { NA: 56, DET: 4, ANT: 4, DIS: 24, PSY: 14 }, lpfs: 1,
        attach: 'anxious', faith: 'observant', hint: 0,
        history: 'Left his fishing family on the coast to join the Wardens. First year. Homesick and afraid of the dark; writes his mother long letters saying he works as a clerk.',
        wounds: [], values: ['courage he hasn\'t found yet', 'family'],
        quirk: 'Polishes his helm when nervous, which is often.',
        bonds: { ingvar: 'his mentor', thordis: 'tries to impress her' } },
      ottar: { name: 'Ottar', body: 'm', role: 'farmer', slot: 'farmer0', age: 62,
        hexaco: { H: 64, E: 44, X: 46, A: 60, C: 66, O: 26 }, pid5: { NA: 28, DET: 22, ANT: 10, DIS: 8, PSY: 36 }, lpfs: 0,
        attach: 'secure', faith: 'devout', hint: 0,
        history: 'Holt Farm\'s oldest hand: sixty harvests, each shorter than the last. Swears he saw Vesla on the ridge one dawn and never told the Kindlers. Raising his granddaughter Oddny since her parents were lost on the north road two winters ago.',
        wounds: ['grief'], values: ['the old ways', 'family', 'the land'],
        quirk: 'Never whistles after dark; reads the weather in his knees.',
        bonds: { oddny: 'granddaughter', halvard: 'works beside him', aslaug: 'buys her honey' } },
      halvard: { name: 'Halvard', body: 'm', role: 'farmer', slot: 'farmer1', age: 40,
        hexaco: { H: 58, E: 26, X: 26, A: 32, C: 82, O: 30 }, pid5: { NA: 34, DET: 42, ANT: 36, DIS: 6, PSY: 6 }, lpfs: 1,
        attach: 'avoidant', faith: 'lapsed', hint: 0,
        history: 'Lost his family\'s field to the bank after three bad harvests. Now ploughs Holt Farm for wages to feed his children. Works hard, says little, resents the tithe and the bank in equal measure.',
        wounds: ['poverty', 'humiliation'], values: ['work', 'his children', 'owing no one'],
        quirk: 'Fixes everyone\'s fences without being asked, and won\'t be thanked.',
        bonds: { tobias: 'took his field', ottar: 'respects him', aslaug: 'quietly accepts her honey for his kids' } },
      solveig: { name: 'Solveig', body: 'f', role: 'farmer', slot: 'farmer2', age: 29,
        hexaco: { H: 64, E: 50, X: 76, A: 72, C: 60, O: 54 }, pid5: { NA: 16, DET: 4, ANT: 6, DIS: 18, PSY: 6 }, lpfs: 0,
        attach: 'secure', faith: 'devout', hint: 0,
        history: 'Alva\'s mother. Her husband works the mill and comes home white with flour. Sings in the front row of the Dawn-Hymn and bakes honey bread for half the square at Dawnfeast.',
        wounds: [], values: ['family', 'faith', 'neighbours'],
        quirk: 'Calls for Alva in the middle of every sentence.',
        bonds: { alva: 'daughter', ellen: 'friend; brings her eggs' } },
      aslaug: { name: 'Aslaug', body: 'f', role: 'farmer', slot: 'farmer3', age: 45,
        hexaco: { H: 48, E: 62, X: 38, A: 56, C: 46, O: 72 }, pid5: { NA: 46, DET: 28, ANT: 10, DIS: 16, PSY: 46 }, lpfs: 1,
        attach: 'avoidant', faith: 'doubting', hint: 0,
        history: 'Herb-wife and beekeeper at Holt Farm. Lost her little one to the coughing fever six winters ago, and does not believe the Kindlers who called it a test of faith. Knows older songs than the Dawn-Hymn.',
        wounds: ['grief'], values: ['old knowledge', 'the bees', 'quiet'],
        quirk: 'Reads dreams; says the bees know things.',
        bonds: { ottar: 'sells him honey', halvard: 'gives his children honey', oddny: 'shows her the bees', ellen: 'sends her patients, disagrees with her faith' } },
      alva: { name: 'Alva', body: 'f', role: 'child', slot: 'child0', age: 8,
        hexaco: { H: 60, E: 46, X: 88, A: 64, C: 24, O: 82 }, pid5: { NA: 10, DET: 2, ANT: 12, DIS: 52, PSY: 18 }, lpfs: 0,
        attach: 'secure', faith: 'observant', hint: 0,
        history: 'Solveig\'s daughter. Fearless, fast, muddy, and full of stories that are mostly true.',
        wounds: [], values: ['adventure', 'winning races', 'frogs'],
        quirk: 'Means to climb the Sun-Bearer statue one day.',
        bonds: { solveig: 'mother', gunnhild: 'best friend and rival', oddny: 'tries to bring her out of her shell' } },
      gunnhild: { name: 'Gunnhild', body: 'f', role: 'child', slot: 'child1', age: 10,
        hexaco: { H: 50, E: 40, X: 62, A: 40, C: 78, O: 44 }, pid5: { NA: 26, DET: 6, ANT: 26, DIS: 10, PSY: 4 }, lpfs: 0,
        attach: 'secure', faith: 'devout', hint: 0,
        history: 'Wants to be an Ember Warden more than anything and practises on everyone. Idolises Thordis.',
        wounds: [], values: ['rules', 'being in charge', 'the Wardens'],
        quirk: 'Writes down everyone who breaks a rule.',
        bonds: { thordis: 'her hero', alva: 'best friend and rival', oddny: 'protects her' } },
      oddny: { name: 'Oddny', body: 'f', role: 'child', slot: 'child2', age: 7,
        hexaco: { H: 74, E: 80, X: 18, A: 80, C: 50, O: 72 }, pid5: { NA: 58, DET: 30, ANT: 2, DIS: 6, PSY: 30 }, lpfs: 1,
        attach: 'anxious', faith: 'observant', hint: 0,
        history: 'Lives with her grandfather Ottar since her parents did not come back from the north road two winters ago. Shy, has nightmares about the Hollow King, and an invisible wolf who keeps watch.',
        wounds: ['grief', 'loss of parents'], values: ['grandpa', 'her wolf', 'honey cake'],
        quirk: 'Keeps a candle lit all night.',
        bonds: { ottar: 'grandfather', ellen: 'comfort', alva: 'friend, a bit much', aslaug: 'the bee lady' } }
    },

    // Random names: the player's Random button and generated townsfolk.
    // Random names: the player's Random button and generated townsfolk.
    // Any name pool can go with any role or job. Canon characters' names are left out
    // so random people never share a name with someone important.
    names: {
      feminine: [
        'Astrid', 'Sigrid', 'Ingrid', 'Ragnhild', 'Thyra', 'Helga',
        'Hilda', 'Liv', 'Ylva', 'Runa', 'Eira', 'Dagny', 'Embla', 'Gudrun',
        'Brynja', 'Saga', 'Tove', 'Signe', 'Linnea', 'Asta', 'Inga',
        'Kari', 'Hedda', 'Maren', 'Ragna', 'Siv', 'Tora', 'Valdis', 'Yrsa',
        'Svala', 'Hildur', 'Unn', 'Eydis', 'Jorunn', 'Katla',
        'Gerd', 'Herdis', 'Edda', 'Elin', 'Frida', 'Idun', 'Nanna',
        'Revna', 'Sunniva', 'Solrun', 'Svanhild', 'Vigdis', 'Freya', 'Bergdis', 'Halla',
        'Ingeborg', 'Kelda', 'Rannveig', 'Vala'
      ],
      masculine: [
        'Arne', 'Bjorn', 'Einar', 'Gunnar', 'Ivar', 'Kjell',
        'Leif', 'Sigurd', 'Thorvald', 'Ulf', 'Vidar', 'Asger', 'Bodvar', 'Dag',
        'Eyvind', 'Hrolf', 'Sten', 'Torsten', 'Yngvar', 'Ketil', 'Rune', 'Orm',
        'Hakon', 'Knut', 'Magnus', 'Njal', 'Olav', 'Steinar', 'Trygve', 'Arvid',
        'Brand', 'Finn', 'Hallstein', 'Jarle', 'Odd', 'Sindre', 'Torleif',
        'Vemund', 'Alvar', 'Egil', 'Frode', 'Gisli', 'Hauk',
        'Roald', 'Snorri', 'Tore', 'Ragnar', 'Sverre', 'Grim', 'Solmund', 'Dagfinn',
        'Eskil', 'Torbjorn'
      ],
      // canon characters (lore.js / LORE.md); never handed out at random
      reserved: ['Vesla', 'Hrimgar', 'Oswin', 'Tobias', 'Garrick', 'Mira', 'Aldous', 'Sigrun', 'Ellen', 'Harald',
        // Brightvale's townsfolk (LORE.people)
        'Thordis', 'Erik', 'Ingvar', 'Geir', 'Ottar', 'Halvard', 'Solveig', 'Aslaug', 'Alva', 'Gunnhild', 'Oddny']
    },

    // body: 'f' feminine, 'm' masculine, anything else = either pool.
    // rnd: optional random function (townsfolk pass their seeded one so names stay the same each load)
    randomName(body, rnd) {
      const r = typeof rnd === 'function' ? rnd : Math.random;
      const n = this.names;
      const pool = body === 'f' ? n.feminine : body === 'm' ? n.masculine : n.feminine.concat(n.masculine);
      return pool[Math.floor(r() * pool.length)];
    },

    randomChatter(role) {
      const lines = this.chatter[role] || this.chatter.farmer;
      return lines[Math.floor(Math.random() * lines.length)];
    },

    randomSaying() {
      return this.sayings[Math.floor(Math.random() * this.sayings.length)];
    }
  };

  root.VESLANDIA_LORE = LORE;
  if (typeof module !== 'undefined' && module.exports) module.exports = LORE;
})(typeof window !== 'undefined' ? window : globalThis);
