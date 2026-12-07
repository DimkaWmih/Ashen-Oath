(function(){
 const app=document.querySelector('.app'),header=app&&app.querySelector(':scope > header');
 const gameScreen=document.getElementById('gameScreen'),tabs=gameScreen&&gameScreen.querySelector('.tabs');
 if(!app||!header||!gameScreen||!tabs||document.getElementById('resourceHud'))return;
 header.classList.add('brand');
 header.insertAdjacentHTML('beforeend','<div class="brand-mark">ᛟ</div>');
 const resource=document.createElement('div');resource.className='resource-hud';resource.id='resourceHud';
 resource.innerHTML='<div class="resource"><span>◉</span><small>Монеты</small><b id="uiCoins">0</b></div><div class="resource"><span>♦</span><small>Кристаллы</small><b id="uiCrystals">0</b></div><div class="resource"><span>♨</span><small>Эссенция</small><b id="uiEssence">0</b></div>';
 header.after(resource);
 const labels={hero:['♙','Персонаж'],story:['⌂','Мир и поход'],chronicle:['▤','Повесть'],quests:['⚑','Задания'],inventory:['♧','Инвентарь'],skills:['✥','Навыки'],bestiary:['♞','Бестиарий'],alchemy:['⚗','Алхимия'],dungeons:['⌘','Подземелья'],hunt:['⚔','Охота и реликвии'],frontier:['✧','Неотмеченные земли'],factions:['♜','Фракции'],journal:['☷','Журнал']};
 tabs.setAttribute('aria-label','Игровые разделы');
 tabs.innerHTML='<div class="nav-caption">ПУТЬ СТРАННИКА</div>'+Object.entries(labels).slice(0,6).map(([k,v])=>`<button data-tab="${k}"><i>${v[0]}</i><span>${v[1]}</span></button>`).join('')+'<div class="nav-caption">ЗНАНИЯ И ТАЙНЫ</div>'+Object.entries(labels).slice(6).map(([k,v])=>`<button data-tab="${k}"><i>${v[0]}</i><span>${v[1]}</span></button>`).join('');
 tabs.querySelector('[data-tab="hero"]').classList.add('active');
 const activate=tab=>{if(typeof window.showTab==='function')window.showTab(tab);};
 tabs.querySelectorAll('button[data-tab]').forEach(b=>b.addEventListener('click',()=>activate(b.dataset.tab)));
 const footer=app.querySelector(':scope > footer');
 if(footer){
  footer.className='player-hud';
  footer.innerHTML='<img src="assets/portraits/yaren_kern.png" alt="Ярен Керн"><div class="player-meta"><strong id="uiHeroName">Странник</strong><small id="uiHeroLevel">Уровень 1</small><div class="hud-bar"><span id="uiHpBar"></span></div><small id="uiHpText">Здоровье</small><div class="hud-bar stamina"><span id="uiStBar"></span></div><small id="uiStText">Выносливость</small></div><div class="hud-shortcuts"><button type="button" data-shortcut="inventory">Сумка</button><button type="button" data-shortcut="skills">Навыки</button><button type="button" data-shortcut="journal">Журнал</button></div>';
  footer.querySelectorAll('[data-shortcut]').forEach(b=>b.addEventListener('click',()=>activate(b.dataset.shortcut)));
 }
 const oldRender=window.render;
 if(typeof oldRender==='function'&&!window.__ashenUiRenderPatched){
  window.render=function(){
   oldRender.apply(this,arguments);
   const get=id=>document.getElementById(id);
   const text=(id)=>get(id)?.textContent?.trim()||'0';
   const set=(id,v)=>{const el=get(id);if(el)el.textContent=v};
   const width=(id,source)=>{const el=get(id),src=get(source);if(el&&src)el.style.width=src.style.width||'100%'};
   set('uiCoins',text('coins'));
   const inventoryText=get('inventoryList')?.innerText||'';
   const crystal=inventoryText.match(/Кристалл угольного сердца[^\\n]*?(?:×|x)\\s*(\\d+)/i);
   set('uiCrystals',crystal?crystal[1]:'0');
   set('uiEssence',text('essText'));set('uiHeroName',text('heroTitle'));set('uiHeroLevel','Уровень '+text('level'));
   width('uiHpBar','hpBar');width('uiStBar','stBar');
   set('uiHpText','Здоровье '+text('hpText'));set('uiStText','Выносливость '+text('stText'));
  };
  window.__ashenUiRenderPatched=true;
  window.render();
 }
 const originalShow=window.showTab;
 if(typeof originalShow==='function'&&!window.__ashenUiTabPatched){
  window.showTab=function(tab){originalShow(tab);tabs.querySelectorAll('[data-tab]').forEach(b=>b.classList.toggle('active',b.dataset.tab===tab));};
  window.__ashenUiTabPatched=true;
 }
})();