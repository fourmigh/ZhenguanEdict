// 事件库：每个朝代提供一个可被"跨朝重演"的历史事件。
// 数据用于规则推演，是思想实验，不是历史预测。
//
// events[].difficulty 决定事件本身的难度结构：
//   scale        规模（0-1）：越大越吃执行容量与财政
//   resistance   阻力（0-1）：既得利益或外部对手的强度
//   clarity      目标清晰度（0-1）：越低越依赖审核与纠错
//   urgency      紧急度（0-1）：越高越倾向走快通道、跳过审核
//
// events[].historicalVerdict 是该朝代执行本事件时的史实结局，
// 推演时本朝直接采用，其余朝代由规则计算。
//
// institutions 是各朝代的制度参数（艺术化设定，非史学结论）：
//   capacity        执行力
//   review          审核强度
//   correction      纠错能力
//   speed           决策到执行的速度
//   centralization  集权度（压服阻力的能力）
//   fiscal          财政与持续能力
//   applicable      对复杂大型事件的制度适配度（0-1）

window.ZHENGUAN_EVENTS = {
  note: "思想实验：用规则推演同一事件在不同制度下的过程与结局，非历史预测。",

  events: [
    {
      id: "zhuolu",
      dynasty: "yanhuang",
      title: "涿鹿之战",
      year: "约前 2700",
      type: "war",
      brief: "炎黄联盟与蚩尤部落在涿鹿决战，决定中原主导权。",
      historical: "炎黄联盟胜，蚩尤败。",
      historicalVerdict: "成功",
      difficulty: { scale: 0.5, resistance: 0.7, clarity: 0.8, urgency: 0.9 },
      acceptance: ["集结联军", "击溃蚩尤主力", "控制涿鹿", "联盟不散"]
    },
    {
      id: "yuzhi",
      dynasty: "xia",
      title: "大禹治水",
      year: "约前 2000",
      type: "engineering",
      brief: "洪水泛滥，需跨部落调动人力，改堵为疏。",
      historical: "十三年而成，禹受禅。",
      historicalVerdict: "成功",
      difficulty: { scale: 0.8, resistance: 0.3, clarity: 0.7, urgency: 0.9 },
      acceptance: ["勘定水道", "跨部落征工", "水患平息", "不引发部族叛乱"]
    },
    {
      id: "pangen",
      dynasty: "shang",
      title: "盘庚迁殷",
      year: "约前 1300",
      type: "relocation",
      brief: "迁都以摆脱旧贵族与灾害，阻力极大。",
      historical: "迁殷后商复兴。",
      historicalVerdict: "成功",
      difficulty: { scale: 0.6, resistance: 0.9, clarity: 0.75, urgency: 0.6 },
      acceptance: ["说服贵族", "完成迁徙", "新都运转", "旧势力不反扑"]
    },
    {
      id: "fenfeng",
      dynasty: "zhou",
      title: "分封诸侯",
      year: "约前 1046",
      type: "institution",
      brief: "以分封换取天下稳定，把权力下放给诸侯。",
      historical: "初期稳定，后期诸侯坐大。",
      historicalVerdict: "部分成功",
      difficulty: { scale: 0.9, resistance: 0.4, clarity: 0.6, urgency: 0.4 },
      acceptance: ["划定封国", "确立礼制", "诸侯受封", "中央可控"]
    },
    {
      id: "changcheng",
      dynasty: "qin",
      title: "修长城",
      year: "前 214",
      type: "engineering",
      brief: "连接燕赵秦旧长城，征发民力，抵御匈奴。",
      historical: "工程完成，民怨沸腾，秦亡。",
      historicalVerdict: "部分成功",
      difficulty: { scale: 0.95, resistance: 0.5, clarity: 0.9, urgency: 0.7 },
      acceptance: ["征发民力", "连通边墙", "驻军戍守", "财政不崩"]
    },
    {
      id: "yantie",
      dynasty: "han",
      title: "盐铁官营",
      year: "前 81",
      type: "reform",
      brief: "将盐铁收归官营以充实财政，触动豪强与商人。",
      historical: "盐铁会议争论后部分保留。",
      historicalVerdict: "部分成功",
      difficulty: { scale: 0.7, resistance: 0.85, clarity: 0.7, urgency: 0.5 },
      acceptance: ["立法推行", "设立官署", "财政增收", "民间不失控"]
    },
    {
      id: "yunhe",
      dynasty: "suitang",
      title: "开凿大运河",
      year: "605",
      type: "engineering",
      brief: "贯通南北漕运，征发百万民夫。",
      historical: "工程完成，民力透支，隋亡。",
      historicalVerdict: "部分成功",
      difficulty: { scale: 0.95, resistance: 0.6, clarity: 0.85, urgency: 0.6 },
      acceptance: ["征发民夫", "河道贯通", "漕运启用", "民变可控"]
    },
    {
      id: "wanganshi",
      dynasty: "song",
      title: "王安石变法",
      year: "1069",
      type: "reform",
      brief: "青苗、免役、市易诸法并行，触动大地主与旧党。",
      historical: "新法反复废立，终告失败。",
      historicalVerdict: "失败",
      difficulty: { scale: 0.8, resistance: 0.95, clarity: 0.55, urgency: 0.5 },
      acceptance: ["立法颁行", "地方执行", "财政见效", "朝局稳定"]
    },
    {
      id: "zhenghe",
      dynasty: "ming",
      title: "郑和下西洋",
      year: "1405",
      type: "expedition",
      brief: "七下西洋，宣示国威，耗费巨万。",
      historical: "舰队远航，后期因财政停止。",
      historicalVerdict: "部分成功",
      difficulty: { scale: 0.85, resistance: 0.3, clarity: 0.6, urgency: 0.3 },
      acceptance: ["建造船队", "远航抵达", "外交朝贡", "财政可续"]
    },
    {
      id: "wuxu",
      dynasty: "qing",
      title: "戊戌变法",
      year: "1898",
      type: "reform",
      brief: "百日维新，裁撤冗官、废八股、练新军。",
      historical: "103 天失败，六君子被杀。",
      historicalVerdict: "失败",
      difficulty: { scale: 0.7, resistance: 0.95, clarity: 0.6, urgency: 0.9 },
      acceptance: ["诏令颁行", "机构改革", "新军编练", "权力不倒戈"]
    }
  ],

  institutions: {
    yanhuang: { capacity: 0.15, review: 0.05, correction: 0.05, speed: 0.90, centralization: 0.20, fiscal: 0.10, applicable: 0.30 },
    xia:      { capacity: 0.30, review: 0.25, correction: 0.15, speed: 0.70, centralization: 0.40, fiscal: 0.25, applicable: 0.50 },
    shang:    { capacity: 0.40, review: 0.40, correction: 0.30, speed: 0.55, centralization: 0.55, fiscal: 0.35, applicable: 0.65 },
    zhou:     { capacity: 0.45, review: 0.20, correction: 0.20, speed: 0.60, centralization: 0.25, fiscal: 0.40, applicable: 0.60 },
    qin:      { capacity: 0.90, review: 0.15, correction: 0.10, speed: 0.80, centralization: 0.95, fiscal: 0.70, applicable: 0.90 },
    han:      { capacity: 0.70, review: 0.60, correction: 0.55, speed: 0.50, centralization: 0.70, fiscal: 0.65, applicable: 0.85 },
    suitang:  { capacity: 0.85, review: 0.75, correction: 0.70, speed: 0.55, centralization: 0.75, fiscal: 0.80, applicable: 0.95 },
    song:     { capacity: 0.55, review: 0.90, correction: 0.80, speed: 0.40, centralization: 0.45, fiscal: 0.70, applicable: 0.90 },
    ming:     { capacity: 0.65, review: 0.70, correction: 0.45, speed: 0.60, centralization: 0.80, fiscal: 0.60, applicable: 0.85 },
    qing:     { capacity: 0.80, review: 0.50, correction: 0.35, speed: 0.75, centralization: 0.95, fiscal: 0.55, applicable: 0.80 }
  }
};
