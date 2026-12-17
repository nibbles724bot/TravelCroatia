/* 行程資料：改行程只需要動這個檔案 */
const DEFAULT_START = '2027-09-04';

const REGIONS = [
  { id: 'zagreb', name: '札格雷布', hr: 'Zagreb', days: [1, 2], color: '#F2A93B', line: '電車、市場和滿街的糖霜愛心', map: [156.4, 70.1], label: 'r' },
  { id: 'istria', name: '伊斯特拉半島', hr: 'Istra', days: [3, 4, 5, 6], color: '#E8799A', line: '彩色港口、山城與松露', map: [24.8, 127.5], label: 'r', pin: '羅維尼' },
  { id: 'plitvice', name: '十六湖', hr: 'Plitvička jezera', days: [7, 8], color: '#5FB39B', line: '湖水一階一階往下流', map: [136.1, 143.3], label: 'r' },
  { id: 'zadar', name: '扎達爾', hr: 'Zadar', days: [9, 10], color: '#F0906F', line: '海浪會彈琴的城市', map: [114.2, 203.1], label: 'l' },
  { id: 'krka', name: '克爾卡與希貝尼克', hr: 'Krka i Šibenik', days: [11], color: '#6FA3DC', line: '搭船去看瀑布，睡在石頭城', map: [151.3, 233.4], label: 'l', pin: '希貝尼克' },
  { id: 'split', name: '斯普利特', hr: 'Split', days: [12, 13], color: '#7F86D6', line: '住進羅馬皇帝的退休宅', map: [182.3, 251.3], label: 'r' },
  { id: 'islands', name: '赫瓦爾與科爾丘拉', hr: 'Hvar i Korčula', days: [14, 15, 16, 17], color: '#A07FD0', line: '跳島、薰衣草與藍洞', map: [182.3, 277.8], label: 'l', pin: '赫瓦爾' },
  { id: 'dubrovnik', name: '杜布羅夫尼克', hr: 'Dubrovnik', days: [18, 19, 20, 21], color: '#D9588A', line: '最後一站，繞城牆走一圈', map: [276.2, 319.6], label: 'l' }
];

/* t 時間 / n 地點 / d 說明 / q 地圖搜尋字 */
const DAYS = [
  { title: '抵達札格雷布', move: '機場巴士到市區約 40 分鐘', stay: '札格雷布', stops: [
    { t: '下午', n: '札格雷布機場', d: '領行李、換 eSIM。搭機場巴士到中央巴士站，再轉電車進市區。', q: 'Zagreb Airport' },
    { t: '傍晚', n: '耶拉齊洽廣場', d: '藍色電車從面前開過去，第一張照片就拍這裡。', q: 'Trg bana Jelačića Zagreb' },
    { t: '晚上', n: 'Tkalčićeva 街', d: '整條都是露天座位，吃飽就回去補眠。', q: 'Tkalčićeva ulica Zagreb' } ],
    eat: 'štrukli：起司餡麵皮，烤的比水煮的香', tip: '第一天只排散步。時差還在，別買有時段的票。' },
  { title: '上城區與糖霜愛心', move: '全天步行', stay: '札格雷布', stops: [
    { t: '08:30', n: 'Dolac 市場', d: '紅色陽傘底下買水果和起司，中午前最熱鬧。', q: 'Dolac Market Zagreb' },
    { t: '10:00', n: '石門與聖馬可教堂', d: '彩色屋瓦拼出國徽，是札格雷布的招牌。', q: "St. Mark's Church Zagreb" },
    { t: '11:30', n: 'Lotrščak 塔', d: '中午 12 點會放一聲砲，先把耳朵準備好。', q: 'Lotrščak Tower Zagreb' },
    { t: '14:00', n: '失戀博物館', d: '展品都是前任留下的東西，好笑的和難過的各一半。', q: 'Museum of Broken Relationships Zagreb' },
    { t: '16:30', n: '找一顆 licitar 愛心', d: '紅底白糖霜的薑餅愛心，是當地的傳統伴手禮。', q: 'licitar heart shop Zagreb' } ],
    eat: 'kremšnita：抖抖的卡士達千層', tip: '明天要開車，今晚先確認取車地點和證件。', rain: '改逛民族學博物館和 Cvjetni 廣場的咖啡館。' },
  { title: '取車，開往亞得里亞海', move: '開車約 3 小時 20 分', drive: true, stay: '羅維尼', stops: [
    { t: '09:00', n: '市區取車', d: '繞車錄影，問清楚過路費怎麼算、能不能帶車上渡輪。', q: 'car rental Zagreb' },
    { t: '12:00', n: '奧帕提亞海濱步道', d: '第一眼看到海！沿著老別墅散步，順便吃午餐。', q: 'Lungomare Opatija' },
    { t: '16:30', n: '羅維尼老城', d: '車停城外停車場，行李箱輪子會跟石板路吵架。', q: 'Rovinj Old Town' },
    { t: '日落', n: '港口看夕陽', d: '彩色房子一排泡在水裡，顏色最飽和的時候。', q: 'Rovinj harbour' } ],
    eat: '奧帕提亞的 Kvarner 海螯蝦', tip: '老城幾乎不能開車進去，訂房時先問停車位。' },
  { title: '羅維尼慢慢走', move: '全天步行', stay: '羅維尼', stops: [
    { t: '09:00', n: '聖尤菲米雅教堂鐘樓', d: '木樓梯會嘎吱響，爬上去看整片橘屋頂。', q: 'Church of St. Euphemia Rovinj' },
    { t: '10:30', n: 'Grisia 街', d: '畫家和手作小店沿著斜坡擺攤。', q: 'Grisia Rovinj' },
    { t: '14:00', n: 'Zlatni rt 森林公園', d: '租腳踏車騎進松樹林，累了就下水。', q: 'Punta Corrente Forest Park Rovinj' },
    { t: '傍晚', n: '海邊礁石吧', d: '坐在石頭上喝一杯，腳可以碰到海。', q: 'Mediterraneo Bar Rovinj' } ],
    eat: '炸小魚配一杯 Malvazija 白酒', tip: '海灘多半是石頭，一雙水鞋走遍全程。', rain: '去 Batana 傳統木船博物館。' },
  { title: '山城與松露', move: '開車一圈約 2.5 小時', drive: true, stay: '羅維尼', stops: [
    { t: '09:30', n: '波雷奇大教堂', d: '六世紀的金色馬賽克，世界遺產。', q: 'Euphrasian Basilica Poreč' },
    { t: '12:30', n: '莫托文', d: '車停山下，走上城牆看霧氣和葡萄園。', q: 'Motovun' },
    { t: '13:30', n: '松露午餐', d: '手工 fuži 麵上面刨一整層松露。', q: 'truffle restaurant Motovun' },
    { t: '16:00', n: '格羅日尼揚', d: '藝術家小鎮，每扇窗台都很會種花。', q: 'Grožnjan' } ],
    eat: '松露 fuži，再帶一小罐松露醬回家', tip: '山路彎，會暈車的人坐前座。', rain: '波雷奇照走，午餐拉長一點。' },
  { title: '羅馬競技場與海角', move: '開車來回約 2 小時', drive: true, stay: '羅維尼', stops: [
    { t: '09:00', n: '普拉競技場', d: '保存得很完整的羅馬競技場，一早人最少。', q: 'Pula Arena' },
    { t: '11:00', n: '奧古斯都神廟與市場', d: '在羅馬柱子旁邊喝咖啡。', q: 'Temple of Augustus Pula' },
    { t: '13:30', n: 'Kamenjak 海角', d: '半島最南端的保護區，海水清得看得到腳趾。開車進去要付費。', q: 'Cape Kamenjak' },
    { t: '17:30', n: '回羅維尼打包', d: '明天路長，今晚早點睡。', q: 'Rovinj' } ],
    eat: 'Fažana 一帶的烤沙丁魚', tip: 'Kamenjak 樹蔭少，帶水、帽子和午餐。', rain: '把 Kamenjak 換成普拉的地下隧道 Zerostrasse。' },
  { title: '水車村，再到十六湖', move: '開車約 4 小時', drive: true, stay: '十六湖', stops: [
    { t: '09:00', n: '離開羅維尼', d: '中途在 Karlovac 附近休息、加油。', q: 'Karlovac Croatia' },
    { t: '13:30', n: 'Rastoke 水車村', d: '木屋蓋在小瀑布上面，像童話書的跨頁。', q: 'Rastoke Slunj' },
    { t: '16:30', n: '十六湖旁的民宿', d: '先買一點明天的午餐和水。', q: 'Plitvice Lakes Entrance 2' } ],
    eat: '烤鱒魚，這一帶的家常菜', tip: '住湖區旁邊，明天才能第一批進園。' },
  { title: '十六湖走一整天', move: '園內步行約 6 小時，含船與遊園車', stay: '十六湖', fee: 'plitvice', stops: [
    { t: '開園', n: '1 號入口與大瀑布', d: '全國最高的瀑布，趁旅行團還沒到先拍。', q: 'Veliki Slap Plitvice' },
    { t: '10:30', n: '下湖區木棧道', d: '水是薄荷色的，魚就停在腳邊。', q: 'Plitvice Lower Lakes' },
    { t: '12:30', n: 'Kozjak 湖電動船', d: '船票含在門票裡，過湖後在草地野餐。', q: 'Kozjak Lake Plitvice' },
    { t: '14:00', n: '上湖區', d: '人少一半，小瀑布多一倍。', q: 'Plitvice Upper Lakes' } ],
    eat: '自備三明治，園內選擇少', tip: '門票有限量與入園時段，先上官網買。園內不能游泳，也不能離開步道。', rain: '下雨水更大更漂亮，穿防滑鞋照常走。' },
  { title: '海風琴的夕陽', move: '開車約 1 小時 45 分', drive: true, stay: '扎達爾', stops: [
    { t: '10:00', n: '翻過 Velebit 山', d: '穿過隧道，天氣和植物會突然變成地中海。', q: 'Sveti Rok Tunnel' },
    { t: '13:00', n: '扎達爾老城', d: '羅馬廣場旁邊就是圓滾滾的聖多納圖斯教堂。', q: 'Church of St. Donatus Zadar' },
    { t: '日落前', n: '海風琴', d: '海浪推動階梯下的管子，唱出來的歌每次都不同。', q: 'Sea Organ Zadar' },
    { t: '天黑後', n: '向太陽致敬', d: '地上的圓形光盤白天吸太陽，晚上發光。', q: 'Sun Salutation Zadar' } ],
    eat: 'Maraschino：扎達爾的櫻桃酒', tip: '提早 40 分鐘去海風琴，階梯才有位子坐。' },
  { title: '寧小鎮與軟軟的沙', move: '開車來回約 50 分鐘', drive: true, stay: '扎達爾', stops: [
    { t: '09:00', n: '扎達爾市場', d: '買無花果和 Pag 島起司，當作今天的點心。', q: 'Zadar Market' },
    { t: '11:00', n: '寧的聖十字教堂', d: '小小一間白色石頭教堂，已經一千多歲。', q: 'Church of the Holy Cross Nin' },
    { t: '12:00', n: '寧鹽田', d: '還用古法曬鹽，鹽之花很適合送人。', q: 'Solana Nin' },
    { t: '14:30', n: '女王沙灘', d: '克羅埃西亞少見的沙灘，水淺，適合放空。', q: "Queen's Beach Nin" } ],
    eat: 'Pag 起司配無花果醬', tip: '今天是中場休息日，順便洗衣服。', rain: '改去扎達爾的古代玻璃博物館。' },
  { title: '搭船去克爾卡瀑布', move: '開車約 1 小時 30 分', drive: true, stay: '希貝尼克', fee: 'krka', stops: [
    { t: '09:30', n: 'Skradin 碼頭', d: '搭國家公園的船順著河進去，船票含在門票裡（4 到 10 月）。', q: 'Skradin Krka boat' },
    { t: '10:30', n: 'Skradinski buk', d: '十七階瀑布。主瀑布區禁止游泳，繞木棧道看最剛好。', q: 'Skradinski buk' },
    { t: '15:30', n: '希貝尼克', d: '沿著石階往上爬，巷子小到要側身過。', q: 'Šibenik Old Town' },
    { t: '日落', n: '聖米迦勒堡壘', d: '看橘色屋頂和一整片小島。', q: "St. Michael's Fortress Šibenik" } ],
    eat: 'Skradin 燉飯，要慢慢煮好幾個小時', tip: '旺季 15:00 後入園比較便宜，但船和時間都會變趕。', rain: '瀑布照走，堡壘換成希貝尼克的咖啡館。' },
  { title: '沿海公路到斯普利特', move: '開車約 2 小時', drive: true, stay: '斯普利特', stops: [
    { t: '09:00', n: '聖雅各大教堂', d: '外牆刻了 71 顆人頭，找一顆最像你的。世界遺產。', q: 'Cathedral of St. James Šibenik' },
    { t: '11:00', n: '普里莫什滕', d: '小鎮像一顆圓圓的島，下水泡一下再走。', q: 'Primošten' },
    { t: '14:00', n: '特羅吉爾', d: '整座老城都是世界遺產，半天剛好逛完。', q: 'Trogir Old Town' },
    { t: '17:30', n: '斯普利特還車', d: '之後的島都靠船和公車，不用再找停車位。', q: 'car rental Split' } ],
    eat: 'pašticada：甜甜的達爾馬提亞燉牛肉', tip: '還車前加滿油，並把車況再錄一次。' },
  { title: '皇帝的退休宅', move: '全天步行', stay: '斯普利特', stops: [
    { t: '08:30', n: '戴克里先宮列柱廊', d: '一早沒人，坐在階梯上喝咖啡。', q: 'Peristyle Diocletian Palace Split' },
    { t: '09:30', n: '地下宮殿與鐘樓', d: '先往下看地基，再往上看海。', q: "Diocletian's Palace Cellars" },
    { t: '11:30', n: '寧主教雕像', d: '摸一下大腳趾許願，已經被摸到發亮。', q: 'Grgur Ninski statue Split' },
    { t: '15:30', n: 'Marjan 山丘', d: '沿松樹林上山，另一頭有可以游泳的海灣。', q: 'Marjan Hill Split' },
    { t: '晚上', n: 'Riva 海濱大道', d: '買支冰淇淋，加入散步的隊伍。', q: 'Riva Split' } ],
    eat: 'soparnik：包著甜菜葉的薄餅', tip: '明早搭船，今晚先走一次碼頭的路。', rain: '去 Meštrović 美術館。' },
  { title: '搭船到赫瓦爾', move: '高速船約 1 小時 20 分', boat: true, stay: '赫瓦爾', stops: [
    { t: '09:00', n: '斯普利特港', d: '提早 30 分鐘到碼頭，行李自己提上船。', q: 'Split Ferry Port' },
    { t: '11:00', n: '赫瓦爾鎮廣場', d: '先寄放行李，再去吃海鮮。', q: "St. Stephen's Square Hvar" },
    { t: '14:30', n: '帕克萊尼群島', d: '搭小船過去，找一個安靜的松樹灣游泳。', q: 'Pakleni Islands' },
    { t: '18:00', n: 'Fortica 堡壘', d: '看整個港口變成金色。', q: 'Fortica Hvar' } ],
    eat: 'gregada：赫瓦爾的白酒燉魚', tip: '今天先向船公司確認明天藍洞團的集合時間。' },
  { title: '藍洞與小島一日', move: '快艇團全日', boat: true, stay: '赫瓦爾', stops: [
    { t: '08:30', n: '赫瓦爾港集合', d: '帶防風外套、防水袋和現金。', q: 'Hvar Harbour' },
    { t: '上午', n: 'Biševo 藍洞', d: '陽光從水下透進來，整個洞發出藍光。10 到 14 點最亮。', q: 'Blue Cave Biševo' },
    { t: '中午', n: '維斯島與 Stiniva 灣', d: '兩片岩壁中間藏著一個小海灘。', q: 'Stiniva Beach Vis' },
    { t: '下午', n: '浮潛與返航', d: '回程浪會比較大，坐船尾比較不顛。', q: 'Budikovac Vis' } ],
    eat: 'Viška pogača：包鯷魚的鹹派', tip: '浪大時藍洞會關閉，先問清楚退費或替代路線。洞的門票常要另外付現。', rain: '風浪大就改去 Stari Grad，逛石牆葡萄園平原。' },
  { title: '科爾丘拉，小小的石頭城', move: '高速船約 1 小時 25 分', boat: true, stay: '科爾丘拉', stops: [
    { t: '10:40', n: '赫瓦爾上船', d: '早餐後再去市場買一包薰衣草。', q: 'Hvar catamaran pier' },
    { t: '13:00', n: '科爾丘拉老城', d: '街道排成魚骨的形狀，這樣夏天才吹得到風。', q: 'Korčula Old Town' },
    { t: '15:30', n: '聖馬可大教堂鐘樓', d: '樓梯很窄，上下要互相禮讓。', q: "St. Mark's Cathedral Korčula" },
    { t: '日落', n: '城牆邊喝一杯', d: '傳說馬可波羅在這裡出生，信不信都能乾杯。', q: 'Massimo Cocktail Bar Korčula' } ],
    eat: 'cukarin：脆脆的柑橘餅乾', tip: '船可能改停島上不同側的碼頭，上船前再看一次票。' },
  { title: '葡萄園與沙灘', move: '公車或單車約 15 到 30 分', stay: '科爾丘拉', stops: [
    { t: '09:30', n: '租腳踏車去 Lumbarda', d: '路大致平緩，兩邊是葡萄園和石牆。', q: 'Lumbarda Korčula' },
    { t: '11:00', n: 'Vela Pržina 沙灘', d: '少見的沙灘，水淺可以走很遠。', q: 'Vela Pržina Beach' },
    { t: '15:00', n: 'Grk 白酒試飲', d: '幾乎只長在這裡的葡萄。喝了就改搭公車回去。', q: 'Grk winery Lumbarda' },
    { t: '晚上', n: 'Moreška 劍舞', d: '夏天固定幾天有演出，先問遊客中心。', q: 'Moreška Korčula' } ],
    eat: 'žrnovski makaruni：島上的手捲通心麵', tip: '今天沒有一定要去的地方，睡晚一點也可以。', rain: '留在老城，逛博物館和餅乾店。' },
  { title: '航向杜布羅夫尼克', move: '高速船約 1 小時 55 分', boat: true, stay: '杜布羅夫尼克', stops: [
    { t: '12:20', n: '科爾丘拉上船', d: '這是全程最後一段船，坐窗邊。', q: 'Korčula port' },
    { t: '14:15', n: 'Gruž 港', d: '搭公車到 Pile 門約 15 分鐘。', q: 'Port Gruž Dubrovnik' },
    { t: '17:30', n: 'Stradun 大道', d: '石板路被走到發亮，像剛下過雨。', q: 'Stradun Dubrovnik' },
    { t: '日落', n: 'Srđ 山纜車', d: '從山上看老城和外海的小島。', q: 'Dubrovnik Cable Car' } ],
    eat: 'rožata：杜布羅夫尼克版焦糖布丁', tip: '老城裡的房間常要爬很多階梯，訂房前先問。' },
  { title: '繞著城牆走一圈', move: '全天步行', stay: '杜布羅夫尼克', fee: 'walls', stops: [
    { t: '08:00', n: '城牆', d: '全長約 2 公里，一圈約 2 小時。一開門就上去，比較涼。', q: 'Walls of Dubrovnik' },
    { t: '11:00', n: 'Lovrijenac 堡壘', d: '影集裡的紅堡，從這裡回頭看城牆最好看。', q: 'Fort Lovrijenac' },
    { t: '14:00', n: '總督府與方濟各會藥房', d: '躲太陽的時間。藥房從 1317 年開到現在。', q: "Rector's Palace Dubrovnik" },
    { t: '17:00', n: 'Buža 懸崖吧', d: '穿過城牆上的一個洞，外面就是海。', q: 'Buža Bar Dubrovnik' } ],
    eat: 'Ston 生蠔，配一片檸檬就好', tip: '先比較 Dubrovnik Pass。一日券價格和城牆門票差不多，還含博物館和公車。', rain: '城牆石頭濕了會滑，改先逛博物館。' },
  { title: '孔雀島放空日', move: '渡輪約 15 分鐘', boat: true, stay: '杜布羅夫尼克', stops: [
    { t: '09:30', n: 'Lokrum 島', d: '孔雀和兔子會來看你吃什麼。', q: 'Lokrum Island' },
    { t: '11:00', n: '死海小湖', d: '連著海的鹹水池，水很平靜。', q: 'Mrtvo more Lokrum' },
    { t: '15:00', n: '買伴手禮', d: '松露醬、鹽之花、薰衣草、無花果醬，一次補齊。', q: 'Gundulić Square Dubrovnik' },
    { t: '晚上', n: '最後一頓晚餐', d: '乾杯要說 Živjeli！', q: 'Old Port Dubrovnik' } ],
    eat: '黑漆漆的墨魚燉飯 crni rižot', tip: '想跨國可改跟團去科托爾或莫斯塔爾。兩地都不在申根區，記得帶護照，邊境可能塞車。', rain: '沒風的小雨照去，大浪停船就改逛水族館。' },
  { title: '再見，亞得里亞海', move: '機場巴士約 40 分鐘', stay: '回家的飛機上', stops: [
    { t: '早上', n: 'Banje 海灘', d: '最後踩一次水，把石頭放回原位。', q: 'Banje Beach Dubrovnik' },
    { t: '起飛前 3 小時', n: '杜布羅夫尼克機場', d: '從 Pile 門或巴士總站搭機場巴士，坐窗邊再看老城一眼。', q: 'Dubrovnik Airport' } ],
    eat: '最後一杯 bijela kava（白咖啡）', tip: '要退稅的話，在離開歐盟的最後一站機場辦理。' }
];

const PREP = [
  { h: '出發前要辦', items: [
    ['passport', '護照效期足夠，並載有身分證字號', '免簽以有身分證字號的護照為限，申根區 180 天內最多停留 90 天。'],
    ['etias', '查 ETIAS 上路了沒', '2026 年 12 月查詢時還沒有正式日期，有報導指 2027 年第二季。出發前 1 個月再查一次歐盟官網。'],
    ['idp', '申請國際駕照，連同台灣駕照一起帶', '向租車公司書面確認接受台灣核發的國際駕照。'],
    ['flight', '買不同點進出的機票', '札格雷布進、杜布羅夫尼克出，省下回頭路。'],
    ['toll', '問租車公司過路費怎麼付', '2027 年 3 月 1 日起預定改用無柵欄的 Crolibertas 系統，未登記車牌會罰款。確認車子是否已登記。'],
    ['car', '訂車：札格雷布取、斯普利特還', '自排車要早訂。異地還車通常另外收費。'],
    ['plit', '買十六湖門票', '選 1 號入口、最早時段。'],
    ['boat', '訂三段高速船', '斯普利特到赫瓦爾、赫瓦爾到科爾丘拉、科爾丘拉到杜布羅夫尼克。'],
    ['cave', '訂藍洞快艇團', '選可以因風浪退費的團。'],
    ['ins', '買旅平險和不便險', '確認包含海上活動和班機延誤。'] ] },
  { h: '放進行李箱', items: [
    ['shoes', '水鞋', '海灘大多是石頭，還有海膽。'],
    ['walk', '防滑好走的鞋', '老城石板被磨得很光滑。'],
    ['sun', '防曬、帽子、太陽眼鏡', ''],
    ['swim', '泳衣、快乾毛巾、浮潛面鏡', ''],
    ['dry', '防水袋和防風外套', '搭快艇會濕也會冷。'],
    ['plug', '歐規雙圓孔轉接頭', '電壓 230V。'],
    ['med', '暈船藥和個人藥品', '特殊用藥附上英文處方。'],
    ['cash', '一點歐元現金', '市場、小島和公廁常用到。'],
    ['nomeat', '檢查沒有肉乾、肉鬆、含肉泡麵', '肉類和奶類製品禁止帶入歐盟。'] ] }
];

/* 每人，兩人同行。fixed 為查得的票價，其餘是估算，可在畫面上修改 */
const BUDGET = [
  ['flight', '來回機票', 1100, '估算，依季節變動很大'],
  ['stay', '住宿 20 晚', 1100, '估算，雙人房一人一半，每晚 €55'],
  ['food', '吃飯 21 天', 945, '估算，每天 €45'],
  ['car', '租車、油錢、過路費、停車', 380, '估算，10 天兩人分攤'],
  ['boat', '高速船三段', 75, 'TP Line 2026 票價，每段 €25'],
  ['parks', '十六湖、克爾卡、城牆', null, ''],
  ['tour', '藍洞快艇團與洞票', 140, '估算'],
  ['etc', '其他門票、市區交通、伴手禮', 250, '估算']
];

const PHRASES = [
  ['Dobar dan', '多巴 丹', '你好（白天）'], ['Hvala', '赫瓦拉', '謝謝'], ['Molim', '莫林', '請、不客氣'],
  ['Oprostite', '歐普羅斯提特', '不好意思'], ['Koliko košta?', '可利可 可許塔', '多少錢？'],
  ['Račun, molim', '拉純 莫林', '請幫我結帳'], ['Gdje je WC?', '格迪耶 耶 維采', '廁所在哪裡？'],
  ['Jedna kava, molim', '耶德那 卡瓦 莫林', '一杯咖啡，謝謝'], ['Bez mesa, molim', '貝茲 梅薩 莫林', '請不要放肉'],
  ['Jako ukusno!', '呀可 烏庫斯諾', '超好吃！'], ['Živjeli!', '日維耶利', '乾杯！'],
  ['Pomalo', '波馬洛', '慢慢來（海邊人的口頭禪）'], ['Upomoć!', '烏波莫奇', '救命！']
];

const SOURCES = [
  ['十六湖國家公園票價', 'https://np-plitvicka-jezera.hr/en/?p=2955'],
  ['克爾卡國家公園 2027 票價', 'https://npkrka.hr/wp-content/uploads/cjenik-2027-eng.pdf'],
  ['TP Line 654 船班與票價（2026）', 'https://tp-line.hr/files/cjenici/1770726800_Sailing-schedule-2026-654-ENG.pdf'],
  ['杜布羅夫尼克城牆票價', 'https://dubrovnik-tickets.co/tickets/city-walls-tickets/'],
  ['Biševo 藍洞（Komiža 旅遊局）', 'https://www.tz-komiza.hr/what-to-do/blue-cave-island-bisevo'],
  ['Crolibertas 過路費系統', 'https://crolibertas.hr/en/o-sustavu-crolibertas/'],
  ['領事事務局：克羅埃西亞入境須知', 'https://www.boca.gov.tw/sp-foof-countrycp-02-151-73607-02-1.html'],
  ['歐盟 ETIAS 官網', 'https://travel-europe.europa.eu/en/etias']
];
