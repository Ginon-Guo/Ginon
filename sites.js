/* Ginon 站点矩阵：门户首页连接各子站。url 为子站正式地址，空表示筹备中。 */
window.GINON_SITES = [
  {
    id: "blog", name: "Ginon Blog", category: ["内容创作", "Editorial"],
    description: ["思考与记录：AI、金融与技术探索的长文。", "Essays on AI, finance and technology."],
    detail: ["Ginon Blog 是内容子站，发布文章、随笔与研究记录，是文字主场。", "The editorial space for articles, essays and research notes."],
    url: "https://blog.ginonhub.com"
  },
  {
    id: "finance", name: "Ginon Finance", category: ["财经工具", "Finance Tools"],
    description: ["财经工具站：行情、数据与有判断价值的工具。", "Finance tools with real data and judgment."],
    detail: ["Ginon Finance 是财经工具子站，往工具深度走，不只是导航——带真实数据和判断价值。", "A finance toolbox built on real data, not just links."],
    url: "https://finance.ginonhub.com"
  },
  {
    id: "trading", name: "Ginon Trading", category: ["交易复盘", "Trading Review"],
    description: ["交易复盘归档：龙头梯队与情绪周期记录。", "Trading review archive: market leaders and sentiment cycles."],
    detail: ["Ginon Trading（市场纪事）是 A 股复盘子站，归档每日盘面、连板梯队与热点分化，沉淀可回看的市场记忆。", "An archive of daily A-share reviews: leading stocks and sentiment cycles."],
    url: "https://trading.ginonhub.com",
    backupUrl: "https://trading-review.ginonhub.com"
  },
  {
    id: "planet", name: "Agent玩转计划", category: ["知识星球", "Community"],
    description: ["知识星球：一步一步带你把 Muse 用成第二团队。", "A community teaching Muse workflows step by step."],
    detail: ["Agent玩转计划是我的知识星球：五步路线从认识 Agent、接工具、建看板到让它自己干活，每周拆一个真实工作流案例，配置和模板直接抄。创始价 50 元，新人立减券减 25 元（2027-01-31 前有效），到手 25 元；满 100 人涨到 99。领券：https://t.zsxq.com/ondnB", "My Knowledge Planet community: a five-step path to turning Muse into your second team, with a real workflow teardown every week. Founding price 50 CNY. Search Agent玩转计划 in the Knowledge Planet app to join."],
    url: "https://t.zsxq.com/iHRBd", statusLabel: ["已开放", "Open"], domainLabel: ["知识星球 · 新人券到手25元", "Knowledge Planet · 50 CNY"], pendingLabel: ["在知识星球 App 搜索「Agent玩转计划」加入", "Search Agent玩转计划 in the Knowledge Planet app"]
  },
  {
    id: "travel", name: "Ginon Travel", category: ["旅行记录", "Travel"],
    description: ["旅行记录：路线、见闻与沿途的茶与咖啡。", "Travel notes: routes, sights, tea and coffee along the way."],
    detail: ["Ginon Travel 是旅行记录子站（筹备中），记录每一次出发的路线、见闻与感受。", "Travel journal (in preparation): routes, sights and stories from the road."],
    url: ""
  },
  {
    id: "gallery", name: "Ginon Gallery", category: ["摄影作品", "Photography"],
    description: ["摄影扫街：用镜头留住普通日子的光。", "Street photography: light from ordinary days."],
    detail: ["Ginon Gallery 是摄影作品子站（筹备中），陈列日常拍摄的照片与影像。", "Photography gallery (in preparation): photos and visual work from daily life."],
    url: ""
  }
];
