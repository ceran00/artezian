// ARTezian veri dosyası (index.html bunu <script src="data.js"> ile yükler)
// AKIM: id|ad|başlangıç|bitiş|renk tonu (hue)|Wikipedia (en) başlığı ya da tr:Başlık|kısa açıklama|youtube id'leri (virgülle)
const MOVEMENTS_RAW = `
proto|Proto-Rönesans|1280|1400|30|Proto-Renaissance|Gotik dönemin sonunda resme hacim, duygu ve doğallık geri gelir; Giotto ile Rönesans'ın tohumları atılır.|6dt3AgiKg_I,S8xwNjq6s4s,bh5IdL8f17s
erken|Erken Rönesans|1400|1490|12|Italian Renaissance|Floransa merkezli; doğrusal perspektif, antik çağa dönüş ve Medici hamiliğiyle sanatın yeniden doğuşu.|KRrzSJhuxQ8,XJ_KwIjFEa4
kuzey|Kuzey Rönesansı|1420|1600|200|Northern Renaissance|Flandre ve Almanya'da yağlıboyanın ustalaşması; mikroskobik ayrıntı, gündelik hayat ve ahlak dersleri.|
yuksek|Yüksek Rönesans|1490|1527|0|High Renaissance|Leonardo, Michelangelo ve Raffaello ile klasik uyum ve idealizmin zirvesi; Roma ve Venedik öne çıkar.|
manyer|Maniyerizm|1520|1600|300|Mannerism|Rönesans dengesinden bilinçli sapma: uzatılmış figürler, yapay pozlar, gerilimli kompozisyonlar.|
barok|Barok|1600|1730|350|Baroque|Işık-gölge dramı, hareket ve duygusal yoğunluk; Karşı Reform ve mutlak monarşilerin sanatı.|
hollanda|Hollanda Altın Çağı|1600|1700|45|Dutch Golden Age|Protestan, burjuva Hollanda'da iç mekânlar, portreler, manzaralar ve natürmortlar; sanat piyasası doğar.|
rokoko|Rokoko|1720|1780|330|Rococo|Pastel renkler, zarafet, aşk ve eğlence sahneleri; Fransız aristokrasisinin hafif ve süslü üslubu.|
neoklasik|Neoklasisizm|1760|1840|210|Neoclassicism|Antik Yunan-Roma'ya dönüş; erdem, akıl ve sade çizgi. Fransız Devrimi ve Napolyon'un resmî dili.|
romantizm|Romantizm|1790|1850|260|Romanticism|Akla karşı duygu, doğanın yüceliği, tarih ve karanlık; bireyin iç dünyası sahneye çıkar.|
barbizon|Barbizon Okulu|1830|1870|95|Barbizon school|Fontainebleau ormanında açık havada manzara; köylü hayatı. Empresyonizmin habercisi.|
realizm|Realizm|1840|1890|25|Realism (art movement)|İdealleştirmeden gündelik hayat, emek ve sıradan insanlar; Courbet'nin "görmediğim meleği çizmem"i.|
akademik|Akademik Sanat|1830|1900|185|Academic art|Paris Salonu ve akademilerin kusursuz teknikli, mitolojik/tarihî konulu resmî üslubu.|
oryantalizm|Oryantalizm|1830|1915|38|Orientalism|Batılı ressamların Doğu'yu (Osmanlı, Kuzey Afrika) egzotik ve sahnelenmiş biçimde betimlemesi.|
prerafael|Prerafaelitler|1848|1900|150|Pre-Raphaelite Brotherhood|Raffaello öncesi saflığa dönüş; edebî konular, parlak renkler, doğaya sadakat. İngiltere.|
empresyonizm|Empresyonizm|1867|1890|195|Impressionism|Işığın ve anın izlenimi; açık havada hızlı fırça, Salon'a karşı bağımsız sergiler.|y7__GpJbT4A
postemp|Post-Empresyonizm|1886|1905|55|Post-Impressionism|Empresyonizmin ötesi: yapı (Cézanne), duygu (Van Gogh), sembol (Gauguin), bilim (Seurat).|
sembolizm|Sembolizm|1880|1910|280|Symbolism (movement)|Görünenin ardındaki rüya, mit, ölüm ve ruh hâlleri; materyalizme tepki.|
artnouveau|Art Nouveau / Viyana Secession|1890|1915|120|Art Nouveau|Organik kıvrımlar, süsleme ve sanat-zanaat birliği; Viyana'da Klimt'in Secession'u.|
ekspresyonizm|Ekspresyonizm|1905|1925|5|Expressionism|Dış dünya yerine iç duygu: çarpıtılmış biçimler, sert renkler, kaygı ve isyan.|
fovizm|Fovizm|1904|1910|20|Fauvism|"Vahşi hayvanlar": doğadan bağımsız, saf ve yoğun renkler. Matisse öncülüğünde.|
kubizm|Kübizm|1907|1922|220|Cubism|Nesneyi parçalara ayırıp birden çok bakış açısından aynı anda göstermek; Picasso ve Braque.|
soyut|Erken Soyut Sanat|1910|1940|240|Abstract art|Figürden tamamen kopuş: renk, çizgi ve geometri kendi başına anlam taşır.|
konstruktivizm|Konstrüktivizm|1915|1934|355|Constructivism (art)|Devrim Rusya'sında sanatı topluma hizmet eden yapı, tasarım ve mühendisliğe dönüştürme.|
dada|Dada|1916|1924|60|Dada|Birinci Dünya Savaşı'nın saçmalığına karşı anti-sanat: hazır nesne, rastlantı, provokasyon.|
surrealizm|Sürrealizm|1924|1966|290|Surrealism|Bilinçaltı, rüya ve Freud; mantığın dışındaki imgeler.|
amerikan|Amerikan Gerçekçiliği|1900|1970|170|American realism|Modern Amerika'nın şehirleri, yalnızlığı ve kırsalı; figüratif gelenek.|
soyutexp|Soyut Ekspresyonizm|1943|1965|340|Abstract expressionism|New York Okulu: dev tuvaller, jest (Pollock) ve renk alanları (Rothko). Sanatın merkezi Paris'ten New York'a.|
popart|Pop Art|1955|1975|315|Pop art|Tüketim kültürü, reklam, çizgi roman ve ünlüler sanat konusu olur.|
cagdas|Çağdaş Sanat|1970|2026|205|Contemporary art|Performans, sokak sanatı, enstalasyon ve aktivizm; tek bir üslup yerine çoğulluk.|
futurizm|Fütürizm|1909|1944|28|Futurism|Hız, makine, şehir ve modern hayatın dinamizmi; İtalya'da Marinetti'nin 1909 manifestosuyla doğar.|
bauhaus|Bauhaus|1919|1933|210|Bauhaus|Weimar, Dessau ve Berlin'de sanat, zanaat ve endüstriyi birleştiren okul; modern tasarım ve mimarinin temeli.|
minimalizm|Minimalizm|1960|1975|75|Minimalism|Sanatı en yalın geometrik biçimlere, seri üretim malzemelere ve mekâna indirger; "ne görüyorsan o".|
kavramsal|Kavramsal Sanat|1965|1985|135|Conceptual art|Fikir nesneden önemlidir: dil, belge, eylem, performans ve talimatlar eserin kendisi olur.|
sokak|Neo-Ekspresyonizm ve Sokak Sanatı|1978|2026|8|Neo-expressionism|Kavramsal soğukluğa tepki olarak figüre ve ekspresif boyaya dönüş; metro, duvar ve sokak sanat mekânı olur.|
ukiyoe|Ukiyo-e (Japon Baskı)|1660|1900|175|Ukiyo-e|"Yüzen dünyanın resimleri": Japon ahşap baskıları. Empresyonistleri ve Van Gogh'u derinden etkiledi.|
turk|Osmanlı ve Türk Sanatı|1860|2026|15|Turkish art|Batılı tarzda resmin Osmanlı'ya girişi, Sanayi-i Nefise, Cumhuriyet kuşakları ve günümüz Türk sanatçıları.|
`;

// SANATÇI: id|ad|doğum|ölüm (boş=yaşıyor)|akımlar (ilki ana)|yerler (Şehir 1850-1860;...)|ilişkiler (id:tip,...)|eserler (en başlık;...)|wiki (en, ad farklıysa)|youtube|x=sanatçı değil
// İlişki tipleri: u=hocası, f=arkadaşı, r=rakibi, e=etkilendiği, a=aile/partner, c=birlikte çalıştığı, p=hamisi
const ARTISTS_RAW = `
cimabue|Cimabue|1240|1302|proto|Floransa 1260-1302;Roma 1272-1272||Maestà of Santa Trinita;Crucifix (Cimabue, Santa Croce)||
duccio|Duccio|1255|1319|proto|Siena 1278-1319||Maestà (Duccio);Rucellai Madonna|Duccio|
giotto|Giotto di Bondone|1267|1337|proto|Floransa 1280-1337;Assisi 1290-1300;Roma 1300-1300;Padova 1303-1306;Napoli 1328-1333|cimabue:u,dante:f|Lamentation (The Mourning of Christ);Scrovegni Chapel;Ognissanti Madonna|Giotto|
dante|Dante Alighieri|1265|1321|proto|Floransa 1265-1302;Verona 1312-1318;Ravenna 1318-1321||Divine Comedy;La Vita Nuova||S8xwNjq6s4s|x
petrarca|Francesco Petrarca|1304|1374|proto|Avignon 1312-1353;Milano 1353-1361;Venedik 1362-1367;Padova 1368-1374|dante:e|Il Canzoniere|Petrarch|bh5IdL8f17s|x
boccaccio|Giovanni Boccaccio|1313|1375|proto|Napoli 1327-1340;Floransa 1341-1375|petrarca:f,dante:e|The Decameron|Giovanni Boccaccio|bh5IdL8f17s|x
brunelleschi|Filippo Brunelleschi|1377|1446|erken|Floransa 1377-1446;Roma 1402-1404|donatello:f|Florence Cathedral;Ospedale degli Innocenti||
donatello|Donatello|1386|1466|erken|Floransa 1386-1443;Roma 1430-1433;Padova 1443-1453;Floransa 1454-1466|lorenzo:p|David (Donatello);Penitent Magdalene (Donatello);Equestrian statue of Gattamelata||
fraangelico|Fra Angelico|1395|1455|erken|Floransa 1418-1445;Roma 1445-1455||Annunciation (Fra Angelico, San Marco)||
uccello|Paolo Uccello|1397|1475|erken|Floransa 1397-1475||The Battle of San Romano;Saint George and the Dragon (Uccello)||
masaccio|Masaccio|1401|1428|erken|Floransa 1417-1428;Roma 1428-1428|brunelleschi:e|Holy Trinity (Masaccio);The Tribute Money||
filippolippi|Filippo Lippi|1406|1469|erken|Floransa 1406-1452;Prato 1452-1466|masaccio:e|Madonna and Child with two Angels||
pierodellafrancesca|Piero della Francesca|1415|1492|erken|Floransa 1439-1440;Arezzo 1452-1466;Urbino 1469-1474||The Flagellation of Christ;The Baptism of Christ (Piero della Francesca);Diptych of the Duke and Duchess of Urbino||
giovannibellini|Giovanni Bellini|1430|1516|erken|Venedik 1430-1516|mantegna:a|San Zaccaria Altarpiece;Portrait of Doge Leonardo Loredan||
mantegna|Andrea Mantegna|1431|1506|erken|Padova 1441-1460;Mantova 1460-1506||Lamentation of Christ (Mantegna);Camera degli Sposi||
verrocchio|Andrea del Verrocchio|1435|1488|erken|Floransa 1435-1486;Venedik 1486-1488||The Baptism of Christ (Verrocchio and Leonardo);David (Verrocchio)||
botticelli|Sandro Botticelli|1445|1510|erken|Floransa 1445-1481;Roma 1481-1482;Floransa 1482-1510|filippolippi:u,lorenzo:p|The Birth of Venus;Primavera (Botticelli);Adoration of the Magi (Botticelli, 1475)|Sandro Botticelli|DGhO_PCe2jM
perugino|Pietro Perugino|1446|1523|erken|Floransa 1470-1500;Roma 1479-1482;Perugia 1500-1523|verrocchio:u|Delivery of the Keys||
ghirlandaio|Domenico Ghirlandaio|1448|1494|erken|Floransa 1448-1481;Roma 1481-1482;Floransa 1482-1494||An Old Man and his Grandson;Tornabuoni Chapel||
lorenzo|Lorenzo de' Medici|1449|1492|erken|Floransa 1449-1492||||XJ_KwIjFEa4|x
campin|Robert Campin|1375|1444|kuzey|Tournai 1406-1444||Mérode Altarpiece||
vaneyck|Jan van Eyck|1390|1441|kuzey|Lahey 1422-1425;Lille 1425-1429;Bruges 1430-1441|campin:e|Arnolfini Portrait;Ghent Altarpiece;Portrait of a Man (Self Portrait?);The Madonna of Chancellor Rolin|Jan van Eyck|hgO9cqz-MQ0
vanderweyden|Rogier van der Weyden|1399|1464|kuzey|Tournai 1427-1432;Brüksel 1435-1464|campin:u,vaneyck:e|The Descent from the Cross (van der Weyden);Portrait of a Lady (van der Weyden)||
memling|Hans Memling|1430|1494|kuzey|Brüksel 1459-1464;Bruges 1465-1494|vanderweyden:u|The Last Judgment (Memling)||
bosch|Hieronymus Bosch|1450|1516|kuzey|'s-Hertogenbosch 1450-1516||The Garden of Earthly Delights;The Haywain Triptych;The Temptation of St. Anthony (Bosch triptych);The Seven Deadly Sins and the Four Last Things||HgAv3YjdbDc
grunewald|Matthias Grünewald|1470|1528|kuzey|Mainz 1510-1526;Isenheim 1512-1516||Isenheim Altarpiece||
durer|Albrecht Dürer|1471|1528|kuzey|Nürnberg 1471-1494;Venedik 1494-1495;Nürnberg 1495-1505;Venedik 1505-1507;Nürnberg 1507-1520;Anvers 1520-1521;Nürnberg 1521-1528|giovannibellini:f,mantegna:e|Melencolia I;Self-Portrait (Dürer, Munich);Young Hare;Knight, Death and the Devil||
cranach|Lucas Cranach the Elder|1472|1553|kuzey|Viyana 1501-1504;Wittenberg 1505-1550|durer:e|Adam and Eve (Cranach);The Fountain of Youth (Cranach)||
altdorfer|Albrecht Altdorfer|1480|1538|kuzey|Regensburg 1505-1538|durer:e|The Battle of Alexander at Issus;Saint George and the Dragon (Altdorfer)||
holbein|Hans Holbein the Younger|1497|1543|kuzey|Basel 1515-1526;Londra 1526-1528;Basel 1528-1532;Londra 1532-1543||The Ambassadors (Holbein);Portrait of the Merchant Georg Gisze;Portrait of Henry VIII||
bruegel|Pieter Bruegel the Elder|1525|1569|kuzey|Anvers 1551-1552;Roma 1552-1554;Anvers 1554-1563;Brüksel 1563-1569|bosch:e|The Hunters in the Snow;The Peasant Wedding;The Harvesters;The Tower of Babel (Bruegel);Landscape with the Fall of Icarus;The Triumph of Death;Netherlandish Proverbs;The Blind Leading the Blind||
leonardo|Leonardo da Vinci|1452|1519|yuksek|Vinci 1452-1466;Floransa 1466-1482;Milano 1482-1499;Floransa 1500-1506;Milano 1506-1513;Roma 1513-1516;Amboise 1516-1519|verrocchio:u,michelangelo:r,machiavelli:f|Mona Lisa;The Last Supper (Leonardo);Lady with an Ermine;Vitruvian Man;Salvator Mundi (Leonardo)||p0Htx7jQYNc
michelangelo|Michelangelo|1475|1564|yuksek|Floransa 1488-1496;Roma 1496-1501;Floransa 1501-1505;Roma 1505-1516;Floransa 1516-1534;Roma 1534-1564|ghirlandaio:u,lorenzo:p,raffaello:r|David (Michelangelo);Sistine Chapel ceiling;The Last Judgment (Michelangelo);Pietà (Michelangelo)||WD_9X7Vfesw
machiavelli|Niccolò Machiavelli|1469|1527|yuksek|Floransa 1469-1527||The Prince||kwShnqCBsr4|x
giorgione|Giorgione|1477|1510|yuksek|Venedik 1490-1510|giovannibellini:u|The Tempest (Giorgione);Sleeping Venus||
raffaello|Raffaello Sanzio|1483|1520|yuksek|Urbino 1483-1500;Perugia 1500-1504;Floransa 1504-1508;Roma 1508-1520|perugino:u,leonardo:e|The School of Athens;Sistine Madonna;Transfiguration (Raphael);Portrait of Baldassare Castiglione|Raphael|doM4VyBrw1A
titian|Tiziano|1488|1576|yuksek|Venedik 1500-1576|giovannibellini:u,giorgione:c|Venus of Urbino;Assumption of the Virgin (Titian);Bacchus and Ariadne (Titian)|Titian|
pontormo|Jacopo Pontormo|1494|1557|manyer|Floransa 1494-1557||Deposition from the Cross (Pontormo)||
parmigianino|Parmigianino|1503|1540|manyer|Parma 1503-1524;Roma 1524-1527;Bologna 1527-1530;Parma 1531-1540||Madonna with the Long Neck;Self-portrait in a Convex Mirror||
bronzino|Agnolo Bronzino|1503|1572|manyer|Floransa 1503-1572|pontormo:u|Venus, Cupid, Folly and Time||
tintoretto|Tintoretto|1518|1594|manyer|Venedik 1518-1594|titian:e|The Last Supper (Tintoretto)||
arcimboldo|Giuseppe Arcimboldo|1526|1593|manyer|Milano 1526-1562;Viyana 1562-1576;Prag 1576-1587;Milano 1587-1593||Vertumnus (painting);Four Seasons (Arcimboldo)||j2hz-sit7hg
veronese|Paolo Veronese|1528|1588|manyer|Verona 1528-1553;Venedik 1553-1588|titian:e|The Wedding at Cana;The Feast in the House of Levi||
elgreco|El Greco|1541|1614|manyer|Kandiye 1541-1567;Venedik 1567-1570;Roma 1570-1576;Toledo 1577-1614|titian:u,tintoretto:e|The Burial of the Count of Orgaz;View of Toledo||
annibale|Annibale Carracci|1560|1609|barok|Bologna 1560-1595;Roma 1595-1609|caravaggio:r|The Beaneater;Farnese Gallery||
orazio|Orazio Gentileschi|1563|1639|barok|Roma 1576-1621;Cenova 1621-1624;Paris 1624-1626;Londra 1626-1639|caravaggio:f|The Lute Player (Orazio Gentileschi)||
caravaggio|Caravaggio|1571|1610|barok|Milano 1584-1592;Roma 1592-1606;Napoli 1606-1607;Malta 1607-1608;Sicilya 1608-1609;Napoli 1609-1610||The Calling of Saint Matthew;Judith Beheading Holofernes (Caravaggio);The Denial of Saint Peter (Caravaggio);Medusa (Caravaggio);Supper at Emmaus (Caravaggio, London);The Conversion of Saint Paul (Caravaggio)||92-DkyRf8Eg
rubens|Peter Paul Rubens|1577|1640|barok|Anvers 1589-1600;Mantova 1600-1608;Roma 1601-1608;Anvers 1609-1640;Paris 1622-1625;Madrid 1628-1629;Londra 1629-1630|caravaggio:e,titian:e,velazquez:f|Daniel in the Lions' Den (Rubens);Hero and Leander (Rubens);Samson and Delilah (Rubens);The Elevation of the Cross;Massacre of the Innocents (Rubens)|Peter Paul Rubens|
hals|Frans Hals|1582|1666|hollanda|Haarlem 1591-1666||The Laughing Cavalier;Malle Babbe||
lastman|Pieter Lastman|1583|1633|hollanda|Roma 1603-1607;Amsterdam 1607-1633|caravaggio:e|||
artemisia|Artemisia Gentileschi|1593|1656|barok|Roma 1593-1612;Floransa 1613-1620;Roma 1620-1626;Venedik 1626-1630;Napoli 1630-1638;Londra 1638-1641;Napoli 1641-1656|orazio:u,caravaggio:e|Judith Slaying Holofernes (Artemisia Gentileschi, Naples);Self-Portrait as the Allegory of Painting;Susanna and the Elders (Artemisia Gentileschi, Pommersfelden)||aFGSRvxy344
latour|Georges de La Tour|1593|1652|barok|Lunéville 1620-1652|caravaggio:e|The Cheat with the Ace of Diamonds;Magdalene with the Smoking Flame||
poussin|Nicolas Poussin|1594|1665|barok|Paris 1612-1624;Roma 1624-1640;Paris 1640-1642;Roma 1642-1665||Et in Arcadia ego (Poussin);The Abduction of the Sabine Women (Poussin)||
vangoyen|Jan van Goyen|1596|1656|hollanda|Leiden 1596-1632;Lahey 1632-1656||View of Dordrecht from the North||
bernini|Gian Lorenzo Bernini|1598|1680|barok|Roma 1606-1680;Paris 1665-1665||Ecstasy of Saint Teresa;Apollo and Daphne (Bernini);The Rape of Proserpina||
zurbaran|Francisco de Zurbarán|1598|1664|barok|Sevilla 1626-1658;Madrid 1658-1664|velazquez:f|Agnus Dei (Zurbarán);Still Life with Lemons, Oranges and a Rose||
vandyck|Anthony van Dyck|1599|1641|barok|Anvers 1599-1621;Cenova 1621-1627;Anvers 1627-1632;Londra 1632-1641|rubens:u|Charles I at the Hunt||
velazquez|Diego Velázquez|1599|1660|barok|Sevilla 1599-1623;Madrid 1623-1660;Roma 1629-1631;Roma 1649-1651||Las Meninas;Portrait of Innocent X;The Surrender of Breda;Rokeby Venus;The Spinners|Diego Velázquez|NJDB_k6374Y
lorrain|Claude Lorrain|1600|1682|barok|Roma 1613-1682|poussin:f|Seaport with the Embarkation of the Queen of Sheba||
rembrandt|Rembrandt|1606|1669|hollanda|Leiden 1606-1631;Amsterdam 1631-1669|lastman:u,lievens:f,rubens:e,caravaggio:e|The Night Watch;The Anatomy Lesson of Dr. Nicolaes Tulp;The Storm on the Sea of Galilee;The Return of the Prodigal Son (Rembrandt);Self-Portrait with Two Circles||YzDPw35NLFY
lievens|Jan Lievens|1607|1674|hollanda|Leiden 1607-1631;Londra 1632-1635;Anvers 1635-1644;Amsterdam 1644-1674|lastman:u|||
murillo|Bartolomé Esteban Murillo|1617|1682|barok|Sevilla 1617-1682;Madrid 1648-1650|velazquez:e|The Young Beggar||
fabritius|Carel Fabritius|1622|1654|hollanda|Amsterdam 1641-1650;Delft 1650-1654|rembrandt:u|The Goldfinch (painting)||
steen|Jan Steen|1626|1679|hollanda|Leiden 1626-1649;Lahey 1649-1654;Delft 1654-1657;Haarlem 1661-1670;Leiden 1670-1679|vangoyen:a|The Effects of Intemperance;As the Old Sing, So Pipe the Young (Jan Steen, The Hague);The Merry Family||
metsu|Gabriël Metsu|1629|1667|hollanda|Leiden 1629-1657;Amsterdam 1657-1667|steen:c|Man Writing a Letter;The Sick Child (Metsu)||
dehooch|Pieter de Hooch|1629|1684|hollanda|Delft 1652-1660;Amsterdam 1660-1684|vermeer:c|The Courtyard of a House in Delft||
ruisdael|Jacob van Ruisdael|1629|1682|hollanda|Haarlem 1629-1657;Amsterdam 1657-1682||The Jewish Cemetery;View of Haarlem with Bleaching Fields||
vermeer|Johannes Vermeer|1632|1675|hollanda|Delft 1632-1675|fabritius:e|Girl with a Pearl Earring;The Milkmaid (Vermeer);View of Delft;The Art of Painting;The Astronomer (Vermeer)||9SHsnjCC_yg
maes|Nicolaes Maes|1634|1693|hollanda|Dordrecht 1634-1648;Amsterdam 1648-1653;Dordrecht 1653-1673;Amsterdam 1673-1693|rembrandt:u|Old Woman in Prayer;The Idle Servant||
watteau|Antoine Watteau|1684|1721|rokoko|Paris 1702-1721||Pilgrimage to Cythera;Pierrot (Watteau)||
tiepolo|Giovanni Battista Tiepolo|1696|1770|rokoko|Venedik 1696-1750;Würzburg 1750-1753;Venedik 1753-1762;Madrid 1762-1770||Würzburg Residence;The Banquet of Cleopatra (Tiepolo)||
canaletto|Canaletto|1697|1768|rokoko|Venedik 1697-1746;Londra 1746-1755;Venedik 1755-1768||The Stonemason's Yard||
hogarth|William Hogarth|1697|1764|rokoko|Londra 1697-1764||A Rake's Progress;Marriage A-la-Mode (Hogarth)||
boucher|François Boucher|1703|1770|rokoko|Paris 1703-1727;Roma 1727-1731;Paris 1731-1770|watteau:e|Resting Girl;Diana Leaving her Bath||
gainsborough|Thomas Gainsborough|1727|1788|rokoko|Ipswich 1752-1759;Bath 1759-1774;Londra 1774-1788||The Blue Boy;Mr and Mrs Andrews||
fragonard|Jean-Honoré Fragonard|1732|1806|rokoko|Paris 1732-1756;Roma 1756-1761;Paris 1761-1806|boucher:u|The Swing (Fragonard);The Reader (Fragonard)||
fussli|Henry Fuseli|1741|1825|romantizm|Zürih 1741-1763;Londra 1764-1770;Roma 1770-1778;Londra 1779-1825||The Nightmare||
goya|Francisco Goya|1746|1828|romantizm|Zaragoza 1746-1770;Roma 1770-1771;Madrid 1775-1824;Bordeaux 1824-1828|velazquez:e|The Third of May 1808;Saturn Devouring His Son;La maja desnuda;The Sleep of Reason Produces Monsters;Black Paintings||e1kffmVcgMM
david|Jacques-Louis David|1748|1825|neoklasik|Paris 1748-1775;Roma 1775-1780;Paris 1780-1784;Roma 1784-1785;Paris 1785-1816;Brüksel 1816-1825|boucher:e|Oath of the Horatii;The Death of Marat;The Intervention of the Sabine Women;Napoleon Crossing the Alps;The Death of Socrates;The Death of Seneca (David)||
vigeelebrun|Élisabeth Vigée Le Brun|1755|1842|neoklasik,rokoko|Paris 1755-1789;Roma 1789-1792;Viyana 1792-1795;St. Petersburg 1795-1801;Paris 1802-1842||Self-portrait in a Straw Hat;Marie Antoinette with a Rose||
canova|Antonio Canova|1757|1822|neoklasik|Venedik 1768-1781;Roma 1781-1822||Psyche Revived by Cupid's Kiss;Paolina Borghese as Venus Victrix||
blake|William Blake|1757|1827|romantizm|Londra 1757-1827|fussli:f|The Ancient of Days;The Great Red Dragon Paintings;Newton (Blake)||
gros|Antoine-Jean Gros|1771|1835|neoklasik,romantizm|Paris 1785-1835|david:u|Bonaparte Visiting the Plague Victims of Jaffa;Napoleon on the Battlefield of Eylau||
friedrich|Caspar David Friedrich|1774|1840|romantizm|Greifswald 1774-1794;Kopenhag 1794-1798;Dresden 1798-1840||Wanderer above the Sea of Fog;The Sea of Ice;The Monk by the Sea||
turner|J. M. W. Turner|1775|1851|romantizm|Londra 1775-1851;Venedik 1819-1819;Venedik 1833-1833;Venedik 1840-1840|constable:r|The Fighting Temeraire;Rain, Steam and Speed – The Great Western Railway;The Slave Ship||
constable|John Constable|1776|1837|romantizm|East Bergholt 1776-1799;Londra 1799-1837||The Hay Wain;Wivenhoe Park;Salisbury Cathedral from the Bishop's Grounds||
ingres|Jean-Auguste-Dominique Ingres|1780|1867|neoklasik|Paris 1797-1806;Roma 1806-1820;Floransa 1820-1824;Paris 1824-1834;Roma 1835-1841;Paris 1841-1867|david:u|Grande Odalisque;The Turkish Bath;Portrait of Monsieur Bertin||
gericault|Théodore Géricault|1791|1824|romantizm|Paris 1791-1816;Roma 1816-1817;Paris 1817-1820;Londra 1820-1821;Paris 1821-1824|gros:e,delacroix:f|The Raft of the Medusa;The Charging Chasseur||
corot|Jean-Baptiste-Camille Corot|1796|1875|barbizon|Paris 1796-1825;Roma 1825-1828;Paris 1828-1875;Barbizon 1829-1860||Souvenir de Mortefontaine;Woman with a Pearl;The Bridge at Narni||
hokusai|Katsushika Hokusai|1760|1849|ukiyoe|Edo 1760-1849||The Great Wave off Kanagawa;Thirty-six Views of Mount Fuji;Fine Wind, Clear Morning||QO5MYn0Y1lw
utamaro|Kitagawa Utamaro|1753|1806|ukiyoe|Edo 1753-1806||Three Beauties of the Present Day||
hiroshige|Utagawa Hiroshige|1797|1858|ukiyoe|Edo 1797-1858|hokusai:e|One Hundred Famous Views of Edo;Sudden Shower over Shin-Ōhashi bridge and Atake;The Fifty-three Stations of the Tōkaidō||
delaroche|Paul Delaroche|1797|1856|romantizm,akademik|Paris 1797-1834;Roma 1834-1835;Paris 1835-1843;Roma 1843-1845;Paris 1845-1856|gros:u|The Execution of Lady Jane Grey;Bonaparte Crossing the Alps (Delaroche);The Princes in the Tower||
delacroix|Eugène Delacroix|1798|1863|romantizm|Paris 1798-1863;Fas 1832-1832|ingres:r,rubens:e|Liberty Leading the People;The Death of Sardanapalus;The Massacre at Chios;The Women of Algiers||
daumier|Honoré Daumier|1808|1879|realizm|Paris 1816-1879||The Third-Class Carriage||
gallait|Louis Gallait|1810|1887|akademik,romantizm|Tournai 1810-1835;Paris 1835-1841;Brüksel 1841-1887||||
rousseau|Théodore Rousseau|1812|1867|barbizon|Paris 1812-1836;Barbizon 1836-1867|corot:f|||
millet|Jean-François Millet|1814|1875|barbizon,realizm|Gréville 1814-1833;Cherbourg 1833-1837;Paris 1837-1849;Barbizon 1849-1875|delaroche:u,rousseau:f|The Gleaners;The Angelus (painting);The Sower (Millet)|Jean-François Millet|
aivazovsky|Ivan Aivazovsky|1817|1900|romantizm|St. Petersburg 1833-1844;İstanbul 1845-1845;Feodosiya 1845-1900;İstanbul 1874-1874;İstanbul 1888-1888||The Ninth Wave;The Black Sea (Aivazovsky)||
chlebowski|Stanisław Chlebowski|1835|1884|oryantalizm|St. Petersburg 1853-1859;Münih 1859-1860;Paris 1860-1864;İstanbul 1864-1876;Paris 1876-1881;Krakov 1881-1884|gerome:e|||
daubigny|Charles-François Daubigny|1817|1878|barbizon|Paris 1817-1860;Barbizon 1843-1845;Auvers-sur-Oise 1860-1878|corot:f|||
courbet|Gustave Courbet|1819|1877|realizm|Ornans 1819-1839;Paris 1839-1873;La Tour-de-Peilz 1873-1877||A Burial at Ornans;The Stone Breakers;The Desperate Man;The Painter's Studio||
cabanel|Alexandre Cabanel|1823|1889|akademik|Montpellier 1823-1839;Paris 1839-1845;Roma 1845-1850;Paris 1850-1889||The Birth of Venus (Cabanel);Fallen Angel (Cabanel)||
boudin|Eugène Boudin|1824|1898|empresyonizm|Honfleur 1824-1835;Le Havre 1835-1898|corot:e|||
gerome|Jean-Léon Gérôme|1824|1904|oryantalizm,akademik|Vesoul 1824-1840;Paris 1840-1904;İstanbul 1856-1856;Kahire 1868-1868|delaroche:u|Pollice Verso (Gérôme);The Snake Charmer;Bashi-Bazouk (Gérôme)||
bouguereau|William-Adolphe Bouguereau|1825|1905|akademik|La Rochelle 1825-1846;Paris 1846-1850;Roma 1850-1854;Paris 1854-1905||The Birth of Venus (Bouguereau);Dante and Virgil (Bouguereau);The First Mourning;Nymphs and Satyr||
moreau|Gustave Moreau|1826|1898|sembolizm|Paris 1826-1898||The Apparition (Moreau);Jupiter and Semele (Moreau);Oedipus and the Sphinx (Moreau)||
bocklin|Arnold Böcklin|1827|1901|sembolizm|Basel 1827-1845;Düsseldorf 1845-1847;Roma 1850-1857;Münih 1858-1860;Weimar 1860-1862;Basel 1866-1871;Floransa 1874-1885;Zürih 1885-1892;Fiesole 1895-1901||Isle of the Dead;Self-Portrait with Death Playing the Fiddle||
julesbreton|Jules Breton|1827|1906|realizm|Courrières 1827-1843;Gent 1843-1846;Paris 1847-1853;Courrières 1854-1906|millet:e|The Song of the Lark;The Recall of the Gleaners||
hunt|William Holman Hunt|1827|1910|prerafael|Londra 1827-1854;Kudüs 1854-1856;Londra 1856-1910||The Light of the World (painting);The Scapegoat (painting)||
rossetti|Dante Gabriel Rossetti|1828|1882|prerafael|Londra 1828-1882|hunt:c,millais:c|Beata Beatrix;Proserpine (Rossetti)||
millais|John Everett Millais|1829|1896|prerafael|Londra 1829-1896|hunt:c|Ophelia (painting);Christ in the House of His Parents||
pissarro|Camille Pissarro|1830|1903|empresyonizm|Saint Thomas 1830-1855;Paris 1855-1866;Pontoise 1866-1870;Londra 1870-1871;Pontoise 1872-1884;Éragny 1884-1903|corot:u|Boulevard Montmartre at Night;The Boulevard Montmartre on a Winter Morning||
arbo|Peter Nicolai Arbo|1831|1892|akademik,romantizm|Drammen 1831-1852;Düsseldorf 1852-1861;Paris 1863-1873;Oslo 1874-1892||The Wild Hunt of Odin;Valkyrie (Arbo)||
manet|Édouard Manet|1832|1883|empresyonizm,realizm|Paris 1832-1883;Madrid 1865-1865|velazquez:e,goya:e,monet:f|Le Déjeuner sur l'herbe;Olympia (Manet);A Bar at the Folies-Bergère;The Execution of Emperor Maximilian;The Luncheon on the Grass||wb5w4TTytMI
shishkin|Ivan Shishkin|1832|1898|realizm|Yelabuga 1832-1852;Moskova 1852-1856;St. Petersburg 1856-1862;Düsseldorf 1864-1865;St. Petersburg 1866-1898||Morning in a Pine Forest;Rye (Shishkin)||
bonnat|Léon Bonnat|1833|1922|akademik|Madrid 1846-1853;Paris 1854-1858;Roma 1858-1860;Paris 1860-1922||||
burnejones|Edward Burne-Jones|1833|1898|prerafael|Birmingham 1833-1855;Londra 1856-1898|rossetti:u|The Beguiling of Merlin;The Golden Stairs;King Cophetua and the Beggar Maid||
degas|Edgar Degas|1834|1917|empresyonizm|Paris 1834-1856;Napoli 1856-1859;Paris 1859-1872;New Orleans 1872-1873;Paris 1873-1917|ingres:e,manet:f|The Dance Class (Degas);L'Absinthe;Little Dancer of Fourteen Years||
cezanne|Paul Cézanne|1839|1906|postemp|Aix-en-Provence 1839-1861;Paris 1861-1872;Pontoise 1872-1872;Auvers-sur-Oise 1872-1874;Paris 1874-1882;Aix-en-Provence 1882-1906|pissarro:u|The Card Players;Mont Sainte-Victoire (Cézanne);The Bathers (Cézanne);Still Life with Apples (Cézanne)||
sisley|Alfred Sisley|1839|1899|empresyonizm|Paris 1839-1880;Moret-sur-Loing 1882-1899|monet:f|||
monet|Claude Monet|1840|1926|empresyonizm|Le Havre 1845-1859;Paris 1859-1870;Londra 1870-1871;Argenteuil 1871-1878;Vétheuil 1878-1881;Giverny 1883-1926|boudin:u,renoir:f,turner:e,hokusai:e|Impression, Sunrise;Water Lilies (Monet series);Rouen Cathedral (Monet series);Woman with a Parasol – Madame Monet and Her Son;Haystacks (Monet series)||y7__GpJbT4A
rodin|Auguste Rodin|1840|1917|empresyonizm,sembolizm|Paris 1840-1871;Brüksel 1871-1877;Paris 1877-1917|claudel:a,michelangelo:e|The Thinker;The Kiss (Rodin sculpture);The Gates of Hell;The Burghers of Calais|Auguste Rodin|Hip1YU06ToE
redon|Odilon Redon|1840|1916|sembolizm|Bordeaux 1840-1870;Paris 1870-1916||The Cyclops (Redon)||
renoir|Pierre-Auguste Renoir|1841|1919|empresyonizm|Limoges 1841-1844;Paris 1844-1907;Cagnes-sur-Mer 1907-1919|monet:f,sisley:f,bazille:f|Bal du moulin de la Galette;Luncheon of the Boating Party;Two Sisters (On the Terrace)||
morisot|Berthe Morisot|1841|1895|empresyonizm|Paris 1841-1895|corot:u,manet:a|The Cradle (painting)||
bazille|Frédéric Bazille|1841|1870|empresyonizm|Montpellier 1841-1862;Paris 1862-1870|monet:f|Family Reunion (Bazille)||
sekerahmet|Şeker Ahmed Paşa|1841|1907|turk|İstanbul 1841-1864;Paris 1864-1871;İstanbul 1871-1907|gerome:u||Şeker Ahmed Pasha|
osmanhamdi|Osman Hamdi Bey|1842|1910|turk,oryantalizm|İstanbul 1842-1860;Paris 1860-1869;Bağdat 1869-1871;İstanbul 1871-1910|gerome:u|The Tortoise Trainer;Young Woman Reading (Osman Hamdi Bey)||ToVlJyFY9iQ
henrirousseau|Henri Rousseau|1844|1910|postemp|Paris 1868-1910||The Sleeping Gypsy;The Dream (Rousseau painting);Tiger in a Tropical Storm (Surprised!)||
cassatt|Mary Cassatt|1844|1926|empresyonizm|Pittsburgh 1844-1865;Paris 1866-1926|degas:f|The Child's Bath||
repin|Ilya Repin|1844|1930|realizm|St. Petersburg 1863-1873;Paris 1873-1876;Moskova 1877-1882;St. Petersburg 1882-1900;Kuokkala 1903-1930||Barge Haulers on the Volga;Reply of the Zaporozhian Cossacks;Ivan the Terrible and His Son Ivan||
bastienlepage|Jules Bastien-Lepage|1848|1884|realizm|Damvillers 1848-1867;Paris 1867-1884;Londra 1880-1882|cabanel:u,julesbreton:e|Joan of Arc (Bastien-Lepage);Haymaking (Bastien-Lepage);October (Bastien-Lepage)||
benjaminconstant|Jean-Joseph Benjamin-Constant|1845|1902|oryantalizm,akademik|Paris 1845-1849;Toulouse 1849-1866;Paris 1866-1872;Fas 1872-1873;Paris 1873-1902|cabanel:u|The Entry of Mahomet II into Constantinople;The Throne Room in Byzantium|Jean-Joseph Benjamin-Constant|
caillebotte|Gustave Caillebotte|1848|1894|empresyonizm|Paris 1848-1894|bonnat:u,monet:f|Paris Street, Rainy Day;The Floor Scrapers||
gauguin|Paul Gauguin|1848|1903|postemp|Lima 1849-1854;Paris 1871-1886;Pont-Aven 1886-1888;Arles 1888-1888;Pont-Aven 1889-1890;Tahiti 1891-1901;Marquesas 1901-1903|pissarro:u,degas:e|Where Do We Come From? What Are We? Where Are We Going?;Vision After the Sermon;Spirit of the Dead Watching||
waterhouse|John William Waterhouse|1849|1917|prerafael|Roma 1849-1854;Londra 1854-1917|rossetti:e,burnejones:e|The Lady of Shalott (painting);The Danaïdes (Waterhouse);Hylas and the Nymphs;The Lady of Shalott Looking at Lancelot||
gaudi|Antoni Gaudí|1852|1926|artnouveau|Reus 1852-1868;Barselona 1868-1926||Sagrada Família;Casa Batlló;Park Güell||4EZ1k8NS3qg
vangogh|Vincent van Gogh|1853|1890|postemp|Zundert 1853-1864;Lahey 1869-1873;Londra 1873-1876;Borinage 1879-1880;Nuenen 1883-1885;Anvers 1885-1886;Paris 1886-1888;Arles 1888-1889;Saint-Rémy 1889-1890;Auvers-sur-Oise 1890-1890|gauguin:f,toulouselautrec:f,pissarro:f,millet:e,julesbreton:e,hiroshige:e,rembrandt:e|The Starry Night;Sunflowers (Van Gogh series);The Potato Eaters;Bedroom in Arles;Café Terrace at Night;Portrait of Dr. Félix Rey;Wheatfield with Crows||hLb1I8EA6L0
zonaro|Fausto Zonaro|1854|1929|oryantalizm|Venedik 1880-1886;Napoli 1886-1891;İstanbul 1891-1909;Sanremo 1910-1929||||3YkbpEEx0ng
hocaalirıza|Hoca Ali Rıza|1858|1930|turk|İstanbul 1858-1930|sekerahmet:e|||
hasanriza|Hasan Rıza|1858|1913|turk|İstanbul 1858-1910;Edirne 1910-1913||||
virginiebreton|Virginie Demont-Breton|1859|1935|realizm|Courrières 1859-1880;Paris 1880-1890;Wissant 1890-1935|julesbreton:u|||
seurat|Georges Seurat|1859|1891|postemp|Paris 1859-1891|signac:f|A Sunday Afternoon on the Island of La Grande Jatte;Bathers at Asnières||
mucha|Alphonse Mucha|1860|1939|artnouveau|Münih 1885-1887;Paris 1887-1904;New York 1904-1910;Prag 1910-1939||Gismonda;The Slav Epic||
solomon|Solomon Joseph Solomon|1860|1927|akademik|Paris 1879-1880;Londra 1860-1927|cabanel:u|Samson (Solomon)||
klimt|Gustav Klimt|1862|1918|artnouveau|Viyana 1862-1918||The Kiss (Klimt);Portrait of Adele Bloch-Bauer I;Beethoven Frieze;Judith and the Head of Holofernes||TwvJal1StOY
munch|Edvard Munch|1863|1944|ekspresyonizm,sembolizm|Oslo 1864-1889;Paris 1889-1891;Berlin 1892-1908;Oslo 1909-1944|bonnat:u,gauguin:e,vangogh:e|The Scream;The Sick Child (Munch);Madonna (Munch);The Dance of Life||jHvojN7_7Ck
signac|Paul Signac|1863|1935|postemp|Paris 1863-1892;Saint-Tropez 1892-1913;Paris 1913-1935|seurat:f|Portrait of Félix Fénéon||
claudel|Camille Claudel|1864|1943|empresyonizm|Paris 1881-1913;Montdevergues 1914-1943|rodin:u|The Waltz (Claudel);The Mature Age||VOeXrtOJ2_A
toulouselautrec|Henri de Toulouse-Lautrec|1864|1901|postemp|Albi 1864-1872;Paris 1872-1901|bonnat:u,degas:e|At the Moulin Rouge;Moulin Rouge: La Goulue;Divan Japonais|Henri de Toulouse-Lautrec|
kandinsky|Wassily Kandinsky|1866|1944|soyut,ekspresyonizm,bauhaus|Moskova 1866-1896;Münih 1896-1914;Moskova 1914-1921;Weimar 1922-1925;Dessau 1925-1933;Paris 1933-1944|monet:e|Composition VII;Yellow-Red-Blue;Composition VIII;Der Blaue Reiter (painting)|Wassily Kandinsky|32b5szbWds0
kollwitz|Käthe Kollwitz|1867|1945|ekspresyonizm|Königsberg 1867-1885;Münih 1888-1890;Berlin 1891-1943;Moritzburg 1944-1945||Grieving Parents;Woman with Dead Child (Kollwitz)||
matisse|Henri Matisse|1869|1954|fovizm|Le Cateau-Cambrésis 1869-1887;Paris 1891-1917;Collioure 1905-1905;Nice 1917-1954|moreau:u,cezanne:e,picasso:r|Dance (Matisse);Woman with a Hat;The Red Studio;Blue Nude (Matisse)||A6redlMSGuU
mondrian|Piet Mondrian|1872|1944|soyut|Amsterdam 1892-1911;Paris 1911-1914;Paris 1919-1938;Londra 1938-1940;New York 1940-1944|picasso:e|Composition with Red, Blue and Yellow;Broadway Boogie Woogie||
klee|Paul Klee|1879|1940|soyut,ekspresyonizm,bauhaus|Bern 1879-1898;Münih 1898-1920;Weimar 1921-1925;Dessau 1926-1931;Düsseldorf 1931-1933;Bern 1933-1940|kandinsky:f|Twittering Machine;Angelus Novus||
malevich|Kazimir Malevich|1879|1935|soyut|Kiev 1879-1896;Moskova 1904-1919;Vitebsk 1919-1922;St. Petersburg 1922-1935||Black Square;Suprematist Composition: White on White||
picabia|Francis Picabia|1879|1953|dada|Paris 1879-1913;New York 1913-1915;Barselona 1916-1917;Zürih 1918-1918;Paris 1919-1953|duchamp:f|||
derain|André Derain|1880|1954|fovizm|Chatou 1880-1900;Paris 1900-1954;Collioure 1905-1905|matisse:f|Charing Cross Bridge, London||
kirchner|Ernst Ludwig Kirchner|1880|1938|ekspresyonizm|Dresden 1901-1911;Berlin 1911-1917;Davos 1917-1938||Berlin Street Scene||
marc|Franz Marc|1880|1916|ekspresyonizm|Münih 1880-1914|kandinsky:c|The Large Blue Horses;The Fate of the Animals||
picasso|Pablo Picasso|1881|1973|kubizm|Málaga 1881-1891;A Coruña 1891-1895;Barselona 1895-1904;Madrid 1897-1898;Paris 1904-1946;Antibes 1946-1948;Vallauris 1948-1955;Cannes 1955-1961;Mougins 1961-1973|braque:c,cezanne:e,modigliani:f|Guernica (Picasso);Les Demoiselles d'Avignon;Science and Charity;The Old Guitarist;Portrait of Gertrude Stein;La Vie (painting)|Pablo Picasso|QFXQ0ntzKjM
leger|Fernand Léger|1881|1955|kubizm|Paris 1900-1940;New York 1940-1945;Paris 1945-1955||||
braque|Georges Braque|1882|1963|kubizm|Le Havre 1890-1900;Paris 1900-1963||Violin and Candlestick;Houses at L'Estaque||
hopper|Edward Hopper|1882|1967|amerikan|Nyack 1882-1900;New York 1900-1906;Paris 1906-1907;New York 1907-1909;Paris 1909-1910;New York 1910-1967||Nighthawks;Automat (Hopper);Chop Suey (painting);Early Sunday Morning||2yL9OaukZdY
calli|İbrahim Çallı|1882|1960|turk|İstanbul 1882-1910;Paris 1910-1914;İstanbul 1914-1960|||İbrahim Çallı|
modigliani|Amedeo Modigliani|1884|1920|ekspresyonizm|Livorno 1884-1902;Floransa 1902-1903;Venedik 1903-1906;Paris 1906-1920|cezanne:e|Portrait of Jeanne Hébuterne;Reclining Nude (Modigliani, New York);Nu couché||tSWByj7shVM
tatlin|Vladimir Tatlin|1885|1953|konstruktivizm|Moskova 1885-1913;Paris 1913-1914;Moskova 1914-1919;St. Petersburg 1919-1925;Kiev 1925-1927;Moskova 1927-1953|picasso:e,malevich:r|Monument to the Third International||
kokoschka|Oskar Kokoschka|1886|1980|ekspresyonizm|Viyana 1886-1914;Dresden 1917-1923;Prag 1934-1938;Londra 1938-1953;Villeneuve 1953-1980|klimt:e|The Bride of the Wind||
rivera|Diego Rivera|1886|1957|kubizm|Mexico City 1886-1907;Madrid 1907-1909;Paris 1909-1921;Mexico City 1921-1957;Detroit 1932-1933;New York 1933-1933|picasso:f,modigliani:f|Detroit Industry Murals;Man at the Crossroads||
mihri|Mihri Müşfik Hanım|1886|1954|turk|İstanbul 1886-1904;Roma 1904-1906;Paris 1906-1913;İstanbul 1913-1928;New York 1928-1954|zonaro:u||Mihri Müşfik Hanım|ytwdxVRYDNA
arp|Jean Arp|1886|1966|dada,surrealizm|Strazburg 1886-1915;Zürih 1915-1920;Köln 1920-1925;Paris 1926-1966||||
duchamp|Marcel Duchamp|1887|1968|dada|Blainville 1887-1904;Paris 1904-1915;New York 1915-1918;Buenos Aires 1918-1919;Paris 1919-1942;New York 1942-1968||Fountain (Duchamp);Nude Descending a Staircase, No. 2;L.H.O.O.Q.;The Bride Stripped Bare by Her Bachelors, Even||gWJiTo8rSew
gris|Juan Gris|1887|1927|kubizm|Madrid 1887-1906;Paris 1906-1927|picasso:e|Portrait of Pablo Picasso (Gris)||
okeeffe|Georgia O'Keeffe|1887|1986|amerikan|Sun Prairie 1887-1902;Chicago 1905-1906;New York 1918-1929;Abiquiú 1949-1984;Santa Fe 1984-1986||Jimson Weed/White Flower No. 1;Black Iris (painting);Cow's Skull: Red, White, and Blue||txqCeBjwjWI
dechirico|Giorgio de Chirico|1888|1978|surrealizm|Volos 1888-1905;Münih 1906-1909;Paris 1911-1915;Ferrara 1915-1918;Roma 1918-1924;Paris 1925-1931;Roma 1944-1978|bocklin:e|The Song of Love (painting);Mystery and Melancholy of a Street||
hoch|Hannah Höch|1889|1978|dada|Berlin 1912-1978||Cut with the Kitchen Knife||
schiele|Egon Schiele|1890|1918|ekspresyonizm|Tulln 1890-1906;Viyana 1906-1918|klimt:u|Death and the Maiden (Schiele);Self-Portrait with Physalis;The Family (Schiele)||u2ug95kqvHs
manray|Man Ray|1890|1976|dada,surrealizm|New York 1912-1921;Paris 1921-1940;Los Angeles 1940-1951;Paris 1951-1976|duchamp:f|Le Violon d'Ingres;Noire et blanche||
lissitzky|El Lissitzky|1890|1941|konstruktivizm|Vitebsk 1919-1921;Berlin 1922-1925;Moskova 1925-1941|malevich:u|Beat the Whites with the Red Wedge||
ernst|Max Ernst|1891|1976|surrealizm,dada|Köln 1910-1922;Paris 1922-1941;New York 1941-1946;Sedona 1946-1953;Paris 1953-1976|arp:f|Celebes (painting);Europe After the Rain II||
rodchenko|Alexander Rodchenko|1891|1956|konstruktivizm|Kazan 1910-1914;Moskova 1915-1956|tatlin:e|||
wood|Grant Wood|1891|1942|amerikan|Cedar Rapids 1901-1935;Paris 1923-1926;Iowa City 1935-1942||American Gothic||
miro|Joan Miró|1893|1983|surrealizm|Barselona 1893-1920;Paris 1920-1940;Palma 1956-1983|picasso:f|Harlequin's Carnival;The Farm (Miró)||
rockwell|Norman Rockwell|1894|1978|amerikan|New York 1894-1915;New Rochelle 1915-1939;Arlington 1939-1953;Stockbridge 1953-1978||Freedom from Want;The Problem We All Live With;Triple Self-Portrait||wFS2Culk6KE
magritte|René Magritte|1898|1967|surrealizm|Lessines 1898-1916;Brüksel 1916-1927;Paris 1927-1930;Brüksel 1930-1967|dechirico:e|The Treachery of Images;The Son of Man;The Lovers (Magritte);Golconda (painting)||VmPjIjc-VsE
fahrelnissa|Fahrelnissa Zeid|1901|1991|turk,soyut|İstanbul 1901-1935;Berlin 1935-1938;Bağdat 1938-1946;Londra 1947-1958;Paris 1949-1957;Amman 1975-1991|calli:u||Fahrelnissa Zeid|jsdWSBC2eQI
rothko|Mark Rothko|1903|1970|soyutexp|Daugavpils 1903-1913;Portland 1913-1921;New York 1923-1970||Orange, Red, Yellow;Rothko Chapel;Seagram murals||3URHEvP-6Y8
dali|Salvador Dalí|1904|1989|surrealizm|Figueres 1904-1922;Madrid 1922-1926;Paris 1929-1940;New York 1940-1948;Portlligat 1948-1982;Figueres 1982-1989|picasso:e,magritte:c|The Persistence of Memory;Swans Reflecting Elephants;The Elephants (Dalí);Christ of Saint John of the Cross||Gx10tk5WbtM
dekooning|Willem de Kooning|1904|1997|soyutexp|Rotterdam 1904-1926;New York 1926-1963;Springs 1963-1997|pollock:r|Interchange (de Kooning);Woman III||
kahlo|Frida Kahlo|1907|1954|surrealizm|Mexico City 1907-1954;San Francisco 1930-1931;New York 1931-1933;Detroit 1932-1932;Paris 1939-1939|rivera:a|The Two Fridas;Self-Portrait with Thorn Necklace and Hummingbird;The Broken Column||_DOv00kopZY
krasner|Lee Krasner|1908|1984|soyutexp|New York 1908-1945;Springs 1945-1984|pollock:a|||
bacon|Francis Bacon|1909|1992|cagdas,ekspresyonizm|Dublin 1909-1926;Berlin 1927-1927;Paris 1927-1928;Londra 1928-1992|picasso:e,velazquez:e,freud:f|Three Studies for Figures at the Base of a Crucifixion;Study after Velázquez's Portrait of Pope Innocent X;Three Studies of Lucian Freud|Francis Bacon (artist)|KJ64P5g8zI4
pollock|Jackson Pollock|1912|1956|soyutexp|Cody 1912-1915;Los Angeles 1928-1930;New York 1930-1945;Springs 1945-1956|picasso:e|No. 5, 1948;Autumn Rhythm (Number 30);Blue Poles||rqTVmUiYTS4
wyeth|Andrew Wyeth|1917|2009|amerikan|Chadds Ford 1917-2009;Cushing 1937-2008|hopper:e|Christina's World;Helga Pictures||
freud|Lucian Freud|1922|2011|cagdas|Berlin 1922-1933;Londra 1933-2011||Benefits Supervisor Sleeping||
hamilton|Richard Hamilton|1922|2011|popart|Londra 1922-2011||Just what is it that makes today's homes so different, so appealing?|Richard Hamilton (artist)|
lichtenstein|Roy Lichtenstein|1923|1997|popart|New York 1923-1940;Cleveland 1951-1957;New York 1964-1997|warhol:r|Whaam!;Drowning Girl;Look Mickey||BC77g6OPCBQ
warhol|Andy Warhol|1928|1987|popart|Pittsburgh 1928-1949;New York 1949-1987|basquiat:f|Campbell's Soup Cans;Marilyn Diptych;Eight Elvises;Shot Marilyns||itjVafmvcns
kusama|Yayoi Kusama|1929||popart,cagdas|Matsumoto 1929-1957;New York 1958-1973;Tokyo 1973-2026|okeeffe:f|Infinity Mirror Room;Pumpkin (Kusama)||uJc84AQb2dY
hockney|David Hockney|1937||popart|Bradford 1937-1959;Londra 1959-1964;Los Angeles 1964-1968;Londra 1968-1978;Los Angeles 1978-2019;Normandiya 2019-2026|picasso:e|A Bigger Splash;Portrait of an Artist (Pool with Two Figures);Mr and Mrs Clark and Percy||xzjbWGSenjc
bobross|Bob Ross|1942|1995|cagdas|Daytona Beach 1942-1961;Alaska 1961-1981;Orlando 1981-1995||The Joy of Painting||NQwpwp_zDiY
abramovic|Marina Abramović|1946||cagdas,kavramsal|Belgrad 1946-1975;Amsterdam 1976-2001;New York 2001-2026||Rhythm 0;The Artist Is Present||A5nImWdorSI
aiweiwei|Ai Weiwei|1957||cagdas|Pekin 1957-1981;New York 1981-1993;Pekin 1993-2015;Berlin 2015-2019;Portekiz 2021-2026|duchamp:e,warhol:e|Sunflower Seeds (Ai Weiwei)||lWq4hcs8uFE
haring|Keith Haring|1958|1990|sokak,cagdas|Reading 1958-1978;New York 1978-1990|warhol:f,basquiat:f|Crack Is Wack;Tuttomondo||4r117QcCRl0
basquiat|Jean-Michel Basquiat|1960|1988|sokak,cagdas|New York 1960-1988||Hollywood Africans;Untitled (Skull);Untitled (1982 Basquiat painting)||jhLihMEFa78
banksy|Banksy|~1974||sokak,cagdas|Bristol 1990-2000;Londra 2000-2026|haring:e|Girl with Balloon;Love Is in the Bin;Dismaland||9WfqJX8S7ww
marinetti|Filippo Tommaso Marinetti|1876|1944|futurizm|İskenderiye 1876-1893;Paris 1893-1896;Milano 1896-1925;Roma 1925-1944||Manifesto of Futurism|Filippo Tommaso Marinetti||x
balla|Giacomo Balla|1871|1958|futurizm|Torino 1871-1895;Roma 1895-1958|marinetti:c|Dynamism of a Dog on a Leash;Abstract Speed + Sound||
carra|Carlo Carrà|1881|1966|futurizm|Milano 1895-1966|boccioni:c|The Funeral of the Anarchist Galli||
boccioni|Umberto Boccioni|1882|1916|futurizm|Roma 1899-1906;Paris 1906-1906;Milano 1907-1916|balla:u,marinetti:c|Unique Forms of Continuity in Space;The City Rises;States of Mind (Boccioni)||
severini|Gino Severini|1883|1966|futurizm,kubizm|Roma 1899-1906;Paris 1906-1966|balla:u,boccioni:f|Dynamic Hieroglyphic of the Bal Tabarin;Suburban Train Arriving in Paris||
gropius|Walter Gropius|1883|1969|bauhaus|Berlin 1907-1919;Weimar 1919-1925;Dessau 1925-1928;Berlin 1928-1934;Londra 1934-1937;Boston 1937-1969||Bauhaus Building;Fagus Factory||
miesvanderrohe|Ludwig Mies van der Rohe|1886|1969|bauhaus|Berlin 1905-1930;Dessau 1930-1932;Berlin 1932-1937;Chicago 1938-1969|gropius:c|Barcelona Pavilion;Seagram Building;Farnsworth House||
albers|Josef Albers|1888|1976|bauhaus,minimalizm|Weimar 1920-1925;Dessau 1925-1932;Berlin 1932-1933;Black Mountain 1933-1949;New Haven 1950-1976|klee:e|Homage to the Square||
moholynagy|László Moholy-Nagy|1895|1946|bauhaus,konstruktivizm|Budapeşte 1913-1919;Berlin 1920-1923;Weimar 1923-1925;Dessau 1925-1928;Berlin 1928-1934;Londra 1935-1937;Chicago 1937-1946|lissitzky:e,gropius:c|Light-Space Modulator||
fikretmualla|Fikret Mualla|1903|1967|turk|İstanbul 1903-1920;Berlin 1920-1928;İstanbul 1928-1939;Paris 1939-1962;Reillanne 1962-1967|||Fikret Mualla|
bedrirahmi|Bedri Rahmi Eyüboğlu|1911|1975|turk|Görele 1911-1929;Paris 1931-1932;İstanbul 1933-1975|calli:u||Bedri Rahmi Eyüboğlu|
bourgeois|Louise Bourgeois|1911|2010|cagdas|Paris 1911-1938;New York 1938-2010|leger:u|Maman (sculpture);Spider (Bourgeois)||
agnesmartin|Agnes Martin|1912|2004|minimalizm,soyutexp|New York 1957-1967;Taos 1968-2004|rothko:e|||
abidindino|Abidin Dino|1913|1993|turk|İstanbul 1913-1934;Moskova 1934-1937;Paris 1937-1939;İstanbul 1939-1952;Paris 1952-1993|picasso:f||Abidin Dino|
beuys|Joseph Beuys|1921|1986|kavramsal|Krefeld 1921-1940;Düsseldorf 1947-1986|duchamp:e|How to Explain Pictures to a Dead Hare;7000 Oaks;I Like America and America Likes Me||
rauschenberg|Robert Rauschenberg|1925|2008|popart|Black Mountain 1948-1952;New York 1949-1970;Captiva 1970-2008|albers:u,johns:a,dekooning:e|Erased de Kooning Drawing;Monogram (Rauschenberg)||
judd|Donald Judd|1928|1994|minimalizm|New York 1948-1972;Marfa 1972-1994||Chinati Foundation||
lewitt|Sol LeWitt|1928|2007|minimalizm,kavramsal|Hartford 1928-1953;New York 1953-1980;Spoleto 1980-1987;Chester 1987-2007|judd:f|||
dogancay|Burhan Doğançay|1929|2013|turk|İstanbul 1929-1950;Paris 1950-1955;New York 1962-2013|||Burhan Doğançay|
johns|Jasper Johns|1930||popart|New York 1953-1990;Sharon 1990-2026|duchamp:e|Flag (painting);Three Flags||
richter|Gerhard Richter|1932||cagdas|Dresden 1932-1961;Düsseldorf 1961-1983;Köln 1983-2026||Betty (Richter);October 18, 1977||
flavin|Dan Flavin|1933|1996|minimalizm|New York 1933-1983;Garrison 1983-1996|judd:f|||
yokoono|Yoko Ono|1933||kavramsal|Tokyo 1933-1952;New York 1952-2026||Cut Piece;Grapefruit (book)||
christo|Christo|1935|2020|cagdas|Gabrovo 1935-1956;Paris 1958-1964;New York 1964-2020||Wrapped Reichstag;The Gates;The Floating Piers|Christo and Jeanne-Claude|
kiefer|Anselm Kiefer|1945||sokak|Donaueschingen 1945-1965;Düsseldorf 1970-1971;Hornbach 1971-1992;Barjac 1992-2007;Paris 2007-2026|beuys:u|||
kosuth|Joseph Kosuth|1945||kavramsal|Toledo 1945-1965;New York 1965-2026|duchamp:e|One and Three Chairs||
kapoor|Anish Kapoor|1954||cagdas|Mumbai 1954-1971;Londra 1973-2026||Cloud Gate;ArcelorMittal Orbit||
sherman|Cindy Sherman|1954||cagdas|Buffalo 1972-1977;New York 1977-2026||Untitled Film Stills||
koons|Jeff Koons|1955||cagdas,popart|York 1955-1972;New York 1977-2026|warhol:e,duchamp:e|Balloon Dog;Rabbit (Koons);Puppy (Koons)||
hirst|Damien Hirst|1965||cagdas|Leeds 1965-1986;Londra 1986-2026|bacon:e|The Physical Impossibility of Death in the Mind of Someone Living;For the Love of God||
eliasson|Olafur Eliasson|1967||cagdas|Kopenhag 1967-1995;Berlin 1995-2026||The Weather Project||
refikanadol|Refik Anadol|1985||turk,cagdas|İstanbul 1985-2012;Los Angeles 2012-2026|||Refik Anadol|
`;


// TEMA (eser odaklı): id|başlık|kaynak (0 = kendi seçkimiz; 1 = konu Umberto Arte ile Sanat dizisinden; I, II... V = dizinin o cildinden)|açıklama|eserler: sanatçıId~yıl~eser başlığı (en)~Commons arama sorgusu ya da doğrudan dosya adı "File:..." (isteğe bağlı);...
const THEMES_RAW = `
europa|Europa'nın Kaçırılması|V|Zeus'un beyaz bir boğaya dönüşüp Fenike prensesi Europa'yı kaçırması: Rönesans'tan Rokoko'ya aynı mitin yorumları.|titian~1562~The Rape of Europa (Titian)~File:Tizian 085.jpg;veronese~1580~The Rape of Europa (Veronese)~File:Veronese, ratto di europa, 1580 ca..JPG;rubens~1629~The Rape of Europa (Rubens copy)~File:Rubens - El rapto de Europa.jpg;rembrandt~1632~The Abduction of Europa (Rembrandt)~File:Rembrandt - The Abduction of Europa - Google Art Project.jpg;tiepolo~1721~The Rape of Europa (Tiepolo)~File:(Venice) Rape of Europa by Giambattista Tiepolo - Gallerie Accademia.jpg;boucher~1747~The Rape of Europa (Boucher)~File:François Boucher - The Rape of Europa, 1747.jpg
seneca|Bir Filozof, İki Resim: Seneca'nın İntiharı|V|Nero'nun emriyle damarlarını kesen Stoacı filozof Seneca: Barok bir dram ve Neoklasik bir erdem sahnesi.|rubens~1613~The Death of Seneca (Rubens)~File:The Dying Seneca - Peter Paul Rubens.jpg;david~1773~The Death of Seneca (David)~File:Jacques-Louis David - The Death of Seneca - WGA06041.jpg
istanbul|Bir Şehir, Beş Resim: İstanbul|V|Konstantinopolis'e iki giriş: 1204'te Haçlılar ve 1453'te Fatih Sultan Mehmed. Aynı şehrin düşüşü Fransız, Polonyalı, Türk ve İtalyan ressamların fırçasından.|delacroix~1840~The Entry of the Crusaders into Constantinople~File:Eugène Delacroix - Prise de Constantinople par les croisés (12 avril 1204).jpg;benjaminconstant~1876~The Entry of Mahomet II into Constantinople~File:Benjamin-Constant-The Entry of Mahomet II into Constantinople-1876.jpg;chlebowski~1884~Entry of Sultan Mehmed II into Constantinople (Chlebowski)~File:Stanisław von Chlebowski - Entry of Sultan Mehmed II in Constantinople - MNK II-a-72 - National Museum in Kraków.jpg;hasanriza~1900~Mehmed the Conqueror Entering Constantinople (Hasan Rıza)~File:Rıza-Mehmet.jpg;zonaro~1903~The Entry of Mehmed II into Constantinople (Zonaro)~File:Zonaro GatesofConst.jpg
samson|Samson ve Delilah|I|Gücünü saçlarından alan Samson'un Delilah tarafından ele verilmesi; Barok'tan Akademik resme.|rubens~1610~Samson and Delilah (Rubens)~File:Samson and Delilah by Rubens.jpg;vandyck~1630~Samson and Delilah (van Dyck, Vienna)~File:Van Dyck, Sir Anthony - Samson and Delilah - Google Art Project.jpg;rembrandt~1636~The Blinding of Samson~File:Rembrandt Harmensz. van Rijn - The Blinding of Samson - Google Art Project.jpg;solomon~1887~Samson (Solomon)~File:Solomon J Solomon - Samson - Google Art Project.jpg
hero|Hero ile Leandros|I|Her gece Çanakkale Boğazı'nı yüzerek sevgilisi Hero'ya giden Leandros'un trajedisi.|rubens~1605~Hero and Leander (Rubens)~File:Hero and Leander by Peter Paul Rubens.jpeg;turner~1837~The Parting of Hero and Leander~File:Joseph Mallord William Turner (1775-1851) - The Parting of Hero and Leander - from the Greek of Musaeus - NG521 - National Gallery.jpg
dante|Dante ve Vergilius Cehennemde|I|İlahi Komedya'nın Cehennem bölümü: Romantik ve Akademik ressamların gözünden.|delacroix~1822~The Barque of Dante~File:Eugène Delacroix - The Barque of Dante.jpg;bouguereau~1850~Dante and Virgil (Bouguereau)~File:William Bouguereau - Dante and Virgile - Google Art Project 2.jpg
judith|Judith ve Holofernes|0|Dul Judith'in Asurlu komutan Holofernes'in başını kesmesi; aynı sahne dört farklı çağda.|cranach~1530~Judith (Cranach)~File:Lucas Cranach d.Ä. - Judith mit dem Haupt des Holofernes (Staatliche Museen, Kassel).jpg;caravaggio~1599~Judith Beheading Holofernes (Caravaggio)~File:Judith Beheading Holofernes - Caravaggio.jpg;artemisia~1620~Judith Slaying Holofernes (Artemisia Gentileschi, Florence)~File:Artemisia Gentileschi - Judith Beheading Holofernes - WGA8563.jpg;klimt~1901~Judith I~File:Detail of Judith I by Klimt.jpg
napoleon|Napolyon Alpleri Geçerken|1|Aynı olay iki resim: David'in şahlanan atlı kahramanı ve Delaroche'un katırla ilerleyen yorgun Napolyon'u.|david~1801~Napoleon Crossing the Alps~File:Napoleon at the Great St. Bernard - Jacques-Louis David - Google Cultural Institute.jpg;delaroche~1850~Bonaparte Crossing the Alps~File:Paul Delaroche - Napoleon Crossing the Alps - Google Art Project 2.jpg
venus|Venüs'ün Doğuşu|0|Denizden doğan aşk tanrıçası: Rönesans ideali ve 19. yüzyıl Paris Salonu'ndaki iki yeniden yorumu.|botticelli~1485~The Birth of Venus~File:Sandro Botticelli 046.jpg;cabanel~1863~The Birth of Venus (Cabanel)~File:Alexandre Cabanel - The Birth of Venus - Google Art Project 2.jpg;bouguereau~1879~The Birth of Venus (Bouguereau)~File:William-Adolphe Bouguereau (1825-1905) - The Birth of Venus (1879).jpg
sonaksam|Son Akşam Yemeği|0|İsa'nın havarileriyle son yemeği: Rönesans'ın sakin düzeninden Barok'un ışık ve kalabalığına. Veronese 1573'te Engizisyon'a hesap verince resminin adını "Levi'nin Evinde Ziyafet" olarak değiştirdi.|ghirlandaio~1480~Last Supper (Ghirlandaio)~File:Domenico ghirlandaio, cenacolo di ognissanti 01.jpg;leonardo~1498~The Last Supper (Leonardo)~File:Leonardo da Vinci (1452-1519) - The Last Supper (1495-1498).jpg;veronese~1573~The Feast in the House of Levi~File:The Feast in the House of Levi by Paolo Veronese (edited 2).jpg;tintoretto~1594~The Last Supper (Tintoretto)~File:Jacopo Tintoretto - The Last Supper - WGA22649.jpg;rubens~1632~The Last Supper (Rubens)~File:Milan pinacothèque Peter Paul Rubens - Last Supper.JPG
susanna|Susanna ve Yaşlılar|0|Bahçede yıkanan Susanna'yı gözetleyip şantaj yapan iki yaşlı: aynı hikâye, bakışın kimden yana olduğuna göre bambaşka resimler.|tintoretto~1556~Susanna and the Elders (Tintoretto)~File:Jacopo Robusti, called Tintoretto - Susanna and the Elders - Google Art Project.jpg;artemisia~1610~Susanna and the Elders (Artemisia Gentileschi)~File:Susanna and the Elders (1610), Artemisia Gentileschi.jpg;vandyck~1622~Susanna and the Elders (van Dyck)~File:Anthony van Dyck - Susanna and the Elders - WGA07446.jpg;rembrandt~1636~Susanna (Rembrandt)~File:Suzanna, Rembrandt van Rijn, 1636, Mauritshuis, The Hague.jpg
ophelia|Ophelia|0|Hamlet'in deliren ve suda boğulan Ophelia'sı: Prerafaelitler'in, Romantiklerin ve Akademik ressamların en sevdiği trajik kadın.|millais~1852~Ophelia (painting)~File:John Everett Millais - Ophelia - Google Art Project.jpg;delacroix~1853~The Death of Ophelia (Delacroix)~File:Eugène Delacroix - La mort d'Ophélie, 1853 (Louvre).jpg;cabanel~1883~Ophelia (Cabanel)~File:Alexandre Cabanel, Ophelia.JPG;waterhouse~1894~Ophelia (Waterhouse)~File:John William Waterhouse - Ophelia (1894).jpg
narkissos|Narkissos|0|Sudaki yansımasına âşık olup eriyen genç ve onu seven peri Ekho: Barok'tan Prerafaelitlere bir mit.|caravaggio~1599~Narcissus (Caravaggio)~File:Narcissus-Caravaggio (1594-96).jpg;poussin~1630~Echo and Narcissus (Poussin)~File:Nicolas Poussin - Echo and Narcissus - WGA18271.jpg;waterhouse~1903~Echo and Narcissus (Waterhouse)~File:John William Waterhouse - Echo and Narcissus - Google Art Project.jpg
`;

// Umberto Arte kitaplarında yer alanlar
const BOOK_IDS = 'vangogh leonardo raffaello caravaggio rembrandt toulouselautrec duchamp tatlin kollwitz modigliani delaroche klimt picasso david bruegel millet julesbreton virginiebreton cezanne goya monet steen renoir maes bastienlepage altdorfer delacroix benjaminconstant chlebowski hasanriza zonaro waterhouse metsu rubens bouguereau vermeer velazquez constable corot bocklin shishkin holbein vaneyck gericault giotto arbo gallait wyeth solomon bonnat bosch manet'.split(' ');
// kadın sanatçılar (süzgeç için)
const FEMALE_IDS = 'artemisia vigeelebrun morisot cassatt virginiebreton claudel kollwitz mihri okeeffe hoch fahrelnissa kahlo krasner bourgeois agnesmartin yokoono sherman kusama abramovic'.split(' ');
