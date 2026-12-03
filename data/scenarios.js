// 对比场景：同一件事在十个朝代下的流程推演
// source: "simulated" 表示流程与指标为情景编排，非真实模型执行录制。
// 事件 state 必须与 data/topologies.js 中的状态键一致。

window.ZHENGUAN_SCENARIO = {
  task: {
    id: "orders-500",
    title: "修复 /api/orders 在空购物车时返回 500",
    summary:
      "线上告警：用户购物车为空时调用下单接口，服务端 500。需要定位原因、修复、补回归测试，并确保不影响正常下单。",
    acceptance: [
      { id: "repro", label: "复现失败用例" },
      { id: "fix", label: "修复后返回 200 空列表" },
      { id: "test", label: "补充回归测试" },
      { id: "safe", label: "不破坏现有下单流程" }
    ]
  },

  runs: {
    yanhuang: {
      source: "simulated",
      finishedAt: 12,
      result: { passed: ["repro", "fix"], rejected: 0, residualRisk: 3, score: 52 },
      events: [
        { t: 0,  state: "pending",   actor: "yandi",   text: "接单，直接翻代码" },
        { t: 3,  state: "executing", actor: "huangdi", text: "定位到空数组取值，加判空" },
        { t: 12, state: "completed", actor: "huangdi", text: "交付，未补测试" }
      ]
    },

    xia: {
      source: "simulated",
      finishedAt: 20,
      result: { passed: ["repro", "fix", "test"], rejected: 0, residualRisk: 2, score: 62 },
      events: [
        { t: 0,  state: "pending",    actor: "king",       text: "接单" },
        { t: 2,  state: "planning",   actor: "king",       text: "定方案：加判空 + 补测试" },
        { t: 8,  state: "reviewing",  actor: "priest",     text: "占卜问吉凶：吉，准行", decision: "approved" },
        { t: 10, state: "dispatching", actor: "king",      text: "准" },
        { t: 14, state: "executing",  actor: "gongzheng",  text: "实现修复与测试" },
        { t: 20, state: "completed",  actor: "gongzheng",  text: "交付" }
      ]
    },

    shang: {
      source: "simulated",
      finishedAt: 34,
      result: { passed: ["repro", "fix", "test", "safe"], rejected: 1, residualRisk: 0, score: 72 },
      events: [
        { t: 0,  state: "pending",    actor: "king",       text: "接单" },
        { t: 2,  state: "planning",   actor: "king",       text: "起草方案" },
        { t: 10, state: "reviewing",  actor: "zhenren",    text: "贞人验问：缺回归测试，驳回", decision: "rejected" },
        { t: 14, state: "replanning", actor: "king",       text: "补回归测试" },
        { t: 16, state: "planning",   actor: "king",       text: "重新起草" },
        { t: 22, state: "reviewing",  actor: "zhenren",    text: "复审：通过", decision: "approved" },
        { t: 24, state: "dispatching", actor: "king",      text: "派工" },
        { t: 26, state: "executing",  actor: "gongzheng",  text: "实现修复与测试" },
        { t: 30, state: "validating", actor: "zhenren",    text: "复核通过" },
        { t: 34, state: "completed",  actor: "shiguan",    text: "史官归档" }
      ]
    },

    zhou: {
      source: "simulated",
      finishedAt: 38,
      result: { passed: ["repro", "fix", "test"], rejected: 0, residualRisk: 2, score: 65 },
      events: [
        { t: 0,  state: "pending",    actor: "son_of_heaven", text: "天子下令" },
        { t: 3,  state: "planning",   actor: "qingshi",       text: "拆三路：接口 / 测试 / 购物车" },
        { t: 8,  state: "reviewing",  actor: "qingshi",       text: "卿士自审，分封三路" },
        { t: 12, state: "dispatching", actor: "qingshi",      text: "诸侯各自领命" },
        { t: 14, state: "executing",  actor: "zhuhou_a",      text: "诸侯甲：改订单接口" },
        { t: 16, state: "executing",  actor: "zhuhou_b",      text: "诸侯乙：写回归测试" },
        { t: 24, state: "executing",  actor: "zhuhou_c",      text: "诸侯丙：查购物车逻辑" },
        { t: 30, state: "validating", actor: "qingshi",       text: "合并时两路改了同一文件，手工解冲突" },
        { t: 38, state: "completed",  actor: "qingshi",       text: "汇总交付" }
      ]
    },

    qin: {
      source: "simulated",
      finishedAt: 25,
      result: { passed: ["repro", "fix", "test", "safe"], rejected: 0, residualRisk: 0, score: 70 },
      events: [
        { t: 0,  state: "pending",    actor: "emperor",   text: "下诏" },
        { t: 2,  state: "planning",   actor: "chancellor", text: "按标准流程：定位 → 判空 → 测试" },
        { t: 6,  state: "dispatching", actor: "chancellor", text: "依律派发" },
        { t: 8,  state: "executing",  actor: "tingwei",   text: "廷尉执行修复" },
        { t: 18, state: "validating", actor: "censor",    text: "御史只读核验，不阻塞" },
        { t: 25, state: "completed",  actor: "chancellor", text: "流程走完，交付" }
      ]
    },

    han: {
      source: "simulated",
      finishedAt: 40,
      result: { passed: ["repro", "fix", "test", "safe"], rejected: 0, residualRisk: 0, score: 78 },
      events: [
        { t: 0,  state: "pending",    actor: "emperor",       text: "接奏" },
        { t: 3,  state: "planning",   actor: "chancellor",    text: "丞相起草" },
        { t: 8,  state: "reviewing",  actor: "taiwei",        text: "太尉校：无异议", decision: "approved" },
        { t: 10, state: "reviewing",  actor: "censor_in_chief", text: "御史大夫校：测试覆盖足够", decision: "approved" },
        { t: 14, state: "reviewing",  actor: "chancellor",    text: "三公合议：准奏", decision: "approved" },
        { t: 16, state: "dispatching", actor: "chancellor",   text: "派九卿" },
        { t: 18, state: "executing",  actor: "nine_ministers", text: "九卿执行修复" },
        { t: 30, state: "validating", actor: "censor_in_chief", text: "复核" },
        { t: 40, state: "completed",  actor: "nine_ministers", text: "交付归档" }
      ]
    },

    suitang: {
      source: "simulated",
      finishedAt: 55,
      result: { passed: ["repro", "fix", "test", "safe"], rejected: 1, residualRisk: 0, score: 88 },
      events: [
        { t: 0,  state: "pending",    actor: "crown_prince", text: "太子分拣：bug，优先级高" },
        { t: 3,  state: "planning",   actor: "zhongshu",     text: "中书省起草方案" },
        { t: 12, state: "reviewing",  actor: "menxia",       text: "门下省封驳：缺并发场景，驳回", decision: "rejected" },
        { t: 16, state: "replanning", actor: "zhongshu",     text: "补并发与空数组用例" },
        { t: 20, state: "planning",   actor: "zhongshu",     text: "重新起草" },
        { t: 30, state: "reviewing",  actor: "menxia",       text: "复审：准奏", decision: "approved" },
        { t: 34, state: "dispatching", actor: "shangshu",    text: "尚书省派发" },
        { t: 36, state: "executing",  actor: "bingbu",       text: "兵部改代码" },
        { t: 44, state: "executing",  actor: "libu",         text: "礼部补文档" },
        { t: 50, state: "validating", actor: "menxia",       text: "门下省验证" },
        { t: 55, state: "completed",  actor: "shangshu",     text: "奏折归档" }
      ]
    },

    song: {
      source: "simulated",
      finishedAt: 70,
      result: { passed: ["repro", "fix", "test", "safe"], rejected: 1, residualRisk: 0, score: 92 },
      events: [
        { t: 0,  state: "pending",    actor: "emperor",        text: "接奏" },
        { t: 4,  state: "planning",   actor: "zhongshu_menxia", text: "中书门下起草" },
        { t: 10, state: "reviewing",  actor: "shumiyuan",      text: "枢密院审：通过", decision: "approved" },
        { t: 14, state: "reviewing",  actor: "sansi",          text: "三司使审：通过", decision: "approved" },
        { t: 18, state: "reviewing",  actor: "zhongshu_menxia", text: "中书门下审：缺边界用例", decision: "rejected" },
        { t: 30, state: "replanning", actor: "zhongshu_menxia", text: "补边界用例" },
        { t: 34, state: "planning",   actor: "zhongshu_menxia", text: "重新起草" },
        { t: 46, state: "reviewing",  actor: "shumiyuan",      text: "复审：通过", decision: "approved" },
        { t: 50, state: "reviewing",  actor: "sansi",          text: "复审：通过", decision: "approved" },
        { t: 54, state: "reviewing",  actor: "zhongshu_menxia", text: "三审合一：准", decision: "approved" },
        { t: 58, state: "dispatching", actor: "zhongshu_menxia", text: "派六部" },
        { t: 60, state: "executing",  actor: "six_ministries", text: "六部执行" },
        { t: 70, state: "completed",  actor: "six_ministries", text: "交付" }
      ]
    },

    ming: {
      source: "simulated",
      finishedAt: 24,
      result: { passed: ["repro", "fix", "test"], rejected: 0, residualRisk: 2, score: 60 },
      events: [
        { t: 0,  state: "pending",    actor: "emperor",        text: "接奏" },
        { t: 2,  state: "planning",   actor: "grand_secretariat", text: "内阁票拟，走快通道" },
        { t: 8,  state: "reviewing",  actor: "silijian",       text: "司礼监批红：准", decision: "approved" },
        { t: 10, state: "dispatching", actor: "grand_secretariat", text: "派六部" },
        { t: 12, state: "executing",  actor: "six_ministries", text: "六部执行" },
        { t: 22, state: "validating", actor: "silijian",       text: "会签通过" },
        { t: 24, state: "completed",  actor: "six_ministries", text: "交付" },
        { t: 32, state: "completed",  actor: "changwei",       text: "厂卫暗访：并发路径未覆盖，标记风险", warning: true }
      ]
    },

    qing: {
      source: "simulated",
      finishedAt: 18,
      result: { passed: ["repro", "fix", "test"], rejected: 0, residualRisk: 1, score: 68 },
      events: [
        { t: 0,  state: "pending",    actor: "user",          text: "加急" },
        { t: 2,  state: "planning",   actor: "grand_council", text: "军机处：走快车道" },
        { t: 6,  state: "reviewing",  actor: "grand_council", text: "军机处自审，跳过标准审核", decision: "approved" },
        { t: 8,  state: "dispatching", actor: "grand_council", text: "廷寄六部" },
        { t: 10, state: "executing",  actor: "six_ministries", text: "六部执行" },
        { t: 16, state: "validating", actor: "grand_council", text: "复核" },
        { t: 18, state: "completed",  actor: "user",          text: "御批：完" }
      ]
    }
  }
};
