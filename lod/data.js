/* ---------- data ---------- */
export const NOS=[1,2,3,4,5,6,7,8,9,10,11,12,14];
export const FH=3.05,idx=d=>NOS.indexOf(d),F=d=>5.2+FH*idx(d);
// převod z obrázku plánu na metry (počátek uprostřed lodi)
const P={5:[4.73,1103],9:[4.73,184],10:[4.73,1092],11:[4.73,839],12:[4.73,602],14:[4.73,346],4:[5.2,194.5],3:[5.2,495],6:[4.73,881],7:[4.73,657],8:[4.73,432],2:[5.2,772],1:[5.2,1105]};
export const px=(d,x)=>(x-(d<5?1086.5:1078))/P[d][0]+46.5,py=(d,y)=>(y-P[d][1])/P[d][0];
export const DECK={
14:['Las Dueñas','Nejvyšší sluneční paluba','Solárium za prosklenou stěnou a nástup na tobogán.'],
12:['El Prado','Sport a horní patro spa','Hřiště, běžecká dráha, Sunset Lounge Bar a druhé patro wellness Solemio.'],
11:['Luxembourg','Spa, posilovna a dětský klub','Bazén Lido Belvedere, wellness Solemio a posilovna s výhledem přes příď.'],
10:['Escorial','Pizzerie, balkon u bazénu, kajuty','Horní patro bufetu, pizzerie a balkon nad bazénem Ondina. V přední části kajuty.'],
9:['Villa Borghese','Bazény a bufet','Dva bazény, bufet Ca’ d’Oro a bary. V přední části kajuty.'],
8:['Encelado','Kajuty a můstek','Kajuty po celé délce, vpředu velitelský můstek.'],
7:['Boboli','Kajuty a apartmá','Kajuty po celé délce, uprostřed apartmá s balkonem.'],
6:['La Zarzuela','Kajuty','Kajuty po celé délce, první paluba s balkony.'],
5:['Tivoli','Bary, kasino, obchody','Hlavní společenská paluba od divadla na přídi až po salonek na zádi.'],
4:['Versailles','Divadlo, diskotéka, foto','Venkovní promenáda pod záchrannými čluny, horní patra restaurací.'],
3:['Hermitage','Recepce a hlavní restaurace','Atrium s recepcí, pult výletů a obě hlavní restaurace.'],
2:['Alhambra','Kajuty','Vnitřní kajuty a kajuty s oknem.'],
1:['Babilonia','Kajuty','Nejnižší paluba s kajutami.']};
// [paluba, x0,y0,x1,y1 v plánu, druh zařízení, ikona, název, cena, popis, co tu je, priorita]
// cena: in v ceně, pay za příplatek, cash útrata podle spotřeby, '' neuvádí se
const V=[
[14,1165,275,1295,418,'sun','sun','Solarium','in','Nejvyšší místo na lodi, lehátka jsou za prosklenou stěnou, která chrání před větrem.',['Lehátka','Výhled přes příď'],2],
[14,976,322,1020,372,'none','pool','Toboga','in','Skluzavka začíná tady a končí u bazénu Lido Belvedere na palubě 11.',['Nástup na palubě 14'],1],
[12,488,571,523,634,'sport','sport','Sport Area','in','Hřiště na zádi pro míčové hry.',['Basketbal','Tenis','Fotbal'],1],
[12,600,545,735,660,'none','run','Outdoor Jogging Track','in','Venkovní okruh kolem horní paluby s výhledem na moře.',['Vhodné ráno, než začne být horko'],2],
[12,1031,652,1168,678,'terrace','bar','Sunset Lounge Bar','plus','Terasa s barem a výhledem na moře, příjemná před večeří i po ní, hlavně při západu slunce. Pozor, nápoje tu nejsou v nápojových balíčcích, výjimkou je jen My Drinks Plus.',['Koktejly','Venkovní posezení','Výhled na západ slunce'],1],
[12,1172,530,1300,674,'treat','spa','Beauty Spa Solemio, horní patro','pay','Druhé patro wellness s ošetřovnami.',['Masáže a procedury','Odpočívárna'],1],
[11,385,782,482,898,'dine','rest','Élite Suite&Club Restaurant','pay','Menší klidná restaurace, některá jídla se dokončují přímo u stolu. Pro členy C|Club jsou zvláštní balíčky na snídani, oběd a večeři, podrobnosti řekne vedoucí restaurace.',['Středomořské menu','Obsluha u stolu'],1],
[11,602,794,742,886,'kids','kids','Outdoor Squok Area','in','Venkovní hrací plocha s hradem a pirátskou lodí, kde si děti hrají společně s rodiči. Hned vedle je podle aplikace Costa i dětský bazén.',['Hrad','Pirátská loď','Dětský bazén'],2],
[11,940,806,982,860,'pool','pool','Lido Belvedere','in','Bazén pod širým nebem, končí v něm tobogán.',['Bazén','Vířivka','Lehátka'],1],
[11,1181,828,1290,905,'spa','spa','Beauty Spa Solemio','pay','Wellness na dvou palubách. Kosmetiku Elemis, se kterou lázně pracují, prodává Elemis Boutique na palubě 3.',['Thalasso bazén','Sauna a turecká lázeň','Procedury'],1],
[11,1263,776,1300,822,'thal','','','','',[],9],
[11,1134,846,1178,886,'salon','spa','Beauty Salon Solemio','pay','Kosmetický salon u vstupu do lázní, blízko předních výtahů.',['Kosmetická péče'],3],
[11,1181,758,1259,824,'gym','gym','Area Gym','in','Stroje Technogym s výhledem na moře, od 16 let. Je na levoboku a táhne se až dopředu k přídi.',['Běžecké pásy','Kola','Posilovací stroje'],1],
[11,1302,794,1343,822,'gym','','','','',[],9],
[10,412,1034,440,1150,'dine','rest','Ca’ d’Oro Restaurant, horní patro','in','Klidnější část bufetu, otvorem v podlaze je vidět na pulty na palubě 9.',['Snídaně a oběd'],2],
[10,446,1034,498,1150,'pizza','pizza','Pummid’Oro Pizzeria','pay','Italská pizzerie s vlastní pecí. Platí se podle toho, co si objednáte. Členové C|Club mají slevu až 50 % na vybraná jídla.',['Pec na pizzu','Posezení'],1],
[10,642,1062,681,1152,'kids','kids','Squok Club','in','Dětský klub pro děti od 3 do 11 let s programem a dohledem personálu. Je zdarma.',['Mini Club 3–6 let','Maxi Club 7–11 let','Zdarma'],2],
[10,684,1114,706,1152,'kids','','','','',[],9],
[10,642,1034,706,1057,'kids','kids','Squok Baby Area','in','Herna, kde si nejmenší hrají společně s rodiči. Je zdarma, časy najdete v programu Oggi a Bordo. Na plánku ji hledejte jako Indoor Peppa Pig Area.',['Herna pro nejmenší','Zdarma'],2],
[10,500,1008,640,1024,'sun','sun','Solarium, paluba 10','in','Lehátka na otevřené palubě po obou bocích lodi.',['Lehátka','Výhled na moře'],2],
[10,500,1160,640,1176,'sun','','','','',[],9],
[10,775,1010,905,1040,'sun','sun','Balcony Lido dell’Ondina','in','Galerie s lehátky kolem otvoru, pod kterým je bazén Ondina.',['Lehátka','Výhled na bazén a plátno'],1],
[10,775,1144,905,1174,'sun','','','','',[],9],
[9,286,158,344,210,'pool','pool','Lido di Porpora','in','Zadní bazén s výhledem za loď, bývá klidnější.',['Bazén','2 vířivky','Lehátka'],1],
[9,364,212,408,252,'aperol','bar','Aperol Spritz Bar','cash','Venkovní bar u zadního bazénu. Aplikace Costa na tomto místě uvádí Lido di Porpora Bar.',['Aperitivy','Venkovní stolky'],1],
[9,364,116,408,156,'aperol','','','','',[],9],
[9,440,104,662,264,'buffet','rest','Ca’ d’Oro Restaurant','in','Samoobslužná restaurace. Podle aplikace Costa je otevřená na snídani a oběd. Členové C|Club mají slevu až 50 % na vybraná jídla a vína.',['Snídaně a oběd','Těstoviny, gril, sýry, zákusky','Studené i teplé pulty','Není potřeba rezervace'],1],
[9,738,194,768,246,'street','rest','The Salty Beach Street Food','pay','Rychlé občerstvení u bazénu, i s sebou.',['Burgery a panini','Dezerty Sal De Riso'],1],
[9,774,162,858,207,'pool','pool','Lido dell’Ondina','in','Hlavní bazén se zatahovací skleněnou střechou a velkou obrazovkou.',['Bazén','2 vířivky','Obrazovka na filmy'],1],
[9,770,104,900,140,'sun','','','','',[],9],
[9,770,228,900,264,'sun','','','','',[],9],
[9,738,120,768,174,'lidobar','bar','Bar dell’Ondina','cash','Bar u hlavního bazénu, stojí hned vedle výtahů na levoboku.',['Bar','Kousek od lehátek'],2],
[8,1346,380,1388,484,'bridge','info','Velitelský můstek','','Odtud se loď řídí. Cestujícím není přístupný.',[],2],
[5,1150,1030,1312,1178,'theatre','theatre','Teatro Hortensia, 3. patro','in','Horní balkon hlavního divadla.',['Hlavní večerní show','Výhled shora'],1],
[5,1001,1030,1122,1066,'shop','shop','Galleria Shops','cash','Obchody po obou stranách haly. Koupíte tu parfémy, oblečení a dárky, ale i věci, které jste zapomněli doma, třeba kartáček na zuby, krém po opalování nebo baterii do fotoaparátu.',['Móda a parfémy','Drogerie','Suvenýry','V přístavu bývá zavřeno'],1],
[5,968,1142,1122,1180,'shop','','','','',[],9],
[5,934,1047,964,1076,'library','book','Biblioteca della Rosa','in','Tiché místo na čtení. Plánek aplikace Costa ji už neukazuje, část jejího místa zabral pult C-Dream.',['Knihy','Křesla'],3],
[5,880,1030,928,1076,'sushi','rest','Sushino at Costa','pay','Sushi bistro, jí se na místě nebo s sebou.',['Nigiri, maki, sashimi','Mochi','I s sebou'],2],
[5,936,1132,964,1180,'shop','shop','Costa Shop','cash','Suvenýry s logem Costa i známé značky. Členové C|Club mají slevu 10 % na všechno zboží s logem Costa.',['Suvenýry','Zboží s logem Costa'],3],
[5,905,1132,932,1180,'cards','book','Sala Carte','in','Klidná místnost na karty a deskové hry.',['Stoly na karty'],3],
[5,934,1030,964,1044,'desk','info','C-Dream','','Tady si můžete rezervovat další plavbu za podmínek, které platí jen na palubě: sleva 10 % navíc k nejlepší aktuální nabídce, záloha 100 € na osobu, změna termínu zdarma, balíček Social Wi-Fi zdarma a dvojnásobek bodů C|Club. Podmínky si před rezervací vždy ověřte.',['Další plavba','Sleva 10 %','Záloha 100 €'],3],
[5,968,1030,999,1066,'desk','info','My Land Shop','in','Pult výletů s velkými obrazovkami a interaktivními stoly, kde si výlety prohlédnete, objednáte nebo změníte. Personál vám poradí. Aplikace Costa ho na plánku ukazuje tady, v popisu ale uvádí palubu 3, kde má pult My Tours. Členové C|Club s balíčkem MyExploration mají slevu až 25 % na výlety, které v balíčku nejsou.',['Informace o výletech','Rezervace a změny'],1],
[5,748,1030,868,1180,'lounge','bar','Palatino Grand Bar','cash','Hlavní společenský bar s tanečním parketem a živou hudbou.',['Bar','Taneční parket','Živá hudba večer'],1],
[5,690,1028,740,1066,'arcade','kids','Arcade Games Room','pay','Hry a videohry pro děti i dospělé.',['Herní automaty','Simulátory'],3],
[5,674,1132,740,1180,'gelato','ice','Gelateria Amarillo','pay','Zmrzlina, čokoláda a palačinky. Zmrzlinu vyrábějí přímo na lodi s příchutěmi značky Agrimontana. Členové C|Club mají slevu 20 % na vybrané dobroty.',['Zmrzlina','Čokoláda a káva'],2],
[5,421,1079,535,1180,'casino','casino','Casino El Dorado','pay','Ruleta, blackjack, poker, hrací automaty a elektronické hry. Vstup je od 18 let, hraje se za hotovost a otevřeno je jen na moři. Hrajte s mírou, hazard může být návykový.',['Ruleta, blackjack a poker','Hrací automaty','Od 18 let'],1],
[5,537,1144,600,1180,'slots','','','','',[],9],
[5,521,1030,571,1062,'slots','','','','',[],9],
[5,442,1030,519,1068,'teppan','rest','Teppanyaki Restaurant','pay','Kuchař vaří na plotně přímo před vámi. K hlavním jídlům je smažená rýže a zelenina.',['Losos teriyaki, hovězí','S rezervací'],2],
[5,326,1030,406,1074,'ball','disco','Pompadour Lounge','in','Společenský tanec a koktejly. Na palubním plánu je jako Sala da Ballo Pompadour.',['Parket','Bar','Posezení'],2],
[5,340,1136,404,1180,'piano','bar','Camelot Wine Bar','cash','Vinný a piano bar, večer s živou hudbou. Členové C|Club mají slevu až 50 % na vybraná vína a 25 % na molekulární a pevné koktejly.',['Vína','Klavír','Molekulární koktejly'],2],
[5,190,1040,318,1168,'stage','bar','Molière Bar','cash','Salonek na zádi s barem a pódiem. Na palubním plánu je jako Salone Molière.',['Bar','Pódium','Večerní program'],1],
[4,104,124,290,266,'dine','rest','Duca d’Orléans, horní patro','in','Hlavní restaurace na zádi přes dvě paluby. Každý večer je v ceně „Destination Dish“, jídlo podle navštívených míst od šéfkuchařů Barbieriho, Darroze a Leóna. Gurmánská jídla na přání jsou za příplatek. Členové C|Club mají slevu až 50 % na vybraná jídla a vína.',['Servírované večeře','Dětské menu','Čas a stůl přidělí loď'],1],
[4,366,146,484,244,'disco','disco','Discoteca Etoile','in','Diskotéka s DJ každý večer, tančí se dlouho do noci. Nápoje podle balíčku.',['Taneční parket','Vlastní bar'],1],
[4,490,144,562,168,'chapel','chapel','Cappella','in','Malá kaple pro tiché chvíle a bohoslužby.',['Lavice','Oltář'],3],
[4,602,144,656,188,'meeting','info','Faberge Meeting Room','','Přednášky a setkání skupin.',['Sál s projekcí'],3],
[4,367,248,423,262,'none','card','Credit Card Registration','','Samoobslužné místo, kde si k palubnímu účtu přiřadíte platební kartu.',['Bez obsluhy'],3],
[4,732,146,924,244,'dine','rest','Duca di Borgogna, horní patro','in','Hlavní restaurace uprostřed lodi. MyCosta u večeře nabízí právě tuhle na palubě 4. Každý večer je v ceně „Destination Dish“, jídlo podle navštívených míst od šéfkuchařů Barbieriho, Darroze a Leóna. Gurmánská jídla na přání jsou za příplatek. Členové C|Club mají slevu až 50 % na vybraná jídla a vína.',['Servírované večeře','Dětské menu','Čas a stůl přidělí loď'],1],
[4,985,223,1060,245,'photo','photo','My Moments Photo Store','pay','Fotogalerie se snímky od lodních fotografů. Koupíte tu tištěné i digitální fotky, magnety a dárky. Členové C|Club mají slevu až 25 % na vybrané fotky a zboží.',['Tištěné a digitální fotky','Magnety a dárky'],2],
[4,1003,144,1047,166,'photo','photo','My Photo Shades','pay','Focení na přání, třeba rodinné, romantické nebo portrét. Novinkou je umělecká fotka oční duhovky.',['Focení s fotografem','Fotka duhovky'],2],
[4,1168,142,1318,248,'theatre','theatre','Teatro Hortensia, 2. patro','in','Prostřední patro divadla.',['Hlavní večerní show'],1],
[3,112,410,292,580,'dine','rest','Duca d’Orléans','in','Hlavní restaurace na zádi, 1 086 míst na dvou palubách. Každý večer je v ceně „Destination Dish“, jídlo podle navštívených míst od šéfkuchařů Barbieriho, Darroze a Leóna. Gurmánská jídla na přání jsou za příplatek. Členové C|Club mají slevu až 50 % na vybraná jídla a vína.',['Snídaně formou bufetu','Oběd a večeře s obsluhou','Bezlepkové, bezlaktózové a veganské jídlo','Dětské menu','Čas a stůl přidělí loď','Vegetariánská jídla'],1],
[3,738,426,882,564,'dine','rest','Duca di Borgogna','in','Hlavní restaurace uprostřed lodi, spodní patro. Každý večer je v ceně „Destination Dish“, jídlo podle navštívených míst od šéfkuchařů Barbieriho, Darroze a Leóna. Gurmánská jídla na přání jsou za příplatek. Členové C|Club mají slevu až 50 % na vybraná jídla a vína.',['Snídaně formou bufetu','Oběd a večeře s obsluhou','Bezlepkové, bezlaktózové a veganské jídlo','Dětské menu','Čas a stůl přidělí loď'],1],
[3,888,426,936,476,'dine','rest','Archipelago','pay','Jedno společné menu o 12 chodech od tří šéfkuchařů, trvá asi dvě hodiny a ke každému jídlu je nápoj. Všichni začínají najednou a dovnitř se dá nejpozději 20 minut po začátku. Od 14 let. Menu se nedá upravit ani kvůli alergiím. Fotit a natáčet se nesmí. Členové C|Club mají slevu 25 % na vinný lístek. V roce 2026 se v plánech lodi střídavě objevovala i La Fiorentina Steak House, takže před rezervací zkontrolujte aplikaci Costa.',['12 chodů s nápoji','Barbieri, Darroze, León','S rezervací','Od 14 let'],2],
[3,888,514,936,564,'dine','','','','',[],9],
[3,962,446,1040,544,'atrium','bar','Atrio dei Diamanti','cash','Hlavní atrium přes osm palub, s barem, parketem a pódiem. Nahoře je prosklená střecha.',['Bar','Pódium s klavírem','4 prosklené výtahy'],1],
[3,1020,424,1064,444,'desk','info','My Tours','in','Pult výletů podle oficiálního palubního plánu. Aplikace Costa ukazuje místo něj My Land Shop na palubě 5, takže když tady nikdo nebude, zajděte o dvě patra výš.',['Informace o výletech'],2],
[3,1094,424,1111,444,'desk','info','C|Club Point','in','Věrnostní program Costa se slevami a výhodami před plavbou, na lodi i po návratu. Personál vysvětlí výhody jednotlivých úrovní a sbírání bodů. Otevírací dobu najdete v programu Oggi a Bordo.',['Registrace a výhody','Body'],3],
[3,1065,424,1092,444,'shop','shop','Elemis Boutique','cash','Obchod s kosmetikou Elemis, se kterou pracují lázně Solemio.',['Kosmetika'],3],
[3,1020,548,1140,566,'desk','info','Reception','in','Informace, účet a Costa Card. Z telefonu v kajutě se dovoláte na číslo 3333. Otevírací dobu najdete v programu Oggi a Bordo.',['Telefon 3333','Costa Card','Účet','Ztráty a nálezy'],1],
[3,1168,424,1340,566,'theatre','theatre','Teatro Hortensia','in','Přízemí hlavního divadla, celkem 1 282 míst na třech palubách. Každý večer je tu představení, střídají se tanečníci, akrobaté, komici, zpěváci a talentové soutěže.',['Hlavní večerní show','Rezervace v aplikaci Costa'],1],
[1,1128,1095,1172,1115,'none','med','Hospital','','Je o palubu níž, na palubě 0 u předních výtahů, ordinace jsou po obou stranách chodby. Lékaři a sestry vás tam ošetří, když vám nebo vašim blízkým nebude dobře. Z telefonu v kajutě můžete zavolat i recepci na číslo 3333.',['Lékař a sestra','Paluba 0'],1,0]
].map((v,i)=>({id:i,d:v[0],x0:px(v[0],v[1]),z0:py(v[0],v[2]),x1:px(v[0],v[3]),z1:py(v[0],v[4]),k:v[5],ic:v[6],n:v[7],c:v[8],t:v[9],li:v[10],p:v[11],dn:v[12]??v[0]}));
// drobná místa podle plánku aplikace Costa: [paluba, x, z v metrech, druh, upřesnění]
const PT=[[3,54,-12,'wc','Ženy, muži i bezbariérové'],[3,-105,-9,'wc','Muži'],[3,-104,9,'wc','Ženy'],[4,57,-9.2,'wc','Muži'],[4,57,9.2,'wc','Ženy'],[4,-41.5,7.5,'wc','Ženy, muži i bezbariérové'],[4,-97.5,-7.8,'wc','Muži'],[4,-97.5,7.8,'wc','Ženy a bezbariérové'],[5,59,-13,'wc','Ženy'],[5,59,13,'wc','Muži'],[5,-20.9,-6.6,'wc','Ženy, muži i bezbariérové'],[5,-91,-7.6,'wc','Ženy a muži'],[9,-33.8,-11,'wc','Ženy a muži'],[9,-97,17,'wc','Muži a bezbariérové'],[9,-97,-17,'wc','Ženy'],[10,-35.5,-6,'wc','Bezbariérové'],[10,-35.5,5.6,'wc','Muži'],[11,61.5,-9.5,'wc','Ženy a bezbariérové'],[11,62,-2.5,'wc','Muži a bezbariérové'],[11,-97,-11.5,'wc','Muži'],[11,-97,11.5,'wc','Ženy a bezbariérové'],[12,63,-3,'wc','Ženy, muži i bezbariérové'],[12,69,7,'wc','Ženy'],
[3,71.8,-15.6,'smoke'],[3,28.5,-15.6,'smoke'],[3,28.5,15.6,'smoke'],[9,-116.5,13,'smoke'],[10,-28,-17,'smoke'],[10,-28,17,'smoke'],[10,-95,-17,'smoke'],[10,-95,17,'smoke'],[11,-25,14.6,'smoke'],
[1,51.6,15.6,'exit',' Další výstup je o palubu níž, na palubě 0.'],[2,-22.8,15.6,'exit'],[3,23.7,-15.6,'exit'],[3,23.7,15.6,'exit'],[11,55.3,-2,'mlift'],[12,55.3,-2,'mlift']];
const PN={wc:'Toalety',smoke:'Kuřácká zóna',exit:'Výstup z lodi',mlift:'Malý výtah'};
// česky, co to je; názvy samotné jsou v originále jako na lodi a v aplikaci Costa
const CZ={"Sport Area": "Víceúčelové hřiště", "Outdoor Jogging Track": "Běžecká dráha", "Solarium": "Sluneční paluba", "Toboga": "Tobogán", "Sunset Lounge Bar": "Bar s výhledem na západ slunce", "Beauty Spa Solemio, horní patro": "Lázně a procedury", "Beauty Spa Solemio": "Lázně a wellness", "Beauty Salon Solemio": "Kosmetický salon", "Élite Suite&Club Restaurant": "Klidná restaurace", "Outdoor Squok Area": "Venkovní dětská zóna", "Lido Belvedere": "Bazén s tobogánem", "Area Gym": "Posilovna", "Ca’ d’Oro Restaurant, horní patro": "Bufet", "Ca’ d’Oro Restaurant": "Bufet", "Pummid’Oro Pizzeria": "Pizzerie", "Squok Club": "Dětský klub", "Squok Baby Area": "Herna pro nejmenší", "Solarium, paluba 10": "Lehátka na slunci", "Balcony Lido dell’Ondina": "Balkon nad bazénem", "Lido di Porpora": "Zadní bazén", "Aperol Spritz Bar": "Bar u zadního bazénu", "The Salty Beach Street Food": "Burgery u bazénu", "Lido dell’Ondina": "Hlavní bazén", "Bar dell’Ondina": "Bar u hlavního bazénu", "Teatro Hortensia, 3. patro": "Divadlo", "Teatro Hortensia, 2. patro": "Divadlo", "Teatro Hortensia": "Divadlo", "Galleria Shops": "Obchody", "Biblioteca della Rosa": "Knihovna", "Sushino at Costa": "Sushi bistro", "Costa Shop": "Suvenýry", "Sala Carte": "Karetní salonek", "C-Dream": "Rezervace další plavby", "My Land Shop": "Pult výletů", "My Tours": "Pult výletů", "Palatino Grand Bar": "Hlavní bar s parketem", "Arcade Games Room": "Herna", "Gelateria Amarillo": "Zmrzlina a čokoláda", "Casino El Dorado": "Kasino", "Teppanyaki Restaurant": "Japonský gril", "Pompadour Lounge": "Taneční sál", "Camelot Wine Bar": "Vinný a piano bar", "Molière Bar": "Salonek s barem na zádi", "Duca d’Orléans, horní patro": "Hlavní restaurace", "Duca d’Orléans": "Hlavní restaurace", "Duca di Borgogna, horní patro": "Hlavní restaurace", "Duca di Borgogna": "Hlavní restaurace", "Archipelago": "Zážitková restaurace", "Discoteca Etoile": "Diskotéka", "Cappella": "Kaple", "Faberge Meeting Room": "Zasedací místnost", "Credit Card Registration": "Registrace platební karty", "My Moments Photo Store": "Fotogalerie", "My Photo Shades": "Focení na přání", "Atrio dei Diamanti": "Atrium a Dei Diamanti Bar", "C|Club Point": "Věrnostní klub", "Reception": "Recepce", "Elemis Boutique": "Kosmetika", "Hospital": "Nemocnice"};for(const v of V)v.cz=CZ[v.n]||'';
export const VENUES=[...V.filter(v=>v.n),...PT.map(([d,x,z,k,t],i)=>({id:1000+i,d,dn:d,x0:x-1.6,x1:x+1.6,z0:z-1.6,z1:z+1.6,k:'none',ic:k==='mlift'?'lift':k,n:PN[k],cz:{wc:'Toilet',smoke:'Smoking Area',exit:'Exit',mlift:'Elevator'}[k],c:'',pt:1,p:3.6,li:[],t:k==='wc'?t+', '+(Math.abs(z)<4?'uprostřed':z<0?'na levoboku':'na pravoboku')+'.':k==='smoke'?'Místo na otevřené palubě, kde je podle aplikace Costa kouření povolené.':k==='exit'?'Tudy se v přístavu vychází na břeh. Který výstup je zrovna otevřený, řekne posádka.'+(t||''):'Jezdí jen mezi palubami 11 a 12. Hodí se, když nechcete po schodech na horní patro lázní nebo do Sunset Lounge Baru.'}))];
export const TYPES={i:['Vnitřní kajuta','#f4d98b'],o:['Kajuta s oknem','#f0923a'],b:['Kajuta s balkonem','#1f74b5'],m:['Mini apartmá','#f3b0a4'],s:['Apartmá','#d4566f'],g:['Velké apartmá','#9c3f45']};
export const CAB=new Map();for(const d in window.CABINS)for(const r of window.CABINS[d])CAB.set(r[0],{no:r[0],d:+d,x:r[1],z:r[2],w:r[3],h:r[4],t:r[5]});

/* ---------- tvar trupu ---------- */
export const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),mix=(a,b,t)=>a+(b-a)*t,ss=(a,b,v)=>{const t=cl((v-a)/(b-a));return t*t*(3-2*t)};
export const bowX=s=>mix(130,145.3,Math.pow(s,1.25)),sternX=s=>mix(-140,-145.5,Math.pow(s,.7));
export function hullHW(x,s){const x0=mix(58,104,Math.pow(s,.75)),t=cl((x-x0)/(bowX(s)-x0)),b=1-Math.pow(t,mix(1.45,1.75,s)),ts=cl((sternX(s)+8-x)/8);return Math.max(0,17.5*b*(1-.36*ts))}
export const TOP=21.6;export const hullTop=x=>mix(14.4,TOP,ss(95,107,x));
export const hullProf=(y,x1,inset=.2)=>{const s=cl(y/TOP),a=[],x0=sternX(s)+inset,xe=Math.min(x1??999,bowX(s)-.6);for(let i=0;i<=70;i++){const x=mix(x0,xe,i<8?i/8*.035:.035+(i-8)/62*.965);a.push([x,Math.max(.15,hullHW(x,s)-inset)])}return a};
export const PLATE={1:[hullProf(F(1))],2:[hullProf(F(2))],3:[hullProf(F(3))],4:[hullProf(F(4))],5:[hullProf(F(5))],
6:[[[-138,11],[-130.5,17.75],[112,17.75],[123,8.5]]],7:[[[-135.3,11],[-127.5,17.75],[106.7,17.75],[118.6,8]]],8:[[[-132,11],[-124,17.5],[101.9,17.5],[102,21.2],[108.2,21.2],[113.7,12]]],
9:[[[-129,10.5],[-121.5,19],[-24.8,19],[-24,17.6],[102,17.6],[102.1,21.6],[108,21.6],[114.6,12]]],10:[[[-106,18.9],[-25,18.9],[-24,18.2],[100,18.2],[108.7,9]]],
11:[[[-104,13.5],[-102,15.5],[-66.4,15.5],[-66,12.9],[-28,12.9],[-24.6,16.5],[32,16.5],[33,17.6],[93.5,17.6],[103.8,9]]],
12:[[[-100.2,10],[-95,12.9],[-27.6,12.9],[-22.2,9]],[[32.1,16.4],[88,16.4],[97.9,6]]],14:[[[34.4,10.2],[63.8,10.2],[64,16.4],[86,16.4],[93,8.5]]]};
export const HOLE={10:[-18.6,10.3,9.8],11:[-23.3,11,10.4]};
/* otvory přes patra podle palubního plánu (polovina obrysu, druhá je zrcadlově) */
const sym=(...p)=>[...p,...p.slice().reverse().filter(q=>q[1]).map(([x,z])=>[x,-z])],arc=(cx,r,a,b,n)=>[...Array(n+1)].map((_,i)=>{const t=a+(b-a)*i/n;return[cx+r*Math.cos(t),r*Math.sin(t)]});
const A1=sym([22.4,0],[23.2,2.9],[24.6,4.5],[27.3,3.9],[30.4,4.4],[30.4,6.5],[36.9,6.5],[37.8,5.6],[39.5,5.6]),A2=sym([32.2,0],[32.2,4.9],[34.4,6.9],[37.3,6.9],[38.1,5.6],[39.5,5.6]),A3=sym([32.1,0],[32.1,4.8],[32.9,5.6],[39.5,5.6]);
const TH=r=>sym(...arc(75,r,Math.PI,Math.PI/2,10).map(([x,z])=>[x,Math.abs(z)<.01?0:z]),[85.6,r],[85.8,10.2],[96.6,10.2]);
export const VOID={4:[A1,TH(7.1),sym([-14.4,1.1],[-11.9,4.9],[2.8,4.9],[4.1,2.4],[3.1,1.1]),sym([-132.2,0],[-135.1,3.1],[-132,6.2],[-116.4,6.2],[-113,2.8])],5:[A1,TH(6.9)],6:[A2],7:[A2],8:[A2],9:[A3],10:[A3,sym([-87.2,2.2],[-87.7,4.3],[-86,7],[-82.5,7],[-80,3])]};
const inP=(P,x,z)=>{let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++)if((P[i][1]>z)!==(P[j][1]>z)&&x<(P[j][0]-P[i][0])*(z-P[i][1])/(P[j][1]-P[i][1])+P[i][0])c=!c;return c};
export const inVoid=(d,x,z,m=0)=>!!VOID[d]?.some(P=>inP(P,x,z)||m&&[...Array(8)].some((_,i)=>inP(P,x+m*Math.cos(i*.785),z+m*Math.sin(i*.785))));
// prostory přes více palub: spodní paluba, patra nad ní, výřez [x0,x1,z0,z1], rovina řezu
export const TALL=[{n:'Atrio dei Diamanti',d:3,up:[4,5,6,7,8,9,10,11],b:[21,41.4,-9.7,9.7],zc:5.75,h:29,th:-.86},{n:'Teatro Hortensia',d:3,up:[4,5],b:[60.6,97,-15.6,15.6],zc:.1,h:10.5,th:-.62},{n:'Duca di Borgogna',d:3,up:[4],b:[-21.6,15.2,-9.6,9.6],zc:3.3,h:7,th:.35},{n:'Duca d’Orléans',d:3,up:[4],b:[-142,-107,-13.4,13.4],zc:4.4,h:7,th:.4},{n:'Ca’ d’Oro Restaurant',d:9,up:[10],b:[-100.2,-76.2,-12.4,12.4],zc:5,h:7,th:.3},{n:'Lido dell’Ondina',d:9,up:[10,11],b:[-24.5,12.6,-17.6,17.6],zc:7.6,h:12,th:-.45}];
export const tallOf=v=>v&&TALL.find(t=>v.n&&(v.n.startsWith(t.n)||t.n==='Lido dell’Ondina'&&v.n==='Balcony Lido dell’Ondina'||t.n==='Ca’ d’Oro Restaurant'&&v.n.startsWith('Pummid')));
export function plateHW(d,x){let m=0;for(const pr of PLATE[d])for(let i=1;i<pr.length;i++){const a=pr[i-1],b=pr[i];if(x>=a[0]&&x<=b[0])m=Math.max(m,mix(a[1],b[1],(x-a[0])/((b[0]-a[0])||1)))}return m}
for(const c of CAB.values()){const lim=Math.min(plateHW(c.d,c.x-c.w/2),plateHW(c.d,c.x+c.w/2))-.35,s=Math.sign(c.z)||1,a=Math.abs(c.z);if(lim>3&&a+c.h/2>lim){const i=a-c.h/2;if(lim-i>1.6){c.h=lim-i;c.z=s*(i+c.h/2)}else{c.z=s*(lim-c.h/2)}}}

/* ---------- chodby: [x0,x1,z0,z1] v metrech ---------- */
export const HALL={};
{const zi=8.4,fwd=[[39.2,42,-zi,zi],[51.1,53.1,-zi,zi],[39.2,53.1,-2.95,2.95]],aft=[[-100.4,-92.8,-2.65,2.65],[-94.6,-91.9,-zi,zi]],mid=[[-37.1,-22,-2.65,2.65],[-23.7,-22,-zi,zi]];
 // [začátek a konec podélných chodeb, příčné chodby, vnitřní chodby] v souřadnicích plánu
 const D={1:[194,1352,[],[]],2:[148,1421,[[148,156.6],[1336.7,1344.3]],[]],6:[250.5,1388,[[250.5,257],[1002,1008],[1305.8,1311.3],[1382.8,1388.7]],[[747,1008]]],7:[263,1365,[[263,270.7],[1360,1365]],[]],8:[280,1319,[[280,285.4]],[]],9:[935,1355,[[935,940],[1348.8,1355.5]],[]],10:[934.5,1313,[[934.5,941.5],[1150,1155],[1306,1313.5]],[[1150,1266]]],11:[1010,1125,[],[]]};
 for(const d of NOS){const L=HALL[d]=[];if(d<12){L.push(...fwd,...aft);if(d!==11)L.push(...mid)}const q=D[d];if(!q)continue;const[z0,z1]=d<3?[8.4,10.05]:[8.3,9.55],a=px(d,q[0]),b=px(d,q[1]);L.push([a,b,-z1,-z0],[a,b,z0,z1]);for(const[m,n]of q[2])L.push([px(d,m),px(d,n),-z1,z1]);for(const[m,n]of q[3])L.push([px(d,m),px(d,n),-2.95,-1.2])}
 HALL[9].push([px(9,938),px(9,1010),-2.6,2.6],[px(9,1000),39.4,-2.6,2.6]);HALL[10].push([px(10,938),39.4,-2.9,2.9]);
 HALL[4].push([px(4,290),px(4,1185),-14.2,-10.45],[px(4,290),px(4,1185),10.45,14.2]);
 HALL[5].push([px(5,968),39.4,-6.4,6.4]);HALL[3].push([20,39.4,-2.9,2.9])}
export const inHall=(d,x,z)=>HALL[d].some(r=>x>r[0]&&x<r[1]&&z>r[2]&&z<r[3]);
// dveře: ta strana kajuty, která vede do chodby
export function door(c){if(c.dr!==undefined)return c.dr;const m=(c.no>>1)&1?1:-1;for(const g of[.45,1,1.8,3])for(const[a,b]of(Math.abs(c.z)>9.2?[[0,-Math.sign(c.z)],[0,Math.sign(c.z)],[-1,0],[1,0]]:[[0,Math.sign(c.z)],[0,-Math.sign(c.z)],[-1,0],[1,0]]))for(const mm of[m,-m]){const W=a?c.h:c.w,o=mm*(W>1.7?-W/2+.64:0),dx=b?o:0,dz=a?o:0,x=c.x+a*(c.w/2+g)+dx,z=c.z+b*(c.h/2+g)+dz;if(inHall(c.d,x,z))return c.dr={x:c.x+a*c.w/2+dx,z:c.z+b*c.h/2+dz,a,b,m:mm,ox:x,oz:z}}return c.dr=null}
// nejkratší cesta chodbami k výtahům (mřížka 0,45 m, co nejméně zatáček)
export function route(c){const o=door(c)||{x:c.x,z:c.z,ox:c.x,oz:c.z,far:1};const S=.45,X0=-150,Z0=-16,nx=670,nz=72,free=new Uint8Array(nx*nz);for(const r of HALL[c.d])for(let i=Math.ceil((r[0]-X0)/S);X0+i*S<=r[1];i++)for(let j=Math.ceil((r[2]-Z0)/S);Z0+j*S<=r[3];j++)free[j*nx+i]=1;
 const near=(x,z,R=4)=>{let b=-1,m=99;const i0=Math.round((x-X0)/S),j0=Math.round((z-Z0)/S);for(let i=i0-R;i<=i0+R;i++)for(let j=Math.max(0,j0-R);j<=Math.min(nz-1,j0+R);j++)if(free[j*nx+i]){const e=Math.hypot(i-i0,j-j0);if(e<m){m=e;b=j*nx+i}}return b};
 const goal=new Map();for(const[n,x]of[['předních',46.5],['středních',-27.7],['zadních',-97.7]])for(const z of[-1.8,1.8]){const k=near(x,z);if(k>=0&&!(c.d===11&&n==='středních'))goal.set(k,n)}
 const st=near(o.ox,o.oz,o.far?20:4);if(st<0)return null;const DV=[1,-1,nx,-nx],dist=new Float64Array(nx*nz*4).fill(1e9),prev=new Int32Array(nx*nz*4).fill(-1),H=[];
 const push=(v,k)=>{H.push([v,k]);let i=H.length-1;while(i){const p=i-1>>1;if(H[p][0]<=H[i][0])break;[H[p],H[i]]=[H[i],H[p]];i=p}},pop=()=>{const t=H[0],l=H.pop();if(H.length){H[0]=l;let i=0;for(;;){let m=i;const a=2*i+1;if(a<H.length&&H[a][0]<H[m][0])m=a;if(a+1<H.length&&H[a+1][0]<H[m][0])m=a+1;if(m===i)break;[H[m],H[i]]=[H[i],H[m]];i=m}}return t};
 for(let q=0;q<4;q++){dist[st*4+q]=0;push(0,st*4+q)}
 let end=-1;while(H.length){const[v,k]=pop();if(v>dist[k])continue;const cell=k>>2,q=k&3;if(goal.has(cell)){end=k;break}for(let e=0;e<4;e++){const n=cell+DV[e];if(!free[n])continue;const wall=(free[n+1]?0:.12)+(free[n-1]?0:.12)+(free[n+nx]?0:.12)+(free[n-nx]?0:.12),w=v+1+wall+(e===q?0:2.5);const m=n*4+e;if(w<dist[m]){dist[m]=w;prev[m]=k;push(w,m)}}}
 if(end<0)return null;const pts=[];let k=end;while(k>=0){const a=k>>2;pts.push([X0+a%nx*S,Z0+Math.floor(a/nx)*S]);k=prev[k]}pts.push([o.x,o.z]);
 const out=[pts[0]];for(let i=1;i<pts.length-1;i++){const a=out[out.length-1],b=pts[i],n=pts[i+1];if(Math.abs((b[0]-a[0])*(n[1]-b[1])-(b[1]-a[1])*(n[0]-b[0]))>1e-4)out.push(b)}out.push(pts[pts.length-1]);
 let len=0;for(let i=1;i<out.length;i++)len+=Math.hypot(out[i][0]-out[i-1][0],out[i][1]-out[i-1][1]);return {pts:out,len:Math.round(len),lift:goal.get(end>>2)}}

/* ---------- co je nad a pod ---------- */
export function around(c,dir){const n=NOS[idx(c.d)+dir];if(!n)return null;for(const o of CAB.values())if(o.d===n&&Math.abs(o.x-c.x)<o.w/2+.1&&Math.abs(o.z-c.z)<o.h/2)return `kajuta ${o.no}`;const v=V.find(v=>v.d===n&&v.n&&v.k!=='none'&&c.x>v.x0&&c.x<v.x1&&c.z>v.z0&&c.z<v.z1);return v?v.n:inHall(n,c.x,c.z)?'chodba':'zázemí nebo volná paluba'}
export function place(c){return {side:Math.abs(c.z)<2.6?'v ose lodi':c.z<0?'vlevo (levobok)':'vpravo (pravobok)',part:c.x>40?'vpředu':c.x<-55?'vzadu':'uprostřed'}}

export {V};

// oblasti, které jsou na plánu prázdné (zázemí posádky, kuchyně, strojovny): v modelu plný blok
const Z=(d,...r)=>r.map(q=>[px(d,q[0]),px(d,q[2]),py(d,q[1]),py(d,q[3])]);
export const SOLID={1:Z(1,[190,1015,1380,1196]),2:Z(2,[150,684,1428,862]),3:Z(3,[308,421,652,462],[308,528,652,569],[392,462,652,528],[1346,421,1428,569]),4:Z(4,[492,196,592,230],[1356,122,1480,268]),5:Z(5,[1314,1030,1440,1176],[536,1064,601,1142],[595,1047,639,1064],[601,1064,639,1142],[601,1142,637,1153],[573,1027,652,1046],[414,1027,441,1066],[414,1069,436,1078]),6:Z(6,[250,808,1390,954]),7:Z(7,[262,584,1366,730]),8:Z(8,[280,359,1336,505]),9:Z(9,[935,111,1355,257]),10:Z(10,[934,1018,1318,1166],[500,1046,638,1138],[380,1033,411,1066],[380,1118,411,1152],[683,1059,705,1081],[683,1103,705,1112]),11:Z(11,[1012,762,1126,916],[490,800,596,880]),12:Z(12,[386,577,434,628],[1031,563,1101,643],[1031,643,1080,651]),14:[]};
// plné bloky uvnitř podniků (kuchyně, zázemí)
export const BLK={5:Z(5,[472,1089,520,1124]),9:Z(9,[512,123,656,245])};
export const inBlk=(d,x,z,m=0)=>!!BLK[d]?.some(r=>x>r[0]-m&&x<r[1]+m&&z>r[2]-m&&z<r[3]+m);
export const LIFTS=d=>d===12||d===14?[]:[[46.5,3,'přední'],[-27.7,2,'střední'],[-97.7,2,'zadní']].filter(l=>!(d===11&&l[0]===-27.7));
export const ATR=[29.6,38.9,-6.6,6.6];
