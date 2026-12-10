// Veslandia lore data: statues, banners, posters, NPC chatter.
// Lore version 1.4. Source of truth for the story: LORE.md (bump LORE_VERSION and LORE.md together)
// Usage: VESLANDIA_LORE.randomChatter('guard')  -> a random line
//        VESLANDIA_LORE.posters / .banners / .statues for placing props

(function (root) {
  const LORE = {
    LORE_VERSION: '1.4',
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

    // Random names: the player's Random button and generated townsfolk.
    // Any name pool can go with any role or job. Canon characters' names are left out
    // so random people never share a name with someone important.
    names: {
      feminine: [
        'Astrid', 'Sigrid', 'Ingrid', 'Solveig', 'Ragnhild', 'Gunnhild', 'Thyra', 'Helga',
        'Hilda', 'Liv', 'Ylva', 'Runa', 'Eira', 'Dagny', 'Embla', 'Gudrun',
        'Brynja', 'Saga', 'Tove', 'Signe', 'Linnea', 'Asta', 'Alva', 'Inga',
        'Kari', 'Hedda', 'Maren', 'Ragna', 'Siv', 'Tora', 'Valdis', 'Yrsa',
        'Svala', 'Hildur', 'Aslaug', 'Unn', 'Thordis', 'Eydis', 'Jorunn', 'Katla',
        'Gerd', 'Herdis', 'Edda', 'Elin', 'Frida', 'Idun', 'Nanna', 'Oddny',
        'Revna', 'Sunniva', 'Solrun', 'Svanhild', 'Vigdis', 'Freya', 'Bergdis', 'Halla',
        'Ingeborg', 'Kelda', 'Rannveig', 'Vala'
      ],
      masculine: [
        'Arne', 'Bjorn', 'Einar', 'Erik', 'Gunnar', 'Halvard', 'Ivar', 'Kjell',
        'Leif', 'Sigurd', 'Thorvald', 'Ulf', 'Vidar', 'Asger', 'Bodvar', 'Dag',
        'Eyvind', 'Hrolf', 'Sten', 'Torsten', 'Yngvar', 'Ketil', 'Rune', 'Orm',
        'Hakon', 'Knut', 'Magnus', 'Njal', 'Olav', 'Steinar', 'Trygve', 'Arvid',
        'Brand', 'Finn', 'Geir', 'Hallstein', 'Jarle', 'Odd', 'Sindre', 'Torleif',
        'Vemund', 'Alvar', 'Egil', 'Frode', 'Gisli', 'Hauk', 'Ingvar', 'Ottar',
        'Roald', 'Snorri', 'Tore', 'Ragnar', 'Sverre', 'Grim', 'Solmund', 'Dagfinn',
        'Eskil', 'Torbjorn'
      ],
      // canon characters (lore.js / LORE.md); never handed out at random
      reserved: ['Vesla', 'Hrimgar', 'Oswin', 'Tobias', 'Garrick', 'Mira', 'Aldous', 'Sigrun', 'Ellen', 'Harald']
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
