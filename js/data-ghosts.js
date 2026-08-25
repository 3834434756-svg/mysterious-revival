// ========== 神秘复苏 v1.4 游戏数据：厉鬼全名录 ==========
// 依据运行手册第三部分"厉鬼全名录与管控状态"完整录入

window.GHOST_DATA = {

// ===== C级 低危收容鬼（3.1.1） =====
guiQiaRen: {
  id:"guiQiaRen", name:"鬼掐人", code:"C-001", level:"C", domain:1,
  rule:"黑暗环境单独独处时，背后出现无形鬼手锁喉；开灯可中断规律",
  hole:"只要身边有第二个人，或环境有充足光线，就不会触发",
  ability:"黑暗中可召唤无形鬼手锁喉敌人",
  control:"已收容，民国老城区捕获，无出逃记录",
  pool:true
},
guiPiQiu: {
  id:"guiPiQiu", name:"鬼皮球", code:"C-002", level:"C", domain:1,
  rule:"地面出现红色皮球，触碰者头部瞬间爆炸化为新皮球",
  hole:"不触碰、不踢、不捡，直接绕开即可",
  ability:"可释放爆炸皮球，范围伤害鬼奴",
  control:"已收容，小学废弃操场捕获",
  pool:true
},
xiaoXingGuiWu: {
  id:"xiaoXingGuiWu", name:"小型鬼雾", code:"C-003", level:"C", domain:2,
  rule:"浓雾内奔跑会被同化消散；原地静止鬼雾无法锁定目标",
  hole:"进入雾后立刻停下，屏住呼吸，等雾散去",
  ability:"可释放遮蔽视野的雾气",
  control:"已收容，郊外山林捕获；完整版灾厄鬼雾仍在野外游荡",
  pool:true
},
guiJiaoShi: {
  id:"guiJiaoShi", name:"鬼教室", code:"C-004", level:"C", domain:1,
  rule:"午夜进入空教室，随机点名，答到即被拖入课桌夹层",
  hole:"不说话、不答到、不出声，熬到天亮自动解除",
  ability:"可感知密闭空间内的灵异",
  control:"已收容，乡镇中学捕获",
  pool:false
},
guiMao: {
  id:"guiMao", name:"鬼猫", code:"C-011", level:"C", domain:0,
  rule:"午夜三点对视黑猫双眼，三秒后心脏骤停",
  hole:"避开视线即可",
  ability:"可感知周围厉鬼，提前预警危险",
  control:"已收容，城中村捕获",
  pool:true
},
guiQuan: {
  id:"guiQuan", name:"鬼犬", code:"C-012", level:"C", domain:0,
  rule:"独行路人会被疯狗鬼影撕碎",
  hole:"结伴同行不触发",
  ability:"可追踪厉鬼气息，嗅觉追踪",
  control:"已收容",
  pool:true
},
kuFenXiaoGui: {
  id:"kuFenXiaoGui", name:"哭坟小鬼", code:"C-013", level:"C", domain:1,
  rule:"深夜坟地听见哭声，回头对视必死",
  hole:"背对坟头离开可存活",
  ability:"可感知坟地灵异",
  control:"已收容",
  pool:true
},
renOuGui: {
  id:"renOuGui", name:"人偶鬼", code:"C-014", level:"C", domain:1,
  rule:"人偶单独放置房间，半夜会模仿活人动作，被人偶注视超过10分钟窒息死亡",
  hole:"—",
  ability:"可制作基础人偶预警",
  control:"已收容",
  pool:true
},
guiBaoRen: {
  id:"guiBaoRen", name:"鬼抱人", code:"C-015", level:"C", domain:1,
  rule:"深夜独行时背后突然被抱住，回头即死",
  hole:"不回头，继续向前走",
  ability:"可感知背后威胁",
  control:"已收容",
  pool:true
},
guiHanRen: {
  id:"guiHanRen", name:"鬼喊人", code:"C-016", level:"C", domain:1,
  rule:"深夜听见有人喊你的名字，回头即死",
  hole:"不回头，不应答",
  ability:"可感知被呼唤的危险",
  control:"已收容",
  pool:true
},
ceSuoGui: {
  id:"ceSuoGui", name:"厕所鬼", code:"C-017", level:"C", domain:1,
  rule:"深夜独自上厕所时，有人拍你肩膀",
  hole:"不抬头，不回应",
  ability:"可感知密闭空间内的灵异",
  control:"已收容",
  pool:true
},

// ===== C级 自创厉鬼（3.2.3.1，玩家可遭遇） =====
guiDianTi: {
  id:"guiDianTi", name:"鬼电梯", code:"C-018", level:"C", domain:1,
  rule:"深夜独自乘坐电梯按下关门键后，电梯驶入不存在的-18层，门打开是无限延伸的灰色走廊",
  hole:"不按关门键让门自然关闭；始终背对楼层面板；持续说话唱歌；两人以上同行不触发",
  ability:"可在任意有无人电梯井的建筑内复制自身；门上的日期代表被困者剩余存活天数",
  control:"野外游荡",
  pool:false
},
zhanWeiGui: {
  id:"zhanWeiGui", name:"占位鬼", code:"C-019", level:"C", domain:1,
  rule:"连续三次在同一场所坐在占位鬼占用的座位上，存在感被替换成新的占位鬼",
  hole:"每次换座位；入座前用力拍打座位3下；座位上放私人物品标记；携带黄金物品",
  ability:"无形鬼，无法被肉眼看见，只能感知；新占位鬼会继承前任记忆片段",
  control:"野外游荡",
  pool:false
},
wenJianJiaGui: {
  id:"wenJianJiaGui", name:"文件夹鬼", code:"C-020", level:"C", domain:1,
  rule:"阅读文件夹中'未来三天死亡方式'一页，死亡就会在三天内真实发生",
  hole:"不翻到最后一页；用笔划掉关键信息可修改预言；用黄金箔包裹丢弃可封印",
  ability:"在档案管理场所复制自身，不会主动攻击，提供的信息本身就是陷阱",
  control:"野外游荡",
  pool:false
},

// ===== B级 中危收容鬼（3.1.2） =====
guiXiTai: {
  id:"guiXiTai", name:"鬼戏台", code:"B-004", level:"B", domain:2,
  rule:"听完完整一出戏，台下观众全部被拉入戏台鬼域",
  hole:"中途离场可规避",
  ability:"展开戏台鬼域困敌",
  control:"已收容，古镇戏台收容",
  pool:true
},
guiLian: {
  id:"guiLian", name:"鬼脸(哭脸/笑脸)", code:"B-005", level:"B", domain:2,
  rule:"听见笑/哭声后会跟着一起笑/哭，笑/哭出来后死亡",
  hole:"对聋子或失去听力的人无效",
  ability:"声音类灵异攻击，声音会被回声加大叠加",
  control:"已收容",
  pool:true
},
guiXue: {
  id:"guiXue", name:"鬼血", code:"B-006", level:"B", domain:2,
  rule:"血液接触即被侵蚀",
  hole:"—",
  ability:"无脑压制其他灵异；复苏后化作血湖",
  control:"已收容",
  pool:true
},
guiKuLou: {
  id:"guiKuLou", name:"鬼骷髅", code:"B-007", level:"B", domain:2,
  rule:"触碰骷髅即被诅咒",
  hole:"—",
  ability:"可让驭鬼者复活",
  control:"已收容",
  pool:true
},
guiYin: {
  id:"guiYin", name:"鬼音", code:"B-008", level:"B", domain:2,
  rule:"听到特定频率的声音即死",
  hole:"—",
  ability:"声音频率攻击",
  control:"已收容",
  pool:true
},
guiChong: {
  id:"guiChong", name:"鬼虫", code:"B-009", level:"B", domain:2,
  rule:"被虫群覆盖即被吞噬",
  hole:"—",
  ability:"虫群吞噬",
  control:"已收容",
  pool:true
},
guiPi: {
  id:"guiPi", name:"鬼皮", code:"B-010", level:"B", domain:2,
  rule:"被鬼皮包裹即被同化",
  hole:"—",
  ability:"身体覆盖鬼皮强化防御",
  control:"已收容",
  pool:true
},
shuiGui: {
  id:"shuiGui", name:"水鬼", code:"B-011", level:"B", domain:2,
  rule:"接触水体即被拖入水中溺死",
  hole:"—",
  ability:"水体操控",
  control:"已收容",
  pool:true
},
shiGui: {
  id:"shiGui", name:"食鬼", code:"B-012", level:"B", domain:2,
  rule:"被吞噬即被消化",
  hole:"—",
  ability:"吞噬灵异",
  control:"已收容",
  pool:true
},
guiYa: {
  id:"guiYa", name:"鬼牙", code:"B-013", level:"B", domain:2,
  rule:"被咬中即被诅咒",
  hole:"—",
  ability:"咬击诅咒",
  control:"已收容",
  pool:true
},
yuZhiGui: {
  id:"yuZhiGui", name:"预知鬼", code:"B-014", level:"B", domain:2,
  rule:"预知到死亡即触发死亡",
  hole:"—",
  ability:"预知死亡陷阱",
  control:"已收容",
  pool:true
},
guiCiQing: {
  id:"guiCiQing", name:"鬼刺青", code:"B-015", level:"B", domain:2,
  rule:"刺青图案活过来即杀人",
  hole:"—",
  ability:"刺青活化攻击",
  control:"已收容",
  pool:true
},
shiShuiGui: {
  id:"shiShuiGui", name:"尸水鬼", code:"B-016", level:"B", domain:2,
  rule:"接触尸水即被侵蚀",
  hole:"—",
  ability:"尸水侵蚀",
  control:"已收容",
  pool:true
},

// ===== B级 自创厉鬼（3.2.3.2） =====
daoYingGui: {
  id:"daoYingGui", name:"倒影鬼", code:"B-017", level:"B", domain:2,
  rule:"同一反射面对视超3分钟或3天内同一面镜子对视3次以上，7天临摹完成后被替换拉入镜中世界",
  hole:"每次照镜子不超2分钟；照镜前在镜面写字；保持微笑眨眼；镜旁放黄金饰品；发现同步立刻打碎镜子",
  ability:"没有固定鬼域，任何反射面都可成为出口；打碎镜子只会转移无法消灭",
  control:"野外游荡",
  pool:false
},
yeJianGuangBo: {
  id:"yeJianGuangBo", name:"夜间广播鬼", code:"B-018", level:"B", domain:2,
  rule:"午夜0点听到完整广播会被预言事件绑定，事件必定发生",
  hole:"24小时内砸碎收音机烧掉；午夜前关闭所有收音机；黄金隔离贴贴收音机屏蔽信号",
  ability:"预言100%准确，只能预言未来24小时内事件；依附收音机载体",
  control:"野外游荡",
  pool:false
},
menFengGui: {
  id:"menFengGui", name:"门缝鬼", code:"B-019", level:"B", domain:2,
  rule:"门缝下阴影出现时，下床、光脚踩地、走向门口、开门、趴下看任何一个动作都会触发，接触脚踝后全身石化",
  hole:"看到阴影继续躺床上；脚缩回被子里；门缝下方贴红纸；床脚放一碗水；大声说话发声",
  ability:"只能在完全黑暗环境出现，开灯瞬间消失；会记住气味连续三晚出现；驻留超7天形成永久灵异",
  control:"野外游荡",
  pool:false
},
huiYinGui: {
  id:"huiYinGui", name:"回音鬼", code:"B-020", level:"B", domain:2,
  rule:"在回音空间连续自言自语超3分钟或叫名字回声被回答，被记录后形成声音副本取代你",
  hole:"不说话超2分钟；听到陌生回声大喊'我不是你'；离开后接到自己电话不接；黄金耳机堵耳",
  ability:"无法在开阔空间活动，必须有墙壁反射声音；长期占据会产生永久性回音",
  control:"野外游荡",
  pool:false
},

// ===== A级 高危厉鬼（3.2.2 野外游荡 + 收容） =====
maiHuoLang: {
  id:"maiHuoLang", name:"卖货郎", code:"A-002", level:"A", domain:3,
  rule:"主动和路人交易，以人情、记忆、寿命为交换代价；拒绝交易会被木箱拖入关押",
  hole:"接受交易可存活",
  ability:"左箱收容低中危厉鬼，右箱产出随机灵异道具",
  control:"已收容，地下收容区单独隔间存放；完整版实力达S级",
  pool:false
},
eSiGui: {
  id:"eSiGui", name:"饿死鬼", level:"A", domain:4,
  rule:"饥饿状态下会吞噬一切活物，吞噬越多实力越强，可吞噬厉鬼、道具甚至棺材钉",
  hole:"—",
  ability:"无限吞噬进化，没有上限；曾吞食一枚棺材钉",
  control:"情报记载，尚未大规模爆发，具体位置不明",
  pool:false
},
guiYing: {
  id:"guiYing", name:"鬼婴", level:"C→S", domain:1,
  rule:"通过诅咒标记宿主，随宿主年龄增长逐步觉醒，最终吞噬宿主意识取而代之",
  hole:"—",
  ability:"可吞噬其他厉鬼成长，进化潜力极高",
  control:"敲门鬼事件中由周正携带，尚未释放",
  pool:false
},
xuYuanGui: {
  id:"xuYuanGui", name:"许愿鬼", level:"A", domain:3,
  rule:"满足愿望，但等价献祭亲友为代价",
  hole:"—",
  ability:"实现愿望以代价交换",
  control:"藏于鬼湖底古宅",
  pool:false
},
guiMeng: {
  id:"guiMeng", name:"鬼梦", level:"A", domain:3,
  rule:"入梦杀人，梦境中死亡现实中同步死亡",
  hole:"—",
  ability:"进入他人梦境，梦中杀人",
  control:"杨间父亲杨孝天驾驭",
  pool:false
},
guiYouXi: {
  id:"guiYouXi", name:"鬼游戏", level:"A", domain:3,
  rule:"强制参与灵异游戏，失败则承受对应惩罚死亡",
  hole:"—",
  ability:"强制游戏规则",
  control:"野外游荡",
  pool:false
},
guiQiQiu: {
  id:"guiQiQiu", name:"鬼气球", level:"A", domain:3,
  rule:"红色气球绑定厉鬼后升空，高度越高压制力越强",
  hole:"—",
  ability:"绑定压制厉鬼；气球爆炸则厉鬼彻底释放威力倍增",
  control:"野外游荡",
  pool:false
},
wanZhengXiangJi: {
  id:"wanZhengXiangJi", name:"完整版鬼相机", level:"A", domain:3,
  rule:"拍摄全貌永久关押厉鬼，闪光会反噬使用者",
  hole:"—",
  ability:"完整拍摄厉鬼全身可永久封印在相片内；拍摄缺肢失效",
  control:"野外游荡，未收容",
  pool:false
},
guiYouCha: {
  id:"guiYouCha", name:"鬼邮差", level:"B", domain:2,
  rule:"收到鬼邮局信件并拆开，即被标记为收件人，7天内被找上门索命",
  hole:"拒绝收信可暂时规避，但会被鬼邮局永久标记",
  ability:"可穿越任何鬼域送信，不受黄金隔离影响",
  control:"鬼邮局下属执行者，数量不明",
  pool:false
},
menGui: {
  id:"menGui", name:"开门鬼/关灯鬼/堵门鬼/关门鬼", level:"A", domain:3,
  rule:"罗文松灵异拼图之一，多重门类灵异规则",
  hole:"—",
  ability:"门类灵异规则复合体",
  control:"罗文松拼图碎片，野外游荡",
  pool:false
},
jingZiGui: {
  id:"jingZiGui", name:"镜子鬼", level:"A", domain:3,
  rule:"完美模仿人类的动作，动作完全重合时就能替代活人",
  hole:"—",
  ability:"模仿替代",
  control:"野外游荡",
  pool:false
},
pianRenGui: {
  id:"pianRenGui", name:"骗人鬼", level:"A", domain:3,
  rule:"拥有欺骗人和鬼意识的能力，甚至能欺骗其他厉鬼",
  hole:"—",
  ability:"欺骗意识",
  control:"野外游荡",
  pool:false
},
guiLvGui: {
  id:"guiLvGui", name:"规律鬼", level:"A", domain:4,
  rule:"可窃取、干扰、改写乃至创造一条不存在的规律",
  hole:"—",
  ability:"改写灵异规律",
  control:"民国七老之首张洞驾驭的厉鬼，实体不明",
  pool:false
},
tiSiGui: {
  id:"tiSiGui", name:"替死鬼", level:"A", domain:3,
  rule:"本质是'伤害转移'，能够将自身受到的伤害甚至死亡转移给他人",
  hole:"—",
  ability:"伤害转移；可替死意识",
  control:"叶真驾驭",
  pool:false
},
zuoWeiJiCheng: {
  id:"zuoWeiJiCheng", name:"座位继承鬼", code:"A-003", level:"A", domain:3,
  rule:"在被附身座椅上坐满40分钟以上，会被跟随者消耗存在重量，约1个月后完全消失成为新座位继承鬼",
  hole:"中途至少离开一次；座椅上放置随身小物件；坐前说'这把椅子我占了'；离开后回头大声说'你别跟着我'",
  ability:"跟随者具有A级灵异特性，无法被任何探测类灵异发现，连鬼眼都看不到",
  control:"野外游荡",
  pool:false
},
dianHuaGui: {
  id:"dianHuaGui", name:"电话鬼", code:"A-004", level:"A", domain:3,
  rule:"午夜接起未插线的旧电话会获取一条信息，3天内必须向另一人一字不差转述，否则第4天午夜回拨失去说话权力",
  hole:"午夜电话不接，响7声后停止；连续三晚不接放弃号码；用黄金箔包裹电话机",
  ability:"信息具有逻辑扭曲效应，预言是引导而非强制",
  control:"野外游荡",
  pool:false
},

// ===== S级 灾厄级厉鬼（3.2.1 + 3.3） =====
qiaoMenGui: {
  id:"qiaoMenGui", name:"敲门鬼", level:"S", domain:7,
  rule:"午夜封闭房门连续敲三下，屋内人应答/开门直接撕碎；鬼域复刻无限循环教学楼量产鬼奴",
  hole:"不开门不应答",
  ability:"多层时间循环、鬼城空间折叠、无限鬼奴生成",
  control:"敲门鬼事件尚未爆发，正在野外游荡；罗文松拼图碎片之一",
  pool:true
},
zaiEGuiWu: {
  id:"zaiEGuiWu", name:"完整版灾厄鬼雾", level:"S", domain:5,
  rule:"雾内移动必死，死亡越多雾域越大、侵蚀越强",
  hole:"—",
  ability:"持续扩张，吞噬一切；已覆盖半座县城",
  control:"西部荒原，总部派遣3名队长级联合监控",
  pool:false
},
guiCha: {
  id:"guiCha", name:"鬼差本体", level:"S", domain:6,
  rule:"鬼域内人数＜3人直接瞬杀；可压制数量少于自身拼图的所有厉鬼",
  hole:"—",
  ability:"无限吞噬厉鬼进化；死亡后鬼棺内无限重启",
  control:"黄岗村未爆发，仅情报记录，具体位置不明",
  pool:true
},
guiHua: {
  id:"guiHua", name:"鬼画", level:"S", domain:6,
  rule:"回忆画中人即被拉入画中世界永久囚禁",
  hole:"—",
  ability:"画内可收容无数厉鬼；因特性无法黄金收容",
  control:"平安大厦顶层暂时隔离，等待适配驭鬼者",
  pool:false
},
guiGongJiao: {
  id:"guiGongJiao", name:"鬼公交", level:"S", domain:7,
  rule:"午夜末班车，上车乘客会被拉入异空间永远无法下车",
  hole:"—",
  ability:"可穿梭现实与鬼域，冲撞粉碎一切低中危厉鬼",
  control:"由秦老驾驭，属于总部管控",
  pool:false
},
guiHu: {
  id:"guiHu", name:"鬼湖", level:"S", domain:5,
  rule:"灵异无法在湖面驻足，终会沉入湖中，沉得越深压制越强",
  hole:"—",
  ability:"湖底镇压数不清的厉鬼",
  control:"野外游荡",
  pool:false
},
guiJiaYi: {
  id:"guiJiaYi", name:"鬼嫁衣", level:"S", domain:5,
  rule:"—",
  hole:"—",
  ability:"民国顶尖驭鬼者试图驾驭成为鬼新娘异类但失败",
  control:"野外游荡",
  pool:false
},
guiYan: {
  id:"guiYan", name:"鬼眼", level:"S", domain:10,
  rule:"—",
  hole:"—",
  ability:"观测灵异，透视穿墙，展开十层鬼域；可静止周围较弱灵异",
  control:"杨间后期驾驭（敲门鬼事件后）",
  pool:true
}
};

// ===== 驭鬼池（7.2.2 随机驭鬼机制） =====
window.GHOST_POOL = {
  C: ["guiQiaRen","guiMao","guiQuan","guiPiQiu","guiBaoRen","guiHanRen","ceSuoGui","kuFenXiaoGui","renOuGui","xiaoXingGuiWu"],
  B: ["guiHuo","guiWu","guiLian","guiXue","guiKuLou","guiYin","guiChong","guiPi","shuiGui","shiGui","guiYa","yuZhiGui","guiCiQing","shiShuiGui","guiXiTai"],
  A: ["guiShou","renOuGuiFull","guiMeng","guiChaPian","guiHuaPian","guiYing","jingZiGui","pianRenGui"],
  S: ["guiYan","guiCha","qiaoMenGui"]
};
window.GHOST_POOL_NAMES = {
  C: ["鬼掐人","鬼猫","鬼犬","鬼皮球","鬼抱人","鬼喊人","厕所鬼","哭坟小鬼","人偶鬼","小型鬼雾"],
  B: ["鬼火","鬼雾","鬼脸(哭脸/笑脸)","鬼血","鬼骷髅","鬼音","鬼虫","鬼皮","水鬼","食鬼","鬼牙","预知鬼","鬼刺青","尸水鬼","鬼戏台"],
  A: ["鬼手","人偶鬼(完整版)","鬼梦","鬼差碎片","鬼画碎片","鬼婴","镜子鬼","骗人鬼"],
  S: ["鬼眼","鬼差本体(碎片)","敲门鬼碎片"]
};
window.GHOST_POOL_PROB = { C:0.35, B:0.70, A:0.95, S:1.00 };

// 驭鬼池中未在名录里的补充定义
window.GHOST_EXTRA = {
  guiHuo: { id:"guiHuo", name:"鬼火", level:"B", domain:2, rule:"—", hole:"—", ability:"幽绿色灵异火焰，灼烧厉鬼，克制鬼奴", control:"李军驾驭" },
  guiWu: { id:"guiWu", name:"鬼雾", level:"B", domain:2, rule:"浓雾内移动会被同化", hole:"静止不动", ability:"释放浓雾遮蔽视野，雾内移动速度提升", control:"冯全驾驭" },
  guiShou: { id:"guiShou", name:"鬼手", level:"A", domain:3, rule:"—", hole:"—", ability:"可短暂压制其他厉鬼灵异力量", control:"张韩驾驭" },
  renOuGuiFull: { id:"renOuGuiFull", name:"人偶鬼(完整版)", level:"A", domain:3, rule:"—", hole:"—", ability:"可制作人偶复制他人短期能力", control:"—" },
  guiChaPian: { id:"guiChaPian", name:"鬼差碎片", level:"A", domain:3, rule:"—", hole:"—", ability:"可压制低阶厉鬼，死亡后短暂重启", control:"—" },
  guiHuaPian: { id:"guiHuaPian", name:"鬼画碎片", level:"A", domain:3, rule:"—", hole:"—", ability:"可将敌人拉入画中世界短暂囚禁", control:"—" }
};
Object.assign(window.GHOST_DATA, window.GHOST_EXTRA);

// 民国七老（3.3，世界天花板，不可驾驭）
window.QI_LAO = [
  { name:"张洞", ghost:"抹除鬼/规律鬼", desc:"鬼宅源头，无法收容，可抹除一切存在" },
  { name:"罗文松", ghost:"敲门鬼/鬼邮局本体", desc:"敲门鬼仅为被肢解的一小部分拼图" },
  { name:"孟小董", ghost:"301室入侵鬼", desc:"无限侵入他人意识" },
  { name:"张幼红", ghost:"红衣人偶鬼/木偶人", desc:"可复刻其他厉鬼能力" },
  { name:"李庆之", ghost:"柴刀鬼影", desc:"凯撒大酒店男尸，完整鬼柴刀持有者" },
  { name:"罗千", ghost:"坟土埋葬鬼", desc:"可永久掩埋S级厉鬼" },
  { name:"张伯华", ghost:"药铺灵异药理鬼/鬼脑", desc:"调配灵异药剂" }
];

// 厉鬼危险分级标准（3.4）
window.GHOST_LEVEL_STD = [
  { level:"C", name:"低危", domain:"鬼域1-2层", rule:"杀人条件苛刻，容易找到漏洞", threat:"单名驭鬼者可轻松处理", range:"单个房间或单栋建筑" },
  { level:"B", name:"中危", domain:"鬼域3层", rule:"稳定杀人规律，漏洞较难发现", threat:"单名驭鬼者存在生命危险", range:"整片街区或小区" },
  { level:"A", name:"高危", domain:"鬼域4层", rule:"多重变种规律，漏洞极难发现", threat:"至少两名驭鬼者协同处理", range:"半个城区" },
  { level:"S", name:"灾厄级", domain:"鬼域5层以上", rule:"具备改写局部现实能力，可屠城", threat:"多鬼驭鬼者也极易失控翻车", range:"完整城市或更大区域" }
];
window.GHOST_LEVEL_FACTOR = { C:1, B:2, A:4, S:8 };
