// ========== 神秘复苏 v1.4 核心游戏引擎 ==========
// 负责：状态管理、随机驭鬼、复苏/人性系统、战斗对抗、道具使用、金钱、存档读档

(function(){
"use strict";

const SAVE_KEY = "mysterious_revival_save_v14";

// 默认玩家状态
const DEFAULT_PLAYER = {
  name:"", gender:"", cityKey:"", scene:"", age:17,
  family:"", economy:"", personality:[], relationship:"", relationDesc:"", awareness:"", difficulty:"",
  // 驭鬼
  ghost:null, ghostLevel:"", ghostDomain:0, ghostPoolSeed:null,
  revival:0, humanity:100,
  // 经济
  money:0, ghostMoney:0, gold:0,
  // 道具：{ itemId: qty }，装备：{ slot: itemId }
  inventory:{}, equipped:{},
  // 状态
  day:1, timeSlot:"day", alive:true, deadReason:"",
  classmates:[],
  // 能力等级
  rank:"普通人",
  // 标记
  flags:{}, deadCount:0, started:false
};

let state = null;

// ===== 工具函数 =====
function rand(n){ return Math.floor(Math.random()*n); }
function randInt(min,max){ return min+Math.floor(Math.random()*(max-min+1)); }
function chance(p){ return Math.random()<p; }
function pick(arr){ return arr[Math.floor(Math.random()*arr.length)]; }
function clone(obj){ return JSON.parse(JSON.stringify(obj)); }

// ===== 存档 =====
function save(){
  try{
    localStorage.setItem(SAVE_KEY, JSON.stringify(state));
    return true;
  }catch(e){ return false; }
}
function load(){
  try{
    const raw = localStorage.getItem(SAVE_KEY);
    if(!raw) return null;
    state = JSON.parse(raw);
    return state;
  }catch(e){ return null; }
}
function hasSave(){ try{ return !!localStorage.getItem(SAVE_KEY); }catch(e){ return false; } }
function deleteSave(){ try{ localStorage.removeItem(SAVE_KEY); }catch(e){} }

function newGame(){
  state = {
    version:1,
    player: clone(DEFAULT_PLAYER),
    log:[],
    city:null,
    currentNode:null,
    story:[]
  };
  return state;
}

// ===== 难度配置（7.16） =====
const DIFFICULTY = {
  休闲: { rate:"低", freq:"每5-8个剧情节点一次", ghostMin:"C", ghostMax:"C", death:"约30-50%", npc:"友善" },
  标准: { rate:"中等", freq:"每3-5个剧情节点一次", ghostMin:"C", ghostMax:"B", death:"约50-70%", npc:"中立" },
  噩梦: { rate:"高", freq:"每1-3个剧情节点一次", ghostMin:"B", ghostMax:"A", death:"约80-95%", npc:"冷漠甚至敌对" },
  地狱: { rate:"极高", freq:"几乎每节点都有威胁", ghostMin:"A", ghostMax:"S", death:"95%以上", npc:"大部分敌对" },
  娱乐: { rate:"由玩家控制", freq:"可关闭", ghostMin:"自由指定", ghostMax:"自由指定", death:"0%(濒死体验)", npc:"全部友好" }
};

// 开局金钱
const START_MONEY = { 贫寒:300, 普通:2000, 富裕:10000, 极其富裕:50000 };

// ===== 随机驭鬼（7.2） =====
function rollGhost(){
  const p = state.player;
  if(p.difficulty==="娱乐"){
    return { id:"guiYan", name:"鬼眼(娱乐模式自由指定)", level:"S", domain:10, ability:"娱乐模式可自由创造", fromPool:true };
  }
  const cfg = DIFFICULTY[p.difficulty]||DIFFICULTY.标准;
  const minRank = cfg.ghostMin||"C";
  const maxRank = cfg.ghostMax||"B";
  const order = ["C","B","A","S"];
  const minI = order.indexOf(minRank), maxI = order.indexOf(maxRank);
  // 随机选一个等级
  let r = Math.random();
  let level;
  if(minI===maxI){ level = order[minI]; }
  else{
    const probs = [];
    for(let i=minI;i<=maxI;i++) probs.push(order[i]);
    const segment = 1/probs.length;
    const idx = Math.min(probs.length-1, Math.floor(r/segment));
    level = probs[idx];
  }
  // 从驭鬼池抽取
  const poolNames = window.GHOST_POOL_NAMES[level]||window.GHOST_POOL_NAMES.C;
  const name = pick(poolNames);
  const extra = window.GHOST_EXTRA||{};
  // 查找具体定义
  let def = Object.values(window.GHOST_DATA||{}).find(g=>g.name===name) || Object.values(extra).find(g=>g.name===name);
  if(!def){
    def = { name:name, level:level, domain: level==="C"?randInt(0,2):level==="B"?2:level==="A"?3:5, ability:"未知能力", rule:"未知", hole:"未知" };
  }
  return { id:def.id||name, name:def.name, level:level, domain:def.domain||0, ability:def.ability||"未知能力", rule:def.rule||"", hole:def.hole||"", fromPool:true };
}

// ===== 复苏系统（7.3） =====
function addRevival(amount, reason){
  const p = state.player;
  if(p.difficulty==="娱乐"){ p.revival = 0; return 0; }
  p.revival = Math.min(100, p.revival + amount);
  pushLog(`复苏程度 +${amount}%（${reason}），当前 ${p.revival}%`);
  if(p.revival>=100){
    p.alive=false;
    p.deadReason="厉鬼复苏失控，你彻底化为了一只新的厉鬼";
  }
  return amount;
}
function subRevival(amount, reason){
  const p = state.player;
  if(amount<=0) return;
  p.revival = Math.max(0, p.revival - amount);
  pushLog(`复苏程度 -${amount}%（${reason}），当前 ${p.revival}%`);
}

function revivalStage(rev){
  if(rev<20) return {name:"沉寂期", desc:"轻微发冷、偶尔幻听，几乎不影响正常生活", cls:"good"};
  if(rev<40) return {name:"复苏初期", desc:"频繁幻视、肢体僵硬、情绪淡漠，体温略低", cls:"warning"};
  if(rev<70) return {name:"复苏中期", desc:"体表浮现尸斑，体温长期零下，不使用能力也会持续被鬼侵蚀", cls:"warning"};
  if(rev<90) return {name:"复苏晚期", desc:"大半意识被厉鬼吞噬，无意识触发杀人规律，随时可能彻底失控", cls:"danger"};
  return {name:"完全失控", desc:"人类意识彻底消亡，转化为全新厉鬼", cls:"danger"};
}

// ===== 人性系统（7.20） =====
function addHumanity(amount, reason){
  const p = state.player;
  if(p.difficulty==="娱乐"){ p.humanity=100; return 0; }
  p.humanity = Math.max(0, Math.min(100, p.humanity + amount));
  pushLog(`人性值 ${amount>=0?"+":"-"}${Math.abs(amount)}%（${reason}），当前 ${p.humanity}%`);
  if(p.humanity<=0){
    p.alive=false;
    p.deadReason="人性值归零，你彻底转化为厉鬼——你成为了你曾经恐惧的东西";
  }
  return amount;
}
function humanityStage(h){
  if(h>=80) return {name:"正常", desc:"情感丰富，对他人有同理心", cls:"good"};
  if(h>=60) return {name:"情感淡漠", desc:"对死亡、痛苦感到麻木", cls:"warning"};
  if(h>=40) return {name:"人性丧失", desc:"对普通人生死漠不关心，优先考虑自身生存", cls:"warning"};
  if(h>=20) return {name:"接近鬼化", desc:"开始无意识地模仿厉鬼行为模式", cls:"danger"};
  return {name:"意识崩溃", desc:"已无法区分人与鬼的界限，随时可能彻底转化为厉鬼", cls:"danger"};
}

// ===== 时间系统（7.21） =====
function advanceTime(slots){
  const p = state.player;
  for(let i=0;i<slots;i++){
    if(p.timeSlot==="day") p.timeSlot="night";
    else if(p.timeSlot==="night"){ p.timeSlot="day"; p.day++; dailyDecay(); }
  }
  // 自然复苏
  if(p.ghost && p.difficulty!=="娱乐"){
    const gain = randInt(1,2);
    p.revival = Math.min(100, p.revival + gain);
  }
}
function dailyDecay(){
  const p = state.player;
  // 长时间不与正常人接触人性流失
  if(p.flags.daysAlone){
    p.flags.daysAlone++;
    if(p.flags.daysAlone>7) addHumanity(-1, "长时间不与正常人接触");
  }
}

// ===== 金钱 =====
function addMoney(amount){
  const p = state.player;
  p.money = Math.max(0, p.money + amount);
  return p.money;
}
function spendMoney(amount){
  const p = state.player;
  if(p.money<amount) return false;
  p.money -= amount;
  return true;
}
function addGhostMoney(amount){ state.player.ghostMoney = Math.max(0, state.player.ghostMoney+amount); }
function addGold(amount){ state.player.gold += amount; }

// ===== 道具 =====
function addItem(itemId, qty){
  const p = state.player;
  if(!p.inventory[itemId]) p.inventory[itemId]=0;
  p.inventory[itemId]+=qty||1;
  return p.inventory[itemId];
}
function removeItem(itemId, qty){
  const p = state.player;
  if(!p.inventory[itemId]) return false;
  p.inventory[itemId]-=qty||1;
  if(p.inventory[itemId]<=0){ delete p.inventory[itemId]; }
  return true;
}
function hasItem(itemId){ return (state.player.inventory[itemId]||0)>0; }
function itemCount(itemId){ return state.player.inventory[itemId]||0; }
function getItem(id){ return (window.ITEM_DATA||{})[id] || { name:id, desc:"未知道具", type:"未知", effect:"", side:"" }; }

// 装备槽位
const SLOTS = {
  weapon:"武器", armor:"防具", special:"特殊", container:"容器", light:"照明", vehicle:"载具"
};

function equipItem(itemId){
  const p = state.player;
  const item = getItem(itemId);
  if(!item.equip || item.type==="消耗品") return {ok:false, msg:"该道具不可装备"};
  // 卸下同槽位旧装备
  const slot = item.equip;
  if(p.equipped[slot] && p.equipped[slot]!==itemId){
    pushLog(`卸下了 ${getItem(p.equipped[slot]).name}`);
  }
  p.equipped[slot] = itemId;
  pushLog(`装备了 ${item.name}`);
  return {ok:true, msg:`已装备 ${item.name}`};
}
function unequipItem(slot){
  const p = state.player;
  if(p.equipped[slot]){
    const item = getItem(p.equipped[slot]);
    delete p.equipped[slot];
    pushLog(`卸下了 ${item.name}`);
  }
}

// 使用消耗品
function useConsumable(itemId){
  const p = state.player;
  const item = getItem(itemId);
  if(item.type!=="消耗品") return {ok:false, msg:"该道具不可使用"};
  if(!hasItem(itemId)) return {ok:false, msg:"你没有该道具"};
  let used = false;
  switch(itemId){
    case "hongZhi": subRevival(1,"红纸"); used=true; break;
    case "huangJinGeLiTie": subRevival(3,"黄金隔离贴"); used=true; break;
    case "guiFenTu": subRevival(15,"鬼坟土掩埋"); used=true; break;
    case "hongSeGuiZhu": p.flags.guiZhu=1; pushLog("红色保命鬼烛点燃，烛火范围内你暂时免疫灵异击杀！"); used=true; break;
    case "baiSeGuiZhu": pushLog("白色引鬼烛点燃，大范围的厉鬼正被吸引过来……"); used=true; break;
    case "tiSiWaWa": p.flags.hasTiSi=true; pushLog("替死娃娃已激活，将替代你的一次死亡！"); used=true; break;
    case "guiQian": {
      const r = Math.random();
      if(r<0.3){ p.alive=false; p.deadReason="你抽中了死签——必死无疑"; }
      else if(r<0.6){ pushLog("你抽中了鬼签！签筒中有厉鬼释放出来袭击你！"); triggerRandomGhostEncounter(); }
      else{ p.flags.shengQian=1; pushLog("你抽中了生签——十分钟之内无法被灵异力量杀死！"); }
      used=true; break;
    }
    case "laoYouDeng": p.flags.youDeng=1; pushLog("老旧的油灯点亮，光芒范围内鬼不会发现你。"); used=true; break;
    case "guHuiHe": p.flags.guHuiHe=1; pushLog("骨灰盒生效，你站在驱鬼区域内。"); used=true; break;
    case "guiYaoShi": p.flags.guiYaoShi=1; pushLog("鬼钥匙生效，附近厉鬼的杀人规律暂时失效！"); used=true; break;
    case "shouZhiGuDan": pushLog("手指骨子弹准备就绪，可短暂击退厉鬼。"); used=true; break;
    case "wangMingPai": pushLog("亡命牌上浮现血红的纹路，选择目标：输入姓名后可使用。"); used=true; break;
    default: pushLog(`你使用了 ${item.name}。${item.effect}`); used=true; break;
  }
  if(used) removeItem(itemId,1);
  return {ok:used, msg:used?`使用了 ${item.name}`:"使用失败"};
}

// ===== 战斗对抗（2.9 灵异对抗与规则冲突机制） =====
// 强度计算
function playerStrength(){
  const p = state.player;
  if(!p.ghost) return 0;
  const factor = window.GHOST_LEVEL_FACTOR[p.ghostLevel]||1;
  return factor + (p.ghostDomain||0) + p.revival*0.3;
}
function ghostStrength(ghost){
  const factor = window.GHOST_LEVEL_FACTOR[ghost.level]||1;
  return factor + (ghost.domain||0);
}
// 返回对抗结果
function resolveCombat(ghost){
  const p = state.player;
  const ps = playerStrength();
  const gs = ghostStrength(ghost);
  const ratio = ps/gs;
  let result, revivalCost;
  if(ratio>1.5){ result="完全压制"; revivalCost=randInt(5,10); }
  else if(ratio>1){ result="部分压制"; revivalCost=randInt(10,15); }
  else if(ratio>=0.8){ result="平衡僵持"; revivalCost=randInt(15,20); }
  else { result="压制失败"; revivalCost=randInt(20,30); }
  addRevival(revivalCost, "灵异对抗");
  return { result, revivalCost, playerStrength:Math.round(ps), ghostStrength:Math.round(gs), success:ratio>1 };
}

// ===== 日志 =====
function pushLog(msg){
  state.log.push({ t:Date.now(), day:state.player?state.player.day:0, msg });
  if(state.log.length>200) state.log = state.log.slice(-200);
}

// ===== 事件触发 =====
function triggerRandomGhostEncounter(){
  const pool = Object.values(window.GHOST_DATA||{});
  const g = pick(pool);
  return g;
}

// ===== 外部接口 =====
window.Game = {
  // 状态
  get state(){ return state; },
  get player(){ return state?state.player:null; },
  newGame, load, save, hasSave, deleteSave,
  // 数值
  rand, randInt, chance, pick, clone,
  getDifficulty(){ return DIFFICULTY; },
  getStartMoney(c){ return START_MONEY[c]||2000; },
  // 系统
  rollGhost, addRevival, subRevival, revivalStage,
  addHumanity, humanityStage,
  advanceTime, addMoney, spendMoney, addGhostMoney, addGold,
  addItem, removeItem, hasItem, itemCount, getItem, equipItem, unequipItem, useConsumable,
  resolveCombat, playerStrength, ghostStrength, triggerRandomGhostEncounter,
  pushLog, getSlots(){ return SLOTS; }
};

})();
