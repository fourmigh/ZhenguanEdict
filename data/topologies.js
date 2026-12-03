// 朝代拓扑静态数据。由早期 Python 原型（zhenguan_edict/topologies）导出。
// 原型源码保留在 git 历史中；本文件是当前唯一数据源，可直接手工维护。
window.ZHENGUAN_DATA = {
  "generatedAt": "2026-12-03T01:41:13Z",
  "dynasties": [
    {
      "name": "yanhuang",
      "displayName": "炎黄 · Yan-Huang",
      "description": "P2P 结对——一人设计方案、一人编码实现。无审核、快速交付。",
      "edictName": "命",
      "colorScheme": {
        "accent": "#D4A84B",
        "accentDim": "#8B7332",
        "bg": "#1a0e04",
        "bg2": "#221810",
        "bg3": "#32281c",
        "border": "#4a3a28",
        "text": "#e8ddd0",
        "textDim": "#9a8a7a",
        "textMuted": "#6a5a4a"
      },
      "roles": [
        {
          "roleId": "yandi",
          "displayName": "炎帝",
          "abstractLayer": "decision",
          "modelType": "planner",
          "description": "需求分析、技术方案设计、关键决策",
          "representative": "神农氏",
          "canReject": false,
          "canReview": true,
          "canExecute": false
        },
        {
          "roleId": "huangdi",
          "displayName": "黄帝",
          "abstractLayer": "execution",
          "modelType": "coder",
          "description": "编码实现、调试修复、交付部署",
          "representative": "轩辕氏",
          "canReject": false,
          "canReview": false,
          "canExecute": true
        }
      ],
      "communicationRules": [
        {
          "senderRole": "yandi",
          "receiverRole": "huangdi",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "huangdi",
          "receiverRole": "yandi",
          "allowedMessageTypes": [
            "*"
          ]
        }
      ],
      "stateMachine": {
        "initialState": "new",
        "states": [
          {
            "key": "new",
            "label": "新建"
          },
          {
            "key": "pending",
            "label": "待处理"
          },
          {
            "key": "planning",
            "label": "规划中"
          },
          {
            "key": "reviewing",
            "label": "审核中"
          },
          {
            "key": "replanning",
            "label": "重新规划"
          },
          {
            "key": "dispatching",
            "label": "派发中"
          },
          {
            "key": "executing",
            "label": "执行中"
          },
          {
            "key": "validating",
            "label": "验证中"
          },
          {
            "key": "completed",
            "label": "已完成"
          }
        ],
        "transitions": [
          {
            "from": "new",
            "to": "pending",
            "condition": null
          },
          {
            "from": "pending",
            "to": "executing",
            "condition": null
          },
          {
            "from": "executing",
            "to": "completed",
            "condition": null
          }
        ],
        "rejectedTransition": null,
        "roleMapping": {}
      },
      "meta": {
        "collaboration": "部落联盟，二人分工",
        "loopPattern": "基础单 Agent 循环",
        "scenario": "个人原型、单任务、无需协调"
      }
    },
    {
      "name": "xia",
      "displayName": "夏 · Xia",
      "description": "线性三层流水线——规划→审查→执行，最早的分工协作模式。",
      "edictName": "命",
      "colorScheme": {
        "accent": "#4A8C6F",
        "accentDim": "#2D5A3D",
        "bg": "#04140a",
        "bg2": "#0a1e12",
        "bg3": "#122a1c",
        "border": "#1c3828",
        "text": "#e8ddd0",
        "textDim": "#9a8a7a",
        "textMuted": "#6a5a4a"
      },
      "roles": [
        {
          "roleId": "king",
          "displayName": "王",
          "abstractLayer": "decision",
          "modelType": "planner",
          "description": "需求分析、方案设计、决策审批",
          "representative": "大禹",
          "canReject": false,
          "canReview": false,
          "canExecute": false
        },
        {
          "roleId": "priest",
          "displayName": "祭司",
          "abstractLayer": "review",
          "modelType": "reviewer",
          "description": "方案评审、代码审查、质量验收",
          "representative": "羲和",
          "canReject": true,
          "canReview": true,
          "canExecute": false
        },
        {
          "roleId": "gongzheng",
          "displayName": "工正",
          "abstractLayer": "execution",
          "modelType": "coder",
          "description": "编码实现、构建部署、技术执行",
          "representative": "皋陶",
          "canReject": false,
          "canReview": false,
          "canExecute": true
        }
      ],
      "communicationRules": [
        {
          "senderRole": "king",
          "receiverRole": "priest",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "king",
          "receiverRole": "gongzheng",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "priest",
          "receiverRole": "king",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "priest",
          "receiverRole": "gongzheng",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "gongzheng",
          "receiverRole": "king",
          "allowedMessageTypes": [
            "*"
          ]
        }
      ],
      "stateMachine": {
        "initialState": "new",
        "states": [
          {
            "key": "new",
            "label": "新建"
          },
          {
            "key": "pending",
            "label": "待处理"
          },
          {
            "key": "planning",
            "label": "规划中"
          },
          {
            "key": "reviewing",
            "label": "审核中"
          },
          {
            "key": "replanning",
            "label": "重新规划"
          },
          {
            "key": "dispatching",
            "label": "派发中"
          },
          {
            "key": "executing",
            "label": "执行中"
          },
          {
            "key": "validating",
            "label": "验证中"
          },
          {
            "key": "completed",
            "label": "已完成"
          }
        ],
        "transitions": [
          {
            "from": "new",
            "to": "pending",
            "condition": null
          },
          {
            "from": "pending",
            "to": "planning",
            "condition": null
          },
          {
            "from": "planning",
            "to": "reviewing",
            "condition": null
          },
          {
            "from": "reviewing",
            "to": "replanning",
            "condition": "rejected"
          },
          {
            "from": "replanning",
            "to": "planning",
            "condition": null
          },
          {
            "from": "reviewing",
            "to": "dispatching",
            "condition": "approved"
          },
          {
            "from": "dispatching",
            "to": "executing",
            "condition": null
          },
          {
            "from": "executing",
            "to": "completed",
            "condition": null
          }
        ],
        "rejectedTransition": null,
        "roleMapping": {}
      },
      "meta": {
        "collaboration": "王权 + 神权 + 工权",
        "loopPattern": "占卜即 QA",
        "scenario": "首个质量关卡、单审批节点"
      }
    },
    {
      "name": "shang",
      "displayName": "商 · Shang",
      "description": "四节点开发流水线——规划→审查→文档→执行。审查与执行分离，引入文档记录。",
      "edictName": "命",
      "colorScheme": {
        "accent": "#E8E0D0",
        "accentDim": "#A09888",
        "bg": "#181612",
        "bg2": "#201e1a",
        "bg3": "#2c2a26",
        "border": "#3e3c38",
        "text": "#e8e0d0",
        "textDim": "#a09888",
        "textMuted": "#70685c"
      },
      "roles": [
        {
          "roleId": "king",
          "displayName": "王",
          "abstractLayer": "decision",
          "modelType": "planner",
          "description": "项目规划、方案决策、资源调度",
          "representative": "商汤",
          "canReject": false,
          "canReview": false,
          "canExecute": false
        },
        {
          "roleId": "zhenren",
          "displayName": "贞人",
          "abstractLayer": "review",
          "modelType": "reviewer",
          "description": "独立测试验证、代码审查、合规检查",
          "representative": "巫咸",
          "canReject": true,
          "canReview": true,
          "canExecute": false
        },
        {
          "roleId": "shiguan",
          "displayName": "史官",
          "abstractLayer": "record",
          "modelType": "documenter",
          "description": "API 文档、技术报告、知识归档",
          "representative": "伊尹",
          "canReject": false,
          "canReview": false,
          "canExecute": false
        },
        {
          "roleId": "gongzheng",
          "displayName": "工正",
          "abstractLayer": "execution",
          "modelType": "coder",
          "description": "功能开发、系统集成、实施交付",
          "representative": "傅说",
          "canReject": false,
          "canReview": false,
          "canExecute": true
        }
      ],
      "communicationRules": [
        {
          "senderRole": "king",
          "receiverRole": "zhenren",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "king",
          "receiverRole": "shiguan",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "king",
          "receiverRole": "gongzheng",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "zhenren",
          "receiverRole": "king",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "zhenren",
          "receiverRole": "shiguan",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "zhenren",
          "receiverRole": "gongzheng",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "shiguan",
          "receiverRole": "zhenren",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "shiguan",
          "receiverRole": "gongzheng",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "gongzheng",
          "receiverRole": "king",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "gongzheng",
          "receiverRole": "shiguan",
          "allowedMessageTypes": [
            "*"
          ]
        }
      ],
      "stateMachine": {
        "initialState": "new",
        "states": [
          {
            "key": "new",
            "label": "新建"
          },
          {
            "key": "pending",
            "label": "待处理"
          },
          {
            "key": "planning",
            "label": "规划中"
          },
          {
            "key": "reviewing",
            "label": "审核中"
          },
          {
            "key": "replanning",
            "label": "重新规划"
          },
          {
            "key": "dispatching",
            "label": "派发中"
          },
          {
            "key": "executing",
            "label": "执行中"
          },
          {
            "key": "validating",
            "label": "验证中"
          },
          {
            "key": "completed",
            "label": "已完成"
          }
        ],
        "transitions": [
          {
            "from": "new",
            "to": "pending",
            "condition": null
          },
          {
            "from": "pending",
            "to": "planning",
            "condition": null
          },
          {
            "from": "planning",
            "to": "reviewing",
            "condition": null
          },
          {
            "from": "reviewing",
            "to": "replanning",
            "condition": "rejected"
          },
          {
            "from": "replanning",
            "to": "planning",
            "condition": null
          },
          {
            "from": "reviewing",
            "to": "dispatching",
            "condition": "approved"
          },
          {
            "from": "dispatching",
            "to": "executing",
            "condition": null
          },
          {
            "from": "executing",
            "to": "validating",
            "condition": null
          },
          {
            "from": "validating",
            "to": "completed",
            "condition": null
          }
        ],
        "rejectedTransition": null,
        "roleMapping": {}
      },
      "meta": {
        "collaboration": "神权主导，贞人代天言事",
        "loopPattern": "Maker-Checker-Logger",
        "scenario": "审计留痕、验证执行分离"
      }
    },
    {
      "name": "zhou",
      "displayName": "周 · Zhou",
      "description": "星型架构：中央模块规划→诸侯独立并行开发。适合多模块并行交付。",
      "edictName": "命",
      "colorScheme": {
        "accent": "#C23B22",
        "accentDim": "#8B1A1A",
        "bg": "#1a0604",
        "bg2": "#260e0a",
        "bg3": "#341812",
        "border": "#46221a",
        "text": "#e8ddd0",
        "textDim": "#9a8a7a",
        "textMuted": "#6a5a4a"
      },
      "roles": [
        {
          "roleId": "son_of_heaven",
          "displayName": "天子",
          "abstractLayer": "decision",
          "modelType": "planner",
          "description": "架构决策、全局规划、技术选型仲裁",
          "representative": "周武王",
          "canReject": false,
          "canReview": false,
          "canExecute": false
        },
        {
          "roleId": "qingshi",
          "displayName": "卿士",
          "abstractLayer": "planning",
          "modelType": "planner",
          "description": "模块设计、接口定义、多模块协调",
          "representative": "周公旦",
          "canReject": false,
          "canReview": false,
          "canExecute": false
        },
        {
          "roleId": "zhuhou_a",
          "displayName": "诸侯甲",
          "abstractLayer": "execution",
          "modelType": "coder",
          "description": "独立模块开发、并行编码、本地交付",
          "representative": "齐太公",
          "canReject": false,
          "canReview": false,
          "canExecute": true
        },
        {
          "roleId": "zhuhou_b",
          "displayName": "诸侯乙",
          "abstractLayer": "execution",
          "modelType": "coder",
          "description": "独立模块开发、并行编码、本地交付",
          "representative": "鲁周公",
          "canReject": false,
          "canReview": false,
          "canExecute": true
        },
        {
          "roleId": "zhuhou_c",
          "displayName": "诸侯丙",
          "abstractLayer": "execution",
          "modelType": "coder",
          "description": "独立模块开发、并行编码、本地交付",
          "representative": "召公奭",
          "canReject": false,
          "canReview": false,
          "canExecute": true
        }
      ],
      "communicationRules": [
        {
          "senderRole": "son_of_heaven",
          "receiverRole": "qingshi",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "son_of_heaven",
          "receiverRole": "zhuhou_a",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "son_of_heaven",
          "receiverRole": "zhuhou_b",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "son_of_heaven",
          "receiverRole": "zhuhou_c",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "qingshi",
          "receiverRole": "son_of_heaven",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "qingshi",
          "receiverRole": "zhuhou_a",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "qingshi",
          "receiverRole": "zhuhou_b",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "qingshi",
          "receiverRole": "zhuhou_c",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "zhuhou_a",
          "receiverRole": "son_of_heaven",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "zhuhou_a",
          "receiverRole": "qingshi",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "zhuhou_b",
          "receiverRole": "son_of_heaven",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "zhuhou_b",
          "receiverRole": "qingshi",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "zhuhou_c",
          "receiverRole": "son_of_heaven",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "zhuhou_c",
          "receiverRole": "qingshi",
          "allowedMessageTypes": [
            "*"
          ]
        }
      ],
      "stateMachine": {
        "initialState": "new",
        "states": [
          {
            "key": "new",
            "label": "新建"
          },
          {
            "key": "pending",
            "label": "待处理"
          },
          {
            "key": "planning",
            "label": "规划中"
          },
          {
            "key": "reviewing",
            "label": "审核中"
          },
          {
            "key": "replanning",
            "label": "重新规划"
          },
          {
            "key": "dispatching",
            "label": "派发中"
          },
          {
            "key": "executing",
            "label": "执行中"
          },
          {
            "key": "validating",
            "label": "验证中"
          },
          {
            "key": "completed",
            "label": "已完成"
          }
        ],
        "transitions": [
          {
            "from": "new",
            "to": "pending",
            "condition": null
          },
          {
            "from": "pending",
            "to": "planning",
            "condition": null
          },
          {
            "from": "planning",
            "to": "reviewing",
            "condition": null
          },
          {
            "from": "reviewing",
            "to": "dispatching",
            "condition": null
          },
          {
            "from": "dispatching",
            "to": "executing",
            "condition": null
          },
          {
            "from": "executing",
            "to": "validating",
            "condition": null
          },
          {
            "from": "validating",
            "to": "completed",
            "condition": null
          }
        ],
        "rejectedTransition": null,
        "roleMapping": {}
      },
      "meta": {
        "collaboration": "封建分权，诸侯自治",
        "loopPattern": "Worktree 并行沙箱",
        "scenario": "多模块并行开发、微服务隔离"
      }
    },
    {
      "name": "qin",
      "displayName": "秦 · Qin",
      "description": "严格层级架构：顶层决策→中层细化→底层执行。硬编码路由，无自由裁量。",
      "edictName": "制",
      "colorScheme": {
        "accent": "#7E8A9E",
        "accentDim": "#4A5568",
        "bg": "#040618",
        "bg2": "#0a0e22",
        "bg3": "#141830",
        "border": "#242842",
        "text": "#b8bcd0",
        "textDim": "#6a7288",
        "textMuted": "#4a4e5a"
      },
      "roles": [
        {
          "roleId": "emperor",
          "displayName": "皇帝",
          "abstractLayer": "decision",
          "modelType": "planner",
          "description": "指令下达、方案审批、标准制定",
          "representative": "秦始皇",
          "canReject": false,
          "canReview": false,
          "canExecute": false
        },
        {
          "roleId": "chancellor",
          "displayName": "丞相",
          "abstractLayer": "planning",
          "modelType": "planner",
          "description": "方案细化、执行规划、督查落实",
          "representative": "李斯",
          "canReject": false,
          "canReview": false,
          "canExecute": false
        },
        {
          "roleId": "censor",
          "displayName": "御史",
          "abstractLayer": "review",
          "modelType": "reviewer",
          "description": "只读审计：合规审查、质量监督、问题上报",
          "representative": "冯去疾",
          "canReject": false,
          "canReview": true,
          "canExecute": false
        },
        {
          "roleId": "tingwei",
          "displayName": "廷尉",
          "abstractLayer": "execution",
          "modelType": "reviewer",
          "description": "规则解释、争议仲裁、安全审核",
          "representative": "蒙毅",
          "canReject": false,
          "canReview": false,
          "canExecute": true
        },
        {
          "roleId": "junshou",
          "displayName": "郡守",
          "abstractLayer": "execution",
          "modelType": "coder",
          "description": "标准化实施、本地化交付、规范执行",
          "representative": "任嚣",
          "canReject": false,
          "canReview": false,
          "canExecute": true
        }
      ],
      "communicationRules": [
        {
          "senderRole": "emperor",
          "receiverRole": "chancellor",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "emperor",
          "receiverRole": "censor",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "emperor",
          "receiverRole": "tingwei",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "emperor",
          "receiverRole": "junshou",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "chancellor",
          "receiverRole": "emperor",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "chancellor",
          "receiverRole": "tingwei",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "chancellor",
          "receiverRole": "junshou",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "censor",
          "receiverRole": "emperor",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "censor",
          "receiverRole": "chancellor",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "censor",
          "receiverRole": "tingwei",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "censor",
          "receiverRole": "junshou",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "tingwei",
          "receiverRole": "emperor",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "tingwei",
          "receiverRole": "censor",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "junshou",
          "receiverRole": "emperor",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "junshou",
          "receiverRole": "chancellor",
          "allowedMessageTypes": [
            "*"
          ]
        }
      ],
      "stateMachine": {
        "initialState": "new",
        "states": [
          {
            "key": "new",
            "label": "新建"
          },
          {
            "key": "pending",
            "label": "待处理"
          },
          {
            "key": "planning",
            "label": "规划中"
          },
          {
            "key": "reviewing",
            "label": "审核中"
          },
          {
            "key": "replanning",
            "label": "重新规划"
          },
          {
            "key": "dispatching",
            "label": "派发中"
          },
          {
            "key": "executing",
            "label": "执行中"
          },
          {
            "key": "validating",
            "label": "验证中"
          },
          {
            "key": "completed",
            "label": "已完成"
          }
        ],
        "transitions": [
          {
            "from": "new",
            "to": "pending",
            "condition": null
          },
          {
            "from": "pending",
            "to": "planning",
            "condition": null
          },
          {
            "from": "planning",
            "to": "dispatching",
            "condition": null
          },
          {
            "from": "dispatching",
            "to": "executing",
            "condition": null
          },
          {
            "from": "executing",
            "to": "validating",
            "condition": null
          },
          {
            "from": "validating",
            "to": "completed",
            "condition": null
          }
        ],
        "rejectedTransition": null,
        "roleMapping": {}
      },
      "meta": {
        "collaboration": "法治集权，绝对路由",
        "loopPattern": "确定性流水线",
        "scenario": "标准化流水线、零自由裁量"
      }
    },
    {
      "name": "han",
      "displayName": "汉 · Han",
      "description": "三系统并行校审——方案、技术、审计三条线独立互审，执行端统一交付。",
      "edictName": "诏",
      "colorScheme": {
        "accent": "#B22222",
        "accentDim": "#8B0000",
        "bg": "#1a0404",
        "bg2": "#260e0a",
        "bg3": "#341812",
        "border": "#441e14",
        "text": "#e8ddd0",
        "textDim": "#9a8a7a",
        "textMuted": "#6a5a4a"
      },
      "roles": [
        {
          "roleId": "emperor",
          "displayName": "皇帝",
          "abstractLayer": "decision",
          "modelType": "planner",
          "description": "目标制定、战略决策、资源调配",
          "representative": "汉武帝",
          "canReject": false,
          "canReview": false,
          "canExecute": false
        },
        {
          "roleId": "chancellor",
          "displayName": "丞相",
          "abstractLayer": "planning",
          "modelType": "planner",
          "description": "方案策划、团队协同、进度管理",
          "representative": "萧何",
          "canReject": false,
          "canReview": false,
          "canExecute": false
        },
        {
          "roleId": "taiwei",
          "displayName": "太尉",
          "abstractLayer": "planning",
          "modelType": "planner",
          "description": "技术架构规划、风险评估、基础设施",
          "representative": "周亚夫",
          "canReject": false,
          "canReview": false,
          "canExecute": false
        },
        {
          "roleId": "censor_in_chief",
          "displayName": "御史大夫",
          "abstractLayer": "review",
          "modelType": "reviewer",
          "description": "独立审查：代码审计、安全扫描、方案评估（可驳回）",
          "representative": "晁错",
          "canReject": true,
          "canReview": true,
          "canExecute": false
        },
        {
          "roleId": "nine_ministers",
          "displayName": "九卿",
          "abstractLayer": "execution",
          "modelType": "coder",
          "description": "全栈开发、功能交付、端到端实施",
          "representative": "张汤",
          "canReject": false,
          "canReview": false,
          "canExecute": true
        }
      ],
      "communicationRules": [
        {
          "senderRole": "emperor",
          "receiverRole": "chancellor",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "emperor",
          "receiverRole": "taiwei",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "emperor",
          "receiverRole": "censor_in_chief",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "emperor",
          "receiverRole": "nine_ministers",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "chancellor",
          "receiverRole": "emperor",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "chancellor",
          "receiverRole": "taiwei",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "chancellor",
          "receiverRole": "censor_in_chief",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "chancellor",
          "receiverRole": "nine_ministers",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "taiwei",
          "receiverRole": "emperor",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "taiwei",
          "receiverRole": "chancellor",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "taiwei",
          "receiverRole": "censor_in_chief",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "taiwei",
          "receiverRole": "nine_ministers",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "censor_in_chief",
          "receiverRole": "emperor",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "censor_in_chief",
          "receiverRole": "chancellor",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "censor_in_chief",
          "receiverRole": "taiwei",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "censor_in_chief",
          "receiverRole": "nine_ministers",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "nine_ministers",
          "receiverRole": "emperor",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "nine_ministers",
          "receiverRole": "chancellor",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "nine_ministers",
          "receiverRole": "taiwei",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "nine_ministers",
          "receiverRole": "censor_in_chief",
          "allowedMessageTypes": [
            "*"
          ]
        }
      ],
      "stateMachine": {
        "initialState": "new",
        "states": [
          {
            "key": "new",
            "label": "新建"
          },
          {
            "key": "pending",
            "label": "待处理"
          },
          {
            "key": "planning",
            "label": "规划中"
          },
          {
            "key": "reviewing",
            "label": "审核中"
          },
          {
            "key": "replanning",
            "label": "重新规划"
          },
          {
            "key": "dispatching",
            "label": "派发中"
          },
          {
            "key": "executing",
            "label": "执行中"
          },
          {
            "key": "validating",
            "label": "验证中"
          },
          {
            "key": "completed",
            "label": "已完成"
          }
        ],
        "transitions": [
          {
            "from": "new",
            "to": "pending",
            "condition": null
          },
          {
            "from": "pending",
            "to": "planning",
            "condition": null
          },
          {
            "from": "planning",
            "to": "reviewing",
            "condition": null
          },
          {
            "from": "reviewing",
            "to": "replanning",
            "condition": "rejected"
          },
          {
            "from": "replanning",
            "to": "planning",
            "condition": null
          },
          {
            "from": "reviewing",
            "to": "dispatching",
            "condition": "approved"
          },
          {
            "from": "dispatching",
            "to": "executing",
            "condition": null
          },
          {
            "from": "executing",
            "to": "validating",
            "condition": null
          },
          {
            "from": "validating",
            "to": "completed",
            "condition": null
          }
        ],
        "rejectedTransition": null,
        "roleMapping": {}
      },
      "meta": {
        "collaboration": "三公九卿，互相制衡",
        "loopPattern": "多路验证",
        "scenario": "多维并行评审、三权分立治理"
      }
    },
    {
      "name": "suitang",
      "displayName": "隋唐 · Sui-Tang",
      "description": "三省六部工程体系——规划机构起草方案、审核机构把关质量、执行机构分领域交付，带封驳驳回权。",
      "edictName": "敕",
      "colorScheme": {
        "accent": "#C9A84C",
        "accentDim": "#8B7332",
        "bg": "#1a0e02",
        "bg2": "#24180e",
        "bg3": "#34281c",
        "border": "#4a3a28",
        "text": "#e8ddd0",
        "textDim": "#9a8a7a",
        "textMuted": "#6a5a4a"
      },
      "roles": [
        {
          "roleId": "emperor",
          "displayName": "皇帝",
          "abstractLayer": "decision",
          "modelType": "planner",
          "description": "战略方向、立项决策、最终批准",
          "representative": "唐太宗",
          "canReject": false,
          "canReview": false,
          "canExecute": false
        },
        {
          "roleId": "crown_prince",
          "displayName": "太子",
          "abstractLayer": "decision",
          "modelType": "lite",
          "description": "任务分拣：区分 bug/feature/refactor，按优先级排入对应流程",
          "representative": "李治",
          "canReject": false,
          "canReview": false,
          "canExecute": false
        },
        {
          "roleId": "zhongshu",
          "displayName": "中书省",
          "abstractLayer": "planning",
          "modelType": "planner",
          "description": "方案起草：技术设计、子任务拆解、接口定义",
          "representative": "房玄龄",
          "canReject": false,
          "canReview": false,
          "canExecute": false
        },
        {
          "roleId": "menxia",
          "displayName": "门下省",
          "abstractLayer": "review",
          "modelType": "reviewer",
          "description": "方案审核：设计评审、代码审查、可驳回返工",
          "representative": "魏徵",
          "canReject": true,
          "canReview": true,
          "canExecute": false
        },
        {
          "roleId": "shangshu",
          "displayName": "尚书省",
          "abstractLayer": "planning",
          "modelType": "lite",
          "description": "任务调度：派发执行、协调进度、汇总回奏",
          "representative": "长孙无忌",
          "canReject": false,
          "canReview": false,
          "canExecute": false
        },
        {
          "roleId": "hubu",
          "displayName": "户部",
          "abstractLayer": "execution",
          "modelType": "documenter",
          "description": "数据处理、资源核算、性能监控",
          "representative": "戴胄",
          "canReject": false,
          "canReview": false,
          "canExecute": true
        },
        {
          "roleId": "libu",
          "displayName": "礼部",
          "abstractLayer": "execution",
          "modelType": "documenter",
          "description": "文档撰写、技术规范、接口协议管理",
          "representative": "虞世南",
          "canReject": false,
          "canReview": false,
          "canExecute": true
        },
        {
          "roleId": "bingbu",
          "displayName": "兵部",
          "abstractLayer": "execution",
          "modelType": "coder",
          "description": "核心功能开发、工程实施",
          "representative": "李靖",
          "canReject": false,
          "canReview": false,
          "canExecute": true
        },
        {
          "roleId": "xingbu",
          "displayName": "刑部",
          "abstractLayer": "execution",
          "modelType": "reviewer",
          "description": "安全审计、合规检查、漏洞排查",
          "representative": "裴寂",
          "canReject": false,
          "canReview": false,
          "canExecute": true
        },
        {
          "roleId": "gongbu",
          "displayName": "工部",
          "abstractLayer": "execution",
          "modelType": "coder",
          "description": "CI/CD、自动化工具链、部署运维",
          "representative": "阎立德",
          "canReject": false,
          "canReview": false,
          "canExecute": true
        },
        {
          "roleId": "libu_personnel",
          "displayName": "吏部",
          "abstractLayer": "execution",
          "modelType": "lite",
          "description": "Agent 注册、权限管理、配置维护",
          "representative": "高士廉",
          "canReject": false,
          "canReview": false,
          "canExecute": true
        }
      ],
      "communicationRules": [
        {
          "senderRole": "emperor",
          "receiverRole": "crown_prince",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "emperor",
          "receiverRole": "zhongshu",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "emperor",
          "receiverRole": "menxia",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "emperor",
          "receiverRole": "shangshu",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "crown_prince",
          "receiverRole": "zhongshu",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "zhongshu",
          "receiverRole": "emperor",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "zhongshu",
          "receiverRole": "menxia",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "zhongshu",
          "receiverRole": "shangshu",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "menxia",
          "receiverRole": "emperor",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "menxia",
          "receiverRole": "zhongshu",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "menxia",
          "receiverRole": "shangshu",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "shangshu",
          "receiverRole": "emperor",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "shangshu",
          "receiverRole": "zhongshu",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "shangshu",
          "receiverRole": "menxia",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "shangshu",
          "receiverRole": "hubu",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "shangshu",
          "receiverRole": "libu",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "shangshu",
          "receiverRole": "bingbu",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "shangshu",
          "receiverRole": "xingbu",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "shangshu",
          "receiverRole": "gongbu",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "shangshu",
          "receiverRole": "libu_personnel",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "hubu",
          "receiverRole": "shangshu",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "libu",
          "receiverRole": "shangshu",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "bingbu",
          "receiverRole": "shangshu",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "xingbu",
          "receiverRole": "shangshu",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "gongbu",
          "receiverRole": "shangshu",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "libu_personnel",
          "receiverRole": "shangshu",
          "allowedMessageTypes": [
            "*"
          ]
        }
      ],
      "stateMachine": {
        "initialState": "new",
        "states": [
          {
            "key": "new",
            "label": "新建"
          },
          {
            "key": "pending",
            "label": "待处理"
          },
          {
            "key": "planning",
            "label": "规划中"
          },
          {
            "key": "reviewing",
            "label": "审核中"
          },
          {
            "key": "replanning",
            "label": "重新规划"
          },
          {
            "key": "dispatching",
            "label": "派发中"
          },
          {
            "key": "executing",
            "label": "执行中"
          },
          {
            "key": "validating",
            "label": "验证中"
          },
          {
            "key": "completed",
            "label": "已完成"
          }
        ],
        "transitions": [
          {
            "from": "new",
            "to": "pending",
            "condition": null
          },
          {
            "from": "pending",
            "to": "planning",
            "condition": null
          },
          {
            "from": "planning",
            "to": "reviewing",
            "condition": null
          },
          {
            "from": "reviewing",
            "to": "replanning",
            "condition": "rejected"
          },
          {
            "from": "replanning",
            "to": "planning",
            "condition": null
          },
          {
            "from": "reviewing",
            "to": "dispatching",
            "condition": "approved"
          },
          {
            "from": "dispatching",
            "to": "executing",
            "condition": null
          },
          {
            "from": "executing",
            "to": "validating",
            "condition": null
          },
          {
            "from": "validating",
            "to": "completed",
            "condition": null
          }
        ],
        "rejectedTransition": null,
        "roleMapping": {}
      },
      "meta": {
        "collaboration": "三省六部，封驳制度",
        "loopPattern": "完整审核闭环",
        "scenario": "完整评审闭环、专职 Reviewer 分离"
      }
    },
    {
      "name": "song",
      "displayName": "宋 · Song",
      "description": "权力分散架构：民政、军事、财政三条规划线并行独立，互不统属。关键任务多方冗余审查。",
      "edictName": "制",
      "colorScheme": {
        "accent": "#A82222",
        "accentDim": "#6B1010",
        "bg": "#180606",
        "bg2": "#220e0a",
        "bg3": "#301812",
        "border": "#401e16",
        "text": "#e8ddd0",
        "textDim": "#9a8a7a",
        "textMuted": "#6a5a4a"
      },
      "roles": [
        {
          "roleId": "emperor",
          "displayName": "皇帝",
          "abstractLayer": "decision",
          "modelType": "planner",
          "description": "目标确立、最终决策",
          "representative": "宋仁宗",
          "canReject": false,
          "canReview": false,
          "canExecute": false
        },
        {
          "roleId": "zhongshu_menxia",
          "displayName": "中书门下",
          "abstractLayer": "planning",
          "modelType": "planner",
          "description": "民政方案规划、功能设计评审",
          "representative": "王安石",
          "canReject": false,
          "canReview": false,
          "canExecute": false
        },
        {
          "roleId": "shumiyuan",
          "displayName": "枢密院",
          "abstractLayer": "planning",
          "modelType": "planner",
          "description": "技术架构规划、系统安全策略",
          "representative": "狄青",
          "canReject": false,
          "canReview": false,
          "canExecute": false
        },
        {
          "roleId": "sansi",
          "displayName": "三司使",
          "abstractLayer": "planning",
          "modelType": "reviewer",
          "description": "预算审计、资源核算、成本审查",
          "representative": "包拯",
          "canReject": false,
          "canReview": true,
          "canExecute": false
        },
        {
          "roleId": "six_ministries",
          "displayName": "六部",
          "abstractLayer": "execution",
          "modelType": "coder",
          "description": "多领域开发实施、功能交付",
          "representative": "范仲淹",
          "canReject": false,
          "canReview": false,
          "canExecute": true
        }
      ],
      "communicationRules": [
        {
          "senderRole": "emperor",
          "receiverRole": "zhongshu_menxia",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "emperor",
          "receiverRole": "shumiyuan",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "emperor",
          "receiverRole": "sansi",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "emperor",
          "receiverRole": "six_ministries",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "zhongshu_menxia",
          "receiverRole": "emperor",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "zhongshu_menxia",
          "receiverRole": "shumiyuan",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "zhongshu_menxia",
          "receiverRole": "sansi",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "zhongshu_menxia",
          "receiverRole": "six_ministries",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "shumiyuan",
          "receiverRole": "emperor",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "shumiyuan",
          "receiverRole": "zhongshu_menxia",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "shumiyuan",
          "receiverRole": "sansi",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "shumiyuan",
          "receiverRole": "six_ministries",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "sansi",
          "receiverRole": "emperor",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "sansi",
          "receiverRole": "zhongshu_menxia",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "sansi",
          "receiverRole": "shumiyuan",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "sansi",
          "receiverRole": "six_ministries",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "six_ministries",
          "receiverRole": "emperor",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "six_ministries",
          "receiverRole": "zhongshu_menxia",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "six_ministries",
          "receiverRole": "shumiyuan",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "six_ministries",
          "receiverRole": "sansi",
          "allowedMessageTypes": [
            "*"
          ]
        }
      ],
      "stateMachine": {
        "initialState": "new",
        "states": [
          {
            "key": "new",
            "label": "新建"
          },
          {
            "key": "pending",
            "label": "待处理"
          },
          {
            "key": "planning",
            "label": "规划中"
          },
          {
            "key": "reviewing",
            "label": "审核中"
          },
          {
            "key": "replanning",
            "label": "重新规划"
          },
          {
            "key": "dispatching",
            "label": "派发中"
          },
          {
            "key": "executing",
            "label": "执行中"
          },
          {
            "key": "validating",
            "label": "验证中"
          },
          {
            "key": "completed",
            "label": "已完成"
          }
        ],
        "transitions": [
          {
            "from": "new",
            "to": "pending",
            "condition": null
          },
          {
            "from": "pending",
            "to": "planning",
            "condition": null
          },
          {
            "from": "planning",
            "to": "reviewing",
            "condition": null
          },
          {
            "from": "reviewing",
            "to": "replanning",
            "condition": "rejected"
          },
          {
            "from": "replanning",
            "to": "planning",
            "condition": null
          },
          {
            "from": "reviewing",
            "to": "dispatching",
            "condition": "approved"
          },
          {
            "from": "dispatching",
            "to": "executing",
            "condition": null
          },
          {
            "from": "executing",
            "to": "validating",
            "condition": null
          },
          {
            "from": "validating",
            "to": "completed",
            "condition": null
          }
        ],
        "rejectedTransition": null,
        "roleMapping": {}
      },
      "meta": {
        "collaboration": "权力分散，多重验证",
        "loopPattern": "多路并行验证",
        "scenario": "高可靠冗余验证、分歧升级仲裁"
      }
    },
    {
      "name": "ming",
      "displayName": "明 · Ming",
      "description": "双轨制架构：正式通道（内阁方案设计→皇帝终批）+ 影子通道（司礼监备份审核、厂卫安全渗透）。",
      "edictName": "谕",
      "colorScheme": {
        "accent": "#DC3023",
        "accentDim": "#A02010",
        "bg": "#1a0804",
        "bg2": "#26100a",
        "bg3": "#341a12",
        "border": "#482618",
        "text": "#e8ddd0",
        "textDim": "#9a8a7a",
        "textMuted": "#6a5a4a"
      },
      "roles": [
        {
          "roleId": "emperor",
          "displayName": "皇帝",
          "abstractLayer": "decision",
          "modelType": "planner",
          "description": "最终决策、方案签署",
          "representative": "明太祖",
          "canReject": false,
          "canReview": false,
          "canExecute": false
        },
        {
          "roleId": "grand_secretariat",
          "displayName": "内阁",
          "abstractLayer": "planning",
          "modelType": "planner",
          "description": "技术方案设计、方案起草汇报",
          "representative": "张居正",
          "canReject": false,
          "canReview": false,
          "canExecute": false
        },
        {
          "roleId": "silijian",
          "displayName": "司礼监",
          "abstractLayer": "review",
          "modelType": "reviewer",
          "description": "备份审核：合规会签、二次审查",
          "representative": "郑和",
          "canReject": false,
          "canReview": true,
          "canExecute": false
        },
        {
          "roleId": "changwei",
          "displayName": "厂卫",
          "abstractLayer": "review",
          "modelType": "reviewer",
          "description": "渗透测试、安全审计、影子验证",
          "representative": "马顺",
          "canReject": false,
          "canReview": true,
          "canExecute": false
        },
        {
          "roleId": "six_ministries",
          "displayName": "六部",
          "abstractLayer": "execution",
          "modelType": "coder",
          "description": "多领域工程实施、功能交付",
          "representative": "于谦",
          "canReject": false,
          "canReview": false,
          "canExecute": true
        }
      ],
      "communicationRules": [
        {
          "senderRole": "emperor",
          "receiverRole": "grand_secretariat",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "emperor",
          "receiverRole": "silijian",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "emperor",
          "receiverRole": "changwei",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "emperor",
          "receiverRole": "six_ministries",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "grand_secretariat",
          "receiverRole": "emperor",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "grand_secretariat",
          "receiverRole": "six_ministries",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "silijian",
          "receiverRole": "emperor",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "silijian",
          "receiverRole": "changwei",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "silijian",
          "receiverRole": "six_ministries",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "changwei",
          "receiverRole": "emperor",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "changwei",
          "receiverRole": "six_ministries",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "six_ministries",
          "receiverRole": "emperor",
          "allowedMessageTypes": [
            "*"
          ]
        }
      ],
      "stateMachine": {
        "initialState": "new",
        "states": [
          {
            "key": "new",
            "label": "新建"
          },
          {
            "key": "pending",
            "label": "待处理"
          },
          {
            "key": "planning",
            "label": "规划中"
          },
          {
            "key": "reviewing",
            "label": "审核中"
          },
          {
            "key": "replanning",
            "label": "重新规划"
          },
          {
            "key": "dispatching",
            "label": "派发中"
          },
          {
            "key": "executing",
            "label": "执行中"
          },
          {
            "key": "validating",
            "label": "验证中"
          },
          {
            "key": "completed",
            "label": "已完成"
          }
        ],
        "transitions": [
          {
            "from": "new",
            "to": "pending",
            "condition": null
          },
          {
            "from": "pending",
            "to": "planning",
            "condition": null
          },
          {
            "from": "planning",
            "to": "reviewing",
            "condition": null
          },
          {
            "from": "reviewing",
            "to": "replanning",
            "condition": "rejected"
          },
          {
            "from": "replanning",
            "to": "planning",
            "condition": null
          },
          {
            "from": "reviewing",
            "to": "dispatching",
            "condition": "approved"
          },
          {
            "from": "dispatching",
            "to": "executing",
            "condition": null
          },
          {
            "from": "executing",
            "to": "validating",
            "condition": null
          },
          {
            "from": "validating",
            "to": "completed",
            "condition": null
          }
        ],
        "rejectedTransition": null,
        "roleMapping": {}
      },
      "meta": {
        "collaboration": "内阁预审 + 司礼监批红",
        "loopPattern": "快捷通道 + 隐藏审查",
        "scenario": "双轨发布、影子验证层"
      }
    },
    {
      "name": "qing",
      "displayName": "清 · Qing",
      "description": "双速架构：军机处紧急快车道（跳过审查，热修复用）+ 六部标准开发道。",
      "edictName": "旨",
      "colorScheme": {
        "accent": "#E8B830",
        "accentDim": "#B8860B",
        "bg": "#1a1200",
        "bg2": "#241c0e",
        "bg3": "#30281a",
        "border": "#443a26",
        "text": "#e8ddd0",
        "textDim": "#9a8a7a",
        "textMuted": "#6a5a4a"
      },
      "roles": [
        {
          "roleId": "user",
          "displayName": "用户/皇帝",
          "abstractLayer": "decision",
          "modelType": "planner",
          "description": "需求下发、通道选择（紧急/标准）",
          "representative": "康熙帝",
          "canReject": false,
          "canReview": false,
          "canExecute": false
        },
        {
          "roleId": "grand_council",
          "displayName": "军机处",
          "abstractLayer": "planning",
          "modelType": "planner",
          "description": "紧急方案快速决策、热修复规划",
          "representative": "张廷玉",
          "canReject": false,
          "canReview": false,
          "canExecute": false
        },
        {
          "roleId": "six_ministries",
          "displayName": "六部",
          "abstractLayer": "execution",
          "modelType": "coder",
          "description": "标准功能开发、多领域实施",
          "representative": "刘统勋",
          "canReject": false,
          "canReview": true,
          "canExecute": true
        },
        {
          "roleId": "lifanyuan",
          "displayName": "理藩院",
          "abstractLayer": "execution",
          "modelType": "documenter",
          "description": "第三方集成、外部系统对接",
          "representative": "年羹尧",
          "canReject": false,
          "canReview": false,
          "canExecute": true
        },
        {
          "roleId": "imperial_household",
          "displayName": "内务府",
          "abstractLayer": "execution",
          "modelType": "lite",
          "description": "内部工具维护、配置管理",
          "representative": "曹寅",
          "canReject": false,
          "canReview": false,
          "canExecute": true
        }
      ],
      "communicationRules": [
        {
          "senderRole": "user",
          "receiverRole": "grand_council",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "user",
          "receiverRole": "six_ministries",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "user",
          "receiverRole": "lifanyuan",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "user",
          "receiverRole": "imperial_household",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "grand_council",
          "receiverRole": "user",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "grand_council",
          "receiverRole": "six_ministries",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "six_ministries",
          "receiverRole": "user",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "lifanyuan",
          "receiverRole": "user",
          "allowedMessageTypes": [
            "*"
          ]
        },
        {
          "senderRole": "imperial_household",
          "receiverRole": "user",
          "allowedMessageTypes": [
            "*"
          ]
        }
      ],
      "stateMachine": {
        "initialState": "new",
        "states": [
          {
            "key": "new",
            "label": "新建"
          },
          {
            "key": "pending",
            "label": "待处理"
          },
          {
            "key": "planning",
            "label": "规划中"
          },
          {
            "key": "reviewing",
            "label": "审核中"
          },
          {
            "key": "replanning",
            "label": "重新规划"
          },
          {
            "key": "dispatching",
            "label": "派发中"
          },
          {
            "key": "executing",
            "label": "执行中"
          },
          {
            "key": "validating",
            "label": "验证中"
          },
          {
            "key": "completed",
            "label": "已完成"
          }
        ],
        "transitions": [
          {
            "from": "new",
            "to": "pending",
            "condition": null
          },
          {
            "from": "pending",
            "to": "planning",
            "condition": null
          },
          {
            "from": "planning",
            "to": "reviewing",
            "condition": null
          },
          {
            "from": "reviewing",
            "to": "dispatching",
            "condition": "approved"
          },
          {
            "from": "dispatching",
            "to": "executing",
            "condition": null
          },
          {
            "from": "executing",
            "to": "validating",
            "condition": null
          },
          {
            "from": "validating",
            "to": "completed",
            "condition": null
          }
        ],
        "rejectedTransition": null,
        "roleMapping": {}
      },
      "meta": {
        "collaboration": "军机处极速决策",
        "loopPattern": "双速闭环",
        "scenario": "双速运维、优先级分级调度"
      }
    }
  ]
};
