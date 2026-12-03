import type { Locale } from '@/i18n/routing';

type Localized = Record<Locale, string>;
const local = (en: string, nl: string, de: string, zh: string): Localized => ({ en, nl, de, zh });

type VisitorNotes = {
  about: Localized;
  advice: Localized;
  highlights: Localized;
  photoTip: Localized;
  transport: Localized;
  nextStep: Localized;
  faq: { question: Localized; answer: Localized };
};

export const featuredVisitNotes: Record<string, VisitorNotes | undefined> = {
  velorama: {
    about: local(
      'Stichting Velorama runs the museum and maintains its bicycle collection. The three floors of its Waalkade building trace the evolution of the bicycle. Compare the early high-wheelers with later racing and touring bicycles before heading back out to the river.',
      'Stichting Velorama beheert het museum en de fietscollectie. Op drie verdiepingen van het pand aan de Waalkade volg je de ontwikkeling van de fiets. Vergelijk de vroege hoge bi’s met latere race- en toerfietsen en wandel daarna terug naar de rivier.',
      'Die Stichting Velorama betreibt das Museum und betreut die Fahrradsammlung. Auf drei Etagen am Waalufer verfolgst du die Entwicklung des Fahrrads. Vergleiche frühe Hochräder mit späteren Renn- und Tourenrädern und gehe danach zurück ans Ufer.',
      '维洛拉马基金会负责博物馆运营和自行车馆藏维护。展厅分布在瓦尔河岸馆舍的三层，沿时间线展示自行车的演变。先对照早期高轮车与后来的公路赛车、旅行车，再出门沿瓦尔河走一段。'),
    advice: local('Allow time for the upper galleries. If you need step-free access, arrange access with the museum in advance.', 'Trek tijd uit voor de bovenste zalen. Stem een bezoek zonder trappen vooraf af met het museum.', 'Plane Zeit für die oberen Säle ein. Kläre einen stufenlosen Besuch vorab mit dem Museum.', '给楼上展厅留出时间。需要无台阶通行时，提前与馆方商量后门进入的安排。'),
    highlights: local('Look for Wim van Est’s racing bicycle. Then compare how lamps and bells changed as cycling became part of daily life.', 'Zoek de racefiets van Wim van Est. Vergelijk daarna hoe lampen en fietsbellen veranderden toen fietsen alledaags werd.', 'Suche das Rennrad von Wim van Est. Vergleiche danach, wie sich Lampen und Klingeln im Alltag entwickelten.', '找一找温·范埃斯特的赛车，再比较不同年代的车灯和车铃，看自行车如何走进日常生活。'),
    photoTip: local("Take a wider shot along Waalkade to show how the museum entrance sits next to the river promenade.", "Maak langs de Waalkade een ruimer beeld waarop ook de ligging van de ingang aan de promenade te zien is.", "Wähle an der Waalkade einen weiteren Bildausschnitt, damit Eingang und Uferpromenade zusammen zu sehen sind.", "沿 Waalkade 稍退几步，把馆门和河滨步道一起拍进去。"),
    transport: local('From Nijmegen station, take a bus to Valkhof and follow the signs downhill to Waalkade. For a car, the museum lists Kelfkensbos as the closest garage.', 'Neem vanaf station Nijmegen de bus naar Valkhof en volg de borden omlaag naar de Waalkade. Kelfkensbos is volgens het museum de dichtstbijzijnde parkeergarage.', 'Fahre vom Bahnhof Nijmegen mit dem Bus bis Valkhof und folge den Schildern hinab zur Waalkade. Das nächstgelegene Parkhaus ist laut Museum Kelfkensbos.', '从奈梅亨站搭公交到 Valkhof，下车后跟路牌下坡到 Waalkade。自驾可停馆方推荐的 Kelfkensbos 地下停车场。'),
    nextStep: local('Before leaving the galleries, pick one everyday component, such as a bell or lamp, and follow its changes across the displays.', 'Volg voor vertrek de ontwikkeling van één alledaags onderdeel, zoals de bel of lamp, in de vitrines.', 'Verfolge vor dem Verlassen der Säle die Entwicklung eines Alltagsbauteils wie Klingel oder Lampe.', '离开展厅前挑一样日常零件，例如车铃或车灯，对照展柜里不同年代的样式。'),
    faq: {
      question: local('Does the museum have a lift?', 'Heeft het museum een lift?', 'Gibt es im Museum einen Aufzug?', '馆内有电梯吗？'),
      answer: local('The museum has no lift. The ground floor is accessible, the first floor can be reached via the rear entrance by appointment, and the second floor requires stairs.', 'Er is geen lift. De begane grond is toegankelijk, de eerste verdieping is op afspraak via de achteringang bereikbaar en voor de tweede verdieping neem je de trap.', 'Es gibt keinen Aufzug. Das Erdgeschoss ist zugänglich, die erste Etage nach Absprache über den Hintereingang und die zweite Etage nur über die Treppe.', '馆内没有电梯。底层可以进入，上一层需提前预约从后门进入，最上层只能走楼梯。'),
    },
  },
  muzieum: {
    about: local(
      'muZIEum runs the visitor centre at Ziekerstraat 6B. The museum began in the Stadsschouwburg in 2012 and moved here in 2017. Guides with experience of blindness or low vision lead expeditions through darkness and simulated outdoor environments. The completely dark rooms make the design of an everyday route part of the experience.',
      'muZIEum verzorgt het bezoekersprogramma aan de Ziekerstraat 6B. Het museum begon in 2012 in de Stadsschouwburg en verhuisde in 2017 naar dit pand. Blinde en slechtziende gidsen leiden expedities in het donker en in een nagebootste buitenomgeving. In de volledig donkere ruimtes ervaar je hoe de inrichting van een alledaagse route je helpt bij het oriënteren.',
      'Das muZIEum betreibt das Besucherzentrum in der Ziekerstraat 6B. Das Museum begann 2012 in der Stadsschouwburg und zog 2017 hierher. Blinde und sehbehinderte Guides führen durch Dunkelräume und eine simulierte Außenumgebung. In völliger Dunkelheit erlebst du, welche Rolle die Gestaltung vertrauter Wege für die Orientierung spielt.',
      'Ziekerstraat 6B 的访客中心由 muZIEum 自行运营。体验馆于 2012 年在奈梅亨市剧院起步，2017 年迁到这里。盲人和低视力向导带领游客体验全黑空间或模拟户外环境。在没有光线的房间里，日常路线的空间布局也成了体验的一部分。'),
    advice: local('Book the expedition first, then plan lunch or another museum around its start time.', 'Boek eerst de expeditie en plan je lunch of museumbezoek om de starttijd heen.', 'Buche zuerst die Expedition und plane Mittagessen oder einen weiteren Museumsbesuch um die Startzeit herum.', '先订好体验时段，再安排午餐或其他博物馆，以免赶不上向导出发。'),
    highlights: local('Pay attention to how the direction of a voice, the edge of a surface and a familiar object help you build a mental map.', 'Let op hoe de richting van een stem, de rand van een oppervlak en een herkenbaar voorwerp je helpen een beeld van de ruimte te vormen.', 'Achte darauf, wie die Richtung einer Stimme, eine Kante und ein vertrauter Gegenstand dir helfen, den Raum im Kopf abzubilden.', '留意声音传来的方向、手摸到的边缘和熟悉物件的位置，看看这些线索怎样在脑海里拼出空间。'),
    photoTip: local("From the street, frame the entrance sign and doorway together so the image also helps other visitors recognise the building.", "Neem vanaf de straat het logo en de deur samen in beeld. Zo is het gebouw op de foto meteen herkenbaar.", "Nimm von der Straße aus Schild und Tür zusammen ins Bild. So ist der Eingang auf dem Foto gut erkennbar.", "从街上把馆名招牌和入口拍在同一张照片里，同行的人也能照着找馆门。"),
    transport: local('Allow about 15 minutes on foot from Nijmegen station. If taking the bus, use Plein 1944 and walk the last part to Ziekerstraat.', 'Reken op circa een kwartier lopen vanaf station Nijmegen. Stap met de bus uit op Plein 1944 en loop verder naar de Ziekerstraat.', 'Plane rund 15 Minuten zu Fuß ab Bahnhof Nijmegen ein. Mit dem Bus steigst du am Plein 1944 aus und gehst weiter zur Ziekerstraat.', '从奈梅亨站步行约 15 分钟。搭公交可在 Plein 1944 下车，再走到 Ziekerstraat 的馆门。'),
    nextStep: local('After the expedition, talk with your guide about which sounds or textures made the route easier to follow.', 'Bespreek na de expeditie met je gids welke geluiden of structuren het volgen van de route makkelijker maakten.', 'Sprich nach der Expedition mit dem Guide darüber, welche Geräusche oder Oberflächen dir die Orientierung erleichtert haben.', '走完后可和向导聊聊，哪些声音或触感让你更容易辨认路线。'),
    faq: {
      question: local('How do I book in English or German?', 'Hoe boek ik in het Engels of Duits?', 'Wie buche ich auf Englisch oder Deutsch?', '怎样预约英语或德语导览？'),
      answer: local('Contact the reservations team directly so it can schedule an English- or German-speaking guide for your group.', 'Neem rechtstreeks contact op met de reserveringsafdeling, zodat zij een Engels- of Duitstalige gids kan inplannen.', 'Wende dich direkt an das Reservierungsteam, damit es einen englisch- oder deutschsprachigen Guide einplanen kann.', '直接联系馆方预约团队，由他们为你的同行者安排英语或德语向导。'),
    },
  },
  'hortus-nijmegen': {
    about: local(
      'Stichting Hortus Nijmegen manages the gardens beside Brakkenstein. Botanist Victor Westhoff helped establish the garden for teaching, and it opened in 1971. The paths connect different plant communities, from the pond edge to a constructed alpine rock garden.',
      'Stichting Hortus Nijmegen beheert de tuinen bij Brakkenstein. Botanicus Victor Westhoff hielp de tuin opzetten voor onderwijs. De tuin opende in 1971. De paden verbinden verschillende plantengemeenschappen, van de vijverrand tot een aangelegde alpenrotstuin.',
      'Die Stichting Hortus Nijmegen betreut die Gärten bei Brakkenstein. Der Botaniker Victor Westhoff half beim Aufbau des Lehrgartens, der 1971 eröffnet wurde. Die Wege verbinden Pflanzengesellschaften vom Teichufer bis zum angelegten Alpensteingarten.',
      '布拉肯斯泰因旁的花园由奈梅亨植物园基金会管理。植物学家维克托·韦斯特霍夫参与创建这座教学园，植物园于 1971 年开放。今天沿步道走，可以从池塘边的湿生植物一路看到人工营造的高山岩石园。'),
    advice: local('Visit the botanical garden in daylight. If you also want to see the Garden of the Future, check its own opening schedule before setting out.', 'Bezoek de botanische tuin bij daglicht. Bekijk vooraf de aparte openingstijden als je ook naar de Tuin van de Toekomst wilt.', 'Besuche den botanischen Garten bei Tageslicht. Prüfe vorab die eigenen Öffnungszeiten des Gartens der Zukunft, wenn du beide sehen willst.', '把植物园安排在白天。如果还想走未来花园，出发前看两处花园各自的开放时间。'),
    highlights: local('Compare planting at the wet margins of the pond with the low-growing plants tucked among the rocks. In spring, look under the older trees for early flowers.', 'Vergelijk de beplanting aan de natte vijverrand met de lage planten tussen de stenen. Kijk in het voorjaar onder de oude bomen naar vroege bloeiers.', 'Vergleiche die Pflanzen am feuchten Teichrand mit den niedrigen Gewächsen zwischen den Steinen. Achte im Frühling unter den alten Bäumen auf Frühblüher.', '先看湿润池岸边的植物，再到石缝间观察低矮植株。春天经过老树下时，可以留意早花植物。'),
    photoTip: local("For a second composition, photograph low plants between the stones in the rock garden from the edge of the path.", "Fotografeer voor een tweede beeld de lage planten tussen de stenen van de rotstuin vanaf de padrand.", "Fotografiere als zweites Motiv die niedrigen Pflanzen zwischen den Steinen vom Wegrand aus.", "第二个机位可以选岩石园，从步道边拍石缝里的低矮植物。"),
    transport: local('Check buses from Nijmegen station to the d’Almarasweg area and use Victor Westhofflaan 22 for the garden entrance. Weekday daytime parking near d’Almarasweg is paid until 16:00.', 'Bekijk de busverbinding naar de omgeving van de d’Almarasweg en navigeer naar Victor Westhofflaan 22. Bij de d’Almarasweg geldt op werkdagen overdag tot 16.00 uur betaald parkeren.', 'Prüfe die Busverbindung zur Umgebung der d’Almarasweg. Der Garteneingang liegt an der Victor Westhofflaan 22. Werktags ist das Parken dort tagsüber bis 16 Uhr gebührenpflichtig.', '从奈梅亨站查询前往 d’Almarasweg 一带的公交，入园导航设为 Victor Westhofflaan 22。工作日白天在 d’Almarasweg 附近停车，16:00 前收费。'),
    nextStep: local('On the return path, stop at the rock garden and compare the dry stone crevices with the shaded banks back by the pond.', 'Stop op de terugweg bij de rotstuin en vergelijk de droge steenspleten met de schaduwrijke vijveroevers.', 'Halte auf dem Rückweg am Steingarten und vergleiche die trockenen Felsspalten mit den schattigen Teichufern.', '回程在岩石园停一会儿，把干燥石缝里的植物和先前池塘阴岸看到的植被对照着看。'),
    faq: {
      question: local('Can I visit just the botanical garden for free?', 'Kan ik alleen de botanische tuin gratis bezoeken?', 'Kann ich den botanischen Garten kostenlos besuchen?', '只逛植物园免费吗？'),
      answer: local('Yes. The botanical garden is free to enter from sunrise to sunset.', 'Ja. De botanische tuin is gratis toegankelijk van zonsopgang tot zonsondergang.', 'Ja. Der botanische Garten ist von Sonnenaufgang bis Sonnenuntergang frei zugänglich.', '免费。植物园从日出开放到日落。'),
    },
  },
  'fort-pannerden': {
    about: local(
      'The Fort Pannerden preservation foundation manages the fort, and the Municipality of Lingewaard holds the lease. Built between 1869 and 1871, the fort guarded the split of the Waal and the Pannerdensch Kanaal. Beneath the earthen roof are five levels of rooms, corridors and stairs.',
      'De Stichting tot Beheer en Instandhouding van Fort Pannerden beheert het fort. Gemeente Lingewaard heeft het in erfpacht. Het fort werd tussen 1869 en 1871 gebouwd om de splitsing van de Waal en het Pannerdensch Kanaal te bewaken. Onder de aarde liggen vijf verdiepingen met zalen, gangen en trappen.',
      'Die Stiftung zur Verwaltung und Erhaltung von Fort Pannerden betreut die Anlage. Die Gemeinde Lingewaard hält das Erbpachtrecht. Das Fort entstand von 1869 bis 1871 zur Sicherung der Flussgabelung. Unter der Erddeckung liegen fünf Ebenen mit Räumen, Gängen und Treppen.',
      '潘讷登堡垒由堡垒管理与保护基金会管理，林格瓦尔德市政府持有长期租赁权。堡垒建于 1869 至 1871 年，守卫瓦尔河与潘讷登运河的分岔口。覆土下藏着五层空间，房间、通道和楼梯彼此相连。'),
    advice: local('Bring a warm layer for the cool interior. If you plan to use the return shuttle, leave time to reach it before the last departure.', 'Neem iets warms mee voor het koele interieur. Houd tijd over voor de laatste pendelrit terug als je daarvan gebruik wilt maken.', 'Nimm eine warme Schicht für die kühlen Innenräume mit. Plane bei Nutzung des Shuttles genügend Zeit für die letzte Rückfahrt ein.', '堡内偏凉，带一件外套。准备搭接驳车返程的话，给走回候车点留足时间。'),
    highlights: local('Outside, look at how little of the complex rises above the grass. Inside, look for the story of the Rhine and Waal batteries added during the 1885 adaptation.', 'Kijk buiten hoe weinig van het complex boven het gras uitsteekt. Zoek binnen naar het verhaal van de Rijn- en Waalbatterijen uit de verbouwing van 1885.', 'Achte draußen darauf, wie wenig über das Gras hinausragt. Suche drinnen nach der Geschichte der Rhein- und Waalbatterien aus dem Umbau von 1885.', '在外面先看堡身有多少露出草坡。进堡后找莱茵河与瓦尔河炮台的展陈，了解 1885 年改建如何改变防御布局。'),
    photoTip: local("For a detail photo, use an accessible spot by the moat to show where the masonry meets the grass-covered slope.", "Kies voor een detailfoto een toegankelijke plek langs de gracht en breng de overgang van metselwerk naar de grashelling in beeld.", "Suche für ein Detailfoto einen zugänglichen Punkt am Graben und zeige den Übergang vom Mauerwerk zum Grashang.", "拍细节时，从护城壕沿线的开放位置取景，记录砖墙和覆草斜坡交接的地方。"),
    transport: local('Drivers should set navigation to Pannerdenseweg 6, Doornenburg. The visitor car park has a signed footpath to the fort and a shuttle during opening hours.', 'Navigeer met de auto naar Pannerdenseweg 6 in Doornenburg. Vanaf de parkeerplaats is er een bewegwijzerd voetpad en tijdens openingstijden een pendeldienst.', 'Fahre mit dem Auto zur Pannerdenseweg 6 in Doornenburg. Vom Besucherparkplatz führen ein ausgeschilderter Fußweg und während der Öffnungszeiten ein Shuttle zum Fort.', '自驾请导航到 Doornenburg 的 Pannerdenseweg 6。游客停车场有步行指示，堡垒开放期间也有接驳车。'),
    nextStep: local('Compare the thick interior walls with the low outline you saw from outside, then follow the marked route back toward the entrance.', 'Vergelijk de dikke binnenmuren met het lage silhouet van buiten en volg de aangegeven route terug naar de ingang.', 'Vergleiche die dicken Innenmauern mit dem niedrigen Umriss von draußen und folge dem markierten Weg zurück zum Eingang.', '把堡内厚墙和外面看到的低矮轮廓对照着看，再沿标记路线回到入口。'),
    faq: {
      question: local('Why does the fort look so low from outside?', 'Waarom oogt het fort van buiten zo laag?', 'Warum wirkt das Fort von außen so niedrig?', '为什么从外面看堡垒很低？'),
      answer: local('The roof is covered with earth, and much of the five-level complex sits below the grass line. The moat gives a clearer view of its outline.', 'Het dak is met aarde bedekt en een groot deel van de vijf verdiepingen ligt onder het gras. Vanaf de gracht zie je de omtrek beter.', 'Das Dach ist mit Erde bedeckt. Ein großer Teil der fünf Ebenen liegt unter der Graslinie. Am Graben erkennst du den Umriss besser.', '堡顶覆土，五层空间的大部分藏在草坡下。从护城壕沿线更容易看清堡体轮廓。'),
    },
  },
};
