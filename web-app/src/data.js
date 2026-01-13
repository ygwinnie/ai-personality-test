// 题库池：按维度分类，每个维度可以包含无限多道题
export const QUESTION_POOL = {
    E: [ // Epsilon: 探索欲
        {
            id: "e1",
            dim: "E",
            question: "【美食篇】周末出去吃饭，选餐厅的时候，你更喜欢？",
            options: [
                { label: "老规矩", sub: "只吃熟店，特别稳，不会踩雷。", score: 0, color: "bg-blue-500" },
                { label: "尝鲜派", sub: "找新店，能发现一些新口味，踩雷也认了。", score: 1, color: "bg-red-500" }
            ]
        },
        {
            id: "e2",
            dim: "E",
            question: "【探险篇】玩开放世界游戏（如塞尔达/原神）时的习惯？",
            options: [
                { label: "剧情党", sub: "任务最重要，直奔 Boss，主线任务通关了再说。", score: 0, color: "bg-blue-500" },
                { label: "全图党", sub: "先开图！哪怕主线就在旁边，也要先把地图上角落都跑遍。", score: 1, color: "bg-red-500" }
            ]
        },
        {
            id: "e3",
            dim: "E",
            question: "【听歌篇】打开音乐 App，你会？",
            options: [
                { label: "单曲循环", sub: "只听我收藏歌单里那几首最喜欢的，无限循环。", score: 0, color: "bg-blue-500" },
                { label: "每日推荐", sub: "点开“由你喜欢”或者“随机电台”，期待听到没听过的好歌。", score: 1, color: "bg-red-500" }
            ]
        },
        {
            id: "e4",
            dim: "E",
            question: "【旅行篇】到一个陌生的城市旅游，你会？",
            options: [
                { label: "攻略党", sub: "严格按照小红书最火的打卡点走，效率最高，不踩雷。", score: 0, color: "bg-blue-500" },
                { label: "漫游派", sub: "随便钻进一条无名小巷，看看当地人真正的生活，迷路也无所谓。", score: 1, color: "bg-red-500" }
            ]
        }
    ],
    A: [ // Alpha: 适应力
        {
            id: "a1",
            dim: "A",
            question: "【上手篇】学习一个新英雄/新技能时，你的风格是？",
            options: [
                { label: "稳扎稳打", sub: "先看攻略、背熟连招再进场。虽然上手慢，但我一旦学会了就不会失误。", score: 0, color: "bg-emerald-500" },
                { label: "以战代练", sub: "直接开一把！在实战中疯狂试错。虽然前期可能死很多次，但我能最快抓住版本的红利。", score: 1, color: "bg-orange-500" }
            ]
        },
        {
            id: "a2",
            dim: "A",
            question: "【避雷篇】食堂的“黄焖鸡”一直是你的最爱。但昨天你去吃的时候巨难吃。今天中午你还会点吗？",
            options: [
                { label: "照样吃", sub: "昨天肯定是意外。我相信它过去一年的稳定水准，不能因为一次失误就否定它。", score: 0, color: "bg-emerald-500" },
                { label: "绝对不点", sub: "昨天那顿给我整出阴影了！只要踩雷一次，我就觉得它已经变质了，立刻拉黑。", score: 1, color: "bg-orange-500" }
            ]
        },
        {
            id: "a3",
            dim: "A",
            question: "【决策篇】期末考前最后一次模考，你出乎意料地考砸了。面对这个结果，你会如何调整接下来的复习计划？",
            options: [
                { label: "局部微调", sub: "我觉得原计划大体科学。我会花时间分析错题、查漏补缺，然后继续按原节奏走。", score: 0, color: "bg-emerald-500" },
                { label: "推倒重来", sub: "这说明旧方法彻底失效了！我会立刻扔掉旧笔记，在最后几天尝试一套全新的突击计划。", score: 1, color: "bg-orange-500" }
            ]
        },
        {
            id: "a4",
            dim: "A",
            question: "【社交篇】加入一个陌生的新社团，你会？",
            options: [
                { label: "观察者", sub: "先沉默观察几周，搞清楚大家的性格和潜规则，再慢慢融入。", score: 0, color: "bg-emerald-500" },
                { label: "社交牛逼症", sub: "第一天就和所有人打成一片，迅速根据大家的反馈调整自己的说话方式。", score: 1, color: "bg-orange-500" }
            ]
        }
    ],
    G: [ // Gamma: 远见值
        {
            id: "g1",
            dim: "G",
            question: "【压岁钱篇】过年收到了 3000 元压岁钱，你会？",
            options: [
                { label: "享乐派", sub: "花掉！买游戏皮肤、零食！现在的快乐才是快乐。", score: 0, color: "bg-purple-500" },
                { label: "囤积派", sub: "存起来！攒到明年可以买那台心仪已久的电脑。", score: 1, color: "bg-indigo-500" }
            ]
        },
        {
            id: "g2",
            dim: "G",
            question: "【复习篇】期末复习遇到不会的知识点，你会？",
            options: [
                { label: "应试派", sub: "先过了这次考试再说。只求快速得分，哪怕死记硬背！", score: 0, color: "bg-purple-500" },
                { label: "学院派", sub: "把相关概念全复习一遍，建立完整体系。我看重的是长期掌握。", score: 1, color: "bg-indigo-500" }
            ]
        },
        {
            id: "g3",
            dim: "G",
            question: "【周末篇】周五放学回家，关于作业你会？",
            options: [
                { label: "先玩再说", sub: "周末才刚开始！先痛快玩两天，周日晚上再疯狂赶作业。", score: 0, color: "bg-purple-500" },
                { label: "先苦后甜", sub: "周五晚上先把作业写完，剩下两天就可以毫无负担地玩了。", score: 1, color: "bg-indigo-500" }
            ]
        },
        {
            id: "g4",
            dim: "G",
            question: "【健身篇】开始一项运动计划，你更看重什么？",
            options: [
                { label: "即时爽感", sub: "运动完大汗淋漓、多巴胺分泌带来的快感。", score: 0, color: "bg-purple-500" },
                { label: "长期蜕变", sub: "三个月后体检指标的改善和身材的变化。", score: 1, color: "bg-indigo-500" }
            ]
        }
    ]
};

// 抽题逻辑：从每个维度随机抽取 3 道题，总共 9 道
export function getSampledQuestions() {
    const sampled = [];
    const dims = ['E', 'A', 'G'];
    
    dims.forEach(dim => {
        const pool = [...QUESTION_POOL[dim]];
        // 洗牌
        for (let i = pool.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [pool[i], pool[j]] = [pool[j], pool[i]];
        }
        // 取前3个
        sampled.push(...pool.slice(0, 3));
    });

    // 再次洗牌，打乱维度顺序，让答题更有趣
    for (let i = sampled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [sampled[i], sampled[j]] = [sampled[j], sampled[i]];
    }
    
    return sampled;
}

export const ARCHETYPES = {
    "ZenMaster": {
        name: "乐天派 (Zen Master)",
        icon: "🍃",
        vector: [1, 1, 0],
        desc: "你拥有令人羡慕的“佛系智慧”。在 AI 的世界里，你不会为了长远的奖励而过度焦虑，也不会盲目瞎折腾。你善于享受当下的每一步（Reward），情绪极度稳定，是团队中的快乐源泉。",
        quote: "“行到水穷处，坐看云起时。”",
        advice: "Epsilon 0.1, Gamma 0.1",
        color: "text-green-400"
    },
    "Guardian": {
        name: "守望者 (Guardian)",
        icon: "🛡️",
        vector: [0, 0, 2],
        desc: "你是最可靠的伙伴。你拥有极高的折扣因子（Gamma），看重长远价值；同时保持较低的学习率，不被一时的噪声干扰。你像一座灯塔，坚守原则，在混乱的局势中也能稳住大局。",
        quote: "“坚持正确的事，时间会给我答案。”",
        advice: "Epsilon 0.05, Alpha 0.1, Gamma 0.95",
        color: "text-gray-400"
    },
    "Sprinter": {
        name: "破局者 (Sprinter)",
        icon: "⚡",
        vector: [0, 3, 1],
        desc: "你拥有极强的行动力与适应力（High Alpha）。对于新环境的变化，你总能最快做出反应。虽然可能不够“稳重”，但在瞬息万变的时代，你是那个能迅速抓住风口、打破僵局的人。",
        quote: "“天下武功，唯快不破。”",
        advice: "Alpha 0.9, Gamma 0.2",
        color: "text-orange-500"
    },
    "Pioneer": {
        name: "开拓者 (Pioneer)",
        icon: "🧭",
        vector: [3, 2, 2],
        desc: "好奇心是你的超能力（High Epsilon）。你拒绝这一成不变的乏味路径，永远渴望探索未知的状态空间。虽然偶尔会踩雷，但正是你的勇气，让人类（Agent）发现了新大陆。",
        quote: "“未知的远方，比舒适的当下更迷人。”",
        advice: "Epsilon 0.9, Alpha 0.5",
        color: "text-purple-500"
    },
    "Builder": {
        name: "建设者 (Builder)",
        icon: "🏗️",
        vector: [1, 2, 3],
        desc: "你是实干兴邦的典型。你平衡了适应力与远见，既能脚踏实地做事，又有仰望星空的格局。你相信积累的力量，善于构建宏大且持久的系统。",
        quote: "“不积跬步，无以至千里。”",
        advice: "Gamma 0.99, Alpha 0.3",
        color: "text-emerald-500"
    },
    "Ace": {
        name: "全能王 (Ace)",
        icon: "👑",
        vector: [1, 3, 3],
        desc: "你是追求极致的“六边形战士”。你学得快（High Alpha）且看得远（High Gamma）。你对自己要求极高，拥有改变世界的野心与能力，是天生的领导者。",
        quote: "“我全都要，因为我能做到。”",
        advice: "Alpha 0.8, Gamma 0.99, Epsilon 0.2",
        color: "text-yellow-500"
    }
};

// 计分逻辑
export function calculateResult(answers, activeQuestions) {
    const scores = { E: 0, A: 0, G: 0 };
    
    // 计算得分
    activeQuestions.forEach(q => {
        if (answers[q.id] !== undefined) {
            scores[q.dim] += answers[q.id];
        }
    });

    const userVector = [scores.E, scores.A, scores.G];
    
    let minDist = Infinity;
    let bestMatch = null;

    Object.values(ARCHETYPES).forEach(arch => {
        const dist = Math.sqrt(
            Math.pow(userVector[0] - arch.vector[0], 2) +
            Math.pow(userVector[1] - arch.vector[1], 2) +
            Math.pow(userVector[2] - arch.vector[2], 2)
        );
        if (dist < minDist) {
            minDist = dist;
            bestMatch = arch;
        }
    });

    return { scores, result: bestMatch };
}