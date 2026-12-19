// Veslandia lore data: statues, banners, posters, NPC chatter.
// Lore version 2.2. Source of truth for the story: LORE.md (bump LORE_VERSION and LORE.md together)
// Usage: VESLANDIA_LORE.randomChatter('guard')  -> a random line
//        VESLANDIA_LORE.posters / .banners / .statues for placing props

(function (root) {
  const LORE = {
    LORE_VERSION: '2.2',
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
        'Seeds and Soil': { norse: 'Fræ ok mold' },
        'Holt Stables': { norse: 'Hesthús Holts' },
        'Ashby': { norse: 'Askbýr' },
        'Lantern Row': { norse: 'Ljósgata' },
        'Home': { norse: 'Heima' },
        'The Bowyer': { norse: 'Bogsmiðr' },
        'Ulfshellir': { norse: 'Úlfshellir' },
        'Daylight': { norse: 'Dagsljós' },
        'Wolfskins. Turn back.': { norse: 'Úlfheðnar. Snú aptr.' },
        'WOLF HALL': { norse: 'Úlfs salr', script: 'elder' },
        'To the surface': { norse: 'Upp til ljóss' },
        'Up to the Shadecrypt': { norse: 'Upp til Skuggagrafar' },
        'Deeper still': { norse: 'Dýpra enn' },
        // HUD (#70)
        'Below': { norse: 'Niðri' },
        // Town Board (#75): the board itself and each task title, in Dawn-staves (everyday notices)
        'Town Board': { norse: 'Bœjarfjǫl' },
        'Rats at the Gate': { norse: 'Rottur við hliðit' }, 'Wolves on the Road': { norse: 'Úlfar á veginum' },
        'Orc Scouts': { norse: 'Njósnarmenn orka' }, 'Ore for the Smithy': { norse: 'Rauði til smiðjunnar' },
        'Carrots for Holt Farm': { norse: 'Gulrœtr til Holtsbœjar' }, 'The Bones Rise': { norse: 'Beinin rísa' },
        // the Shadecrypt lintel (#79): carved by the people the Bone King betrayed, in Long Staves
        'HERE LIES AN OATHBREAKER': { norse: 'Hér liggr níðingr', script: 'elder' },
        'LET HIM LIE': { norse: 'Lát hann liggja', script: 'elder' },
        // Aldous's wind-eye (#83): carved on the frame of his skjár, in Long Staves (he reads them)
        'HE ASKS WHO WOULD KNOW': { norse: 'Sá spyrr er vita vill', script: 'elder' },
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
        // townsfolk chatter (LORE.chatter), chatter: true keeps these sentences out of the word journal
        // guard
        'Keep your blade sheathed in town, stranger.': { norse: 'Haf sverð þitt í slíðrum hér í bœ, útlendingr.', chatter: true },
        'Skeletons in the graveyard again. The King dreams restless tonight.': { norse: 'Beinin rísa í grafreitnum enn. Konunginn dreymir órótt í nótt.', chatter: true },
        'If you see a black ring chalked anywhere, you tell a Warden. Understood?': { norse: 'Ef þú sér svartan hring dreginn nǫkkurs staðar, seg þat Glóðverði. Skilr þú?', chatter: true },
        'We stand where the light ends. Most nights, anyway.': { norse: 'Vér stǫndum þar er ljósit þrýtr. Flestar nætr, þó.', chatter: true },
        'Third snuffed candle on a doorstep this week. Someone’s getting bold.': { norse: 'Þriðja slokknaða kerti á þreskeldi þessa viku. Einhverr gerisk djarfr.', chatter: true },
        'Walk in the sun, citizen.': { norse: 'Gakk í sólu, bœjarmaðr.', chatter: true },
        'Colder than the Rime Gate on this wall at night, I tell you.': { norse: 'Kaldara en Hrímhlið á þessum vegg um nætr, segi ek þér.', chatter: true },
        // merchant
        'Finest wool this side of Himmelfjall! By Vesla\'s light, I swear it.': { norse: 'Bezta ull hérna megin Himmelfjalls! Við ljós Veslu, þess sver ek.', chatter: true },
        'Candles! Hearth-candles! Don’t be the dark window on your street.': { norse: 'Kerti! Arinkerti! Ver eigi myrki gluggrinn við gǫtu þína.', chatter: true },
        'Emberday tithe took a tenth again. A tenth! The flame eats well, I’ll say that.': { norse: 'Glóðardagstíund tók tíunda hlut enn. Tíunda! Loginn etr vel, þat segi ek.', chatter: true },
        'Sun-charms, carved by hand. Keeps the frost from your door.': { norse: 'Sólartǫfrar, skornir með hendi. Halda frosti frá dyrum þínum.', chatter: true },
        'Prices go up every winter. And the winters keep getting longer.': { norse: 'Verð hœkkar hvern vetr. Ok vetrnir lengjask æ.', chatter: true },
        'Buying wolf pelts. Frost-wolves, mind you. Blue eyes, if you can manage.': { norse: 'Kaupi úlfabelgi. Frostúlfa, gæt at. Bláeygða, ef þú mátt.', chatter: true },
        // farmer
        'Saw her on the ridge at dawn, I did. Tall as a tree, all in gold. Gone when I blinked.': { norse: 'Ek sá hana á hálsinum í dagan, víst sá ek. Há sem tré, ǫll í gulli. Horfin er ek deplaði augum.', chatter: true },
        'My dog’s great-great-grandmother was one of the Wolf-Song wolves. Says so in the family.': { norse: 'Formóðir hunds míns var ein af úlfum Úlfasǫngsins. Svá segir ætt mín.', chatter: true },
        'Frost came early again this year. Late harvest, thin harvest.': { norse: 'Frost kom snemma enn í ár. Seint korn, lítit korn.', chatter: true },
        'Keep your hearth lit, friend.': { norse: 'Lát arin þinn loga, vinr.', chatter: true },
        'Chickens won\'t lay when the King dreams. Everyone knows that.': { norse: 'Hœnsn verpa eigi þá er konunginn dreymir. Þat vita allir.', chatter: true },
        // kindler
        'The Dawn-Hymn begins at first bell. Vesla notices who comes.': { norse: 'Dagsǫngrinn hefsk við fyrstu klukku. Vesla sér hverir koma.', chatter: true },
        'The Hearth-Flame was lit from the Ember itself. It has never gone out. Never.': { norse: 'Arinloginn var kveiktr af Glóðinni sjálfri. Hann hefir aldri slokknat. Aldri.', chatter: true },
        'Where her light falls, we are home.': { norse: 'Þar er ljós hennar fellr, erum vér heima.', chatter: true },
        'Doubt is the first candle snuffed, child.': { norse: 'Efi er fyrsta kertit er slokknar, barn.', chatter: true },
        'The High Kindler prays alone in the sanctum. It is not our place to ask why.': { norse: 'Hákveikirinn biðr einn í véinu. Eigi samir oss at spyrja hví.', chatter: true },
        'A thousand years of Dawn this year. Imagine it.': { norse: 'Þúsund vetr Dagrenningar í ár. Hugsa þér þat.', chatter: true },
        // child
        'Did Vesla really cut a glacier in half? With one swing?!': { norse: 'Hjó Vesla sannliga jǫkul í tvá hluti? Með einu hǫggi?!', chatter: true },
        'I touched the statue’s hand! Now I get good luck all week!': { norse: 'Ek snart hǫnd líkneskisins! Nú hefi ek gæfu alla vikuna!', chatter: true },
        'Mama says if I don\'t sleep, the Hollow King will come freeze my toes.': { norse: 'Mamma segir at ef ek sef eigi, komi Holi konungr ok frysti tær mínar.', chatter: true },
        'I\'m gonna be an Ember Warden when I grow up!': { norse: 'Ek skal verða Glóðvǫrðr þá er ek vex upp!', chatter: true },
        'There was a black circle on the well. I rubbed it off. Was that bad?': { norse: 'Svartr hringr var á brunninum. Ek strauk hann af. Var þat illa gert?', chatter: true },
        'Is it true she carries the sun? Doesn’t her arm get tired?': { norse: 'Er þat satt at hon berr sólina? Þreytisk eigi armr hennar?', chatter: true },
        // tavern
        'Night take it, my cup’s empty again.': { norse: 'Nótt taki þat, ker mitt er tómt enn.', chatter: true },
        'Old Harald swears the oldest songs never say her name. Just "the woman with the coal."': { norse: 'Haraldr gamli sverr at hin elztu kvæði nefni aldri nafn hennar. Aðeins „konan með glóðina.“', chatter: true },
        'Don\'t go dark on me now, have another!': { norse: 'Slokna eigi frá mér nú, fá þér annat!', chatter: true },
        'Heard a whole village up north went quiet. No smoke from the chimneys. Nothing.': { norse: 'Heyrða ek at heilt þorp norðr þar þagnaði. Enginn reykr ór ljórum. Ekki.', chatter: true },
        'To Vesla! And to the poor fool who has to sweep up after Dawnfeast!': { norse: 'Veslu til heilla! Ok aumingjanum er sópa skal eptir Dagveizlu!', chatter: true },
        'Longer winters, shorter days. My grandfather says it was never like this.': { norse: 'Lengri vetr, skemmri dagar. Afi minn segir at aldri var svá.', chatter: true },
        // elder
        'In the Grey Winter, a Hearth-Flame went out. The town is still out there, empty.': { norse: 'Á Grávetri slokknaði einn Arinlogi. Bœrinn stendr þar enn, auðr.', chatter: true },
        'The Kindlers exiled half their own priests once, back in 712. Nobody talks about why.': { norse: 'Kveikjarnir gerðu eitt sinn útlæga helming Kveikja sinna, árit 712. Engi talar um hví.', chatter: true },
        'Vesla walked into the sun. That is what we are told. That is what we tell.': { norse: 'Vesla gekk inn í sólina. Svá er oss sagt. Svá segjum vér.', chatter: true },
        'I am old enough to remember when the sun stayed up later in summer.': { norse: 'Ek man þá tíð er sól skein lengr á sumrum.', chatter: true },
        'Respect the cairns on the road. Leave a coin. It costs you little.': { norse: 'Virð vǫrðurnar við veginn. Legg pening. Þat kostar þik lítit.', chatter: true },
        // traveler
        'Came down from the north. Doors there have rings painted on them. Black ones.': { norse: 'Kom ek norðan. Dyrr þar hafa hringa málaða á sér. Svarta.', chatter: true },
        'Walk in the sun, friend. The roads are not what they were.': { norse: 'Gakk í sólu, vinr. Vegirnir eru eigi sem þeir váru.', chatter: true },
        'Saw the Rime Gate once from a distance. The air hums near it. Like something breathing.': { norse: 'Sá ek Hrímhlið eitt sinn álengðar. Loptit suðar nær því. Sem nǫkkut andi.', chatter: true },
        'They say Frostmaw\'s still up there in the ice. Empty. Waiting.': { norse: 'Sagt er at Frostmaw standi enn þar uppi í ísnum. Auðr. Bíðandi.', chatter: true },
        // suspicious
        'Do you ever get tired? Of all of it? The work, the cold, the endless days?': { norse: 'Þreytisk þú nǫkkurn tíma? Á ǫllu saman? Erfiðinu, kuldanum, endalausum dǫgum?', chatter: true },
        'Rest comes, friend. ...I mean. Good evening.': { norse: 'Hvíld kemr, vinr. ...Ek á við. Gott kveld.', chatter: true },
        'The sun is very bright today. Too bright. I prefer the evening.': { norse: 'Sólin er mjǫk bjǫrt í dag. Of bjǫrt. Kveldit þykki mér betra.', chatter: true },
        'They say the dark is cruel. I find it rather kind.': { norse: 'Sagt er at myrkrit sé grimmt. Mér þykkir þat heldr milt.', chatter: true },
        'I missed the Dawn-Hymn again. Overslept. Don’t tell the Kindlers.': { norse: 'Missta ek Dagsǫngsins enn. Svaf of lengi. Seg eigi Kveikjunum.', chatter: true },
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
        'the Hollow King': 'Holi konungr', 'the Sunsworn': 'Sólsvarnir', 'the Unlit': 'Ólýstir', 'Ember Wardens': 'Glóðverðir',
        'Ember Warden': 'Glóðvǫrðr', Kindler: 'Kveikir', Kindlers: 'Kveikjar', 'High Kindler': 'Hákveikir',
        'the Ember': 'Glóðin', 'Hearth-Flame': 'Arinlogi', 'Hearth-candle': 'Arinkerti', 'Dawn-Hymn': 'Dagsǫngr',
        Emberday: 'Glóðardagr', Dawnfeast: 'Dagveizla', 'the Grey Winter': 'Grávetr', 'the Wolf-Song': 'Úlfasǫngr',
        sanctum: 'vé', 'the First Dawn': 'Dagrenning'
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
        bank: 'the Bank of Brightvale',
        below: 'Below',
        board: 'Town Board',
        village: 'Ashby',
        cave: 'Ulfshellir'
      },
      signs: {
        bank: 'Bank of Brightvale', smithy: 'Smithy', tailor: 'Tailor', mage: 'Mage', hall: 'The Mead Hall',
        town: 'Brightvale', crypt: 'Shadecrypt', farm: 'Holt Farm', farmstall: 'Seeds and Soil', stables: 'Holt Stables',
        village: 'Ashby', lanternRow: 'Lantern Row', home: 'Home', bowyer: 'The Bowyer',
        cave: 'Ulfshellir', caveOut: 'Daylight', caveCamp: 'Wolfskins. Turn back.',
        cryptUp: 'To the surface', frostUp: 'Up to the Shadecrypt', cryptDown: 'Deeper still'
      },
      npcs: {
        bowyer: { name: 'Gudrun', body: 'f', title: 'the Bowyer', greet: 'Yew for the stave, goose for the fletch. What will it be?' },
        banker: { name: 'Tobias', body: 'm', title: 'the Banker', greet: 'Welcome to the Bank of Brightvale. Your coin is safe with us.' },
        smith: { name: 'Garrick', body: 'm', title: 'the Blacksmith', greet: 'Steel for the brave! Have a look.' },
        tailor: { name: 'Mira', body: 'f', title: 'the Tailor', greet: 'Fine cloth in every color. Dye tubs too!' },
        mage: { name: 'Aldous', body: 'm', title: 'the Mage', greet: 'Reagents, scrolls and spellbooks. Knowledge is power.' },
        inn: { name: 'Sigrun', body: 'f', title: 'the Alewife', greet: 'Welcome to the Mead Hall! Bread, cheese and good mead.' },
        healer: { name: 'Ellen', body: 'f', title: 'the Healer', greet: 'Peace be with you. Bandages and potions here, friend.' },
        farm: { name: 'Hallgerd', body: 'f', title: 'of Holt Farm', greet: 'Seed, soil and good sense. The first two I sell.' }
      },
      // job titles for shopkeepers in future towns: any role can be any person
      roleTitles: { banker: 'the Banker', smith: 'the Blacksmith', tailor: 'the Tailor', mage: 'the Mage', inn: 'the Innkeeper', healer: 'the Healer', guard: 'the Ember Warden', farmer: 'the Farmer' },
      townsfolkTitles: { guard: 'the Ember Warden', farmer: 'the Farmer', child: '' },
      bosses: {
        boneking: { name: 'the Bone King', death: 'The Bone King crumbles! A great treasure awaits.' },
        jarl: { name: 'the Draugr Jarl', death: 'The Draugr Jarl falls! The Frostdeep is quiet at last.' },
        hersir: { name: 'Hrafnkel Wolfcoat', death: 'Hrafnkel Wolfcoat falls across his own high seat. The Wolfskins have lost their chief.' }
      },
      // names of creatures that are not bosses (the Wolfskins, and what lives in the deep of Ulfshellir)
      creatures: {
        marauder: 'a wolfskin raider', berserker: 'a berserker', seeress: 'a raider seer',
        harpy: 'a harpy', harpyqueen: 'the Eyrie Mother',
        crawler: 'a cave crawler', olm: 'a pale olm', lurker: 'a stone lurker'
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
      // treasure maps (index.html TSITES): one clue per site, shown under the map; and what the earth tells you
      treasure: {
        mapTitle: 'Treasure Map', chestName: 'a buried chest',
        howTo: 'The cross marks the area, not the spot. Find the place and dig round about with a shovel.',
        digging: 'You start to dig...', noDig: 'The ground here is too hard to dig.',
        found: 'Your shovel strikes wood. You heave up an old iron-bound chest!',
        keepers: 'The earth heaves. Whoever buried this left keepers behind!',
        nothing: 'Only dirt and stones.', coin: 'You turn up an old coin, green with age.',
        hot: 'The earth here is loose and freshly turned... it must be right here somewhere!',
        warm: 'Nothing, but you are getting warm. It is very near.',
        close: 'You are in the right area. Keep digging round about.',
        near: 'Nothing here. The place on the map is somewhere about, though.',
        far: 'Nothing. This is nowhere near the place on the map.',
        clues: {
          lakeSouth: 'Where the water ends and the reeds begin, south of the still lake.',
          lakeNorth: 'Above the lake, where the horses run. Count your steps from the shore.',
          farmWest: 'Below the farm, near the west edge of the world. Mind the hens.',
          northWood: 'North of the walls, in the old wood. Not far from the road.',
          pineRidge: 'North of the lantern village, among the dark pines.',
          bearWood: 'In the bear wood, east. Go quietly.',
          eastEdge: 'Far east, where the forest meets the edge of everything.',
          oldRoad: 'South of the lantern village, by the old east road.',
          orcEdge: 'At the south edge of the orc valley, where the dirt meets the grass.',
          southFern: 'Deep in the southern ferns, a long walk from any wall.',
          farSouth: 'In the far south-west, where no road goes.',
          deepWood: 'In the deep wood of the south, under the oldest trees.',
          mountFoot: 'At the foot of the wolf mountain, on its western side.',
          cornerWood: 'In the farthest south-east corner of the land.',
          eastFells: 'East of the wolf mountain, in the wild fells.',
          cryptWalk: 'A stone\'s throw from the mouth of the crypt, where the dead keep their own.'
        }
      },
      // birds are honoured in Veslandia: no god names (LORE.md §16): the ravens are the old watchers, said to have seen the First Dawn first; the doves luck at the door.
      // {bird} becomes the kind. child_/adult_/greet_/gift_ plus a kind overrides the general lines for that kind.
      birds: {
        kinds: { robin: 'robin', sparrow: 'sparrow', bluetit: 'blue tit', goldfinch: 'goldfinch', dove: 'white dove', magpie: 'magpie', raven: 'raven', swallow: 'swallow', owl: 'owl', duck: 'duck', heron: 'heron' },
        // what children say when they spot one (general, then by kind)
        child: ['Look! A {bird}!', 'Hello, little {bird}!', 'Shh, don\'t scare it...', 'It\'s looking at me!', 'I\'m going to call it Pip.', 'Can I hold it? Please?', 'Come here, {bird}... I won\'t hurt you.', 'Mama says birds carry wishes.'],
        child_robin: ['The robin\'s following me! He likes me best.', 'Robin, robin, show me your red!', 'He\'s puffing up like Old Harald after supper!'],
        child_sparrow: ['There\'s a whole gang of them! They took my crust!', 'Sparrows! Sparrows! Chip-chip-chip!', 'That one\'s the boss. Look, he\'s shoving.'],
        child_bluetit: ['It\'s hanging upside down! How does it DO that?', 'A tiny blue one! It\'s like a bit of sky.', 'It\'s doing tricks for me!'],
        child_goldfinch: ['A gold one! A real gold one!', 'It jingles when it sings. Like little bells.', 'If I catch a goldfinch, am I rich?'],
        child_dove: ['A white dove! I\'m making a wish. Don\'t look!', 'It sounds like it\'s humming.', 'Is it looking for its friend? They always come in twos.'],
        child_magpie: ['One for sorrow... wait, where\'s the other one?', 'It wants my button! You can\'t have it!', 'It\'s laughing at me. I can tell.'],
        child_raven: ['A raven! Did your great-great-grandma see the First Dawn?', 'Hello, Mister Raven. Are you watching us?', 'Raven, raven, what did you see?', 'It\'s so big. Is it older than the Kindler?'],
        child_swallow: ['Look how fast! I want to fly like that!', 'The swallows are back! That means summer, Mama said.', 'Catch me, swallow! Ha, you can\'t!'],
        child_owl: ['An owl! I\'m meant to be in bed...', 'Whoo! Whoo!', 'It turned its whole head! Do it again!'],
        child_duck: ['Its bottom is up in the air!', 'Quack! Quack! It answered me!', 'Can we bring it bread? Please?'],
        child_heron: ['It\'s standing on one leg. Is it sleeping?', 'It\'s taller than me!', 'It\'s not moving at all. Is it real?'],
        // what grown-ups say (birds are honoured here: no stones, no shooing)
        adult: ['Good day to you, little {bird}.', 'A {bird} at the door. Good luck today.', 'Mind your step, friend: a {bird}.', 'The birds keep watch over us.', 'Sing on, little one.', 'There\'s seed by the well if you want it, {bird}.'],
        adult_robin: ['Ah, my old friend. Come to see what I\'ve dug up?', 'A robin\'s red breast. My mother said it was from carrying a spark from the hearth.', 'Bold as a jarl, that one.'],
        adult_sparrow: ['Thieves, the lot of you. Go on, take the crumbs.', 'Noisy little neighbours. I\'d miss them, though.', 'They argue more than the council.'],
        adult_bluetit: ['A blue tit in the yard. The frost is far off yet.', 'Upside down again, you silly thing.', 'Small and fearless. Good for you.'],
        adult_goldfinch: ['A goldfinch. They say one brings coin to the house.', 'Listen to it. Like a little bell.', 'Gold on its wings and thistle in its belly.'],
        adult_dove: ['A white dove. Someone will have good news.', 'Peace on this house, little dove.', 'Where\'s your mate, then? Never far.'],
        adult_magpie: ['Good morning, Master Magpie. And how is your lady?', 'Don\'t you dare take my thimble again.', 'Clever bird. Too clever by half.'],
        adult_raven: ['The ravens keep watch over us today.', 'Greetings, raven. We keep the hearth lit.', 'A raven. Best be honest today.', 'They say a raven saw the First Dawn before any of us. It never forgets a face.'],
        adult_swallow: ['The swallows are home. Fair weather coming.', 'Nesting in my eaves again. I wouldn\'t have it otherwise.', 'Never still, those. Not for a moment.'],
        adult_owl: ['The owl is out. Time I was abed.', 'Wise one. Keep the rats down for us.', 'Hush now. The owl is listening.'],
        adult_duck: ['Silly thing. Mind the reeds.', 'Bottoms up! Ha.', 'Fat and happy. Good.'],
        adult_heron: ['The old fisherman is patient today.', 'Leave him be. He\'s working.', 'A heron at the shore. The water\'s good this year.'],
        // what you see when you greet one
        greet: ['The {bird} cocks its head at you and sings.', 'The {bird} hops closer and chirps, as if to say hello.', 'The {bird} looks you over, then sings a little song.'],
        greet_robin: ['The robin hops right up to your boot and puffs out its red breast. It seems to approve of you.', 'The robin follows you a few hops, singing as if this is its yard and you are its guest.', 'The robin tilts its head, then gives you a short, bright warble.'],
        greet_sparrow: ['The sparrow chirps at you, then chirps at its friends about you.', 'The sparrow hops closer, eyeing your pockets for crumbs.', 'The sparrow fluffs up and chatters, very pleased with itself.'],
        greet_bluetit: ['The blue tit swings upside down from a twig, looking at you the wrong way up.', 'The blue tit flits about you, chattering "tsee-tsee-tsee".', 'The blue tit hops closer, bold as can be for something so small.'],
        greet_goldfinch: ['The goldfinch flashes the gold on its wings and sings like a little bell.', 'The goldfinch twitters softly, then preens, showing off its red face.', 'The goldfinch sings a tinkling song just for you.'],
        greet_dove: ['The white dove coos softly and bows its head to you.', 'The dove settles close beside you, warm and calm.', 'The dove looks at you with gentle dark eyes and coos.'],
        greet_magpie: ['The magpie chatters at you and eyes your belt buckle with great interest.', 'The magpie struts in a circle round you, very full of itself.', 'The magpie cackles, as if you have told a good joke.'],
        greet_raven: ['The raven studies you with one black eye, then croaks softly.', 'The raven bobs its head at you, three times. A greeting, maybe.', 'The raven clacks its beak, then makes a sound almost like your name.', 'The raven looks at you for a long time. You have the feeling you have been weighed, and found worth remembering.'],
        greet_owl: ['The owl turns its head all the way round to look at you. Hoo.', 'The owl blinks at you, slow and wise.', 'The owl ruffles its feathers and hoots once, low and soft.'],
        greet_duck: ['The duck paddles over and quacks politely.', 'The duck tips its bottom up in the water, which you decide is a greeting.', 'The duck quacks at you twice, very sure of something.'],
        greet_heron: ['The heron stays perfectly still, but you are sure it knows you are there.', 'The heron turns one golden eye toward you, then goes back to fishing.', 'The heron lifts one foot, thinks about it, and puts it down again.'],
        // a feather, given in return for kindness
        gift: ['The {bird} leaves a feather at your feet. A gift.', 'A feather drifts down from the {bird}. You keep it.'],
        gift_robin: ['The robin shakes itself and a little brown feather floats down to you. A thank-you, robin-style.'],
        gift_sparrow: ['The sparrow drops a feather at your feet and chirps as if it is doing you a great favour.'],
        gift_bluetit: ['A tiny blue-edged feather drifts down from the blue tit. It is very proud of it.'],
        gift_goldfinch: ['A feather flecked with gold falls from the goldfinch, light as a breath.'],
        gift_dove: ['The dove preens, and a soft white feather drifts into your hand.'],
        gift_magpie: ['The magpie leaves you a black-and-white feather... and looks hard at your coin purse, as if it expects to be paid.'],
        gift_raven: ['The raven pulls a glossy black feather from its wing and lays it before you. Ravens do not give such things lightly.'],
        gift_owl: ['A soft, silent owl feather drifts down to you. Not a sound as it falls.'],
        gift_duck: ['The duck shakes water all over you, and a feather with it.'],
        gift_heron: ['A long grey feather floats down from the heron. It does not look at you. It does not need to.'],
        // greeted again too soon after a gift: they keep their feathers, thank you
        shy: ['The {bird} sings for you, but keeps its feathers close for now.', 'The {bird} is glad to see you. It has given you a feather already, though.'],
        shy_robin: ['The robin puffs up so round it looks like a ball. It is keeping the rest of its feathers, thank you.'],
        shy_sparrow: ['The sparrow chirps, "Again? Greedy!" Or something very like it.'],
        shy_magpie: ['The magpie looks at you, then at your purse. No coin, no feather.'],
        shy_raven: ['The raven gives you a long look. It remembers what it gave you.'],
        shy_duck: ['The duck quacks firmly. That is a no.'],
        onWing: 'It is on the wing.',
        onWing_swallow: 'The swallow is far too busy for greetings. It never lands.',
        kin10: 'The birds of Veslandia have begun to know you.',
        kin30: 'Wherever you walk now, birds come down to see you.',
        kin60: 'The ravens follow you now. One day, perhaps, one will carry word for you.'
      },
      // fireflies gather round the Hearth-Flames as they do nowhere else, and a few stay even by day. Nobody knows why.
      // (Plot seed, nothing decided: where fireflies gather, the light holds. They could mark places the light has
      // blessed; m.blessed in index.html lists them.) No names in these lines (LORE.md 16): the light, not her.
      fireflies: {
        hearth: ['Fireflies drift round the Hearth-Flame, far more than anywhere else in town. Nobody seems to know why.',
                 'The fireflies circle the Hearth-Flame slowly, as if they are keeping watch.',
                 'A firefly settles on your sleeve, glows once, and drifts back to the flame.',
                 'Even the fireflies come home to the Hearth-Flame. The old folk say they always have.',
                 'In the dark, the fireflies round the Hearth-Flame glow in time with it, like a slow breath.']
      },
      messages: {
        titleSub: 'The Brightvale lands await. Make your adventurer.',
        welcome: 'Welcome to Veslandia, {name}.',
        welcomeBack: 'Welcome back, {name}.',
        townSafe: 'Brightvale is safe. Beyond its walls, beware.',
        wearCos: 'You put on the {item}. It changes nothing but how you look, and that is enough.',
        healerWelcome: 'Welcome, traveler! Visit the shops, then test your mettle outside the walls.',
        revive: 'Rise, friend. Your corpse still holds your belongings.',
        enterCrypt: 'You enter the Shadecrypt. It is cold and dark.',
        sleep: 'You sleep in your own bed, under your own roof, and wake at first light. Rested.',
        rest: 'You lie down for a while and listen to the house settle. You feel rested.',
        restDanger: 'You cannot rest with enemies nearby.',
        enterFrost: 'You descend into the Frostdeep. Your breath turns to mist.',
        noArrows: 'You are out of arrows.',
        outOfReach: 'It is flying out of reach. You need a bow, or a spell.',
        fletchFail: 'Your knife slips, and some of the wood is spoiled.',
        henFeather: 'The hen fluffs herself up and a feather drifts down. You keep it.',
        // harpies scream as they come down off the mountain
        harpyCalls: ['Skreee!', 'Mine! Mine!', 'Soft thing! Soft meat!', 'Off our mountain!', 'Ha-ha-ha!', 'Down! Down on it!'],
        enterCave: 'You step into Ulfshellir. Woodsmoke on the cold air, and somewhere ahead, voices.',
        surface: 'You return to the surface.',
        mapHint: 'Brightvale is the walled town, Holt Farm lies west, Ashby is up the lane past the east gate, and the Shadecrypt entrance is in the rocky hills to the southeast. Far to the southeast stands the mountain Ulfsfell; a track runs south to it from the east road.',
        taskReady: '{t}: done. Take word back to the town board.'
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
      // #79: the lintel over the Shadecrypt stair. Not Vesla's work: cut by the folk the Bone King betrayed.
      { id: 'crypt_lintel', name: 'The Shadecrypt Lintel', placement: 'shadecrypt_mouth',
        description: 'A rough lintel stone across two standing stones over the crypt stair, carved deep in Long Staves.',
        inscription: 'HERE LIES AN OATHBREAKER\nLET HIM LIE',
        onInspect: 'The staves were cut deep, by angry hands. Whoever lies below, they would not even carve his name. Cold air breathes up the steps.' },
      // #83 (only if the Builder gives the mage a skjár): the frame of Aldous's "wind-eye" over his hearth
      { id: 'wind_eye', name: 'The Mage’s Wind-Eye', placement: 'mage_roof',
        description: 'A skjár: a wooden frame over the smoke-hole with thin, stretched skin. Smoke slips out at the edges; at night it glows violet.',
        inscription: 'HE ASKS WHO WOULD KNOW',
        onInspect: 'Small notches are cut along one side of the frame, each with a year beside it. Aldous marks where the first midsummer sunbeam falls through the skin.' },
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

    // TOWN BOARD TASKS (#75): notes pinned on the town board, each in the giver's own voice.
    // giver: a LORE.people id (the game finds them with PERS.ent(giver)). kind: 'kill' (monster ids),
    // 'mine' (item ids), 'grow' (crop ids). Each title has a Dawn-staves line in tongue.phrases.
    tasks: [
      { id: 'rats_gate', giver: 'erik', title: 'Rats at the Gate',
        body: 'Officially I am to clear the rats from the gate. Unofficially, you look a good deal keener than I do. Six ought to satisfy the captain.',
        thanks: 'Six rats! Thordis will assume I did it. Let us not correct her. Here, your pay.',
        kind: 'kill', what: ['rat'], n: 6, gold: 40 },
      { id: 'wolves_road', giver: 'ellen', title: 'Wolves on the Road',
        body: 'Three carters on my table this week, all bitten on the road. Drive off four of the wolves, and I will pay you in coin and clean bandages.',
        thanks: 'Four fewer wolves, and nobody on my table tonight. Peace be with you. Bind your own cuts tight.',
        kind: 'kill', what: ['wolf'], n: 4, gold: 80, items: [['bandage', 5]] },
      { id: 'orc_scouts', giver: 'thordis', title: 'Orc Scouts',
        body: 'Orc scouts are watching our road from the southeast hills. Put down five of them, and leave their captain for another day.',
        thanks: 'Five scouts. Your name goes in the Wardens’ book tonight. Walk in the sun.',
        kind: 'kill', what: ['orc'], n: 5, gold: 150 },
      { id: 'ore_for_smith', giver: 'garrick', title: 'Ore for the Smithy',
        body: 'My iron is running low and my knees are done with hills. Bring me ten ore from the rocks southeast of town. No pickaxe? I sell those too.',
        thanks: 'Ten! I can hear the swords in it already. Come back when you want to learn what to do with the stuff.',
        kind: 'mine', what: ['ore'], n: 10, gold: 90 },
      { id: 'carrots_hallgerd', giver: 'hallgerd', title: 'Carrots for Holt Farm',
        body: 'Eight carrots, grown by your own hand in my field. The seed is at my stall. The soil does the rest.',
        thanks: 'They came up. Good. Coin for you, and seed for the next row. A few carrots for Gyllir, too. He has been asking.',
        kind: 'grow', what: ['carrot'], n: 8, gold: 60, items: [['seed_carrot', 4]] },
      { id: 'bones_crypt', giver: 'ingvar', title: 'The Bones Rise',
        body: 'The dead are walking under the hills again. Put five of them back down. Do not let anything stand behind you.',
        thanks: 'Five. ...Good. Found this scroll on the crypt stair years ago. Never could read it. Maybe you can.',
        kind: 'kill', what: ['skeleton'], n: 5, gold: 250, items: [['scroll_protect', 1]] }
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
      hallgerd: { name: 'Hallgerd', body: 'f', role: 'farm', age: 52,
        hexaco: { H: 72, E: 34, X: 54, A: 48, C: 82, O: 40 }, pid5: { NA: 20, DET: 14, ANT: 16, DIS: 6, PSY: 10 }, lpfs: 0,
        attach: 'secure', faith: 'observant', hint: 0,
        history: 'Holds Holt Farm, as her mother and grandmother did. Keeps the seed-store, the stall by the field gate and the draft horses in Holt Stables by the lake. Pays Halvard a fair wage because the bank would not, and lets Ottar work as long as his knees allow.',
        wounds: [], values: ['the land', 'a fair bargain', 'the horses'],
        quirk: 'Talks to the horses as if they were on the farm council. Counts seed by the handful, never wrong.',
        bonds: { ottar: 'oldest hand, half a father to her', halvard: 'hired hand; she pays him fair', solveig: 'brings her eggs to sell', tobias: 'does business with him, does not like it' } },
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

    // ---------------------------------------------------------------------------
    // VOICES: what people say, by person and by moment. Read by PERS in index.html.
    // Moments: any, dawn, day, dusk, night, greet (first tap), again (later taps), pester (tapped too often),
    //   hurt (you're badly hurt nearby), danger (monsters close), gloom (reserved for the hero's dark days),
    //   near: { personId or role: [...] } (said when that person or kind of person is close by).
    // tones: shared lines by personality for townsfolk in future towns (mixed in a little here too).
    // pairs: short exchanges two people have when they're close together and you're nearby.
    // ---------------------------------------------------------------------------
    voices: {
      tones: {
        warm: {
          any: ['Good to see a friendly face.', 'Mind how you go, friend.', 'If you need a meal, the Mead Hall never turns anyone away.', 'You look like you could use a sit-down. There\'s a bench by the well.', 'Whatever\'s weighing on you, it\'ll keep till you\'ve eaten.', 'Come by any time. The door\'s never barred to a friend.', 'Everyone\'s a stranger once. Then they\'re neighbours.', 'Take care of yourself out there. I mean it.'],
          dawn: ['Morning, friend. Sleep well?', 'Early start? Here, have the first of the bread.'],
          day: ['Lovely to see the square so full.'],
          dusk: ['Get yourself somewhere warm before dark, won\'t you?'],
          night: ['Get home safe. The road\'s darker than it looks.', 'There\'s a candle in my window if you need a light.'],
          greet: ['Well, hello there. Welcome.', 'A new face! Come in, come in.'],
          again: ['There you are again. I\'m glad.'],
          pester: ['Ha, you\'re a friendly one. But I\'ve work to do, love.'],
          hurt: ['Oh, you\'re hurt. Sit, sit. No, go to the healer. Then sit.'],
          danger: ['Stay close to the light, friend. Something\'s out there.'],
          gloom: ['We\'ll get through this. We always do. Don\'t we?']
        },
        cheerful: {
          any: ['What a day! What a day.', 'Smile, friend, the sun\'s watching.', 'Couldn\'t ask for better weather.', 'Every day above the frost is a good day!', 'I\'ve a song stuck in my head and I don\'t even mind.', 'Fresh bread, warm sun, good folk. What more is there?', 'Ha! Life\'s short. Laugh while it\'s light.', 'Isn\'t it grand? Everything. All of it.'],
          dawn: ['Up with the sun! Best part of the day.', 'Morning! Did you hear the Hymn? Lovely this morning.'],
          day: ['Sun\'s out, coin\'s moving, everyone\'s busy. Wonderful!'],
          dusk: ['Look at that sky. Gold all the way to the hills.'],
          night: ['Stars are out. Lovely.', 'Night\'s just the day taking a breath.'],
          greet: ['Hello, hello! Welcome to Brightvale!', 'Well met, friend! Lovely day for it.'],
          again: ['You again! Brilliant.'],
          pester: ['Ha! You do like a chat, don\'t you?'],
          hurt: ['Oof, you\'ve been in the wars! Off to the healer, quick, you\'ll be right as rain.'],
          danger: ['Monsters? Ha! ...Ha. Maybe let\'s go inside.'],
          gloom: ['I\'m trying to stay cheerful. I\'m trying very hard.']
        },
        gruff: {
          any: ['Move along.', 'Hmph. Strangers.', 'Don\'t touch what you aren\'t buying.', 'Talk\'s cheap. So\'s most of what\'s sold here.', 'If you\'ve a point, get to it.', 'I\'ve no time for chatter.', 'Don\'t block the path.', 'Weather\'s bad, prices are worse. What else is new.'],
          dawn: ['Too early for talking.'],
          day: ['Busy. Go away.'],
          dusk: ['Day\'s done. So am I.'],
          night: ['It\'s late. Go home.', 'Nothing good walks about at this hour. Including you, probably.'],
          greet: ['What do you want?', 'Hm. You\'re new.'],
          again: ['You again.'],
          pester: ['Enough.', 'Poke me again and see what happens.'],
          hurt: ['You\'re bleeding. Not my problem. Healer\'s in the square.'],
          danger: ['Get behind something solid and keep your mouth shut.'],
          gloom: ['Told you it\'d come to this. Nobody listens.']
        },
        anxious: {
          any: ['Did you hear something? I thought I heard something.', 'Is it true about the villages up north?', 'I checked the door twice. Maybe three times.', 'Do you think the winters really are getting longer? Everyone says so.', 'Sorry, I\'m a bit on edge today. Every day, really.', 'If something happens, where do we go? Has anyone decided where we go?', 'I keep thinking about the Hollow King. Is that strange? Don\'t answer that.', 'My stomach\'s been in knots since the frost came early.'],
          dawn: ['Made it through the night. Good. Good.'],
          day: ['Daylight helps. A little.'],
          dusk: ['It\'s getting dark. Is it getting dark early? It feels early.'],
          night: ['I don\'t like the dark. I don\'t like it at all.', 'Every creak sounds like footsteps at night.'],
          greet: ['Oh! You startled me. Hello.'],
          again: ['Oh, it\'s you. Good. I thought... never mind.'],
          pester: ['Please, you\'re making me nervous.'],
          hurt: ['You\'re bleeding! Is it bad? It looks bad. Go to Ellen, please!'],
          danger: ['I knew it. I knew something was coming.'],
          gloom: ['It\'s happening, isn\'t it? Whatever it is. It\'s happening.']
        },
        melancholy: {
          any: ['Some days the sun feels very far away.', 'Things used to be simpler. Or I was.', 'I keep meaning to visit the old places. I never do.', 'Funny how quiet a house gets.', 'We all carry something. Some of us just carry it heavier.', 'I used to sing. I don\'t know when I stopped.', 'Don\'t mind me. I\'m just thinking.', 'Every year the leaves turn a little sooner.'],
          dawn: ['Another morning. They keep coming, don\'t they.'],
          day: ['Bright day. Strange how that doesn\'t always help.'],
          dusk: ['Dusk is the honest hour. Everything looks how it feels.'],
          night: ['Long nights. They used to be shorter.', 'I don\'t sleep so much as wait for morning.'],
          greet: ['Oh. Hello.'],
          again: ['You came back. That\'s kind.'],
          pester: ['I\'d rather be quiet, if you don\'t mind.'],
          hurt: ['You\'re hurt. Go and be looked after. Someone should be.'],
          danger: ['Of course. Of course it would come now.'],
          gloom: ['It\'s like the colour\'s draining out of everything.']
        },
        pious: {
          any: ['Where her light falls, we are home.', 'Have you sung the Dawn-Hymn today?', 'Keep your hearth lit, friend.', 'By Vesla\'s light, it\'s good to see you.', 'Leave a coin at the cairn when you pass. She notices.', 'The flame does not sleep. Nor should our faith.', 'A dark window is a door left open. Light your candle.', 'The Thousandth Dawn is coming. A thousand years she\'s carried it. Think of that.'],
          dawn: ['First bell! Come and sing.', 'She rises. So do we.'],
          day: ['Feel that sun? That\'s her, watching over us.'],
          dusk: ['Light your candle before the sun\'s down. Don\'t be the dark window.'],
          night: ['The Hearth-Flame burns all night. Nothing gets past it.', 'Say the Dawn-Prayer before you sleep, friend.'],
          greet: ['Walk in the sun, friend. Welcome.'],
          again: ['Her light brought you back to us.'],
          pester: ['Patience is a virtue, friend. So is quiet.'],
          hurt: ['Go to the healer, and pray as you go. Both help.'],
          danger: ['Stay in the light! Whatever it is fears the light!'],
          gloom: ['The candles won\'t stay lit. What have we done to deserve this?']
        },
        skeptic: {
          any: ['They say she cut a glacier in half. They say a lot of things.', 'I\'ll believe in the Second Dawn when I see it. Possibly not even then.', 'One coin in ten for the Flame. Funny how the Flame never looks any bigger.', 'Omens, signs, sightings. Show me one that came with a receipt.', 'Every winter someone says it\'s the end. Every spring we plant anyway.', 'The Kindlers have an answer for everything. That\'s what worries me.', 'Lucky charms? Sure. They make the charm-seller lucky.', 'I trust what I can lift, count or eat.'],
          dawn: ['Hymn\'s starting. The sun was coming up regardless.'],
          night: ['People blame the King for everything. Sometimes a cow just kicks.'],
          greet: ['Hm. What are you selling?'],
          again: ['Back to try again?'],
          pester: ['If this is a miracle, it\'s a very boring one.'],
          danger: ['Monsters at the walls. Real ones. Fine. That one I believe.'],
          gloom: ['Everyone\'s praying harder. Nothing\'s getting better. Make of that what you will.']
        },
        gossip: {
          any: ['Did you hear about the miller\'s cart? No? Come closer.', 'I\'m not one to talk, but...', 'You didn\'t hear it from me.', 'Someone left a snuffed candle on a doorstep last night. I won\'t say whose. It was the cooper\'s.', 'The Kindler was seen leaving the bank. Twice! What does that mean?', 'Word is someone\'s courting someone at the farm. I\'ll say no more. Except it\'s the beekeeper.', 'I hear everything. It\'s a gift. A burden. A gift.', 'Have you heard what they\'re saying about the north road?'],
          dawn: ['Up early? So am I. Best time to see who\'s coming home late.'],
          day: ['Market day! Best day for news.'],
          dusk: ['Watch who goes into the Mead Hall at dusk. Very educational.'],
          night: ['Lights still on at the bank. At this hour. Hmm.'],
          greet: ['Ooh, a new face! Where are you from? Tell me everything.'],
          again: ['Back again! Anything new? Anything at all?'],
          pester: ['I\'ll tell you more later, I promise. Shoo for now.'],
          hurt: ['Look at you! What happened? Who did it? Go to the healer and then tell me everything.'],
          danger: ['Monsters at the wall! Everyone will be talking about this for weeks.'],
          gloom: ['Nobody\'s talking anymore. That\'s how you know it\'s bad.']
        },
        boastful: {
          any: ['Best in Brightvale, me. Ask anyone. Ask me.', 'I once wrestled a bear. A small one. It counts.', 'If they wrote songs about this town, I\'d be in most of them.', 'Could\'ve been a jarl, if I\'d wanted. Didn\'t want.', 'I don\'t like to brag. I just happen to be very good.', 'Ten wolves, one night, one stick. Well. Four wolves. A big stick.', 'They\'ll put up a statue to me one day. Right next to hers. Smaller. Slightly.', 'Everyone wants my advice. I give it freely. Constantly.'],
          day: ['Look at this town. Half of it runs because of me.'],
          night: ['Not afraid of the dark. The dark\'s afraid of me.'],
          greet: ['You\'ve heard of me, of course.'],
          again: ['Back for more wisdom? Understandable.'],
          pester: ['I know, I\'m fascinating. But even I need a rest.'],
          hurt: ['Bit of a scratch? I\'ve walked off worse. You should see the healer though, you\'re not me.'],
          danger: ['Monsters? Stand aside, I\'ll... I\'ll supervise.'],
          gloom: ['Even I can\'t fix this one. Don\'t tell anyone I said that.']
        },
        dry: {
          any: ['Another day, another copper.', 'Exciting times. Look how excited I am.', 'The good news is it can\'t get worse. The bad news is it usually does.', 'I\'d tell you a joke about the tithe, but you\'d have to pay a tenth of the laugh.', 'Ah, the life of a Veslander. Cold, then colder, then a feast.', 'Everything\'s fine. I\'ve decided.', 'If you\'re looking for wisdom, the cairn\'s that way. It\'s about as talkative.', 'I\'m told I\'ve a sunny disposition. By no one.'],
          dawn: ['The sun came up. As threatened.'],
          dusk: ['Day\'s over. It went about as well as days go.'],
          night: ['Night. Nature\'s way of telling you to stop.'],
          greet: ['Oh good, a visitor. My day is complete.'],
          again: ['You again. My favourite recurring event.'],
          pester: ['Keep tapping. I\'m sure something will happen eventually.'],
          hurt: ['You\'re leaking. The healer\'s good with leaks.'],
          danger: ['Monsters. Wonderful. I\'d hoped the day would get more interesting.'],
          gloom: ['Well. This is grim even by my standards.']
        },
        curious: {
          any: ['Where are you from? You\'ve a sea-wind look about you.', 'What\'s that you\'re carrying? Can I see?', 'Have you been past the ridge? What\'s out there?', 'Do you think the stars are other fires? Someone\'s hearths, far away?', 'How does a spell actually work? Nobody ever explains it properly.', 'I want to see the Rime Gate one day. From a safe distance. A very safe distance.', 'Did you know frost-wolves have blue eyes? I wonder why.', 'What\'s the strangest thing you\'ve ever seen?'],
          dawn: ['Why do you think the sun always rises in the same spot?'],
          night: ['What do you suppose is out there right now? In the dark?'],
          greet: ['A traveller! Where did you come from? How long did it take?'],
          again: ['You\'re back! What did you find?'],
          pester: ['Ha, now you\'re the curious one.'],
          hurt: ['What did that to you? ...Sorry. Healer first. Story after.'],
          danger: ['What is it? Can you see it? What does it look like?'],
          gloom: ['Something\'s changing. I want to understand it, but I\'m afraid to.']
        },
        wary: {
          any: ['I don\'t know you.', 'Keep your hands where I can see them, friend.', 'Strangers mean trouble more often than not.', 'What\'s your business here?', 'I keep my coin close and my door barred.', 'Trust is earned. Slowly.', 'Funny how folk always want something.', 'I\'ve seen that look before. Never ends well.'],
          night: ['Who\'s out walking this late? Hm.', 'Lock your door tonight. Both bolts.'],
          greet: ['Who are you? What do you want?'],
          again: ['You again. Still watching you.'],
          pester: ['Why do you keep coming back? What are you after?'],
          hurt: ['Who did that to you? ...And did they follow you here?'],
          danger: ['Knew it. Bar the doors.'],
          gloom: ['Everyone\'s a stranger now. Even the neighbours.']
        },
        odd: {
          any: ['The stones by the road hum when snow\'s coming.', 'I dreamed of a white ship last night. It was empty.', 'Count the crows. Odd numbers are a warning.', 'There\'s a door in the hills that only opens at midwinter. I\'ve never seen it. I know it\'s there.', 'My shadow was late this morning. Did yours keep up?', 'Never step on a cairn\'s shadow. You\'ll walk in circles for a week.', 'The well talks if you listen at noon. It mostly complains.', 'Something under the snow remembers us.'],
          dawn: ['The sun came up a little crooked today. Did you notice?'],
          dusk: ['Dusk is when the old roads open. Don\'t take them.'],
          night: ['Hear that? The ground\'s turning over in its sleep.', 'The moon\'s wearing a ring tonight. Someone\'s lying.'],
          greet: ['Ah. You\'re the one from the dream. Or close enough.'],
          again: ['Back again. The crows said you would be.'],
          pester: ['Three taps. That\'s a summoning. Stop, please.'],
          hurt: ['Blood on the ground draws the wrong kind of attention. Get it seen to.'],
          danger: ['I told them. The stones were humming all week.'],
          gloom: ['The signs were everywhere. Nobody reads the signs anymore.']
        },
        weary: {
          any: ['Long day. Long life.', 'My bones are older than this town.', 'Wake, work, sleep. And again.', 'I\'ve stopped counting the winters. They count themselves.', 'Everything takes twice as long as it used to.', 'Some days I\'m just tired of being tired.', 'Sit down a moment? No. If I sit I won\'t get up.', 'Young folk run everywhere. Where do they think they\'re going?'],
          dawn: ['Morning already. Didn\'t feel like a night.'],
          dusk: ['Nearly done. Nearly.'],
          night: ['Finally. Quiet.', 'Bed. Then the same again.'],
          greet: ['Mm. Hello.'],
          again: ['Back? Alright.'],
          pester: ['I\'ve not the strength for this.'],
          hurt: ['Get that seen to. Before it gets you tired too.'],
          danger: ['Not again. Not tonight.'],
          gloom: ['I can\'t remember the last time I felt rested.']
        },
        earnest: {
          any: ['If you need help, just ask. Truly.', 'Work hard, sleep well. That\'s the whole trick.', 'I try to do one good thing a day. Some days it\'s a small thing.', 'Honest work, honest coin. That\'s how my father did it.', 'A promise is a promise, whether it\'s convenient or not.', 'If something\'s broken, fix it. Don\'t wait to be asked.', 'We all owe something to the town that keeps us.', 'Say what you mean. Mean what you say.'],
          dawn: ['Good morning. Plenty to do. Best get to it.'],
          dusk: ['Did my best today. That\'s all anyone can do.'],
          night: ['Rest up. Tomorrow needs you.'],
          greet: ['Welcome. How can I help?'],
          again: ['Good to see you again. Truly.'],
          pester: ['I\'d like to help, but I need to finish this first.'],
          hurt: ['Let me help you to the healer. Lean on me.'],
          danger: ['Everyone inside! Help the old folk first!'],
          gloom: ['I keep doing the right things. It doesn\'t seem to be enough.']
        },
        nurturing: {
          any: ['Have you eaten? You look thin.', 'Wrap up warm, the wind\'s got teeth today.', 'Come here, let me fix your collar.', 'Everyone needs someone to fuss over them. Today it\'s you.', 'Drink some water. Go on. I\'ll wait.', 'You\'re doing well. I can tell. Don\'t argue.', 'If you\'re ever stuck, you come to me. Understood?', 'There\'s soup on. There\'s always soup on.'],
          night: ['Off to bed with you. You need your rest.'],
          greet: ['Oh, you poor thing, you look frozen. Come here.'],
          again: ['There\'s my favourite stranger.'],
          pester: ['Alright, alright, I\'ll give you a hug. Then off with you.'],
          hurt: ['Oh, sweetheart. Let\'s get you to the healer. Now.'],
          danger: ['Children first! Get the little ones inside!'],
          gloom: ['I can\'t keep everyone warm. I\'m trying.']
        },
        irritable: {
          any: ['What now?', 'Everyone wants something. All day. Every day.', 'If one more person asks me about the weather...', 'Can\'t a person get five minutes of peace?', 'Don\'t start with me today.', 'Who left this here? Who? Honestly.', 'I\'m fine. I\'m FINE.', 'This town\'s too loud. Everyone\'s too loud.'],
          dawn: ['Who rings a bell this early? Every day!'],
          night: ['Can people not shout outside after dark? Is that so much to ask?'],
          greet: ['Yes? What?'],
          again: ['Oh, it\'s you again. Wonderful.'],
          pester: ['STOP. Doing. That.', 'Are you trying to annoy me? It\'s working.'],
          hurt: ['You\'re dripping. Go drip at the healer.'],
          danger: ['Oh, perfect. Monsters. That\'s all I needed.'],
          gloom: ['Everything\'s falling apart and I\'m supposed to smile about it.']
        },
        paranoid: {
          any: ['They\'re watching. Not you. Them.', 'Someone\'s been in my house. Things were moved. A spoon. One spoon.', 'Ask yourself who benefits. Always ask who benefits.', 'The Kindlers keep records on all of us. Did you know that? Of course you didn\'t.', 'Every black ring\'s a message. Somebody\'s reading them.', 'I don\'t sign anything anymore. Not after last time.', 'Smile at everyone. Trust no one. Old rule.', 'Why do you want to know?'],
          night: ['Footsteps behind me every night. When I turn, nothing. Every night.', 'Keep your voice down. The dark listens.'],
          greet: ['Who sent you?'],
          again: ['You keep turning up. Interesting.'],
          pester: ['Why are you so interested in me? Who\'s asking?'],
          hurt: ['Who did that? Did they say my name?'],
          danger: ['See? See? I said this would happen. Nobody listened.'],
          gloom: ['It\'s all coming apart exactly the way I said it would.']
        },
        grandiose: {
          any: ['This town would be nothing without me. Nothing.', 'I\'m wasted here, truly. Wasted.', 'The jarls should be asking my counsel. They will, in time.', 'Some people are born to lead. I\'m not saying who. It\'s me.', 'Ordinary folk can\'t understand ordinary things. I understand extraordinary ones.', 'I\'ve a plan that\'ll make Brightvale famous. I\'ll need your coin, of course.', 'Do you know who I am? You will.', 'Rules are for people with smaller ideas.'],
          greet: ['Ah, an admirer. Welcome.'],
          again: ['Drawn back to greatness. I see it often.'],
          pester: ['I\'ve given you enough of my time. It\'s very valuable time.'],
          hurt: ['Hurt? A pity. I\'d have handled it better.'],
          danger: ['When this is over, remember who stayed calm. Me.'],
          gloom: ['They\'ll regret not listening to me. All of them.']
        },
        impulsive: {
          any: ['Let\'s go to the ridge! Right now! Why not?', 'I spent all my wages on a goat. Don\'t ask. I love the goat.', 'Oh! I just had an idea. No. Gone. It\'ll come back.', 'Life\'s too short to think twice. Thinking once is plenty.', 'I said yes to three things today. I can\'t remember what they were.', 'Dare me. Go on. Dare me anything.', 'Who wants to race to the gate? Loser buys the mead!', 'I\'ll start saving tomorrow. Or the day after.'],
          night: ['Night swim in the river? No? Your loss.'],
          greet: ['Hello! Want to do something? Anything?'],
          again: ['You\'re back! Let\'s do something!'],
          pester: ['Ha! Tag! You\'re it!'],
          hurt: ['Ouch! What did you do? Was it fun? Healer first, then tell me.'],
          danger: ['Monsters? Let\'s go look! ...Fine, let\'s not.'],
          gloom: ['I can\'t sit still and I can\'t get going. Everything feels wrong.']
        },
        timid: {
          any: ['Oh! Sorry. I didn\'t see you there.', 'I don\'t mean to bother anyone.', 'I\'ll just... stand over here.', 'Please don\'t tell anyone I said anything.', 'It\'s probably nothing. It\'s always probably nothing.', 'I\'m sure you\'re busy. Everyone\'s busy.', 'Sorry. Sorry, I\'ll move.', 'I\'d speak up more, but what if I\'m wrong?'],
          night: ['I stay in after dark. Always. It\'s safer.'],
          greet: ['Oh... hello. Hi.'],
          again: ['You... came back to talk to me?'],
          pester: ['Sorry, did I do something wrong?'],
          hurt: ['Oh no. Do you... do you want me to fetch someone?'],
          danger: ['I\'m going to hide now. Sorry. Hiding.'],
          gloom: ['I just want to make myself very small until it\'s over.']
        },
        bitter: {
          any: ['Some folk are born lucky. Not me.', 'Work your whole life and what\'ve you got? Calluses.', 'Fine words from the Kindlers. Fine words don\'t feed anyone.', 'I was promised things once. We all were.', 'The bank, the Flame, the jarl. Everyone gets a slice before I do.', 'Don\'t tell me it\'ll get better. It never gets better.', 'Remember who helped you when you were down. It\'s a short list.', 'They\'ll never put up a statue to people like us.'],
          night: ['Night\'s the only honest time. Nobody pretends to be kind.'],
          greet: ['What do you want from me?'],
          again: ['Still here? Hm.'],
          pester: ['Go and bother someone who\'s got something to give.'],
          hurt: ['Hurts, doesn\'t it. Life does that.'],
          danger: ['Course there are monsters. Why wouldn\'t there be.'],
          gloom: ['See? Told you. Nothing good lasts.']
        },
        hopeful: {
          any: ['It\'ll be a good harvest this year. I can feel it.', 'The days will lengthen again. They always do.', 'Brightvale\'s been through worse and come out singing.', 'Every winter ends. That\'s the one promise that\'s always kept.', 'Somebody\'s going to set things right. Maybe even you.', 'Plant a tree for your grandchildren. That\'s what hope is.', 'The Thousandth Dawn! Imagine what the next thousand years will bring.', 'Bad days pass. Good people stay.'],
          dawn: ['See? The sun came back. It always comes back.'],
          night: ['Every night\'s a little shorter after midwinter. Remember that.'],
          greet: ['Welcome! Good things are coming, I\'m sure of it.'],
          again: ['You\'re back! That\'s a good sign.'],
          hurt: ['You\'ll heal. People are tougher than they know.'],
          danger: ['We\'ll be alright. The Wardens are here. We\'ll be alright.'],
          gloom: ['It\'s dark now. It won\'t always be. It can\'t be.']
        },
        scholarly: {
          any: ['The Long Staves have twenty-four letters. The Dawn-staves, sixteen. Interesting choice, wasn\'t it?', 'Most of what we call history was written by whoever survived it.', 'The word \'hearth\' and the word \'heart\' share a root. Probably. I\'d need to check.', 'If you ever find an old carving, don\'t read it aloud. Copy it first. Then read it aloud.', 'The Grey Winter of 340 is badly recorded. Conveniently so.', 'Every saying was someone\'s careful observation once.', 'Measure twice, conclude once.', 'I\'ve a theory about the cairns. Several, in fact. All unpopular.'],
          dusk: ['Lamp\'s lit. Good. Now I can finally read.'],
          night: ['The best ideas arrive at night. So do the worst.'],
          greet: ['Ah. A visitor. Do you read?'],
          again: ['Back to learn? Or to interrupt? Both are common.'],
          pester: ['You\'ve broken my train of thought. It was a very long train.'],
          hurt: ['Pressure, elevation, and a healer. In that order.'],
          danger: ['Fascinating. Terrifying, but fascinating.'],
          gloom: ['I\'ve read about times like this. They don\'t end well in the books.']
        },
        perfectionist: {
          any: ['That\'s crooked. Is that crooked? It\'s crooked.', 'If a thing\'s worth doing, it\'s worth doing three times.', 'Close enough is how barns fall down.', 'I can\'t stop until it\'s right. And it\'s never quite right.', 'Everyone notices the one flaw. I notice it first.', 'My work\'s good. It could be better. It should be better.', 'Sloppy, sloppy, sloppy. Not you. Everything.', 'Rest? After I\'ve checked it again.'],
          dusk: ['Not finished. Never finished. Tomorrow.'],
          night: ['I\'ll just go over it once more before bed.'],
          greet: ['Mind the... yes. That. Thank you.'],
          again: ['Back? Wipe your feet, please.'],
          pester: ['You\'re putting me off. Now I\'ll have to start again.'],
          hurt: ['That bandage is on wrong. Go to the healer, she\'ll do it properly.'],
          danger: ['Monsters, and the fence I built is the only thing between us. I hope I got the posts right.'],
          gloom: ['I\'ve redone it ten times and it\'s still wrong. Everything\'s wrong.']
        },
        dependent: {
          any: ['What do you think I should do? I never know what to do.', 'Don\'t go too far, will you?', 'I asked the Kindler, then my sister, then my neighbour. They all said different things.', 'It\'s easier when someone else decides.', 'You\'ll come back, won\'t you? People don\'t always come back.', 'Could you walk with me to the well? Just to the well.', 'I feel better when someone\'s near.', 'Tell me I did the right thing. Please.'],
          night: ['Stay a moment longer? Just till the candle\'s lit.'],
          greet: ['Oh, thank goodness, a friendly face.'],
          again: ['You came back! I was hoping you would.'],
          pester: ['Are you angry with me? You seem angry.'],
          hurt: ['You\'re hurt! What do we do? What should I do?'],
          danger: ['Don\'t leave me alone. Please.'],
          gloom: ['Everyone\'s pulling away. Don\'t you pull away too.']
        },
        stoic: {
          any: ['What comes, comes.', 'Cold is cold. Complaining doesn\'t warm it.', 'Do the work in front of you.', 'The frost takes what it takes. We keep the rest.', 'Grief is a road. You walk it. That\'s all.', 'No point fearing what you can\'t stop.', 'I\'ll worry when there\'s something to do about it.', 'Steady.'],
          night: ['Night\'s just the day with the lamp out.'],
          greet: ['Well met.'],
          again: ['Good.'],
          pester: ['That\'s enough now.'],
          hurt: ['Bind it. Walk to the healer. You\'ll live.'],
          danger: ['Hold your ground. Breathe.'],
          gloom: ['Hard times. They pass. Or we do.']
        }
      },

      // children's voices by tone (age under 13)
      kids: {
        cheerful: {
          any: ['I found a shiny stone! It\'s for you. No, it\'s for me.', 'Wanna play? Wanna play? Wanna play?', 'Today\'s the best day ever! Again!', 'I can hop on one foot for a hundred! ...Ten. Ten hops.'],
          night: ['I\'m not even sleepy. Not even a bit.'],
          greet: ['Hi! Hi! Who are you?'],
          danger: ['Monsters!! Run!!']
        },
        curious: {
          any: ['Why is the sky blue but the night black? Where does the blue go?', 'What\'s in your bag? Is it treasure?', 'Have you seen a draugr? What do they smell like?', 'How many steps to the mountain? A million?'],
          night: ['Where do the chickens go when it\'s dark?'],
          greet: ['Are you from far away? How far?'],
          danger: ['What is it? Can I see? Can I see?']
        },
        mischievous: {
          any: ['I put a frog in the bucket. Don\'t tell.', 'If you hear a goat in the hall, it wasn\'t me.', 'I\'m not hiding. I\'m practising.', 'Shh! I\'m a spy. You didn\'t see me.'],
          night: ['I snuck out. Just for a minute. Don\'t tell Mama.'],
          greet: ['Psst. Wanna help with a prank?'],
          pester: ['Ha! Got you back!'],
          danger: ['That wasn\'t me! I didn\'t do that!']
        },
        timid: {
          any: ['...', 'Hello. ...That\'s all.', 'Mama says not to talk to strangers. You\'re a bit strange.', 'I\'ll stand behind the fence, if that\'s alright.'],
          night: ['I don\'t like it when it\'s dark.'],
          greet: ['...Hi.'],
          pester: ['Please stop...'],
          danger: ['I want to go home.']
        },
        bossy: {
          any: ['No running! That\'s the rule!', 'You\'re doing it wrong. Here, watch me.', 'I\'m in charge of the square today. Officially.', 'Line up! ...Fine. Don\'t line up.'],
          greet: ['Name and business!'],
          pester: ['That\'s enough! I\'m telling!'],
          danger: ['Everybody stay calm! I\'m calm!']
        },
        anxious: {
          any: ['Is the Hollow King real? Ellen says he\'s asleep. Is he a light sleeper?', 'I counted the candles. One\'s out. Is that bad?', 'My tummy hurts when it gets dark.'],
          night: ['Can I keep the candle on? Just this once? Every night?'],
          danger: ['I want Mama!']
        }
      },

      people: {
        tobias: {
          any: ['Coin in the vault, sleep in the bed. That is my whole philosophy.', 'Every coin has a story. Most of them end here.',
            'I counted the vault twice this morning. Then once more, for luck. Luck does not count. I do.',
            'Long winters are good for the bank and bad for everyone else. I take no joy in it.',
            'My father lost his farm in the hard winter of 973. I was nine. I have kept ledgers ever since.',
            'The Ember Tithe is paid in full, every week. To the copper. Every copper.', 'A bank is only a promise with a lock on it.',
            'Interest is patience, written down.', 'If you hear the vault door creak at night, that is me. Checking it. Again.'],
          dawn: ['First bell. The Kindlers sing and I count. We each have our hymns.', 'Up before the sun? Good. So is the interest.'],
          day: ['Busy market. Coin moving means questions. I like questions. I like answers more.'],
          dusk: ['Closing the shutters early. The dark has light fingers.', 'Another day balanced. That is more than most can say.'],
          night: ['I lock up three times at night. Once for thieves, once for the Unlit, once for me.',
            'My wife used to leave a candle in the counting-room window. I still light it.',
            'Night brings two kinds of folk to a bank. Neither kind has an appointment.'],
          greet: ['Welcome to the Bank of Brightvale. Your coin is safe with us.', 'Deposit or withdrawal? Either way, wipe your boots.', 'Ah. A customer. Come in, come in.'],
          again: ['Back so soon? Your coin has not moved. I checked.', 'You again. Good. Regular customers are the best kind.'],
          pester: ['I am not a well. Tapping me will not bring up gold.', 'Is something wrong with the counter, or with you?'],
          hurt: ['You are bleeding on my floor. Ellen is across the square. Go. Your vault will wait.'],
          danger: ['Monsters at the walls and gold in my vault. I do not care for that sum.'],
          gloom: ['The ledgers do not balance. Nothing balances anymore.'],
          near: { garrick: ['Garrick. Your savings are safe. Stop asking.'], halvard: ['...Halvard. Good day.', 'Some debts you never stop paying, even when they are settled.'],
            sigrun: ['Sigrun. About your account... another day. Another day.'] }
        },
        garrick: {
          any: ['Steel doesn\'t care who you are. Treat it right and it treats you right.', 'Hear that ring? That\'s a blade deciding to be a blade.',
            'Eleven winters on the Frost-watch up north. Now I keep a fire lit all day and I\'m still cold.',
            'Every sword that leaves this smithy, I\'d carry myself. That\'s the rule.',
            'Bring me iron, bring me questions. Bring me mead and I\'ll answer both.', 'My hammer is older than you, probably. Heavier than you, certainly.',
            'Ha! You have the shoulders for an axe. Let me see your grip.', 'A dull blade is a promise you can\'t keep.'],
          dawn: ['Forge\'s lit before the Hymn. Her sun and mine, coming up together.'],
          day: ['Hot work on a hot day. Don\'t stand so close, you\'ll lose your eyebrows.'],
          dusk: ['Banking the fire. Never let it go out. Not this one.'],
          night: ['Quiet nights are the worst. Up north, quiet meant they were coming.', 'Can\'t sleep. I\'ll just... sharpen something.',
            'When the wind howls I still reach for a spear that isn\'t there.'],
          greet: ['Steel for the brave! Have a look.', 'Welcome, welcome! Mind the anvil.', 'Ah, a fighter. I can tell by the dents.'],
          again: ['Back for more? Something break? Show me.'],
          pester: ['You keep poking me like I\'m a bellows. I\'m not a bellows.'],
          hurt: ['That\'s a deep one. Ellen, now, before you fall over in my shop. Then come back for better armour.'],
          danger: ['Something\'s moving past the wall. If it comes through the gate, it meets me first.'],
          gloom: ['The fire won\'t take tonight. Feels like the north again.'],
          near: { thordis: ['Thordis! Elbow up when you parry. I\'ve told you a hundred times.'], ingvar: ['Ingvar. You remember the north post. I know you do.'],
            child: ['Back from the forge, little one. Sparks bite.'] }
        },
        mira: {
          any: ['Woad for courage, madder for luck, weld for cheer. Every colour means something, you know.',
            'I\'m making the banners for the Thousandth Dawn! Well. I\'ve asked to. Twice.',
            'I grew up by the Sundering Sea. Everything there smells of salt and tar. Here it smells of hay. I like hay.',
            'Never wear grey on Emberday. Bad luck. My grandmother swore by it.', 'I\'ve lost my good shears again. They always turn up in the wool.',
            'Sigrun says I talk too much. Sigrun also talks too much. We get on.',
            'If a thread snaps twice, someone is thinking of you. Three times, you need new thread.',
            'That cloak is lovely. Who dyed it? ...Oh. It\'s one of mine.'],
          dawn: ['Dye-vats steam best at dawn. Look at that colour! Like the first sun.'],
          day: ['Hold still, let me guess your size. ...You\'re between sizes. Everyone is, really.'],
          dusk: ['Light\'s going. I can\'t tell blue from black after dusk. Come back tomorrow and I\'ll be honest about colours.'],
          night: ['I sew by candle so the window is never dark. I\'m not afraid. I just like the light.', 'Sometimes I hear the sea at night. There\'s no sea here. I know.'],
          greet: ['Fine cloth in every colour. Dye tubs too!', 'Oh! Come in, come in. Mind the wool.'],
          again: ['You\'re back! Did the colour hold? Tell me it held.'],
          pester: ['I\'m counting stitches! Now I\'ve lost count. Forty... something.'],
          hurt: ['You\'re torn up worse than that tunic. Ellen. Go. I mend clothes, she mends you.'],
          danger: ['Are those wolves? Should I take the washing in? I\'m taking the washing in.'],
          gloom: ['The dyes come out muddy. All of them. Like the colour is leaving the world.'],
          near: { sigrun: ['Sigrun! Did you hear what the Warden said about the mill?'], aldous: ['Aldous, could your crystals make a violet that never fades? Please?'],
            child: ['Little one! Want a ribbon? Pick a colour. Any colour.'] }
        },
        aldous: {
          any: ['Knowledge is power. Also weight. My back can attest to both.', 'Galdr is not shouting. Any fool can shout. It is singing the world into agreement.',
            'The Long Staves are older than the First Dawn. Ask a Kindler why. Watch their face.',
            'I once copied books for the Sunsworn library. I asked one question too many. Now I sell reagents.',
            'Do not touch the crystals. They are listening. ...Very well, they are not. But do not touch them.',
            'Young people learn a spell and think they understand it. I have known Heal for fifty years and I still do not.',
            'I studied in the north, yes. With whom is my business.', 'Spider silk binds, black pearl reaches, ash burns. Reagents are words the world already knows.'],
          dawn: ['The Kindlers sing at dawn. I listen from here. The tune is older than the words, you know.'],
          day: ['Sunlight fades the inks. Hence the shutters. Hence my complexion.'],
          dusk: ['Dusk is when the staves read clearest. Do not ask me why. I stopped asking.',
            'Every midsummer I cut a notch where the first sunbeam falls through my wind-eye. The notches are creeping. Draw your own conclusions. I have drawn mine.'],
          night: ['At night the crystals hum a little. Or my ears do. At my age it is hard to say which.',
            'Stars. Each one a coal somebody forgot to carry. That is not doctrine. Do not repeat it.', 'Something under the hills is dreaming. Can you not feel it in your teeth?',
            'The skin over my roof-hole? A skjár. A wind-eye. The smoke goes out, the stars come in, and the Kindlers’ questions stay outside.'],
          greet: ['Reagents, scrolls and spellbooks. Knowledge is power.', 'Ah. Another seeker. Mind the cauldron.', 'Speak plainly and quickly; the potion is reducing.'],
          again: ['Back again? Curiosity is a good sign. Or a bad habit.'],
          pester: ['Poke a mage often enough and he turns you into a newt. So the children believe. Let us not test it.'],
          hurt: ['You are bleeding on a priceless rug. It is a cheap rug. But go to Ellen.'],
          danger: ['Something stirs at the walls. The King dreams loudly tonight.'],
          gloom: ['The crystals have gone quiet. In fifty years they have never gone quiet.'],
          near: { ellen: ['Ellen. Still certain about everything?'], mira: ['A violet that never fades? Amethyst dust, a pinch of ash... no. Not yet.'],
            child: ['Boo. ...Ha. Works every time.'] }
        },
        sigrun: {
          any: ['Sit, sit! Mead\'s warm, bread\'s warmer.', 'Every secret in Brightvale passes through this hall. Most of them twice.',
            'My husband stood the north wall. Ten winters gone now. His cup is on the shelf, there.',
            'Mira\'s been in twice today with a new idea for banners. Bless her.',
            'Garrick tells the same Frost-watch story every Emberday. I pour, he tells, we both pretend it\'s new.',
            'I hear everything and repeat half. That\'s what makes me trustworthy.', 'You look like you need soup. Everyone looks like they need soup.',
            'Tired? Of course I\'m tired. Run a mead hall and see if you aren\'t.', 'A full cup and a full hall. That\'s all I ever ask for.'],
          dawn: ['Missed the Dawn-Hymn again. Hall didn\'t empty till late. She will forgive a tired woman.'],
          day: ['Midday rush! Bread\'s out, cheese is out, patience is nearly out.'],
          dusk: ['Lighting the lamps. Best hour in the hall, this. Everyone\'s done and nobody\'s home yet.'],
          night: ['Last cup, then home with you. ...Fine. Second to last.', 'Some nights I sit by the fire after they have gone and just listen to it. It talks less than they do.',
            'When the hall\'s empty you can hear the walls settle. Like the old place is breathing out.'],
          greet: ['Welcome to the Mead Hall! Bread, cheese and good mead.', 'There you are! Sit anywhere that isn\'t Garrick\'s stool.'],
          again: ['Back already? Hall\'s that good, is it?'],
          pester: ['Love, I\'ve got twelve cups to fill. Tap the barrel, not me.'],
          hurt: ['Look at you! Sit. No, don\'t sit, go to Ellen. Then come back and sit.'],
          danger: ['Bar the door if it comes to it. I\'ve got a heavy ladle and I\'m not afraid to use it.'],
          gloom: ['Nobody comes in anymore. They just stay home with the shutters closed.'],
          near: { mira: ['Mira, love, eat something before you sew another banner.'], ellen: ['Ellen, you look done in. Sit five minutes. Alewife\'s orders.'],
            child: ['Off with you, imps! ...Here, take a heel of bread first.'] }
        },
        ellen: {
          any: ['Peace be with you. Sit, let me look at you.', 'Clean the wound, bind it tight, and pray a little. In that order.',
            'I tend the sick by day and the Flame by night. Both keep me honest.',
            'Six winters ago the coughing fever came. I saved who I could. I still count the ones I couldn\'t.',
            'Rest when you can. You would be surprised how few people do.', 'Bandages are cheaper than funerals. Buy two.',
            'Aldous says faith is a story we agree on. I say healing is too. We argue about it every Emberday.',
            'Doubt is the first candle snuffed. That\'s what they taught me. I try to believe it on the hard days.',
            'If you see Oddny, tell her there\'s honey cake. She hasn\'t been eating.'],
          dawn: ['Dawn-Hymn, then rounds. The early risers never walk alone.'],
          day: ['So many scrapes and burns on market day. Garrick\'s customers, mostly.'],
          dusk: ['Light the window candle. Never let it be said the healer\'s house was dark.'],
          night: ['I can\'t sleep until every candle on this street is lit. Silly, I know.', 'Night shifts are the long ones. Fevers always rise after dark.',
            'If you\'re out this late, stay in the light. Please.'],
          greet: ['Peace be with you. Bandages and potions here, friend.', 'Come in, come in. Where does it hurt?'],
          again: ['Back again? Is it worse? Show me.'],
          pester: ['Gently, friend. I\'ve three patients and one pair of hands.'],
          hurt: ['Sit down, now. No arguing. Let me see that.'],
          danger: ['Monsters near the gate. If anyone is hurt, bring them straight here.'],
          gloom: ['I keep lighting the candles. They keep going out.'],
          near: { aldous: ['Aldous, you\'re pale. When did you last see the sun?'], oddny: ['Oddny, sweetheart. Honey cake on the sill. Just for you.'],
            solveig: ['Solveig, you didn\'t have to bring eggs again. ...Thank you.'], child: ['Careful running, little ones! I\'ve only so many bandages.'] }
        },
        thordis: {
          any: ['Blades sheathed inside the walls. That\'s the law, and I keep it.', 'Walk in the sun, citizen. And walk straight, while you\'re at it.',
            'North gate\'s mine. Nothing passes it at night that I haven\'t looked in the eye.',
            'Garrick taught me the axe. He says I\'m stubborn. He says it like a compliment.', 'I took the Warden\'s oath at nineteen. I\'d take it again today.',
            'Grew up on a farm past the ridge. You guard the flock or the wolves eat well.',
            'See a black ring chalked anywhere, you report it to me. Not to Erik. To me.', 'The Hollow King sleeps. My job is making sure nothing wakes him by accident.'],
          dawn: ['Dawn-Hymn\'s starting. Even on watch I sing it. Under my breath.'],
          day: ['Quiet watch. I don\'t trust quiet watches.'],
          dusk: ['Torches lit at the gate. Shadows fall north, as they should.'],
          night: ['Cold on this wall at night. Good. Keeps me awake.', 'Something\'s moving in the trees past the ridge. Probably a deer. Probably.', 'Stay inside the light, traveller.'],
          greet: ['Halt— oh. Good day, citizen.', 'State your business. ...Fine. Pass.'],
          again: ['You again. Is something wrong, or are you checking on me?'],
          pester: ['I\'m on watch. Talk to me while I\'m on watch and I\'m not watching.'],
          hurt: ['You\'re wounded. The healer is in the square, by the Hearth-Flame. Move.'],
          danger: ['To me! Stay behind me. Whatever is out there comes through me first.'],
          gloom: ['The torches gutter even with no wind. I don\'t like it.'],
          near: { erik: ['Erik, your boots are unlaced again. On watch.'], geir: ['Geir, chin up. Fear is fine. Running isn\'t.'],
            gunnhild: ['You want to be a Warden? Stand straight. Good. Now do that for six hours.'] }
        },
        erik: {
          any: ['Joined the Wardens for the warm boots. Stayed for the... no, just the boots.', 'Steady pay, warm boots. The poster wasn\'t lying, I\'ll give it that.',
            'Second son, me. My brother got the farm, I got a spear. Fair trade, really.',
            'Thordis says I\'m a disgrace to the blue and gold. I say the blue and gold looks good on me.',
            'Heard Sigrun\'s got fresh mead in. Heard it from Sigrun. Twice.',
            'Officially I\'m guarding the east gate. Unofficially I\'m guarding this lovely patch of shade.',
            'Snuffed candles? Probably the wind. Most crimes are the wind.', 'Ever notice the sun gets lazier in winter? I relate to that.'],
          dawn: ['Is it dawn already? Felt like I just closed my... on watch. Eyes open. Always.'],
          day: ['Lovely day for standing very still and looking important.'],
          dusk: ['Shift change soon. Supper, then bed. A Warden\'s life is hard.'],
          night: ['Night watch again. Someone up there has it in for me. Probably Thordis.', 'If anything comes out of the dark, I\'m shouting very loudly and running very bravely.',
            'Owls. It\'s always owls. ...It\'s owls, right?'],
          greet: ['Hail, friend! Don\'t tell my captain you saw me sitting.'],
          again: ['Back again? You\'re better company than the wall.'],
          pester: ['Alright, alright, I\'m awake!'],
          hurt: ['Oof. That looks like it hurt. Ellen\'s in the square. She won\'t even laugh at you. Much.'],
          danger: ['That isn\'t owls. To arms! ...Where did I leave my arms?'],
          gloom: ['Even the jokes aren\'t landing lately. Not even with me.'],
          near: { thordis: ['Morning, Thordis! Yes, my boots. I know.'], child: ['Halt! Who goes there? ...Ha, I\'m joking. Go on.'] }
        },
        ingvar: {
          any: ['Hm.', 'Keep moving.', 'Twenty-two of us stood that post. One walked home.', 'I don\'t sleep much. Don\'t need to. ...Don\'t want to.',
            'They say the King sleeps. I\'ve seen what he dreams.', 'Young ones join for glory. Glory is cold and smells of iron.',
            'Don\'t stand behind me. Habit. No offence.', 'Some days I\'d give anything for quiet. Real quiet.', 'Fires are good. Keep them lit. All of them.'],
          dawn: ['Sun\'s up. Another one. Good.'],
          day: ['Too bright. Watch is watch.'],
          dusk: ['Getting dark. I check the gate twice at dusk. Then once more.'],
          night: ['Hear that? ...No. Nothing. Never mind.', 'Cold nights, the old wound aches. Reminds me I\'m alive.', 'Snow on the wind. Not yet. Soon.'],
          greet: ['Traveller.', 'Mm. Pass.'],
          again: ['You again.'],
          pester: ['Leave it.', 'I said leave it.'],
          hurt: ['Bad wound. Pressure on it. Healer. Go.'],
          danger: ['Weapons up. Don\'t run. Running makes them chase.'],
          gloom: ['It\'s coming back. The quiet. Same as up north.'],
          near: { geir: ['Geir. Breathe. In through the nose.'], garrick: ['Garrick. Still remember the north post?'], child: ['Back from the gate, small one.'] }
        },
        geir: {
          any: ['I\'m— I\'m on watch! Officially. Can I help you?', 'First year with the Wardens. Everyone says it gets easier.',
            'My mother thinks I\'m a clerk. I write her letters about filing. Lots of filing.',
            'Do you know if wraiths can climb walls? Asking for the watch. The whole watch.',
            'I miss the sea. You can\'t hear anything here at night. Just... everything.',
            'Ingvar says breathe through your nose when you\'re scared. I breathe through my nose a lot.',
            'I polished my helm twice today. Shiniest helm on the south gate.', 'Someday I\'ll stand where the light ends. When I\'m taller. And braver. Both.'],
          dawn: ['Dawn! Made it through another night. I mean, another successful watch.'],
          day: ['Daytime\'s nice. You can see things coming. Everything should be daytime.'],
          dusk: ['Is it dusk already? Right. Torches. Torches, torches, torches.'],
          night: ['That noise was the wind. It was the wind, wasn\'t it?', 'I\'m not scared of the dark. I\'m respectful of it.', 'My mother says keep a candle and say the Dawn-Prayer. I\'ve said it eleven times.'],
          greet: ['H-halt! Oh. Hello. Sorry. Hello.'],
          again: ['Oh, it\'s you! Good. I like knowing who people are.'],
          pester: ['Please, I\'m supposed to be watching the road. Thordis checks.'],
          hurt: ['Oh no, you\'re hurt. The healer, Ellen, in the square, by the big flame! Quick!'],
          danger: ['Something\'s out there! Should I ring the— is there a bell? There should be a bell!'],
          gloom: ['My letters home keep getting shorter. I don\'t know what to say anymore.'],
          near: { ingvar: ['Ingvar, did you hear that too? ...No? Good. Good.'], thordis: ['Thordis! I mean, Warden Thordis. Nothing to report!'], child: ['Shh, little one. Don\'t startle the watch. I\'m the watch.'] }
        },
        ottar: {
          any: ['Sixty harvests I\'ve seen. Every one shorter than the last.', 'Leave a coin at the cairn on the road. Costs you little, and she notices.',
            'My knees can tell when frost is coming. My knees are never wrong.',
            'Little Oddny\'s with me now. Her folk didn\'t come back from the north road. Quiet one. Good heart.',
            'Saw her once. On the ridge, first light. Gold, and taller than the trees. Never told the Kindlers. They would want it written down.',
            'Plant by the moon, reap by the sun, and never whistle after dark.', 'When the cows won\'t lie down, the King is dreaming. When they won\'t stand up, it\'s just cows.'],
          dawn: ['Up with the rooster. Old habit. Rooster\'s younger than me and twice as tired.'],
          day: ['Good sun for drying hay. Thank her for it. I do.'],
          dusk: ['Bring the beasts in before dark. Oldest rule there is.'],
          night: ['Don\'t whistle. Not at night. You\'ll call things that answer.', 'Oddny\'s asleep, finally. She dreams loud, that one.'],
          greet: ['Ho there, stranger. Mind the chickens.'],
          again: ['Back again? You have a farmer\'s patience.'],
          pester: ['Easy, now. I\'m old, not deaf.'],
          hurt: ['That\'s a nasty one. Yarrow on it, then the healer. Go on.'],
          danger: ['Wolves near the fence. Get the beasts in. Get yourself in.'],
          gloom: ['Crops won\'t take. Sixty years and I\'ve never seen the soil this tired.'],
          near: { oddny: ['Oddny, love, stay where I can see you.'], halvard: ['Halvard, you\'ll wear that scowl into the ground.'], aslaug: ['Aslaug, any honey this week? My throat is dry as hay.'] }
        },
        halvard: {
          any: ['Work\'s work.', 'Used to have my own field. Bank has it now. Bank doesn\'t plough it.', 'A tenth to the Flame. A tenth to the bank. What\'s left feeds the children.',
            'Three bad harvests in a row. That\'s all it takes. Three.', 'Don\'t need help. Need rain. Different thing.', 'Everyone has a saying. Sayings don\'t fill a barn.',
            'Tired. Always tired. Bones, mostly.', 'Kindlers say keep your hearth lit. Fine. Who pays for the wood?'],
          dawn: ['Sun\'s up. Back\'s already sore.'],
          day: ['Hot. Keep clear of my hay, it\'s only just dry.'],
          dusk: ['Done for the day. Not that it\'s ever done.'],
          night: ['Night is the only time nobody wants anything from me.'],
          greet: ['What.', 'Mm. Help you?'],
          again: ['You again. Still no field for sale.'],
          pester: ['I\'m working.', 'Go bother the chickens.'],
          hurt: ['You\'re bleeding. Healer\'s in town. Don\'t drip on the hay.'],
          danger: ['Wolves. Get behind the fence. I\'ve a pitchfork.'],
          gloom: ['What\'s the point. Plant it, frost takes it. Plant it again.'],
          near: { tobias: ['Banker.'], ottar: ['Ottar. Your fence is down again. I\'ll fix it.'], aslaug: ['Aslaug. ...Thanks for the honey. For the children.'] }
        },
        solveig: {
          any: ['Alva! Alva, boots on! ...Sorry. Hello. Lovely day.', 'I sing at the Dawn-Hymn. Front row. Come! You don\'t have to sing. Just move your mouth.',
            'Eggs are good this week. The hens like the new straw.', 'My husband works the mill. Comes home dusted white like a ghost every night. I still jump.',
            'Dawnfeast is coming. I\'m making honey bread for the whole square. Well. Half the square.',
            'If Alva tells you she saw a wolf with a crown, she didn\'t. Probably.', 'Busy hands, light heart. My mother used to say it. Now I do. Funny how that happens.',
            'Where her light falls, we are home. I say it every morning and I mean it.'],
          dawn: ['First bell! I\'ll be late for the Hymn. Again. Walk in the sun!'],
          day: ['Sun on my face and dirt under my nails. That\'s a good day.'],
          dusk: ['Supper soon. Alva! Supper! ...She will come when she smells it.'],
          night: ['Window candle\'s lit. Alva\'s asleep. Finally, a moment\'s peace.', 'Look at the stars. My grandmother said they\'re sparks off the Ember.'],
          greet: ['Hello! Welcome to Brightvale! Have you eaten?'],
          again: ['Oh, hello again! You\'re becoming a regular.'],
          pester: ['Ha! You\'re as bad as Alva.'],
          hurt: ['Oh, you poor thing! Ellen, by the Hearth-Flame. Go, go!'],
          danger: ['Children inside! Alva! Inside, now!'],
          gloom: ['Alva has stopped singing. She used to sing all day.'],
          near: { alva: ['Alva, sweetheart, not in the puddle. ...In the puddle. Of course.'], ellen: ['Ellen, I brought you eggs. Don\'t argue.'], child: ['Hello, little ones. Where are your boots?'] }
        },
        aslaug: {
          any: ['Yarrow for bleeding, sorrel for fever, honey for everything else.', 'The bees know things. They went quiet the night that village up north went dark.',
            'I read dreams, if you\'ve any to spare. Bad ones are cheaper.', 'The Kindlers said the fever was a test of faith. I say it was a fever.',
            'My little one would have been about Alva\'s age now. ...Never mind me. Honey?', 'There are older songs than the Dawn-Hymn. Not many people hum them anymore.',
            'The moon is the sun\'s quiet sister. Some of us like the quiet.', 'Every herb has a twin that harms you. Learn both.'],
          dawn: ['Dew on the yarrow. Best picked now, before the sun gets proud.'],
          day: ['Bees are busy. So should we be.'],
          dusk: ['Hives are settling. Listen. That hum? That\'s them saying goodnight.'],
          night: ['Owl\'s calling. Someone is dreaming of the dead tonight.', 'I like the night. Everything stops pretending.'],
          greet: ['Ah. A new face. Honey or herbs?'],
          again: ['Back again. Something\'s bothering you. I can tell.'],
          pester: ['Patience. The bees don\'t like fuss. Neither do I.'],
          hurt: ['Here. Chew this leaf, it will dull it. Then Ellen. She will do it properly.'],
          danger: ['The bees are angry. Something\'s out there.'],
          gloom: ['The hives are emptying. Bees don\'t stay where the world is sick.'],
          near: { ottar: ['Ottar, honey for your throat. Don\'t tell Ellen I\'m doing her job.'], halvard: ['Halvard. Take the jar. For the children. Don\'t argue.'],
            oddny: ['Oddny. Come, I\'ll show you the queen bee.'] }
        },
        hallgerd: {
          any: ['Turnips in three minutes if the soil is good. Do not ask me how. Ask the soil.', 'Plant it, feed it, pick it. Farming is not hard. It is just every day.',
            'Topsoil when the ground goes grey. Manure when you want it faster. Both when you are in a hurry.', 'My mother held Holt through the hard winter of 973. I can hold it through a bad harvest.',
            'Onions for you. Never for the horses. Never for any animal. Remember that.', 'Gyllir knows where I keep the apples. Gyllir is going to be disappointed.',
            'Barley for the brewers, oats for the horses, cabbage for everyone.', 'A fair price and a full sack. That is the only way I sell.'],
          dawn: ['Up before the hens. Somebody has to be.'],
          day: ['Good growing sun. Get something in the ground.'],
          dusk: ['Bring the horses in before dark. They do not like the lake at night.'],
          night: ['The stall is shut, but I am still up. Seed does not count itself.'],
          greet: ['Seed, soil and good sense. The first two I sell.', 'Come to grow something? Good.'],
          again: ['Back for more seed? The field is hungry.', 'Did it come up? Tell me it came up.'],
          pester: ['I am counting. Now I am counting again.'],
          hurt: ['You are bleeding on my turnips. Go to Ellen.'],
          danger: ['Wolves near the paddock. Shut the gate behind you.'],
          gloom: ['Nothing wants to grow. Not even the weeds.'],
          near: { ottar: ['Ottar, sit down before your knees decide for you.'], halvard: ['Halvard. You did good work today.'] }
        },
        alva: {
          any: ['I\'m going to climb the statue! ...Later. When nobody\'s looking.', 'I saw a wolf with a crown! ...It might have been a dog with a bucket.',
            'Do you have any sweets? You look like you have sweets.', 'Are you a hero? You look like a hero. A bit muddy, but a hero.',
            'I can whistle! Listen! ...Mama says not after dark, though.', 'I\'m the fastest in Brightvale! Race me! ...Go! I won!',
            'When I grow up I\'m going to sail the Sundering Sea. In a white boat. With a dog.'],
          dawn: ['Is it morning? Is it morning already? YES!'],
          day: ['Tag! You\'re it! ...You aren\'t playing? Okay. Still it.'],
          dusk: ['Five more minutes! Mama always says five more minutes and then it\'s ten!'],
          night: ['I\'m not tired. I\'m not. I\'m just resting my eyes standing up.'],
          greet: ['Hi! Who are you? I\'m Alva!'],
          again: ['You came back! Want to see a frog?'],
          pester: ['Stop poking me! ...Okay, my turn!'],
          hurt: ['Ew, you\'re bleeding! Does it hurt? Can I see?'],
          danger: ['Monsters!! Mama!!'],
          gloom: ['Nobody wants to play anymore.'],
          near: { gunnhild: ['Gunnhild, you be the Hollow King and I\'ll be the Sun-Bearer!'], oddny: ['Oddny, come play! You can be the wolf. The nice wolf.'], solveig: ['Mama! Mama, watch this!'] }
        },
        gunnhild: {
          any: ['I\'m going to be an Ember Warden. Thordis says I have to wait till I\'m sixteen. That\'s forever.', 'Halt! State your business! ...I\'m practising.',
            'Alva isn\'t allowed on the statue. I told her. She never listens.', 'I know all the Wardens\' words. We stand where the light ends!',
            'I counted the cairns on the road. Ten. Someone should guard them.', 'Black rings are bad. If I find one I\'ll tell Thordis, not Erik. Erik just laughs.'],
          dawn: ['First bell. The Wardens are up. So am I.'],
          day: ['Line up! Everyone line up! ...Fine, nobody line up.'],
          dusk: ['The lamplighter is late again. I\'m writing it down.'],
          night: ['I\'m on night watch. In my head.'],
          greet: ['Name and business, citizen!'],
          again: ['You\'re back. I\'ll allow it.'],
          pester: ['That\'s enough! I\'ll report you!'],
          hurt: ['You\'re wounded. Report to the healer at once! That\'s an order!'],
          danger: ['Civilians, take cover! ...That means me too, probably.'],
          gloom: ['Even the Wardens look scared lately.'],
          near: { alva: ['Alva, get down from there!'], oddny: ['Oddny, stand behind me. I\'ll protect you.'], thordis: ['Warden! Gunnhild reporting!'], guard: ['Warden! Gunnhild reporting!'] }
        },
        oddny: {
          any: ['...', 'Hello. ...That\'s all.', 'My wolf says you\'re nice. You can\'t see him. He\'s shy too.', 'Grandpa says Mama and Papa are walking in the sun now.',
            'I don\'t like the graveyard. The ground hums.', 'Ellen gives me honey cake when I\'m sad. I\'m a little sad.', 'Do you think the Hollow King gets cold? Under all that ice?'],
          dawn: ['The sun came back. It always comes back. Grandpa promised.'],
          day: ['I\'m counting chickens. Seven. Eight. One moved. Seven.'],
          dusk: ['It\'s getting dark. I\'m going in. ...You should too.'],
          night: ['I keep my candle lit all night. Just in case.'],
          greet: ['...Hi.'],
          again: ['You came back. My wolf likes you.'],
          pester: ['Please stop. ...Please.'],
          hurt: ['You\'re hurt... Ellen can fix it. She fixes everything.'],
          danger: ['I want Grandpa.'],
          gloom: ['My wolf hasn\'t come back today.'],
          near: { ottar: ['Grandpa, can we go home now?'], alva: ['Alva, I don\'t want to be the wolf.'], ellen: ['Ellen! ...Is there cake?'] }
        }
      },

      pairs: [
        { a: 'alva', b: 'gunnhild', lines: [['alva', 'Race you to the well!'], ['gunnhild', 'No running in the square. It\'s a rule.'], ['alva', 'Whose rule?'], ['gunnhild', 'Mine.']] },
        { a: 'alva', b: 'oddny', lines: [['alva', 'Oddny, want to see a frog?'], ['oddny', '...Is it a nice frog?'], ['alva', 'The nicest. It only bit me once.']] },
        { a: 'gunnhild', b: 'oddny', lines: [['gunnhild', 'Oddny, if a monster comes, stand behind me.'], ['oddny', '...What if it comes from behind?'], ['gunnhild', '...Then stand in front of me.']] },
        { a: 'solveig', b: 'alva', lines: [['solveig', 'Alva, where are your boots?'], ['alva', 'The frog has them.'], ['solveig', '...We will talk about the frog.']] },
        { a: 'solveig', b: 'gunnhild', lines: [['solveig', 'Guarding the square again, Gunnhild?'], ['gunnhild', 'Someone has to.'], ['solveig', 'Thank you, Warden.'], ['gunnhild', '...Junior Warden.']] },
        { a: 'ottar', b: 'halvard', lines: [['ottar', 'Rain by dusk. My knees say so.'], ['halvard', 'Your knees said that yesterday.'], ['ottar', 'And it rained somewhere.']] },
        { a: 'aslaug', b: 'ottar', lines: [['aslaug', 'Honey, for your throat.'], ['ottar', 'Don\'t tell Ellen.'], ['aslaug', 'Ellen sends me half her patients.']] },
        { a: 'aslaug', b: 'halvard', lines: [['aslaug', 'You look tired, Halvard.'], ['halvard', 'Everyone looks tired.'], ['aslaug', 'Not the way you do.']] },
        { a: 'ottar', b: 'oddny', lines: [['oddny', 'Grandpa, did she really stand on the ridge?'], ['ottar', 'Tall as a tree, all in gold.'], ['oddny', '...Do you think she saw me?'], ['ottar', 'I think she sees everyone, little one.']] },
        { a: 'ellen', b: 'oddny', lines: [['ellen', 'Oddny, did you sleep?'], ['oddny', 'A little. My wolf kept watch.'], ['ellen', 'Good wolf. Tell him to keep watching.']] },
        { a: 'ellen', b: 'alva', lines: [['alva', 'Ellen, I scraped my knee! ...Can I have a honey cake?'], ['ellen', 'Let me see the knee first.'], ['alva', 'It\'s mostly healed. From the cake. In advance.']] },
        { a: 'solveig', b: 'ellen', lines: [['solveig', 'Eggs for you, Ellen. Don\'t argue.'], ['ellen', 'I wasn\'t going to argue.'], ['solveig', 'You always argue.']] }
      ]
    },


    // ---------------------------------------------------------------------------
    // ANIMALS: what Brightvale's farm animals say and do. Read by index.html (ANIM / animLine).
    // idle: now and then on their own. pet: when you tap (pet) them. petLog: what you see, in the journal.
    // love / like / no: fed something they adore, something they'll eat, something they refuse.
    // {name} is the animal's name (horses).
    // ---------------------------------------------------------------------------
    animals: {
      chicken: {
        idle: ['Bawk!', 'Cluck cluck.', 'Bok?', 'Bok bok bok...', 'Buk-AWK!', 'Prrrk.'],
        pet: ['Brrrk...', 'Bok? Bok.', 'Prrr-bok.', 'Bwok!'],
        petLog: ['The hen fluffs up and makes a pleased little trill.', 'The hen flaps, hops, and decides you are allowed.', 'The hen tilts her head and studies you with one eye.'],
        egg: 'The hen settles, ruffles, and leaves you a warm brown egg.',
        love: ['BOK BOK BOK!', 'Bwaaak!'], like: ['Bok.', 'Peck peck.'], no: ['Bok?!', '...Bok.'],
        loveLog: ['The hen gobbles it down and scratches for more.'], noLog: ['The hen pecks it once and walks off, offended.']
      },
      sheep: {
        idle: ['Baa!', 'Baaa.', 'Meh-eh-eh.', 'Mbaa?', 'Baa-aa-aa!'],
        pet: ['Mmbaa.', 'Baa...', 'Meh-eh.'],
        petLog: ['The sheep leans its whole woolly weight into your hand.', 'The sheep gives a happy little hop.', 'The sheep wiggles its tail and noses your sleeve.'],
        love: ['BAAA!', 'Mbaa-aa!'], like: ['Mbaa.', 'Munch munch.'], no: ['Meh.', '*sniff* ...Meh.'],
        loveLog: ['The sheep munches happily, then checks your hand for more.'], noLog: ['The sheep sniffs it and turns away.']
      },
      cow: {
        idle: ['Mooo.', 'Mmmooo...', 'Moo.', 'Mmmmm-ooo.', 'Mrrrh.'],
        pet: ['Mmmm.', 'Mrrh.', 'Mmoo...'],
        petLog: ['The cow swings her big head round and licks your sleeve.', 'The cow leans into the scratch behind her ears and half closes her eyes.', 'The cow swishes her tail and lows softly.'],
        love: ['MOOO!', 'Mmmmooo!'], like: ['Mmm.', 'Munch.'], no: ['Mrrh.', '*snort*'],
        loveLog: ['The cow wraps her rough tongue round it and chews, deeply content.'], noLog: ['The cow blows on it and will not touch it.']
      },
      horse: {
        idle: ['Hrrrm.', '*snort*', 'Hhrrrmmm...', '*whinny*', '*stamps a hoof*', '*blows softly*'],
        pet: ['Hmm-hm-hm.', '*soft nicker*', '*nuzzles*', 'Hrrrm.'],
        petLog: ['{name} lowers that great head and nuzzles your shoulder.', '{name} nickers softly, ears pricked toward you.', '{name} licks and chews, relaxing under your hand.', '{name} tosses a heavy mane and snorts, pleased.'],
        love: ['*happy nicker*', 'Hm-hm-hm-hm!', '*whinny*'], like: ['*munch*', 'Hrrm.'], no: ['*snort*', '*turns away*'],
        loveLog: ['{name} lips it gently from your palm and nickers for more.'], noLog: ['{name} sniffs, snorts, and turns that big head away.'],
        // Holt Stables. Draft horses: big, cold-blooded, gentle. One name per coat.
        names: { bay: 'Léttfeti', black: 'Blakkr', grey: 'Silfrtoppr', sorrel: 'Gyllir', roan: 'Hrímnir', brown: 'Brúnn' },
        about: {
          bay: 'Léttfeti, a bay gelding with a wide white blaze and four white stockings. The name means light-foot, which is a joke at his size.',
          black: 'Blakkr, a black mare with a blaze and three white socks. The steadiest pair of shoulders on Holt Farm.',
          grey: 'Silfrtoppr, a dapple-grey mare, going whiter every year. Gentle with children.',
          sorrel: 'Gyllir, a sorrel gelding with a flaxen mane. He knows where the apples are kept.',
          roan: 'Hrímnir, a blue-roan gelding, frost-coloured. He hates thunder.',
          brown: 'Brúnn, a dark brown mare of the old Norwegian kind. She pulled the plough before Halvard came.'
        }
      }
    },


    // ---------------------------------------------------------------------------
    // HOMEWARD: what the townsfolk say as they walk home to Ashby at dusk, and back out at dawn.
    // Keyed by name (lowercase), or by job (farmer, child, guard) as a fallback.
    // ---------------------------------------------------------------------------
    homeward: {
      dusk: {
        ottar: ['Come, Oddny. Home, before the dark gets ideas.', 'Lamps are lit on the Row. Time we were too.'],
        oddny: ['Wait for me, Grandpa!', 'My wolf wants to go home now.'],
        halvard: ['Home. Finally.', 'Same road home. Same road back. Every day.'],
        solveig: ['Alva! Alva, supper! ...She will come when she smells it.', 'Lanterns are lit. Home we go.'],
        alva: ['Five more minutes! ...Fine. Coming, Mama!', 'Race you home!'],
        aslaug: ['The bees are settling. So should I.', 'Night walks with me. It always has.'],
        gunnhild: ['Patrol over. Going home. Report in the morning.', 'Lantern Row is all lit. Good. I checked.'],
        erik: ['Shift is done! Bed! Glorious bed!', 'Somebody else can watch the dark tonight.'],
        geir: ['Is it dark already? Home. Quickly. Walking quickly is not running.', 'I am not scared of the dark. I just like my blanket.'],
        farmer: ['Home before full dark.', 'That is enough for one day.'],
        child: ['Coming home!', 'I am not tired. I am just going home.'],
        guard: ['Off duty. Home.']
      },
      dawn: {
        ottar: ['Morning. My knees say rain. My knees are often wrong.'],
        oddny: ['The sun came back. Grandpa said it would.'],
        halvard: ['Back to it.'],
        solveig: ['Morning! First bell soon. Walk in the sun!'],
        alva: ['MORNING! Can I go play? I am going to play.'],
        aslaug: ['Dew on the yarrow. Good morning.'],
        gunnhild: ['Reporting for the day!'],
        erik: ['Is it morning already? It cannot be morning already.'],
        geir: ['Made it through another night. I mean, good morning.'],
        farmer: ['Morning.'],
        child: ['Morning!'],
        guard: ['On watch.']
      }
    },


    // ---------------------------------------------------------------------------
    // RAIDERS: the Wolfskins (úlfheðnar), who camp in Ulfshellir under Ulfsfell. They wear wolf pelts and take what
    // they want from the roads. aggro: when they see you (the whole camp takes it up). idle: round the fire, before
    // they've seen you. Their chief is Hrafnkel Wolfcoat, a hersir who lost his lord and kept the war-band.
    // ---------------------------------------------------------------------------
    raiders: {
      raider: {
        aggro: ['Wolves! To me!', 'A guest! Lay another place. On the floor.', 'You walked a long way to die in the dark.', 'Skin it!', 'Hah! Fresh meat for the fire!', 'Up, up! Someone came in!'],
        idle: ['Pass the horn. No, the full one.', 'Who let the fire go low?', 'Rain on the mountain again. Good. Keeps the farmers home.', 'My share was short. Again.', 'Hrafnkel says spring. Spring, and then the coast.', 'Stop gnawing that bone, it\'s mine.', 'Did you hear the stones move last night? Down in the deep.', 'I want a horse. A big one. From that stable by the lake.']
      },
      berserker: {
        aggro: ['RRRAAAH!', 'The bear wakes!', 'Bite! BITE!', 'I feel nothing! Come!'],
        idle: ['...', 'Hrrm.', 'Too quiet. Too quiet.', 'I could eat a whole sheep. Again.']
      },
      seeress: {
        aggro: ['I saw you coming three nights ago.', 'The threads of your fate are short.', 'Your spirit is already walking out the door.', 'Hear me, dark below!'],
        idle: ['The bones say: wait.', 'Something old is waking under the lake.', 'Hush. The mountain is listening.', 'I cast the staves. They all fell face down.']
      },
      chief: {
        aggro: ['Who comes into Hrafnkel\'s hall uninvited?', 'Kneel, and you may keep your head. Probably.', 'You will make a fine new rug.', 'Wolfskins! This one is mine!'],
        idle: ['A hersir without a lord is still a hersir.', 'More mead. And find out who took my good knife.']
      }
    },


    // Random names: the player's Random button and generated townsfolk.
    // Any name pool can go with any role or job. Canon characters' names are left out
    // so random people never share a name with someone important.
    names: {
      feminine: [
        'Astrid', 'Sigrid', 'Ingrid', 'Ragnhild', 'Thyra', 'Helga',
        'Hilda', 'Liv', 'Ylva', 'Runa', 'Eira', 'Dagny', 'Embla',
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
      reserved: ['Gudrun', 'Vesla', 'Hrimgar', 'Oswin', 'Tobias', 'Garrick', 'Mira', 'Aldous', 'Sigrun', 'Ellen', 'Harald',
        // Brightvale's townsfolk (LORE.people)
        'Thordis', 'Erik', 'Ingvar', 'Geir', 'Ottar', 'Halvard', 'Solveig', 'Aslaug', 'Alva', 'Gunnhild', 'Oddny', 'Hallgerd']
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
