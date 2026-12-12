import {tr,toggleLanguage} from './locale.js'
const $=id=>document.getElementById(id)
const read=key=>{try{return JSON.parse(localStorage.getItem('fruit217/'+key))||{}}catch{return {}}}
const store=(key,x)=>{try{localStorage.setItem('fruit217/'+key,JSON.stringify(x))}catch{}}
const reduced=matchMedia('(prefers-reduced-motion)').matches
export const config={sense:90,quality:0,motion:!reduced,lightning:!reduced,follow:true,fov:74}
const saved=read('settings')
for(const key of ['motion','lightning','follow'])if(typeof saved[key]==='boolean')config[key]=saved[key]
for(const [k,a,b] of [['quality',0,2],['fov',50,105],['sense',25,185]])if(Number.isInteger(saved[k])&&saved[k]>=a&&saved[k]<=b)config[k]=saved[k]
const best=read('best')
export function saveBest(st,distance){
 if(st.free)return
 best.score=Math.max(best.score||0,st.score)
 best.distance=Math.floor(Math.max(best.distance||0,distance))
 best.combo=Math.max(best.combo||0,st.bestCombo)
 store('best',best)
}
function keys(touch){
 return touch?[
  [tr('Движение','Move'),tr('Левый стик','Left stick')],
  [tr('Бег','Sprint'),tr('Стик до упора','Push stick to the edge')],
  [tr('Обзор','Look'),tr('Свайп по сцене','Drag on the scene')],
  [tr('Взмах','Slice'),tr('Кнопка с мечом','Sword button')],
  [tr('Замедление','Slow motion'),tr('Песочные часы','Hourglass')],
  [tr('Прыжок и приседание','Jump and crouch'),tr('Стрелки ↑ / ↓','Arrows ↑ / ↓')],
  [tr('Фонарь и пауза','Light and pause'),tr('Справа сверху','Top right')]
 ]:[
  [tr('Движение','Move'),'W A S D'],
  [tr('Обзор','Look'),tr('Мышь или стрелки','Mouse or arrow keys')],
  [tr('Бег','Sprint'),tr('Удерживай Shift','Hold Shift')],
  [tr('Взмах','Slice'),tr('ЛКМ или E','Left click or E')],
  [tr('Замедление','Slow motion'),tr('Удерживай ПКМ или нажми Q','Hold right click or toggle Q')],
  [tr('Прыжок / присесть','Jump / crouch'),tr('Пробел / C','Space / C')],
  [tr('Фонарь / звук / интерфейс','Light / audio / HUD'),'F / M / H'],
  [tr('Пауза','Pause'),tr('Esc или P','Esc or P')]
 ]
}
export function menus(control,audio,actions){
 function sheet(active){
  const shown=!!active
  $('front').hidden=shown;$('panel').hidden=!shown
  $('panelTitle').textContent=active==='keys'?tr('Управление','Controls'):tr('Настройки','Settings')
  $('keys').hidden=active!=='keys';$('prefs').hidden=active!=='prefs'
  $('controls').disabled=active==='keys';$('settings').disabled=active==='prefs'
  $('menu').classList.toggle('shade',shown||$('title').hidden)
  $('panel').scrollTop=0
 }
 function fillKeys(){
  $('keys').replaceChildren()
  for(const [k,v] of keys(control.touch)){
   const row=document.createElement('div');row.className='item'
   const name=document.createElement('span');name.textContent=v;row.append(k,name);$('keys').append(row)
  }
  const hint=document.createElement('p')
  hint.style.cssText='font-size:14px;margin-top:13px;opacity:.88;max-width:38em'
  hint.textContent=tr('Удерживай кнопку для серии взмахов. Чтобы получить в три раза больше очков, нажми один раз, когда метка в центре загорится.','Hold to keep swinging. For triple points, tap once as the center mark lights up.')
  if(!control.touch)hint.textContent+=tr(' Если курсор виден, зажми мышь и тяни для обзора.',' If the cursor stays visible, drag to look around.')
  $('keys').append(hint)
 }
 fillKeys()
 $('controls').onclick=()=>sheet('keys');$('settings').onclick=()=>sheet('prefs');$('back').onclick=()=>sheet(null)
 $('speaker').onclick=$('audio').onclick=actions.mute
 const set=(id,v)=>$(id).querySelector('span').textContent=v
 const yes=b=>b?tr('Вкл.','On'):tr('Выкл.','Off')
 function label(){
  for(const k of ['motion','lightning','follow'])set(k,yes(config[k]))
  set('audio',yes(!audio.muted))
  set('quality',[tr('Авто','Auto'),tr('Высокая','High'),tr('Экономная','Low')][config.quality])
  $('speaker').setAttribute('aria-pressed',String(!audio.muted));document.body.classList.toggle('mute',audio.muted)
  $('angle').textContent=config.fov+'°'
  $('sensitivity').value=config.sense;$('fov').value=config.fov
 }
 label()
 function refresh(){label();store('settings',config);actions.refresh()}
 for(const k of ['motion','lightning','follow'])$(k).onclick=()=>{config[k]=!config[k];refresh()}
 $('quality').onclick=()=>{config.quality=(config.quality+1)%3;refresh();actions.quality()}
 $('sensitivity').oninput=e=>{config.sense=+e.target.value;refresh()}
 $('fov').oninput=e=>{config.fov=+e.target.value;refresh()}
 if(!document.documentElement.requestFullscreen&&!document.documentElement.webkitRequestFullscreen)$('full').hidden=true
 $('full').onclick=async()=>{
  try{
   if(document.fullscreenElement||document.webkitFullscreenElement)await(document.exitFullscreen||document.webkitExitFullscreen).call(document)
   else await(document.documentElement.requestFullscreen||document.documentElement.webkitRequestFullscreen).call(document.documentElement)
  }catch{}
 }
 $('lamp').onclick=actions.lamp;$('pause').onclick=actions.pause
 $('start').onclick=actions.start;$('alt').onclick=actions.alt
 function show(mode,stats,elapsed,meters){
  const play=mode==='play',home=mode==='menu',pause=mode==='pause'
  $('menu').hidden=play;$('hud').hidden=!play;$('damage').hidden=!play;$('touch').hidden=!play||!control.touch
  if(play)return
  $('language').hidden=!home
  $('language').onclick=()=>{toggleLanguage();fillKeys();label();show(mode,stats,elapsed,meters)}
  $('title').hidden=!home;$('state').hidden=home
  $('stamp').textContent=home?tr('Перевал 217   /   Гумма, Япония','Route 217   /   Gunma, Japan'):stats.free?tr('Прогулка','Free roam'):tr('Перевал 217   /   ','Route 217   /   ')+meters+tr(' м',' m')
  $('state').textContent=pause?tr('Пауза','Paused'):tr('Итоги','Run over')
  $('copy').textContent=home?tr('Разрезай фрукты на лету. Чем дальше бежишь, тем чаще они выскакивают из кустов и из-за поворотов.','Slice the fruit midair. The farther you run, the more fruit comes flying out of the bushes and around the bends.'):
   stats.free?tr('Пройдено ','Distance ')+meters+tr(' м',' m'):
    tr('Счёт ','Score ')+stats.score+'   ·   '+tr('Разрезано ','Sliced ')+stats.kills+'   ·   '+tr('Лучшая серия ','Best combo ')+stats.bestCombo
  $('record').hidden=(!best.score&&!best.distance)||stats.free
  $('record').textContent=tr('Рекорды   /   ','Bests   /   ')+(best.score||0)+tr(' очк.  ·  ',' pts  ·  ')+(best.distance||0)+tr(' м',' m')
  $('startText').textContent=home?tr('Начать забег','Start run'):pause?tr('Продолжить','Resume'):tr('Ещё раз','Run again')
  $('alt').textContent=home?tr('Прогулка','Free roam'):tr('В главное меню','Main menu')
  sheet(null)
 }
 return {show,label,back(){if(!$('panel').hidden){sheet(null);return true}return false}}
}
