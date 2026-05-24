export interface TravelLocation {
  id: string;
  name: string;
  country: string;
  region?: string;
  coordinates: [number, number];
  date: string;
  description: string;
  thoughts: string;
  images: string[];
}

export const travelLocations: TravelLocation[] = [
  // 欧洲 - 意大利
  {
    id: '1', name: '佛罗伦萨', country: 'Italy', region: '欧洲',
    coordinates: [43.7696, 11.2558], date: '2024-03',
    description: '文艺复兴的发源地，艺术与美的殿堂',
    thoughts: '佛罗伦萨的每一条街道都散发着艺术的气息。乌菲兹美术馆、圣母百花大教堂，每一件作品都在诉说着人类对美的追求。',
    images: [],
  },
  {
    id: '2', name: '那不勒斯', country: 'Italy', region: '欧洲',
    coordinates: [40.8518, 14.2681], date: '2024-03',
    description: '意大利南部的热情与混乱之美',
    thoughts: '那不勒斯是一个充满生命力的城市，披萨的发源地，维苏威火山下的勇敢之城。',
    images: [],
  },
  {
    id: '3', name: '米兰', country: 'Italy', region: '欧洲',
    coordinates: [45.4642, 9.19], date: '2024-02',
    description: '时尚之都，设计与现代的交融',
    thoughts: '米兰大教堂的尖顶刺破天际，时尚街区充满创意气息。这里是传统与现代的完美交汇。',
    images: [],
  },
  {
    id: '4', name: '罗马', country: 'Italy', region: '欧洲',
    coordinates: [41.9028, 12.4964], date: '2024-01',
    description: '永恒之城，历史与信仰的见证',
    thoughts: '走在罗马的街头，仿佛穿越了两千年的历史。斗兽场的残垣、万神殿的穹顶、特雷维喷泉的流水，每一处都在诉说着帝国的辉煌与衰落。',
    images: [],
  },
  {
    id: '5', name: '巴塞罗那', country: 'Spain', region: '欧洲',
    coordinates: [41.3851, 2.1734], date: '2023-12',
    description: '高迪之城，色彩与曲线的狂欢',
    thoughts: '高迪的建筑让我明白，规则是用来打破的。圣家堂的尖塔直指天空，巴特罗之家的曲线如梦似幻。巴塞罗那教会我，创造力源于对自然的观察，源于敢于不同的勇气。',
    images: [],
  },
  {
    id: '6', name: '巴黎', country: 'France', region: '欧洲',
    coordinates: [48.8566, 2.3522], date: '2024-02',
    description: '浪漫之都，艺术与历史的殿堂',
    thoughts: '巴黎的美在于它的矛盾——古老与现代的交织，优雅与叛逆的并存。在卢浮宫前排队的人群，在塞纳河畔写生的艺术家，在咖啡馆里辩论的哲学家，每个人都是这座城市故事的一部分。',
    images: [],
  },
  // 欧洲 - 挪威
  {
    id: '7', name: '特罗姆瑟', country: 'Norway', region: '欧洲',
    coordinates: [69.6492, 18.9553], date: '2024-01',
    description: '北极之门，极光与极地的奇幻',
    thoughts: '在特罗姆瑟看到极光的那一刻，我理解了什么叫做自然的奇迹。世界尽头有一片如此美丽的光。',
    images: [],
  },
  {
    id: '8', name: '奥斯陆', country: 'Norway', region: '欧洲',
    coordinates: [59.9139, 10.7522], date: '2024-01',
    description: '北欧的宁静与现代设计的融合',
    thoughts: '奥斯陆是一座安静的城，设计无处不在。从歌剧院到蒙克博物馆，每一处都体现着北欧人对生活的态度。',
    images: [],
  },
  // 亚洲 - 日本
  {
    id: '9', name: '东京', country: 'Japan', region: '亚洲',
    coordinates: [35.6762, 139.6503], date: '2025-01',
    description: '传统与未来的极致碰撞',
    thoughts: '东京是一个让人迷失又找到自我的城市。浅草寺的钟声与涩谷十字路口的霓虹，传统与现代在这里完美共存。',
    images: [],
  },
  {
    id: '10', name: '长野', country: 'Japan', region: '亚洲',
    coordinates: [36.6485, 138.1942], date: '2025-01',
    description: '雪山、温泉与静谧的乡村',
    thoughts: '长野的雪质令人惊艳，白马村的粉雪是滑雪者的天堂。温泉中仰望雪山，是最纯粹的日本体验。',
    images: [],
  },
  // 亚洲 - 中国
  {
    id: '11', name: '北京', country: '中国', region: '华北',
    coordinates: [39.9042, 116.4074], date: '2025-06',
    description: '千年古都，现代与传统的交汇',
    thoughts: '故宫的红墙金瓦见证了六百年风云变幻，胡同里的老北京生活依旧鲜活。',
    images: [],
  },
  {
    id: '12', name: '上海', country: '中国', region: '华东',
    coordinates: [31.2304, 121.4737], date: '2025-06',
    description: '东方明珠，摩登与历史的融合',
    thoughts: '外滩的万国建筑群诉说着百年风云，陆家嘴的天际线展现着中国的速度。',
    images: [],
  },
  {
    id: '13', name: '苏州', country: '中国', region: '华东',
    coordinates: [31.2989, 120.5853], date: '2025-05',
    description: '园林之城，江南水乡的典范',
    thoughts: '苏州园林的一步一景让我理解了什么叫做东方美学。拙政园的精致，是中国人对理想生活的诠释。',
    images: [],
  },
  {
    id: '14', name: '杭州', country: '中国', region: '华东',
    coordinates: [30.2741, 120.1551], date: '2025-05',
    description: '人间天堂，西湖山水甲天下',
    thoughts: '西湖的四季各有风姿，春有苏堤春晓，夏有曲院风荷。走在湖边，理解了为什么古人称这里为人间天堂。',
    images: [],
  },
  {
    id: '15', name: '温州', country: '中国', region: '华东',
    coordinates: [28.0008, 120.7019], date: '2025-04',
    description: '瓯江之畔，商贾之城',
    thoughts: '温州人的创业精神令人敬佩。这里是改革开放的前沿，民营经济的发源地。',
    images: [],
  },
  {
    id: '16', name: '天津', country: '中国', region: '华北',
    coordinates: [39.1252, 117.1904], date: '2025-04',
    description: '津门故里，中西合璧的建筑博物馆',
    thoughts: '五大道的小洋楼见证了近代中国的风云变幻，狗不理包子的香气是童年最美好的回忆。',
    images: [],
  },
  {
    id: '17', name: '山东', country: '中国', region: '华东',
    coordinates: [36.6512, 117.1201], date: '2025-04',
    description: '齐鲁大地，孔孟之乡',
    thoughts: '泰山之巅的日出让我理解了什么叫做一览众山小。齐鲁大地的厚重文化，是中华文明的根基。',
    images: [],
  },
  {
    id: '18', name: '香港', country: '中国', region: '华南',
    coordinates: [22.3193, 114.1694], date: '2025-03',
    description: '东方之珠，东西方文化的交汇点',
    thoughts: '香港是一座矛盾而迷人的城市。维港的夜景璀璨夺目，茶餐厅的奶茶是最地道的港味。',
    images: [],
  },
  {
    id: '19', name: '广东', country: '中国', region: '华南',
    coordinates: [23.1291, 113.2644], date: '2025-03',
    description: '岭南文化，美食与创新的热土',
    thoughts: '从广州的早茶到深圳的创新，广东是中国最富活力的省份之一。',
    images: [],
  },
  {
    id: '20', name: '湖南', country: '中国', region: '华中',
    coordinates: [28.228, 112.9388], date: '2025-02',
    description: '潇湘之地，革命与美食的故乡',
    thoughts: '岳麓书院的千年书香，橘子洲头的湘江晚风，还有那一口让人欲罢不能的辣椒炒肉。',
    images: [],
  },
  {
    id: '21', name: '贵州', country: '中国', region: '西南',
    coordinates: [26.6477, 106.6302], date: '2025-02',
    description: '山地公园省，多彩贵州风',
    thoughts: '黄果树瀑布的壮丽让人震撼，苗寨的万家灯火温暖人心。贵州的美藏在深山之中。',
    images: [],
  },
  {
    id: '22', name: '云南', country: '中国', region: '西南',
    coordinates: [25.0389, 102.7183], date: '2025-01',
    description: '彩云之南，多民族的诗意栖居',
    thoughts: '大理的苍山洱海，丽江的古城小巷，香格里拉的纯净天空。云南是一个让人放慢脚步的地方。',
    images: [],
  },
];
