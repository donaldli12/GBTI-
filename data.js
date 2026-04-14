export const questions = [
    { q: "面对高难度的水障球位，你通常会？", a: "查阅码数表，精准计算落点", b: "凭感觉打，相信那一刻的直觉", valA: "S", valB: "N", dim: "信息处理" },
    { q: "在业余比赛中，你更喜欢？", a: "与熟悉的固定球友组队", b: "结识来自不同行业的新球友", valA: "I", valB: "E", dim: "社交驱动" },
    { q: "选购新球杆时，你首先看？", a: "职业球员的使用率与参数", b: "外观设计与击球时的手感", valA: "T", valB: "F", dim: "决策依据" },
    { q: "你的球包通常是？", a: "井然有序，每个口袋功能明确", b: "稍微有点乱，随手放球钉和手套", valA: "J", valB: "P", dim: "生活方式" },
    { q: "落后 3 洞时，你的心理状态是？", a: "分析失误原因，微调后续策略", b: "给自己加油，靠拼劲反超", valA: "T", valB: "F", dim: "抗压模式" },
    { q: "你如何看待高尔夫规则？", a: "严谨执行，哪怕是细微的罚杆", b: "娱乐为主，灵活处理一些小球位", valA: "J", valB: "P", dim: "规则态度" },
    { q: "练习场上，你倾向于？", a: "机械式重复，固定肌肉记忆", b: "尝试不同的打法或弯球弧线", valA: "S", valB: "N", dim: "练习偏好" },
    { q: "打出“小鸟”球后，你会？", a: "保持冷静，准备下一洞", b: "兴奋地与同伴击掌或庆祝", valA: "I", valB: "E", dim: "情绪表现" },
    { q: "计划一场打球活动时，你会？", a: "提前一周订场并确认天气", b: "说走就走，看谁临时有空", valA: "J", valB: "P", dim: "行动计划" },
    { q: "遇到暴雨中断比赛，你会？", a: "查看气象云图判断恢复时间", b: "在会所悠闲聊天，享受下午茶", valA: "S", valB: "N", dim: "突发应对" },
    { q: "你认为好的击球来源于？", a: "教科书般的标准姿势", b: "身体自然的协调与爆发", valA: "S", valB: "N", dim: "认知取向" },
    { q: "同组球员打出坏球时，你会？", a: "帮他分析切球点或动作问题", b: "给予情感上的鼓励和安慰", valA: "T", valB: "F", dim: "互动方式" },
    { q: "独自一人练球时，你觉得？", a: "极其高效且享受宁静", b: "有点枯燥，希望有人切磋", valA: "I", valB: "E", dim: "能量获取" },
    { q: "你的挥杆动作更新频率是？", a: "一旦定型，极少大改", b: "经常尝试教练的新理论", valA: "J", valB: "P", dim: "稳定性" },
    { q: "在陌生的球场，你会？", a: "紧跟球童建议，保守打法", b: "大胆尝试进攻果岭，无视障碍", valA: "T", valB: "F", dim: "风险偏好" },
    { q: "选择球服时，你更看重？", a: "面料科技与实战性能", b: "颜色搭配与品牌调性", valA: "S", valB: "F", dim: "审美偏好" },
    { q: "你更享受哪种胜利？", a: "通过逻辑布局赢下的比杆赛", b: "极具个人色彩的比洞赛逆转", valA: "T", valB: "E", dim: "成就感来源" },
    { q: "你对球具知识的掌握？", a: "深入研究过握把、杆身参数", b: "大致了解，好用就行", valA: "T", valB: "P", dim: "研究深度" },
    { q: "打完球后的聚餐，你认为？", a: "必要的社交环节，增进感情", b: "可选环节，有时更想回家休息", valA: "E", valB: "I", dim: "能量损耗" },
    { q: "如果职业转行，你会选？", a: "高尔夫学院院长", b: "职业巡回赛解说", valA: "J", valB: "N", dim: "角色倾向" }
];

export const personalities = {
    'ENTJ': {
        title: "赛场指挥官",
        nickname: "Field Commander",
        desc: "你不仅在打球，你是在统治球场。每一杆都是你宏大战略的一部分。",
        star: "Tiger Woods",
        radar: [45, 95, 90, 95, 88, 70],
        img: "https://r2-bucket.flowith.net/f/d39aff03339567c6/entj_field_commander_golfer_illustration_index_0.jpeg"
    },
    'INTJ': {
        title: "极简主义者",
        nickname: "Perfectionist Architect",
        desc: "追求极致的精确与冷静。球场对你来说是一个充满变量的数学题。",
        star: "Bryson DeChambeau",
        radar: [20, 98, 75, 98, 92, 85],
        img: "https://r2-bucket.flowith.net/f/a207e7287c26c6d4/perfectionist_intj_golfer_illustration_index_7.jpeg"
    },
    'ENFJ': {
        title: "球场外交官",
        nickname: "Social Catalyst",
        desc: "球技很重要，但让整组球员都感到快乐是你最大的成就感来源。",
        star: "Jordan Spieth",
        radar: [95, 70, 65, 75, 80, 85],
        img: "https://r2-bucket.flowith.net/f/52bb19f8a216b63e/enfj_social_catalyst_golfer_illustration_index_6.jpeg"
    },
    'INFJ': {
        title: "果岭禅师",
        nickname: "Zen Master",
        desc: "你与球场在大气中共鸣，直觉是你最强大的武器。静谧中见真章。",
        star: "Ben Hogan",
        radar: [30, 85, 55, 90, 95, 98],
        img: "https://r2-bucket.flowith.net/f/e9a6e8d70722f8b3/zen_master_infj_golfer_illustration_index_1.jpeg"
    },
    'ESTP': {
        title: "强力重炮手",
        nickname: "Power Hitter",
        desc: "只要能进攻果岭，你绝不会选择防守。高尔夫就是一场速度与激情的表演。",
        star: "Dustin Johnson",
        radar: [85, 75, 98, 50, 85, 80],
        img: "https://r2-bucket.flowith.net/f/b89969ebeeb18b36/estp_power_hitter_golfer_illustration_index_2.jpeg"
    },
    'ISTJ': {
        title: "传统捍卫者",
        nickname: "Traditionalist",
        desc: "恪守规则，动作稳定如钟。你相信汗水与标准的教科书动作永远不会背叛你。",
        star: "Nick Faldo",
        radar: [40, 95, 45, 98, 92, 55],
        img: "https://r2-bucket.flowith.net/f/f4a4398742dc9594/istj_traditionalist_golfer_illustration_index_3.jpeg"
    },
    'ISTP': {
        title: "球场独行侠",
        nickname: "The Maverick",
        desc: "精通各种救球技巧，在危机中总能找到不可思议的突破口。不按常理出牌。",
        star: "Seve Ballesteros",
        radar: [35, 88, 85, 60, 95, 92],
        img: "https://r2-bucket.flowith.net/f/d25895e239c9beaa/maverick_istp_golfer_illustration_index_5.jpeg"
    },
    'ENTP': {
        title: "战术革新者",
        nickname: "The Innovator",
        desc: "你总是尝试新的球具与打法，在球场上寻找从未有人尝试过的进攻路线。",
        star: "Phil Mickelson",
        radar: [80, 75, 92, 55, 70, 95],
        img: "https://r2-bucket.flowith.net/f/91dfa50ff980f8a4/entp_innovator_golfer_illustration_index_4.jpeg"
    },

    'INFP': {
        title: "球场诗人", nickname: "Idealistic Poet", desc: "你打的是心情，而非环数。每一场球都是一次心灵的洗礼。", star: "Bubba Watson", radar: [25, 60, 75, 45, 65, 95], img: "https://r2-bucket.flowith.net/f/9d3923e0f2de4f30/golf_personality_types_illustrations_index_0.jpeg"
    },
    'ENFP': {
        title: "快乐巡航者", nickname: "Vibrant Crusader", desc: "球场上的活力源泉。你甚至能让同组的对手都为你欢呼。", star: "Rickie Fowler", radar: [98, 55, 80, 40, 75, 88], img: "https://r2-bucket.flowith.net/f/9d3923e0f2de4f30/golf_personality_types_illustrations_index_0.jpeg"
    },
    'ESTJ': {
        title: "规则执行官", nickname: "Efficient Executive", desc: "效率第一。你不仅能管好自己的球，还能让全组保持极佳的节奏。", star: "Vijay Singh", radar: [60, 92, 60, 98, 85, 50], img: "https://r2-bucket.flowith.net/f/9d3923e0f2de4f30/golf_personality_types_illustrations_index_0.jpeg"
    },
    'ESFJ': {
        title: "俱乐部大使", nickname: "The Ambassador", desc: "你是球场的社交灵魂，记得每个人的差点。你让打球变成了一种温馨的聚会。", star: "Lee Trevino", radar: [98, 65, 50, 85, 70, 75], img: "https://r2-bucket.flowith.net/f/9d3923e0f2de4f30/golf_personality_types_illustrations_index_0.jpeg"
    },
    'ISFJ': {
        title: "稳定压舱石", nickname: "The Protector", desc: "虽然低调，但你总是最稳定的那一个。你的短杆总能在关键时刻救命。", star: "Zach Johnson", radar: [45, 85, 40, 95, 92, 65], img: "https://r2-bucket.flowith.net/f/9d3923e0f2de4f30/golf_personality_types_illustrations_index_0.jpeg"
    },
    'ISFP': {
        title: "果岭艺术家", nickname: "The Artist", desc: "挥杆如流水，你对球场美感的追求甚至超过了对成绩的执着。", star: "Adam Scott", radar: [40, 70, 60, 75, 80, 92], img: "https://r2-bucket.flowith.net/f/9d3923e0f2de4f30/golf_personality_types_illustrations_index_0.jpeg"
    },
    'ESFP': {
        title: "赛场表演家", nickname: "The Entertainer", desc: "哪里有你，哪里就有欢笑。即便打出三推，你也能自嘲出幽默感。", star: "Chi Chi Rodríguez", radar: [98, 50, 85, 35, 70, 82], img: "https://r2-bucket.flowith.net/f/9d3923e0f2de4f30/golf_personality_types_illustrations_index_0.jpeg"
    },
    'INTP': {
        title: "球具逻辑师", nickname: "The Architect", desc: "你在球包里装满了逻辑与计算。你会为了 1 码的偏离研究整晚的飞行数据。", star: "Padraig Harrington", radar: [20, 95, 65, 85, 75, 95], img: "https://r2-bucket.flowith.net/f/9d3923e0f2de4f30/golf_personality_types_illustrations_index_0.jpeg"
    }
};
