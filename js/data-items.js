// ========== 神秘复苏 v1.4 游戏数据：灵异道具全分类 ==========
// 依据运行手册第五部分"灵异道具全分类"完整录入

window.ITEM_DATA = {

// ===== 5.1 依附型智能灵异道具 =====
renPiZhi: {
  id:"renPiZhi", name:"人皮纸(完整体)", type:"依附型",
  desc:"薄如人体皮肤的无面纸片，漂浮移动。预知过去、当下、未来死亡陷阱，给出规避方案；可预判厉鬼规律漏洞。无法销毁，撕碎3天自动再生。智商极高，擅长诱导、欺骗、交易。真名杨戬，曾经的鬼眼之主。",
  effect:"预知死亡陷阱，给出规避方案", side:"预言存在隐藏陷阱，部分指引会诱导使用者走向更深灵异死亡",
  price:0, tradeable:false, equip:"special"
},
maiHuoLangXiang: {
  id:"maiHuoLangXiang", name:"卖货郎双木箱", type:"依附型",
  desc:"左箱收容厉鬼，右箱产出随机灵异道具。主动和路人交易寿命、记忆、亲情。",
  effect:"左箱收容厉鬼，右箱产出随机灵异道具", side:"拒绝交易会被木箱拖入永久关押",
  price:0, tradeable:false, equip:"special"
},
guiChu: {
  id:"guiChu", name:"鬼橱", type:"依附型",
  desc:"可以满足一个正常的愿望。完成愿望时需要去帮助鬼橱完成一个更难的任务。两个条件换一个条件，所需要的价值越大，付出的代价越大。",
  effect:"实现一个正常愿望", side:"需帮鬼橱完成更难任务；无法完成交易鬼橱会释放厉鬼追杀持有者；破坏鬼橱会被修复并削减交易时间",
  price:0, tradeable:false, equip:"special"
},
fengLing: {
  id:"fengLing", name:"风铃契约鬼", type:"依附型",
  desc:"摇响风铃达成交易契约。",
  effect:"达成交易契约", side:"毁约者会被风铃索命；契约完成无副作用",
  price:0, tradeable:false, equip:"special"
},
ranXueBaoZhi: {
  id:"ranXueBaoZhi", name:"染血的报纸", type:"依附型",
  desc:"将报纸覆盖在人的脸上，可以修改记忆。",
  effect:"修改记忆", side:"篡改的记忆可能无法完全恢复；甚至能修改驭鬼者的记忆",
  price:0, tradeable:false, equip:"special"
},

// ===== 5.2 载体型厉鬼容器 =====
huangJinXiang: {
  id:"huangJinXiang", name:"黄金收容箱", type:"载体型",
  desc:"纯黄金材质，唯一不受灵异力量侵蚀的天然物质。永久封印厉鬼，阻断鬼域扩散、复苏侵蚀。黄金纯度越高，封印强度越强。总部批量生产，战略物资。",
  effect:"永久封印厉鬼", side:"长期收容S级厉鬼会缓慢消耗黄金，需定期补充",
  price:100000, tradeable:true, equip:"container"
},
jinQiHe: {
  id:"jinQiHe", name:"金漆木盒", type:"载体型",
  desc:"民国七老罗文松专属载体，完全封印敲门鬼本体，不开盒则敲门鬼无法释放任何灵异力量。",
  effect:"完全封印敲门鬼本体", side:"一旦打开，三层鬼域瞬间扩散覆盖整座城市；封印会随时间衰减",
  price:0, tradeable:false, equip:"container"
},
guiGuan: {
  id:"guiGuan", name:"鬼棺", type:"载体型",
  desc:"收容鬼差本体，内部为独立黑暗鬼域，被关入者意识永久囚禁。",
  effect:"收容鬼差，囚禁意识", side:"—",
  price:0, tradeable:false, equip:"container"
},
guiXiangJi: {
  id:"guiXiangJi", name:"鬼相机", type:"载体型",
  desc:"完整拍摄厉鬼全身，可将其永久封印在相片内；拍摄缺肢会失效。",
  effect:"封印厉鬼入相片", side:"拍摄过程中闪光有失控风险，一旦失控使用者会被关进照片里",
  price:0, tradeable:false, equip:"container"
},
hunPing: {
  id:"hunPing", name:"魂瓶", type:"载体型",
  desc:"关押鬼的容器。",
  effect:"关押厉鬼", side:"—",
  price:20000, tradeable:true, equip:"container"
},

// ===== 5.3 可重复使用作战/防御灵异道具 =====
guiChaiDao: {
  id:"guiChaiDao", name:"鬼柴刀", level:"A", type:"作战型",
  desc:"唯一可物理伤害厉鬼、鬼奴、灵异载体的道具，劈砍留下永久灵异伤口；通过触碰媒介可以直接砍杀敌人。",
  effect:"物理伤害厉鬼，永久灵异伤口", side:"使用者每劈砍一次，同步承受同等肉体创伤，失血无法用普通药物愈合",
  price:0, tradeable:false, equip:"weapon"
},
guiJianDao: {
  id:"guiJianDao", name:"鬼剪刀", level:"B", type:"作战型",
  desc:"剪断一切灵异因果、诅咒；裁剪带名字照片可远程造成割裂伤害。鬼血可清洗诅咒。",
  effect:"剪断灵异因果诅咒", side:"每次使用积累诅咒，积攒到阈值会直接反噬使用者",
  price:800000, tradeable:true, equip:"weapon"
},
guoShiBu: {
  id:"guoShiBu", name:"裹尸布", level:"B", type:"防御型",
  desc:"包裹厉鬼完全压制行动；覆盖自身可抵挡2次高阶灵异攻击。",
  effect:"压制厉鬼/抵挡2次高阶灵异攻击", side:"皮肤直接接触产生尸毒，持续侵蚀体温，加速体内厉鬼复苏",
  price:500000, tradeable:true, equip:"armor"
},
guiShouYi: {
  id:"guiShouYi", name:"诡寿衣", level:"B", type:"防御型",
  desc:"穿戴抵挡3次致命厉鬼攻击。",
  effect:"抵挡3次致命厉鬼攻击", side:"穿戴超过24小时，自身意识逐步剥离，转化为无理智鬼奴",
  price:400000, tradeable:true, equip:"armor"
},
baYinHe: {
  id:"baYinHe", name:"被诅咒的八音盒", level:"A", type:"防御型",
  desc:"播放音乐期间持有者处于绝对无敌状态，所有厉鬼无法近身。总部战略储备，极少使用。",
  effect:"播放期间绝对无敌", side:"音乐停止后，承受之前所有厉鬼攻击的叠加伤害，极易当场死亡",
  price:0, tradeable:false, equip:"special"
},
guiJing: {
  id:"guiJing", name:"鬼镜", level:"B", type:"特殊型",
  desc:"复刻人类记忆、样貌；完整版可实现意识复活。复活已死亡的人到第一次照鬼镜时的状态，代价是放出鬼镜中的一只鬼，需驭鬼者接应。",
  effect:"复刻记忆样貌/意识复活", side:"镜内滋生镜像分身夺舍本体；复活之人无人接应可能被镜中厉鬼杀死",
  price:0, tradeable:false, equip:"special"
},
guiSheng: {
  id:"guiSheng", name:"鬼绳", level:"C", type:"作战型",
  desc:"可以用来一定程度上限制鬼的行动。",
  effect:"限制鬼的行动", side:"单独一人独处会凭空缠绕脖颈吊死；身边有人则不会触发",
  price:30000, tradeable:true, equip:"weapon"
},
guiCi: {
  id:"guiCi", name:"鬼瓷", level:"B", type:"防御型",
  desc:"利用自身比较常用的物品作为媒介，可以抵消鬼对自身造成的伤害。",
  effect:"抵消鬼对自身造成的伤害", side:"直到鬼瓷完全碎裂为止；破碎后永久失效",
  price:200000, tradeable:true, equip:"armor"
},
guiTongQian: {
  id:"guiTongQian", name:"鬼铜钱", level:"B", type:"特殊型",
  desc:"落地铜钱会引诱厉鬼聚集，可用于转移灵异目标。",
  effect:"引诱厉鬼聚集，转移灵异目标", side:"铜钱丢失会反向诅咒使用者",
  price:100000, tradeable:true, equip:"special"
},
guiChuZu: {
  id:"guiChuZu", name:"鬼出租车", level:"B", type:"特殊型",
  desc:"驾驶鬼出租撞击鬼会对鬼造成压制。",
  effect:"撞击压制厉鬼", side:"凌晨独自上车，抵达终点会被拖入地下鬼域；两人同行不会触发",
  price:0, tradeable:false, equip:"vehicle"
},
guiMen: {
  id:"guiMen", name:"鬼门", type:"特殊型",
  desc:"在指定时间可以打开门从任何地方接回一些人。",
  effect:"指定时间开门接人", side:"长时间开启鬼门会释放出厉鬼",
  price:0, tradeable:false, equip:"special"
},
guiXiuXie: {
  id:"guiXiuXie", name:"鬼绣花鞋(红绣鞋)", type:"特殊型",
  desc:"可以走出鬼域。",
  effect:"走出鬼域", side:"—",
  price:0, tradeable:false, equip:"armor"
},
renPiKouDai: {
  id:"renPiKouDai", name:"人皮口袋", type:"载体型",
  desc:"能够将厉鬼装入其中。",
  effect:"装入厉鬼", side:"若无法限制其中的厉鬼则会被慢慢挣脱",
  price:150000, tradeable:true, equip:"container"
},
guiShouZhi: {
  id:"guiShouZhi", name:"鬼手指", type:"特殊型",
  desc:"可以限制鬼。",
  effect:"限制厉鬼", side:"—",
  price:0, tradeable:false, equip:"special"
},
renPiDengLong: {
  id:"renPiDengLong", name:"人皮灯笼", type:"特殊型",
  desc:"灯笼中含有鬼火，可以制造鬼域。",
  effect:"制造鬼域", side:"—",
  price:0, tradeable:false, equip:"special"
},
yuZhiSiWang: {
  id:"yuZhiSiWang", name:"预知死亡的放映机", type:"特殊型",
  desc:"可以放映未来死亡的场景。",
  effect:"预知死亡场景", side:"—",
  price:0, tradeable:false, equip:"special"
},
siRenFan: {
  id:"siRenFan", name:"死人幡", type:"特殊型",
  desc:"灵异物品，用途未明。",
  effect:"—", side:"—",
  price:0, tradeable:false, equip:"special"
},
buKeShiZhiJian: {
  id:"buKeShiZhiJian", name:"不可视之剑", type:"特殊型",
  desc:"此剑不可视，见之必死；此剑不可触，触之必裂。",
  effect:"见者必死", side:"不可视不可触",
  price:0, tradeable:false, equip:"weapon"
},
baiZhong: {
  id:"baiZhong", name:"摆钟", type:"特殊型",
  desc:"能够重启时间。",
  effect:"重启时间", side:"—",
  price:0, tradeable:false, equip:"special"
},
guiYiYiChu: {
  id:"guiYiYiChu", name:"诡异的衣橱", type:"特殊型",
  desc:"灵异物品，用途未明。",
  effect:"—", side:"—",
  price:0, tradeable:false, equip:"special"
},
hongSeQiQiu: {
  id:"hongSeQiQiu", name:"红色气球", level:"A", type:"特殊型",
  desc:"绑定厉鬼后升空，高度越高压制力越强，可临时转移S级厉鬼。",
  effect:"绑定压制厉鬼", side:"气球爆炸则厉鬼彻底释放，威力倍增",
  price:0, tradeable:false, equip:"special"
},

// ===== 5.4 一次性消耗灵异道具 =====
hongSeGuiZhu: {
  id:"hongSeGuiZhu", name:"红色保命鬼烛", type:"消耗品",
  desc:"烛火范围内绝对免疫所有厉鬼击杀。C级鬼面前约5分钟，B级约1分钟，A级约30秒，S级仅5-10秒。驭鬼者的第二条命，最珍贵的消耗品。",
  effect:"烛火范围内绝对免疫所有厉鬼击杀", side:"燃烧完毕化为灰烬，不可复原",
  price:2000000, tradeable:true, consumable:true
},
baiSeGuiZhu: {
  id:"baiSeGuiZhu", name:"白色引鬼烛", type:"消耗品",
  desc:"大范围吸引厉鬼聚集，用于外勤战术诱敌。",
  effect:"大范围吸引厉鬼聚集", side:"—",
  price:50000, tradeable:true, consumable:true
},
tiSiWaWa: {
  id:"tiSiWaWa", name:"替死娃娃(替死人偶)", type:"消耗品",
  desc:"替代使用者一次死亡，并在死亡前会将危险源带离使用者。",
  effect:"替代一次死亡", side:"只能抵挡一次，对S级鬼效果减弱",
  price:1000000, tradeable:true, consumable:true
},
guanCaiDing: {
  id:"guanCaiDing", name:"棺材钉", type:"消耗品",
  desc:"三枚现存，一枚被饿死鬼吞食。理论可钉死任何厉鬼本体，永久抹杀灵异力量。终极武器。",
  effect:"钉死任何厉鬼本体，永久抹杀灵异力量", side:"每枚钉子仅能使用一次，钉入后自身同步承受同等诅咒，大概率当场失控",
  price:0, tradeable:false, consumable:true
},
hongZhi: {
  id:"hongZhi", name:"红纸", type:"消耗品",
  desc:"短暂延缓驭鬼者厉鬼复苏，居家简易防护材料。效果微弱，仅能应急。",
  effect:"延缓复苏(-1%)", side:"效果微弱",
  price:500, tradeable:true, consumable:true
},
guiFenTu: {
  id:"guiFenTu", name:"鬼坟土", type:"消耗品",
  desc:"罗千遗留坟场土壤。掩埋厉鬼可暂时封印鬼域，能够压制鬼让鬼陷入沉睡。",
  effect:"封印鬼域，压制厉鬼(-15%复苏)", side:"时效72小时，之后失效并反弹",
  price:30000, tradeable:true, consumable:true
},
shouZhiGuDan: {
  id:"shouZhiGuDan", name:"手指骨子弹", type:"消耗品",
  desc:"似乎夹带着某种灵异的力量，可以短暂的击退厉鬼。",
  effect:"短暂击退厉鬼", side:"—",
  price:20000, tradeable:true, consumable:true
},
guiQian: {
  id:"guiQian", name:"鬼签", type:"消耗品",
  desc:"抽签决定命运。抽中死签必死无疑；抽中鬼签签筒中将有厉鬼释放出来袭击抽签的人；抽中生签驭鬼者在十分钟之内无法被灵异力量杀死。",
  effect:"抽签决定命运", side:"抽中死签必死，抽中鬼签被厉鬼袭击",
  price:10000, tradeable:true, consumable:true
},
zhaoHunXiang: {
  id:"zhaoHunXiang", name:"招魂香", type:"消耗品",
  desc:"一次性灵异物品，点燃之后能唤来死者，让死者重新出现在这个世界上，但也仅仅只有一炷香的时间。",
  effect:"唤来死者一炷香时间", side:"—",
  price:500000, tradeable:true, consumable:true
},
siRenYi: {
  id:"siRenYi", name:"死人衣", type:"消耗品",
  desc:"能够阻挡灵异攻击，但穿上衣服的人会立刻死亡。",
  effect:"阻挡灵异攻击", side:"穿上衣服的人会立刻死亡",
  price:100000, tradeable:true, consumable:true
},
guHuiHe: {
  id:"guHuiHe", name:"骨灰盒", type:"消耗品",
  desc:"站在骨灰撒在的地区上方，不会遭到鬼的袭击。",
  effect:"驱鬼区域", side:"—",
  price:80000, tradeable:true, consumable:true
},
guiYouJuXin: {
  id:"guiYouJuXin", name:"鬼邮局的信纸", type:"消耗品",
  desc:"烧掉一部分信纸，会出现进出鬼邮局的道路。",
  effect:"开启鬼邮局通道", side:"—",
  price:0, tradeable:false, consumable:true
},
laoYouDeng: {
  id:"laoYouDeng", name:"老旧的油灯", type:"消耗品",
  desc:"油灯被点燃会产生光芒，鬼不会发现在光芒范围内的人。",
  effect:"光芒范围内隐身", side:"—",
  price:15000, tradeable:true, consumable:true
},
hunZhuoShui: {
  id:"hunZhuoShui", name:"浑浊的水", type:"消耗品",
  desc:"有检验附近是否有厉鬼灵异的效果。",
  effect:"检验附近灵异", side:"—",
  price:1000, tradeable:true, consumable:true
},
guiYiYingEr: {
  id:"guiYiYingEr", name:"诡异婴儿人偶娃娃", type:"消耗品",
  desc:"能够短时间内对抗一只鬼。",
  effect:"短时间内对抗一只鬼", side:"一次性",
  price:300000, tradeable:true, consumable:true
},
wangMingPai: {
  id:"wangMingPai", name:"亡命牌", type:"消耗品",
  desc:"猩红色的木牌。用血在木牌上写下别人的名字，对方会被套上一层灵异枷锁，随后木牌扔在地上对方就会被斩首，吸收血液。",
  effect:"远程咒杀斩首", side:"—",
  price:500000, tradeable:true, consumable:true
},
guiYaoShi: {
  id:"guiYaoShi", name:"鬼钥匙", type:"消耗品",
  desc:"能暂时使得厉鬼的杀人规律失效，放在灵异事件当中，可以大大降低关押厉鬼的难度。",
  effect:"暂时使杀人规律失效", side:"—",
  price:200000, tradeable:true, consumable:true
},
lingYiGongJiao: {
  id:"lingYiGongJiao", name:"灵异公交车", type:"特殊型",
  desc:"可以出入鬼域，公交车上灵异力量受到压制。",
  effect:"出入鬼域", side:"—",
  price:0, tradeable:false, equip:"vehicle"
},
hongSeChangQiang: {
  id:"hongSeChangQiang", name:"红色长枪", type:"特殊型",
  desc:"棺材钉+柴刀+黑色太师椅鬼的手掌+许愿鬼变化的枪身(许愿鬼+鬼橱)。",
  effect:"终极复合武器", side:"—",
  price:0, tradeable:false, equip:"weapon"
},

// ===== 5.5 科研改良人造灵异道具 =====
huangJinShiYouDeng: {
  id:"huangJinShiYouDeng", name:"黄金尸油灯", type:"科研型",
  desc:"提炼厉鬼尸体产出鬼油+黄金灯座。灯光范围内减缓驭鬼者体内厉鬼复苏速度30%。外勤驭鬼者标配物资。",
  effect:"复苏速度减缓30%(-10%)", side:"长期使用无致命副作用",
  price:500000, tradeable:true, equip:"light"
},
huangJinGeLiTie: {
  id:"huangJinGeLiTie", name:"黄金隔离贴", type:"消耗品",
  desc:"薄黄金贴片，贴于皮肤可短暂隔绝厉鬼侵蚀，单次持续2小时。",
  effect:"隔绝厉鬼侵蚀(-3%)", side:"消耗品",
  price:20000, tradeable:true, consumable:true
},
renZaoGuanCaiDing: {
  id:"renZaoGuanCaiDing", name:"人造棺材钉", type:"特殊型",
  desc:"可以完全限制鬼。",
  effect:"完全限制厉鬼", side:"—",
  price:0, tradeable:false, equip:"weapon"
},

// ===== 5.6 天然灵异压制材质 =====
chunHuangJin: {
  id:"chunHuangJin", name:"纯黄金", type:"材质",
  desc:"一切灵异力量的天然屏障，无副作用。制作收容容器、防护装备、隔离贴等。灵异世界的硬通货，纯度越高压制效果越强。",
  effect:"灵异天然屏障", side:"无副作用",
  price:2400000, tradeable:true
},
guiFenTu2: {
  id:"guiFenTu2", name:"鬼坟土(天然)", type:"材质",
  desc:"罗千遗留坟场土壤。掩埋厉鬼可暂时封印鬼域，时效72小时。",
  effect:"封印鬼域", side:"72小时后失效",
  price:30000, tradeable:true
}
};

// ===== 鬼街商品价格（鬼钱） =====
window.GHOST_STREET_PRICE = {
  hongZhi:3, guiFenTu:7, laoYouDeng:5, tiSiWaWa:7, zhaoHunXiang:7,
  guiYouJuXin:5, shouZhiGuDan:5, baiSeGuiZhu:7, hongSeGuiZhu:7, siRenYi:7,
  guiQian:3, guHuiHe:5, hunPing:7
};
Object.keys(window.GHOST_STREET_PRICE).forEach(function(id){
  if(window.ITEM_DATA[id]) window.ITEM_DATA[id].ghostPrice = window.GHOST_STREET_PRICE[id];
});

// ===== 金钱体系（5.7） =====
window.MONEY_SYSTEM = {
  real: {
    name:"现实货币(人民币)",
    desc:"驭鬼者日常生活和官方渠道交易的基础货币。加入总部正式驭鬼者月薪十万基本薪资+一百公斤黄金支配权，年薪资可达一百二十万。任务奖金：每次灵异事件额外奖金，上交收服厉鬼单次奖励可达一千万元。",
    note:"黄金既是战略物资也是硬通货，一件黄金物品价值可达两百四十多万。"
  },
  ghost: {
    name:"灵异货币(鬼钱)",
    desc:"灵异世界内部流通的特殊货币，由特定灵异之地产出，蕴含灵异力量。常见面额为三元、五元、七元。",
    func:"在灵异论坛、黑市或特殊灵异场所购买情报、道具或服务；给予厉鬼鬼钱后，厉鬼会停止攻击特定目标并前往鬼湖；老一辈驭鬼者利用鬼钱和灵异木船将厉鬼运输到鬼湖关押。",
    note:"伪造鬼钱极其困难且可能引发严重反噬；某些厉鬼(如穷鬼)无法被鬼钱收买。"
  }
};

// 总部薪资与档案权限（7.11）
window.SALARY_SYSTEM = [
  { level:"实习驭鬼者", pay:"基础月薪", gold:"每月10克黄金", items:"1根白色引鬼烛", perm:"E级档案权限", task:"协助处理C级灵异事件" },
  { level:"正式驭鬼者", pay:"正式月薪", gold:"每月30克黄金", items:"1根红色保命鬼烛+黄金隔离贴5片", perm:"D级档案权限", task:"独立处理B级及以下灵异事件" },
  { level:"分区负责人", pay:"高薪", gold:"每月100克黄金", items:"3根红色保命鬼烛+黄金尸油灯1盏", perm:"C级档案权限", task:"负责一个城市或分区的灵异事件处置" },
  { level:"队长级", pay:"顶级薪资", gold:"每月500克黄金", items:"10根红色保命鬼烛+专属科研支持", perm:"B级档案权限", task:"负责一个大区，处理A级灵异事件" },
  { level:"顶尖驭鬼者", pay:"无上限", gold:"按需供给", items:"所有物资+专属团队", perm:"A级档案权限", task:"处理S级灵异事件，总部定海神针" },
  { level:"S级(异类)", pay:"无上限", gold:"按需供给", items:"可查阅所有档案", perm:"S级档案权限", task:"消除复苏诅咒，无代价使用全部能力" }
];
