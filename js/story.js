// ========== 神秘复苏 v1.4 剧情脚本系统 ==========
// 各城市专属开局事件 + 通用剧情节点 + 结局判定

(function(){
"use strict";

// 城市专属初始事件文本（7.1.4A）
function cityEventText(cityKey){
  const c = (window.CITY_DATA||{})[cityKey];
  if(!c) return "你在街道上漫无目的地走着，总感觉有些不对劲。";
  return c.event;
}

// 开局剧情（根据场景：学校/家里 + 城市）
function openingScene(){
  const G = window.Game;
  const p = G.player;
  const city = (window.CITY_DATA||{})[p.cityKey];
  const lines = [];
  lines.push({t:"narration", text:`2018年，灵异复苏的时代悄然来临。你是${city?city.name:""}的一名普通高中生，像往常一样过着平淡的日子。`});
  if(p.scene==="school"){
    lines.push({t:"narration", text:"下午最后一节课，阳光斜斜地照进教室，空气中漂浮着细小的尘埃。你趴在课桌上，百无聊赖地转着笔。"});
    lines.push({t:"dialogue", text:`同桌小声说："你听说了吗？${city?city.name:""}最近不太平。"`});
  }else{
    lines.push({t:"narration", text:"深夜，你躺在床上刷着手机。窗外偶尔传来几声犬吠，远处路灯的光透过窗帘在墙上投下斑驳的影子。"});
  }
  lines.push({t:"info", text:`你隐约感到有些不对劲——${cityEventText(p.cityKey)}`});
  lines.push({t:"narration", text:"空气中弥漫着一股说不清的寒意。你有一种预感，今夜之后，你的生活将彻底改变。"});
  return lines;
}

// 驭鬼事件（第一次致命危险时触发）
function possessionScene(ghost){
  const lines = [];
  lines.push({t:"system", text:"【致命灵异事件】"});
  lines.push({t:"danger", text:"你的意识开始模糊……身体仿佛不再属于自己。死亡的阴影笼罩着你。"});
  lines.push({t:"narration", text:"在濒死的边缘，你感到一股恐怖的力量涌入体内——那是厉鬼的力量！"});
  lines.push({t:"success", text:`你驾驭了——${ghost.name}（${ghost.level}级）！`});
  lines.push({t:"success", text:`能力：${ghost.ability}`});
  lines.push({t:"warning", text:"警告：你已成为驭鬼者。每次使用鬼能力都会加速复苏，复苏达到100%你将彻底失控死亡。单鬼驭鬼者平均存活时间：3-6个月。"});
  return lines;
}

// 通用随机事件（探索）
function exploreEvent(){
  const G = window.Game;
  const p = G.player;
  const r = Math.random();
  if(r<0.25 && p.money>0){
    // 商人
    const items = Object.keys(window.ITEM_DATA||{}).filter(id=>{
      const it = window.ITEM_DATA[id];
      return it.tradeable && it.price>0;
    });
    const itemId = G.pick(items);
    const item = G.getItem(itemId);
    return {
      type:"merchant", title:"路边摊",
      text:`你在巷子里遇到一个戴草帽的老头，地上摆着几件物件。他眯眼打量你："${item.name}，${item.price}块，要不要？"`,
      merchantItem:itemId
    };
  }
  if(r<0.5 && p.ghost){
    return { type:"encounter", title:"灵异遭遇", text:"空气中骤然变冷，有什么东西正在靠近……" };
  }
  if(r<0.75){
    if(Math.random()<0.25){
      // 鬼钱收益
      const gmoney = [3,5,7][Math.floor(Math.random()*3)];
      G.addGhostMoney(gmoney);
      return { type:"ghostmoney", title:"鬼钱", text:`你在一座废弃老宅的香案下发现了几张冥币——面额${gmoney}元的鬼钱。` };
    }
    const loot = G.pick(["hongZhi","hunZhuoShui","hongZhi","guiTongQian"]);
    return { type:"loot", title:"发现", text:`你在角落里发现了一件东西：${G.getItem(loot).name}`, loot };
  }
  return { type:"rest", title:"平静", text:"一切风平浪静。至少暂时是。你找了处地方坐下来，休息片刻。" };
}

// 城市切换
function travelEvent(cityKey){
  const c = (window.CITY_DATA||{})[cityKey];
  return {
    type:"travel", title:"旅行",
    text:`你长途跋涉，来到了${c.name}。${c.desc}${c.tip?`（${c.tip}）`:""}`
  };
}

// 卖货郎交易
function merchantTradeScene(){
  const lines = [];
  lines.push({t:"system", text:"【卖货郎 A-002】"});
  lines.push({t:"narration", text:"一个挑着双木箱的身影拦住你的去路。左箱收容着厉鬼，右箱装着灵异道具。"});
  lines.push({t:"dialogue", text:"'交易吗？'他问，'用你的寿命、记忆、或者人情，换一件好东西。'"});
  lines.push({t:"warning", text:"拒绝交易会被木箱拖入永久关押。请谨慎选择。"});
  return lines;
}

// 鬼街
function ghostStreetScene(){
  const lines = [];
  lines.push({t:"system", text:"【鬼街】"});
  lines.push({t:"narration", text:"太平古镇深处的鬼街只在深夜显现。两侧店铺出售各种灵异之物，可以用鬼钱交易。"});
  lines.push({t:"info", text:"这里的商品包括：鬼钱可以买路、买命；老一辈驭鬼者在此用灵异木船运输厉鬼到鬼湖。"});
  return lines;
}

// 金钱/薪资
function salaryScene(){
  const lines = [];
  lines.push({t:"system", text:"【总部薪资与档案权限】"});
  lines.push({t:"narration", text:"加入总部的驭鬼者享有固定薪资和物资配给。正式驭鬼者月薪十万基本薪资，外加一百公斤黄金支配权。一年薪资可达一百二十万。上交收服的厉鬼，单次奖励可达一千万元。"});
  return lines;
}

// 对抗结算文案
function combatResultText(res, ghost){
  const lines = [];
  lines.push({t:"system", text:`【灵异对抗结算】`});
  lines.push({t:"info", text:`玩家强度 ${res.playerStrength} vs 厉鬼强度 ${res.ghostStrength}`});
  lines.push({t:"warning", text:`结果：${res.result}，复苏程度 +${res.revivalCost}%`});
  if(res.result==="完全压制"){
    lines.push({t:"success", text:`你成功压制了${ghost.name}！它被短暂封印/驱离。`});
  }else if(res.result==="部分压制"){
    lines.push({t:"success", text:`${ghost.name}的行动受到限制，但未完全控制。`});
  }else if(res.result==="平衡僵持"){
    lines.push({t:"warning", text:`双方均无法推进，陷入消耗战。`});
  }else{
    lines.push({t:"danger", text:`压制失败！你承受了反噬，${ghost.name}的灵异力量重创了你。`});
  }
  return lines;
}

// 死亡结算
function deathScene(reason){
  const p = window.Game.player;
  const lines = [];
  lines.push({t:"system", text:"【你死了】"});
  lines.push({t:"danger", text:`死因：${reason}`});
  lines.push({t:"narration", text:`存活天数：第${p.day}天。你在这个世界留下的痕迹，终将被灵异抹去。`});
  if(p.ghost){
    lines.push({t:"warning", text:"你的身体开始扭曲、重组……你正在成为一只新的厉鬼，继承生前驾驭的所有鬼能力。"});
  }
  lines.push({t:"narration", text:"——死亡是常态。你可以选择重新开始。"});
  return lines;
}

window.Story = {
  openingScene, possessionScene, exploreEvent, travelEvent,
  merchantTradeScene, ghostStreetScene, salaryScene,
  combatResultText, deathScene, cityEventText
};

})();
