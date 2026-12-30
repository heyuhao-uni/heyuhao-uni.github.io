const $ = (selector, root = document) => root.querySelector(selector)
let zh = new URLSearchParams(location.search).has('zh')
const modal = $('dialog')
const asset = key => 'images/' + key + '.webp'

// Limit native save actions on media, including gallery and paper images created later.
// Keep ordinary text selection, keyboard navigation and source links available.
const mediaSelector='img,video,.pub-preview,.front-enter,.brand,.reel-stage,.photo,.chevron,.thumbs button,#reel-picker button,#paper-asset button,.proof-zoom'
function preventMediaSave(event){
  if(event.target.closest?.(mediaSelector))event.preventDefault()
}
for(const type of ['contextmenu','dragstart'])document.addEventListener(type,preventMediaSave,true)
document.addEventListener('copy',event=>{
  const sel=window.getSelection()
  if(!sel?.rangeCount || sel.isCollapsed)return
  const copy=sel.getRangeAt(0).cloneContents()
  if(!copy.querySelector('img, video'))return
  event.preventDefault()
  event.clipboardData?.setData('text/plain',sel.toString())
})

const labels={
  'babao-site-plans':['Site and lower floor plans','总平面与一、二层平面'],
  'exhibition-site-plans':['Site and ground floor','总平面与首层平面'],
  'arts-site':['Site plan','总平面'],
  'railway-site':['Site B · Site plan','B 地块总平面'],
  'community-site':['Site plan','总平面'],
  'community-hall':['Public terrace','公共平台'],
  'community-axon':['Axonometric view','建筑轴测'],
  'community-plans':['Floor plans and interior views','各层平面与室内透视'],
  'kindergarten-hall':['Daylit stair','采光楼梯'],
  'kindergarten-room':['Classroom','活动室'],
  'kindergarten-axon':['Courtyards in axonometric view','庭院轴测'],
  'kindergarten-plans':['Ground, lower and upper floors','首层、地下与二层平面'],
  'shiliu-courtyard':['Neighbourhood courtyard','邻里庭院'],
  'shiliu-footbridge':['Footbridge','连桥'],
  'shiliu-corridor':['Shared gallery','共享走廊'],
  'shiliu-blocks':['Housing blocks · Axonometric view','住区轴测'],
  'shiliu-plans':['Ground and upper floors','首层与二层平面'],
  'yuzhang-village':['Village view','村落透视'],
  'yuzhang-sections':['Four building sections','四组建筑剖面'],
  'yuzhang-route':['A day in the neighbourhood','街区日常活动动线'],
  'yuzhang-scenes':['Nine scenes of village life','村落生活九景'],
  'yuzhang-plans':['Site plan','总平面'],
  'mtod-skyline':['Station precinct','站区鸟瞰'],
  'mtod-section':['Station and city','站城空间'],
  'zhifu-board':['Portfolio spread · Plans, sections and perspectives','作品集原页 · 平面、剖面与透视'],
  'babao-plans':['Plans at three court levels','不同标高的运动场平面'],
  'campus-plans':['Plans · Floors 1–3','一至三层平面'],
  'arts-plans':['Plans · B1, 1F and 2F','地下一层、首层与二层平面'],
  'exhibition-plans':['Plans · Floors 2–5','二至五层平面'],
  'railway-plans':['Site B · Site plan and floor plans','B 地块总平面与分层平面'],
  'lindun-plans':['South complex · Ground and upper floors','南区一、二层平面'],
  'gulou-waiting':['Waiting area','候诊空间'],
  'gulou-clinic':['Consultation room','诊室'],
  'gulou-meeting':['Multidisciplinary consultation room','多学科会诊室'],
  'gulou-corridor':['Clinic corridor','诊区走廊'],
  'gulou-plans':['Two clinic layouts','两版诊区平面方案'],
  'zhile-stairs':['Central staircase','中央楼梯'],
  'zhile-walk':['Covered walkway','室外连廊'],
  'zhile-court':['Atrium','中庭'],
  'zhile-tree':['Courtyard from above','内院俯视'],
  'zhile-plans':['Floor plans · Floors 1–4','一至四层平面'],
  plans:['Street view','沿街视角'],
  babao:['Street section perspective','沿街剖透视'],
  'campus-court':['Courtyard between the two halls','新旧馆之间的庭院'],
  'mtod-science-hall':['Science Hall','科学堂新颜'],
  'mtod-library':['Library','图书馆幻影'],
  'zhifu-waterfront':['Concert hall · Waterfront panorama','音乐厅 · 滨水全景'],
  'zhifu-evening':['Concert hall · Evening view','音乐厅 · 夜景'],
  'museum-interior':['Science and art museum · Concept study','科技与美术展馆 · 概念设计'],
  'changmen-stair':['Changmen Museum · Spiral stair and city wall park · Fig. 5-4','阊门博物馆 · 旋转楼梯与城墙遗址公园 · 图 5-4'],
  'changmen-park':['Changmen Museum · View from the city wall park · Fig. 5-4','阊门博物馆 · 城墙遗址公园内 · 图 5-4'],
  'changmen-west':['Changmen Museum · Changmen West Street · Fig. 5-4','阊门博物馆 · 沿阊门西街 · 图 5-4'],
  'changmen-passage':['Changmen Museum · Courtyard passage · Fig. 5-4','阊门博物馆 · 庭院通廊 · 图 5-4'],
  'aixin-street':['Pingjiang Aixin Zhijia · Street view · Fig. 5-1','平江爱心之家老年公寓 · 沿街视角 · 图 5-1'],
  'aixin-walk':['Pingjiang Aixin Zhijia · Courtyard at eye level · Fig. 5-1','平江爱心之家老年公寓 · 庭院人视 · 图 5-1'],
  'aixin-terrace':['Pingjiang Aixin Zhijia · Courtyard from above · Fig. 5-1','平江爱心之家老年公寓 · 庭院俯瞰 · 图 5-1'],
  'pingan-square':['Ping’an Bridge Square · Looking north · Fig. 5-3','平安桥头小广场 · 北望 · 图 5-3'],
  'pingan-bridge':['Ping’an Bridge Square · Looking west from the bridge · Fig. 5-3','平安桥头小广场 · 桥上西望 · 图 5-3'],
  'pingan-south':['Ping’an Bridge Square · Looking south · Fig. 5-3','平安桥头小广场 · 南望 · 图 5-3'],
  lindun:['Lindun Road at dusk','临顿路暮景'],
  hospital:['Exterior','建筑外观'],
  'babao-hall':['Lower basketball court','半地下篮球场'],
  'campus-gallery':['Stair and upper gallery','楼梯与上层回廊'],
  'campus-hall':['Court and spectator seating','球场与观众席'],
  exhibition:['Campus approach','校园入口视角'],
  'exhibition-street':['View from Taiping North Road','太平北路沿街视角'],
  'exhibition-atrium':['Exhibition atrium','展览中庭'],
  'exhibition-cutaway':['Section perspective','剖透视'],
  'arts-atrium':['Daylit atrium','采光中庭'],
  'arts-reading':['Reading area','阅览区'],
  'arts-auditorium':['Concert hall','音乐厅'],
  'cancer-courtyard':['Water garden','水院'],
  'cancer-garden':['Garden terrace','花园露台'],
  'railway-walk':['Sheltered walkway','遮阴步道'],
  'railway-court':['Courtyard','庭院'],
  'railway-track':['Path along the former railway','沿铁路步道']
}
const figures=document.querySelectorAll('#projects figure[data-photos]')
let current
const isDrawing=key=>/-(plans|site|board)$/.test(key)||/^yuzhang-(sections|route|scenes)$/.test(key)
const photos=fig=>fig.dataset.photos.split(' ')
// Inline galleries may include small renders. Only approved originals can enter the viewer.
const originals=fig=>fig.dataset.zoom?.split(' ') || []
function showPosition(frame,index,total){
  let label=$('.slide-position',frame)
  if(!label){
    if(total<2)return
    label=document.createElement('span')
    label.className='slide-position'
    frame.append(label)
  }
  label.hidden=total<2
  label.textContent=(index+1)+'/'+total
  label.setAttribute('aria-label',zh?'第 '+(index+1)+' 张，共 '+total+' 张':'Slide '+(index+1)+' of '+total)
}
function titleFor(fig,key){
  const item=fig.closest('article')
  const subtitle=labels[key]?.[+zh]
  if(item.id==='changmen' && subtitle)return subtitle
  return [$('.project-link',item).textContent, subtitle].filter(Boolean).join(' · ')
}
function setPhoto(img,fig,key){
  if(img.dataset.image!==key){
    img.src=asset(key)
    img.dataset.image=key
  }
  img.alt=titleFor(fig,key)
}
function draw(fig){
  const keys=photos(fig)
  const key=keys[+fig.dataset.index]
  if(keys.length>1)showPosition($('.photo-stage',fig),+fig.dataset.index,keys.length)
  const photo=$('.photo',fig)
  const img=$('img',photo)
  setPhoto(img,fig,key)
  if(fig.dataset.pairs){
    const right=fig.dataset.pairs.split(' ')[+fig.dataset.index]
    setPhoto($('.paired-view',fig),fig,right)
  }
  fig.classList.toggle('drawing-sheet',isDrawing(key))
  for(const still of fig.querySelectorAll('[data-still]'))setPhoto(still,fig,still.dataset.still)
  if(photo.matches('button')){
    photo.disabled=!originals(fig).includes(key)
    if(photo.disabled){
      photo.removeAttribute('aria-haspopup')
      photo.removeAttribute('aria-label')
    }else{
      photo.setAttribute('aria-haspopup','dialog')
      photo.setAttribute('aria-label',(zh?'放大：':'Enlarge ')+img.alt)
    }
  }
  if(current!==fig || !originals(fig).includes(key))return
  const zoom=originals(fig)
  showPosition($('.viewer-frame',modal),zoom.indexOf(key),zoom.length)
  modal.classList.toggle('drawing-sheet',isDrawing(key))
  setPhoto($('.viewer',modal),fig,key)
  $('.viewer-copy span',modal).textContent=img.alt
  for(const thumb of modal.querySelectorAll('.thumbs button')){
    thumb.setAttribute('aria-pressed',String(thumb.dataset.key===key))
  }
}
function selectPhoto(fig,key){
  if(modal.open && !originals(fig).includes(key))return
  fig.dataset.index=photos(fig).indexOf(key)
  draw(fig)
}
function showGallery(fig){
  const keys=originals(fig)
  if(!keys.includes(photos(fig)[+fig.dataset.index]))return
  current=fig
  const project=fig.closest('article')
  const studio=$('.studio-credit',project)
  const meta=$('small',project)
  const details=meta.classList.contains('studio-facts') ? [...meta.children].map(c=>c.textContent).join(' · ') : meta.textContent
  $('.viewer-credit',modal).textContent=studio ? [...studio.children].map(c=>c.textContent).join(' · ') : details
  const thumbs=$('.thumbs',modal)
  thumbs.replaceChildren()
  thumbs.hidden=keys.length<2
  for(const nav of modal.querySelectorAll('.chevron'))nav.hidden=thumbs.hidden
  if(!thumbs.hidden)for(const key of keys){
    const b=document.createElement('button')
    b.dataset.key=key
    const img=new Image()
    img.alt=''
    if(isDrawing(key))img.dataset.drawing=''
    img.src=asset(key)
    b.append(img)
    b.setAttribute('aria-label',titleFor(fig,key))
    b.onclick=()=>selectPhoto(fig,key)
    thumbs.append(b)
  }
  draw(fig)
  modal.showModal()
}
function turn(fig,step){
  const keys=modal.open ? originals(fig) : photos(fig)
  if(keys.length<2)return
  const index=keys.indexOf(photos(fig)[+fig.dataset.index])
  selectPhoto(fig,keys[(index+step+keys.length)%keys.length])
}
// Galleries wrap in both directions. Only the full-screen cover needs a
// vertical exit so visitors can scroll down into the portfolio.
function enableWheel(node,state,move,exitForward){
  let last=0,sign=0,distance=0,taken=false
  node.addEventListener('wheel',event=>{
    if(event.defaultPrevented||event.ctrlKey||event.metaKey||event.altKey||!event.cancelable)return
    const horizontal=Math.abs(event.deltaX)>Math.abs(event.deltaY)
    const delta=horizontal?event.deltaX:event.deltaY
    if(!delta)return
    const now=performance.now(),dir=Math.sign(delta)
    const units=event.deltaMode===1?16:event.deltaMode===2?innerHeight:1
    const notch=event.deltaMode!==0 || (!horizontal && Math.abs(delta)>=80 && now-last>=50)
    if(now-last>165||dir!==sign||notch){
      distance=0
      taken=false
    }
    last=now
    sign=dir
    const frame=state()
    if(!frame||frame.count<2)return
    if(taken){
      event.preventDefault()
      return
    }
    event.preventDefault()
    distance+=Math.abs(delta)*units
    if(distance<28)return
    taken=true
    if(exitForward && dir>0 && frame.index===frame.count-1 && !horizontal && !event.shiftKey){
      exitForward()
      return
    }
    move(dir)
  },{passive:false})
  node.addEventListener('pointerleave',()=>{last=0;distance=0;taken=false})
}
function bindNavigation(node,getFigure){
  enableWheel(node,()=>{
    const fig=getFigure()
    if(!fig)return
    const keys=modal.open?originals(fig):photos(fig)
    return {index:keys.indexOf(photos(fig)[+fig.dataset.index]),count:keys.length}
  },dir=>turn(getFigure(),dir))

  $('.prev',node).onclick=()=>turn(getFigure(),-1)
  $('.next',node).onclick=()=>turn(getFigure(),1)
  let start
  node.addEventListener('touchstart',event=>{
    start=event.touches.length===1 ? event.touches[0] : null
  },{passive:true})
  node.addEventListener('touchend',event=>{
    if(!start)return
    const end=event.changedTouches[0]
    const dx=end.clientX-start.clientX
    if(Math.abs(dx)>50 && Math.abs(dx)>Math.abs(end.clientY-start.clientY)*1.6){
      event.preventDefault()
      turn(getFigure(),dx<0?1:-1)
    }
    start=null
  },{passive:false})
}
figures.forEach(fig=>{
  fig.dataset.index=0
  if($('.prev',fig))bindNavigation($('.photo-stage',fig),()=>fig)
  for(const link of fig.querySelectorAll('button.photo,button.place-title'))link.onclick=()=>showGallery(fig)
  const project=fig.closest('article')
  const link=$('button.project-link',project)
  if(link && fig===$('figure',project))link.onclick=()=>showGallery(fig)
})
bindNavigation($('.viewer-stage',modal),()=>current)
$('.close',modal).onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal || e.target.matches('.viewer-stage'))modal.close()}
modal.onclose=()=>{if(!modal.open)current=null}
document.addEventListener('keydown',e=>{
  const fig=modal.open ? current : e.target.closest('#projects figure[data-photos]')
  if(fig && !$('#figure-detail').open && ['ArrowLeft','ArrowRight'].includes(e.key)){
    e.preventDefault()
    turn(fig,e.key==='ArrowRight'?1:-1)
  }
})
const ROTATION_MS=3000
const reel=$('.cover')
const stage=$('.reel-stage',reel)
const reelPlayer=$('video',stage)
let poster=$('img',stage)
let reelRequest=0
const picker=$('#reel-picker')
const reelCredit=$('.credit',reel)
const pickerToggle=$('.reel-picker-toggle',reel)
const reduced=window.matchMedia('(prefers-reduced-motion: reduce)')
let reelIndex=0, reelTimer=0, inView=false, autoPlay=true
const reelPoster=item=>item.clip?'reel/'+item.clip+'.webp':asset(item.image)
const reelSource=key=>'reel/'+key+'.mp4'
// Leave the previously painted element in place until the new image covers it.
const movingPictures=new Map()
function finishSlide(frame){
  const slide=movingPictures.get(frame)
  if(!slide)return
  movingPictures.delete(frame)
  slide.motion.cancel()
  slide.underlay.classList.remove('slide-underlay')
  if(frame===stage)slide.underlay.remove()
}
function slideOver(frame,image,underlay,direction){
  if(!underlay||underlay===image)return
  if(reduced.matches||!direction){
    if(frame===stage)underlay.remove()
    return
  }
  underlay.classList.add('slide-underlay')
  const motion=image.animate([
    {transform:'translate3d('+Math.sign(direction)*100+'%,0,0)'},
    {transform:'translate3d(0,0,0)'}
  ],{duration:380,easing:'cubic-bezier(.25,.7,.25,1)'})
  movingPictures.set(frame,{motion,underlay})
  motion.onfinish=()=>{if(movingPictures.get(frame)?.motion===motion)finishSlide(frame)}
}
function refreshReelLabels(){
  const item=reelItems[reelIndex]
  showPosition($('.reel-frame',reel),reelIndex,reelItems.length)
  const label=item.name[+zh]
  const caption=document.createElement('strong')
  caption.textContent=label
  const info=document.createElement('span')
  info.textContent=item.info[+zh]
  reelCredit.replaceChildren(caption,info)
  stage.href=reelCredit.href=item.to
  stage.setAttribute('aria-label',(zh?'查看详情：':'View details: ')+label)
  stage.title=stage.getAttribute('aria-label')
  const buttons=[
    [pickerToggle,picker.hidden?['Choose a slide','选择轮播内容']:['Close previews','关闭预览']],
    [$('.prev',reel),['Previous slide','上一项']],
    [$('.next',reel),['Next slide','下一项']]
  ]
  for(const [el,labels] of buttons){
    el.title=labels[+zh]
    el.setAttribute('aria-label',el.title)
  }
  pickerToggle.setAttribute('aria-expanded',String(!picker.hidden))
  for(const [i,el] of [...picker.children].entries()){
    el.setAttribute('aria-pressed',String(i===reelIndex))
    el.setAttribute('aria-label',reelItems[i].name[+zh])
    el.title=reelItems[i].name[+zh]
  }
}
function canRotate(){
  return autoPlay && inView && !document.body.classList.contains("entering") && picker.hidden && !document.hidden && !$('#portfolio').hidden && !document.querySelector('dialog[open]')
}
function syncReel(){
  clearTimeout(reelTimer)
  if(!canRotate()){
    reelPlayer.pause()
    return
  }
  reelTimer=setTimeout(()=>selectSlide(reelIndex+1,true),ROTATION_MS)
  if(reelPlayer.hidden)return
  reelPlayer.muted=true
  const id=reelIndex
  reelPlayer.play().catch(error=>{
    if(reelIndex!==id || !canRotate() || error.name==='AbortError')return
    if(error.name==='NotAllowedError'){
      reelPlayer.poster=reelPoster(reelItems[reelIndex])
    }
  })
}
async function selectSlide(next,animate=false){
  clearTimeout(reelTimer)
  const request=++reelRequest
  const direction=next-reelIndex
  const index=(next+reelItems.length)%reelItems.length
  const item=reelItems[index]
  const image=reelPhotos[index]
  if(animate||!image.complete){
    try{await image.decode()}catch{
      if(!image.naturalWidth){if(request===reelRequest)syncReel();return}
    }
  }
  if(request!==reelRequest)return
  finishSlide(stage)
  const old=poster
  if(image!==old)stage.append(image)
  poster=image
  poster.hidden=false
  slideOver(stage,image,old,animate?direction:0)
  reelPlayer.pause()
  reelIndex=index
  reelPlayer.classList.remove('frame-ready')
  reelPlayer.hidden=!item.clip
  if(item.clip){
    reelPlayer.poster=image.src
    reelPlayer.src=reelSource(item.clip)
    const showFrame=()=>{
      if(request===reelRequest)reelPlayer.classList.add('frame-ready')
    }
    if(reelPlayer.requestVideoFrameCallback)reelPlayer.requestVideoFrameCallback(showFrame)
    else reelPlayer.onplaying=showFrame
    reelPlayer.load()
  }
  refreshReelLabels()
  syncReel()
}
function openPicker(open){
  if(open && !picker.children.length){
    reelItems.forEach((item,i)=>{
      const b=document.createElement('button')
      const img=new Image()
      img.alt=''
      b.classList.toggle('is-clip',!!item.clip)
      img.src=reelPoster(item)
      b.append(img)
      b.onclick=()=>{
        picker.hidden=true
        selectSlide(i)
        pickerToggle.focus({preventScroll:true})
      }
      picker.append(b)
    })
  }
  picker.hidden=!open
  refreshReelLabels()
  syncReel()
}
pickerToggle.onclick=()=>openPicker(picker.hidden)
function step(direction){
  picker.hidden=true
  selectSlide(reelIndex+direction,true)
}
enableWheel($('.reel-frame',reel),()=>document.body.classList.contains('entering')?null:{index:reelIndex,count:reelItems.length},step)
$('.prev',reel).onclick=()=>step(-1)
$('.next',reel).onclick=()=>step(1)
reelPlayer.onended=()=>{if(canRotate())step(1)}
reel.addEventListener('keydown',e=>{
  if(e.key==='Escape' && !picker.hidden){openPicker(false);pickerToggle.focus()}
  if(['ArrowLeft','ArrowRight'].includes(e.key)){
    e.preventDefault()
    step(e.key==='ArrowRight'?1:-1)
  }
})
let downX,downY
stage.addEventListener('touchstart',e=>{
  downX=e.touches[0].clientX
  downY=e.touches[0].clientY
},{passive:true})
stage.addEventListener('touchend',e=>{
  const dx=e.changedTouches[0].clientX-downX
  if(Math.abs(dx)>50 && Math.abs(dx)>1.6*Math.abs(e.changedTouches[0].clientY-downY)){
    e.preventDefault()
    step(dx<0?1:-1)
  }
},{passive:false})
document.addEventListener('visibilitychange',syncReel)
reduced.addEventListener('change',()=>{
  autoPlay=true
  refreshReelLabels()
  syncReel()
})
new IntersectionObserver(entries=>{
  inView=entries[entries.length-1].intersectionRatio>=.25
  syncReel()
},{threshold:[0,.25]}).observe(stage)
const reelObserver=new MutationObserver(syncReel)
reelObserver.observe($('#portfolio'),{attributes:true,attributeFilter:['hidden']})
document.querySelectorAll('dialog').forEach(el=>reelObserver.observe(el,{attributes:true,attributeFilter:['open']}))
const front=$('#front')
const frontLink=$('.front-enter',front)
const frontSlides=[...front.querySelectorAll('.front-slide')]
const frontPhotos=frontSlides.map(slide=>$('img',slide))
let frontIndex=0,frontTimer,frontVisible=false,frontAuto=true

// A cover, its attribution and its destination are always one record.
const reelItems=frontSlides.map(slide=>{
  const img=$('img',slide)
  img.src=asset(img.dataset.key)
  const [title,...credits]=$('.front-project',slide).children
  return {
    fromCover:true, image:img.dataset.key, to:img.dataset.target,
    focus:img.style.getPropertyValue('--focus'),
    name:[title.textContent,title.dataset.z],
    info:[credits.map(c=>c.textContent).join(' · '),credits.map(c=>c.dataset.z).join(' · ')]
  }
})
const reelPhotos=reelItems.map((item,index)=>{
  const image=index===0 ? poster : new Image()
  image.alt=''
  image.draggable=false
  image.dataset.key=item.image||item.clip
  image.classList.toggle('arrival',!!item.fromCover)
  image.style.setProperty('--focus',item.focus || '50%')
  image.src=reelPoster(item)
  return image
})
function inheritCover(){
  picker.hidden=true
  selectSlide(frontIndex)
}
function matchProjectView(){
  const item=reelItems[reelIndex]
  if(!item.fromCover)return
  const fig=$(item.to+' figure[data-photos]')
  if(fig && photos(fig).includes(item.image))selectPhoto(fig,item.image)
}
stage.addEventListener('click',matchProjectView)
reelCredit.addEventListener('click',matchProjectView)
inheritCover()
function updateFrontControls(){
  showPosition($('.front-controls',front),frontIndex,frontSlides.length)
  const controls=[
    [$('.front-prev',front),['Previous image','上一张']],
    [$('.front-next',front),['Next image','下一张']]
  ]
  for(const [button,labels] of controls){
    button.title=labels[+zh]
    button.setAttribute('aria-label',button.title)
  }
  frontLink.setAttribute('aria-label',(zh?'进入何宇皓的主页。':'Enter HE Yuhao’s portfolio. ')+reelItems[frontIndex].name[+zh])
  $('.front-images',front).setAttribute('aria-live',frontAuto?'off':'polite')
}
function scheduleFront(){
  clearTimeout(frontTimer)
  if(frontVisible && frontAuto && !document.body.classList.contains("entering") && !document.hidden && !front.hidden){
    frontTimer=setTimeout(()=>changeFront(1),ROTATION_MS)
  }
}
let frontRequest=0
async function changeFront(delta){
  clearTimeout(frontTimer)
  const request=++frontRequest
  const next=(frontIndex+delta+frontSlides.length)%frontSlides.length
  const image=frontPhotos[next]
  try{await image.decode()}catch{
    if(!image.naturalWidth){scheduleFront();return}
  }
  if(request!==frontRequest||document.body.classList.contains('entering')||front.hidden)return
  finishSlide(front)
  const old=frontPhotos[frontIndex]
  frontIndex=next
  frontSlides.forEach((slide,index)=>{
    const active=index===frontIndex
    slide.classList.toggle('is-active',active)
    slide.setAttribute('aria-hidden',String(!active))
  })
  slideOver(front,image,old,delta)
  inheritCover()
  updateFrontControls()
  scheduleFront()
}
enableWheel(front,()=>scrollY>1||document.body.classList.contains('entering')?null:{index:frontIndex,count:frontSlides.length},changeFront,()=>glideToHome(true))
$('.front-prev',front).onclick=()=>changeFront(-1)
$('.front-next',front).onclick=()=>changeFront(1)
new IntersectionObserver(entries=>{
  frontVisible=entries[entries.length-1].intersectionRatio>.5
  if(frontVisible && !front.hidden && scrollY<2 && reelIndex!==frontIndex)inheritCover()
  scheduleFront()
},{threshold:[0,.5,.51]}).observe(front)
document.addEventListener('visibilitychange',scheduleFront)
reduced.addEventListener('change',()=>{
  frontAuto=true
  updateFrontControls()
  scheduleFront()
})
// The cover image retreats into the space occupied by the research reel.
// Measure in layout coordinates so the transforms never feed back into the measurement.
const home=$('#home')
const masthead=$('body > header')
const portfolio=$('#portfolio')
const profile=$('#about')
const reelMeta=$('.reel-meta')
const sectionLinks=[...masthead.querySelectorAll('nav a')].map(link=>({link,section:$(link.hash)}))
let sectionFrame=0
function updateCurrentSection(){
  sectionFrame=0
  if(document.body.classList.contains('entering'))return
  const boundary=masthead.offsetHeight+Math.min(100,window.innerHeight*.14)
  let selected=$('.brand',masthead)
  if(portfolio.hidden)selected=$('nav a[href="#papers"]',masthead)
  else if(scrollY+innerHeight>=document.documentElement.scrollHeight-2)selected=sectionLinks.at(-1).link
  else for(const {link,section} of sectionLinks){
    if(section.getBoundingClientRect().top>boundary)break
    selected=link
  }
  const previous=$('a[aria-current]',masthead)
  if(previous!==selected){
    previous?.removeAttribute('aria-current')
    selected.setAttribute('aria-current','location')
  }
}
function scheduleSectionUpdate(){
  if(!sectionFrame)sectionFrame=requestAnimationFrame(updateCurrentSection)
}
function adjustMasthead(){
  document.documentElement.style.setProperty('--header-size',masthead.offsetHeight+'px')
  scheduleSectionUpdate()
}
adjustMasthead()
const sectionObserver=new ResizeObserver(adjustMasthead)
for(const el of [masthead,portfolio,...sectionLinks.map(i=>i.section)])sectionObserver.observe(el)
window.addEventListener('scroll',scheduleSectionUpdate,{passive:true})
window.addEventListener('hashchange',scheduleSectionUpdate)
window.addEventListener('pageshow',scheduleSectionUpdate)
window.addEventListener('resize',scheduleSectionUpdate)

let geometry, animationFrame=0, scrollFrame=0, settleTimer=0, userScroll=false
let touching=false,entryStart=0,wheelDirection=0
let docking=null

function measureEntry(){
  const bounds={height:front.offsetHeight,width:front.clientWidth,
    w:stage.offsetWidth,h:stage.offsetHeight,x:0,y:0}
  for(let node=stage;node;node=node.offsetParent){
    bounds.x+=node.offsetLeft
    bounds.y+=node.offsetTop
  }
  bounds.y-=bounds.height
  geometry=bounds
}
function smoothStep(from,to,value){
  const t=Math.min(1,Math.max(0,(value-from)/(to-from)))
  return t*t*(3-2*t)
}
function finishEntry(){
  if(!document.body.classList.contains('entering'))return
  document.body.classList.remove('entering')
  scheduleSectionUpdate()
  scheduleFront()
  syncReel()
}
function paintEntry(){
  scrollFrame=0
  if(docking)return
  if(!geometry)measureEntry()
  const {height,width,w,h,x,y}=geometry
  const offset=window.scrollY
  if(reduced.matches||front.hidden||offset<=0||offset>=height-.5||height===0){
    finishEntry()
    return
  }
  if(!document.body.classList.contains('entering')){
    frontRequest++
    finishSlide(front)
    finishSlide(stage)
    document.body.classList.add('entering')
    clearTimeout(frontTimer)
    if(offset<height*.65 && reelIndex!==frontIndex)inheritCover()
    reelPlayer.pause()
    clearTimeout(reelTimer)
  }
  const t=offset/height
  // The glide already eases time. Keep the image locked to scroll progress.
  const p=t
  const bio=smoothStep(width>840 ? .41 : .30,.89,t)
  const fade=smoothStep(.87,1,t)
  const endScale=Math.max(w/width,h/height)
  const scale=1+(endScale-1)*p
  const tx=(x+(w-width)/2)*p
  const ty=(y+(h-height)/2)*p
  const crop=[y,width-x-w,height-y-h,x].map(val=>Math.max(0,val*p)+'px').join(' ')
  front.style.setProperty('--offset',offset+'px')
  front.style.setProperty('--window',crop)
  front.style.setProperty('--zoom','translate3d('+tx+'px,'+ty+'px,0) scale('+scale+')')
  front.style.setProperty('--picture',1-fade)
  front.style.setProperty('--lettering',1-smoothStep(0,.24,t))
  front.style.setProperty('--letter-rise',-18*smoothStep(0,.28,t)+'px')
  const sheet=(offset-height)+'px'
  masthead.style.setProperty('--sheet-offset',sheet)
  profile.style.setProperty('--sheet-offset',sheet)
  masthead.style.setProperty('--nav-arrival',smoothStep(.44,.95,t))
  profile.style.setProperty('--bio-arrival',bio)
  profile.style.setProperty('--bio-rise',(1-bio)*32+'px')
  reelMeta.style.setProperty('--bio-arrival',bio)
}
function queueEntry(){
  if(!scrollFrame)scrollFrame=requestAnimationFrame(paintEntry)
}
function cancelEntryMotion(){
  clearTimeout(settleTimer)
  cancelAnimationFrame(animationFrame)
  animationFrame=0
  if(docking)endDocking()
  window.removeEventListener('wheel',keepGliding)
}
let glideDirection=0
function keepGliding(event){
  if(!event.ctrlKey && !event.metaKey && !event.altKey && event.cancelable &&
     Math.abs(event.deltaY)>Math.abs(event.deltaX) && Math.sign(event.deltaY)===glideDirection){
    event.preventDefault()
  }
}
function endDocking(){
  if(!docking)return
  for(const motion of docking)motion.cancel()
  docking=null
  window.removeEventListener('wheel',keepGliding)
  document.body.classList.remove('docking')
  finishEntry()
}
// Animate the uncropped photograph with its own clipping window. Both endpoints
// use the same object-fit and object-position as the actual images.
function dockCover(image){
  const {width,height}=geometry
  const target=stage.getBoundingClientRect()
  const x=target.left,y=target.top+scrollY-height
  const w=target.width,h=target.height
  const [fx,fy]=getComputedStyle(image).objectPosition.split(' ').map(v=>parseFloat(v)/100)
  const ratio=image.naturalWidth/image.naturalHeight
  const fullW=Math.max(width,height*ratio), fullH=fullW/ratio
  const smallW=Math.max(w,h*ratio), smallH=smallW/ratio
  const pose=(dx,dy,k)=>'translate3d('+dx+'px,'+dy+'px,0) scale('+k+')'
  const from=pose((width-fullW)*fx,(height-fullH)*fy,1)
  const to=pose(x+(w-smallW)*fx,y+(h-smallH)*fy,smallW/fullW)
  const clip='inset('+[y,width-x-w,height-y-h,x].map(n=>n+'px').join(' ')+')'
  frontRequest++
  clearTimeout(frontTimer)
  clearTimeout(reelTimer)
  finishSlide(front)
  finishSlide(stage)
  reelPlayer.pause()
  docking=[]
  const animate=(el,frames,options)=>{
    const motion=el.animate(frames,{fill:'both',...options})
    docking.push(motion)
    return motion
  }
  front.style.setProperty('--flight-width',fullW+'px')
  front.style.setProperty('--flight-height',fullH+'px')
  document.body.classList.add('entering','docking')
  window.scrollTo({top:height,behavior:'instant'})
  const timing={duration:760,easing:'cubic-bezier(.32,.04,.15,1)'}
  const flight=animate(image,[{transform:from},{transform:to}],timing)
  animate($('.front-images',front),[{clipPath:'inset(0px)'},{clipPath:clip}],timing)
  for(const node of [masthead,$('.profile',profile),$('.research-intro',profile),reelMeta]){
    animate(node,[{opacity:0},{opacity:1}],{delay:180,duration:460,easing:'ease-out'})
  }
  glideDirection=1
  window.addEventListener('wheel',keepGliding,{passive:false})
  flight.onfinish=()=>{if(docking?.[0]===flight)endDocking()}
}
function glideToHome(forward){
  cancelEntryMotion()
  if(forward && (reelIndex!==frontIndex || !picker.hidden))inheritCover()
  userScroll=false
  measureEntry()
  const start=scrollY
  const destination=forward?geometry.height:0
  const delta=destination-start
  if(reduced.matches||Math.abs(delta)<2){
    window.scrollTo({top:destination,behavior:'instant'})
    paintEntry()
    return
  }
  if(forward && start<=.5 && frontPhotos[frontIndex].naturalWidth && poster.naturalWidth){
    dockCover(frontPhotos[frontIndex])
    return
  }
  const duration=820*Math.sqrt(Math.min(1,Math.abs(delta)/geometry.height))
  glideDirection=Math.sign(delta)
  window.addEventListener('wheel',keepGliding,{passive:false,capture:false})
  let startTime
  function frame(now){
    startTime??=now
    const elapsed=Math.min(1,(now-startTime)/duration)
    const y=start+delta*(.5-.5*Math.cos(Math.PI*elapsed))
    window.scrollTo({top:y,behavior:'instant'})
    paintEntry()
    animationFrame=elapsed<1?requestAnimationFrame(frame):0
    if(!animationFrame)window.removeEventListener('wheel',keepGliding)
  }
  animationFrame=requestAnimationFrame(frame)
}
function enterHome(){
  clearTimeout(frontTimer)
  if(location.hash!=='#home')history.pushState(null,'','#home')
  home.focus({preventScroll:true})
  glideToHome(true)
}
$('.brand').addEventListener('click',event=>{
  if(front.hidden||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return
  if(scrollY>front.offsetHeight+2)return
  event.preventDefault()
  if(location.hash!=='#top')history.pushState(null,'','#top')
  frontLink.focus({preventScroll:true})
  glideToHome(false)
})
function settleEntry(){
  clearTimeout(settleTimer)
  if(!userScroll||touching||reduced.matches||animationFrame||front.hidden)return
  settleTimer=setTimeout(()=>{
    const progress=scrollY/front.offsetHeight
    userScroll=false
    if(progress>0 && progress<1){
      const origin=entryStart/front.offsetHeight
      const threshold=wheelDirection>0 ? .06 : wheelDirection<0 ? .94 : origin>.95 ? .92 : origin<.05 ? .065 : .5
      glideToHome(progress>threshold)
    }
  },80)
}
function userInput(){
  cancelEntryMotion()
  if(!userScroll)entryStart=scrollY
  userScroll=true
}
window.addEventListener('wheel',event=>{
  if(event.defaultPrevented || !event.deltaY || event.ctrlKey || event.metaKey || event.altKey || front.hidden)return
  if((animationFrame||docking) && Math.sign(event.deltaY)===glideDirection)return
  userInput()
  wheelDirection=Math.sign(event.deltaY)
  settleEntry()
},{passive:true})
window.addEventListener('touchstart',()=>{touching=true;wheelDirection=0;userInput()},{passive:true})
for(const type of ['touchend','touchcancel']){
  window.addEventListener(type,()=>{touching=false;settleEntry()},{passive:true})
}
window.addEventListener('scroll',()=>{
  if(animationFrame||docking)return
  if(scrollY>(geometry?.height||innerHeight)+2 && !document.body.classList.contains('entering')){userScroll=false;return}
  queueEntry()
  settleEntry()
},{passive:true})
window.addEventListener('keydown',e=>{
  if(['ArrowUp','PageUp','Home','End','Escape','Tab'].includes(e.key)){
    cancelEntryMotion()
    userScroll=false
  }
})
window.addEventListener('hashchange',()=>{cancelEntryMotion();userScroll=false;geometry=null;queueEntry()})
window.addEventListener('popstate',()=>{cancelEntryMotion();userScroll=false;geometry=null;queueEntry()})
function remeasureEntry(){geometry=null;queueEntry()}
window.addEventListener('resize',()=>{if(docking)endDocking()})
const layoutObserver=new ResizeObserver(remeasureEntry)
for(const el of [front,masthead,profile,stage])layoutObserver.observe(el)
reduced.addEventListener('change',()=>{
  if(docking)endDocking()
  if(reduced.matches && animationFrame)glideToHome(true)
  queueEntry()
})
window.addEventListener('pageshow',remeasureEntry)

frontLink.addEventListener('click',event=>{
  if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return
  event.preventDefault()
  enterHome()
})
document.addEventListener('keydown',event=>{
  if(front.hidden || !frontVisible || event.ctrlKey || event.metaKey || event.altKey)return
  if(!front.contains(event.target) && event.target!==document.body)return
  if(event.key==='ArrowLeft'||event.key==='ArrowRight'){
    event.preventDefault()
    changeFront(event.key==='ArrowLeft'?-1:1)
  }else if(['ArrowDown','PageDown'].includes(event.key) || (!event.target.closest('button') && ['Enter',' '].includes(event.key))){
    event.preventDefault()
    enterHome()
  }
})
let frontTouch
frontLink.addEventListener('touchstart',e=>{frontTouch=e.touches.length===1?e.touches[0]:null},{passive:true})
frontLink.addEventListener('touchend',e=>{
  if(!frontTouch)return
  const dx=e.changedTouches[0].clientX-frontTouch.clientX
  const dy=e.changedTouches[0].clientY-frontTouch.clientY
  frontTouch=null
  if(Math.abs(dx)>42 && Math.abs(dx)>1.4*Math.abs(dy)){
    e.preventDefault()
    changeFront(dx<0?1:-1)
  }
},{passive:false})

function setThemeLabel(){
  const dark=document.documentElement.dataset.theme==='dark'
  const label=zh ? (dark?'切换到白色背景':'切换到黑色背景') : (dark?'Switch to light mode':'Switch to dark mode')
  $('#theme').title=label
  $('#theme').setAttribute('aria-label',label)
}
$('#theme').onclick=()=>{
  const root=document.documentElement
  root.dataset.theme=root.dataset.theme==='dark'?'light':'dark'
  try { localStorage.setItem('uni-theme',root.dataset.theme) } catch {}
  setThemeLabel()
}
function render(){
  updateVenueTags()
  setThemeLabel()
  document.documentElement.lang=zh?'zh-Hans':'en'
  document.querySelectorAll('[data-z]').forEach(el=>{
    el.dataset.en??=el.textContent
    el.textContent=zh?el.dataset.z:el.dataset.en
  })
  document.querySelectorAll('.cv-entry').forEach(row=>{
    const place=$('.cv-place',row)
    if(place) $('.cv-date',row).dataset.location='　'+place.textContent
  })
  document.querySelectorAll('.pub-preview').forEach(btn=>btn.updateLabel())
  $('#lang').textContent=zh?'EN':'中文'
  $('.studio-profile').href=zh
    ? 'https://www.archdaily.com/zh/office/dong-nan-da-xue-jian-zhu-xue-yuan-mu-tu-gong-zuo-shi'
    : 'https://www.archdaily.com/office/seu-arc-muto-atelier'
  for(const {link} of sectionLinks)link.dataset.label=link.textContent
  scheduleSectionUpdate()
  figures.forEach(draw)
  refreshReelLabels()
  updateFrontControls()
}
function filter(btn){
  const scope=btn.closest('section')
  if(scope.id==='projects'){
    // Keep the railway study in one column in both the complete and studio views.
    $('#babao').classList.toggle('feature',btn.dataset.f!=='studio')
    $('#zhile').classList.toggle('feature',btn.dataset.f==='practice')
    for(const heading of scope.querySelectorAll('.work-category'))heading.hidden=heading.id!=='heading-'+btn.dataset.f
  }
  scope.querySelectorAll('[data-f]').forEach(b=>b.setAttribute('aria-pressed',String(btn===b)))
  scope.querySelectorAll('[data-kind]').forEach(el=>el.hidden=btn.dataset.f!=='all' && btn.dataset.f!==el.dataset.kind)
}
document.querySelectorAll('[data-f]').forEach(btn=>btn.onclick=()=>filter(btn))
function expandSection(toggle,open){
  const panel=document.getElementById(toggle.getAttribute('aria-controls'))
  if(panel.hidden===!open)return
  panel.hidden=!open
  toggle.setAttribute('aria-expanded',String(open))
  scheduleSectionUpdate()
}
for(const toggle of document.querySelectorAll('.section-toggle')){
  toggle.addEventListener('click',()=>expandSection(toggle,toggle.getAttribute('aria-expanded')!=='true'))
}
function reveal(hash){
  const target=document.getElementById(hash.slice(1))
  const root=target?.closest('#portfolio > section')
  const toggle=root?.querySelector('.section-toggle')
  if(toggle)expandSection(toggle,true)
  if(target?.closest('[data-kind][hidden]'))filter($('[data-f=all]',target.closest('section')))
}
// Use the headings and filters already on the page as the bilingual menu labels.
let openSubnav,closeSubnavTimer
function dismissSubnav(){
  clearTimeout(closeSubnavTimer)
  if(!openSubnav)return
  openSubnav.menu.hidden=true
  openSubnav.link.setAttribute('aria-expanded','false')
  openSubnav=null
}
for(const {link,section} of sectionLinks){
  const entries=section.querySelectorAll('.cv-group:not(#copyright)>h3,.records>h3,.filters [data-f]')
  if(!entries.length)continue
  const group=document.createElement('div')
  group.className='nav-group'
  const menu=document.createElement('div')
  menu.className='subnav'
  menu.id=section.id+'-subnav'
  menu.hidden=true
  link.before(group)
  group.append(link,menu)
  link.setAttribute('aria-controls',menu.id)
  link.setAttribute('aria-expanded','false')
  entries.forEach((entry,i)=>{
    const isFilter=entry.hasAttribute('data-f')
    const label=isFilter?$('span',entry):entry
    const target=isFilter?section:entry.closest('.cv-group')||entry
    if(!target.id)target.id=['team','scholarships','academic-distinctions'][i]
    const sub=document.createElement('a')
    sub.className='sub-link'
    sub.href='#'+target.id
    sub.dataset.z=label.dataset.z
    sub.textContent=label.textContent
    if(isFilter)sub.addEventListener('click',event=>{
      if(!event.ctrlKey&&!event.metaKey&&!event.shiftKey&&!event.altKey)filter(entry)
    })
    menu.append(sub)
  })
  function show(){
    clearTimeout(closeSubnavTimer)
    if(openSubnav?.menu===menu)return
    dismissSubnav()
    menu.hidden=false
    link.setAttribute('aria-expanded','true')
    openSubnav={menu,link}
  }
  group.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')show()})
  group.addEventListener('pointerleave',()=>{
    if(openSubnav?.menu===menu&&!group.contains(document.activeElement))
      closeSubnavTimer=setTimeout(dismissSubnav,180)
  })
  group.addEventListener('focusout',e=>{
    if(openSubnav?.menu===menu&&!group.contains(e.relatedTarget))dismissSubnav()
  })
  group.addEventListener('click',dismissSubnav)
  link.addEventListener('focus',()=>{if(link.matches(':focus-visible'))show()})
  group.addEventListener('keydown',e=>{
    if(!['ArrowDown','ArrowUp'].includes(e.key))return
    e.preventDefault()
    show()
    const down=e.key==='ArrowDown'
    const sibling=e.target===link?null:down?e.target.nextElementSibling:e.target.previousElementSibling
    const next=sibling||(down?menu.firstElementChild:menu.lastElementChild)
    next.focus()
  })
}
document.addEventListener('keydown',e=>{
  if(e.key!=='Escape'||!openSubnav)return
  if(openSubnav.menu.contains(document.activeElement))openSubnav.link.focus({preventScroll:true})
  dismissSubnav()
})
document.addEventListener('pointerdown',e=>{
  if(!e.target.closest('.nav-group'))dismissSubnav()
})
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',()=>reveal(a.hash)))
window.addEventListener('hashchange',()=>reveal(location.hash))
const publicationTypes={
  journal:['Journal','期刊论文'],
  conf:['Conference','会议论文'],
  ea:['Extended abstract','扩展摘要'],
  thesis:['Thesis','学位论文']
}
// Conference ratings refer to venues. Programme-specific lists are separate from general rankings.
const seuGraduate='https://arch.seu.edu.cn/_upload/article/files/7b/a8/3e7c2b9e45b4a13847e1d7071e2a/509b8ca0-2782-4279-8904-73b74f4c91d5.pdf#page='
const seuUndergrad='https://arch.seu.edu.cn/_upload/article/files/5a/a1/5e5b6ee3447283cf819e4cff3b3b/ddb16199-a59c-4090-b120-bb0410be1739.pdf#page='
const tongji='https://caup.tongji.edu.cn/_upload/article/files/69/f3/efc9e3a048ab9930aea5bc65096e/01bb50e8-a495-429e-938d-5497281a8ac0.pdf#page='
const tsinghua='https://www.sist.tsinghua.edu.cn/4-2023.pdf#page='
const tsinghuaJournals='https://www.arch.tsinghua.edu.cn/info/jxdt/1354'
const asc='https://chinaasc.org.cn/news/129387.html'
const typeRows={
  facial:[
    ['JCR Q1','JCR Q1',[
      ['IEEE Title List · September 2026','IEEE 期刊目录 · 2026 年 9 月','First quartile by Journal Impact Factor.','按期刊影响因子划分，位于第一四分位。','https://open.ieee.org/wp-content/uploads/IEEE-Title-List-September-2026-CAPES.pdf#page=2']
    ]]
  ],
  civic:[
    ['JCR Q1','JCR Q1',[
      ['Journal Citation Reports · 2026','期刊引证报告 · 2026 版','First quartile in Construction & Building Technology, based on the 2025 Journal Impact Factor.','按 2025 年期刊影响因子，建筑与建造技术学科位于第一四分位。','https://www.iit.comillas.edu/publicacion/info_revista/en/721/Sustainable_Cities_and_Society']
    ]]
  ],
  shanghai:[
    ['JCR Q2','JCR Q2',[
      ['Journal Citation Reports · 2026','期刊引证报告 · 2026 版','Second quartile in Physical Geography, based on the 2025 Journal Impact Factor.','按 2025 年期刊影响因子，自然地理学科位于第二四分位。','https://www.isprs.org/news/newsletter/2026-02/55-ISPRS-IJGI-Quarterly_newsletter2.html']
    ]]
  ],
  canyons:[
    ['ASC T1','建筑学会 T1',[
      ['Architectural Society of China · 2024','中国建筑学会 · 2024 版','Tier 1 in the society’s three-tier list of building science journals.','《建筑科学领域高质量科技期刊分级目录》分为 T1、T2、T3 三级。《中国园林》列入最高一级 T1。',asc]
    ]],
    ['PKU Core','北大核心',[
      ['Peking University Library · 2023','北京大学图书馆 · 2023 年版','Listed in A Guide to the Core Journals of China under Architecture.','《中文核心期刊要目总览》建筑类第 10 项。','https://lib.ahmu.edu.cn/upload_files/file/20241127/_20241127_2023bdhx.pdf#page=52']
    ]]
  ],
  'smart-home':[
    ['ASC T3','建筑学会 T3',[
      ['Architectural Society of China · 2024','中国建筑学会 · 2024 版','Tier 3 in the society’s list of building science journals, recognising journal quality within the discipline.','《建筑科学领域高质量科技期刊分级目录》将《建筑技艺》列为 T3，指学术界认可的国内外优质期刊。',asc]
    ]]
  ],
  caadria:[
    ['ICORE C','ICORE C',[
      ['ICORE Conference Portal · 2026','ICORE 国际会议目录 · 2026 版','CAADRIA is ranked C in Applied Computing (4601).','CAADRIA 在应用计算领域（4601）列为 C 级会议。','https://portal.core.edu.au/conf-ranks/193/']
    ]]
  ],
  ecaade:[
    ['Indexing','论文集收录',[
      ['eCAADe proceedings','eCAADe 会议论文集','Indexed in Scopus and Web of Science','收录于 Scopus 和 Web of Science','https://ecaade.org/publications/']
    ]]
  ]
}
const thuKey=['Tsinghua · Architecture','清华大学建筑学院','Key journal in the school’s architecture list, revised in 2017.','建筑学一级学科重要期刊，见学院公开的 2017 年修订版目录。',tsinghuaJournals]
const thuSIGS='Tsinghua SIGS'
const sigsName='清华大学深圳国际研究生院'
const seu=['Southeast University · Architecture','东南大学建筑学院']
const tj=['Tongji · Architecture and Urban Planning','同济大学建筑与城市规划学院']
const schoolRows={
  caadria:[
    [thuSIGS,sigsName,'Top tier in the Future Human Habitats programme, 2023.','未来人居设计项目列为顶尖级国际会议，2023 版第 405 页。',tsinghua+408],
    [...seu,'Key international conference in the graduate scholarship list.','研究生奖学金评审目录列为重要国际会议，附件 1 第 10 项。',seuGraduate+7],
    [...seu,'Top tier in the 2025 undergraduate scholarship rules.','本科生奖助学金评定规则（2025 试行）列为顶级国际会议，第 12 项。',seuUndergrad+14],
    [...tj,'Recommended international conference, 2023 list, table 2-2, entry 14.','推荐国际学术会议，2023 版表 2-2 第 14 项。',tongji+8]
  ],
  ecaade:[
    [...seu,'Key international conference in the 2025 undergraduate scholarship rules.','本科生奖助学金评定规则（2025 试行）列为重要国际会议，第 58 项。',seuUndergrad+18],
    [...tj,'Recommended international conference, 2023 list, table 2-2, entry 30.','推荐国际学术会议，2023 版表 2-2 第 30 项。',tongji+9]
  ],
  iasdr:[
    [thuSIGS,sigsName,'Tier A in Interactive Media Design and Technology, 2023.','互动媒体设计与技术项目列为 A 类会议，2023 版第 353 页。',tsinghua+356],
    [thuSIGS,sigsName,'Top tier in the Internet Plus Innovation Design programme, 2023.','互联网+创新设计项目列为顶尖级国际会议，2023 版第 359 页。',tsinghua+362]
  ],
  canyons:[
    [...seu,'Highest-tier journal in the graduate scholarship list.','研究生奖学金评审目录列为学科最高级别期刊。',seuGraduate+6],
    [...tj,'Core journal, 2023 list, table 1-1, entry 22.','核心学术期刊，2023 版表 1-1 第 22 项。',tongji+2],
    thuKey
  ],
  'smart-home':[
    [...seu,'Key journal in the graduate scholarship list.','研究生奖学金评审目录列为学科重要期刊。',seuGraduate+6],
    [...tj,'Recommended journal, 2023 list, table 2-1, entry 4.','推荐学术期刊，2023 版表 2-1 第 4 项。',tongji+4],
    thuKey
  ],
  huazhong:[
    [...tj,'Recommended journal, 2023 list, table 2-1, entry 13.','推荐学术期刊，2023 版表 2-1 第 13 项。',tongji+4],
    thuKey
  ]
}
const venueKeys={crowd:'ecaade',walkthrough:'ecaade',diva:'ecaade',shared:'caadria',plastic:'caadria',spectacle:'huazhong',tectonics:'huazhong'}
let activeNote,hideTimer
function closeNote(){
  clearTimeout(hideTimer)
  if(!activeNote)return
  activeNote.button.setAttribute('aria-expanded','false')
  activeNote.panel.hidden=true
  activeNote=null
}
function showNote(button,panel){
  clearTimeout(hideTimer)
  if(activeNote?.button===button)return
  closeNote()
  activeNote={button,panel}
  button.setAttribute('aria-expanded','true')
  panel.hidden=false
  panel.style.maxHeight=''
  const rect=button.getBoundingClientRect()
  // Keep adjacent school and university names accessible while a note is open.
  if(panel.classList.contains('education-ranks')){
    const edge=masthead.offsetHeight+8
    const right=rect.right+9, left=rect.left-panel.offsetWidth-9
    const beside=button.closest('.identity') ? left : right
    if(beside>=12 && beside+panel.offsetWidth<=innerWidth-12 && innerHeight-edge>panel.offsetHeight+12){
      panel.style.top=Math.max(edge,Math.min(rect.top-14,innerHeight-panel.offsetHeight-12))+'px'
      panel.style.left=beside+'px'
      return
    }
    if(button.closest('.identity') && rect.top-panel.offsetHeight>edge+7){
      panel.style.top=(rect.top-panel.offsetHeight-7)+'px'
      panel.style.left=Math.max(12,Math.min(innerWidth-panel.offsetWidth-12,rect.left))+'px'
      return
    }
  }
  const below=innerHeight-rect.bottom
  const above=rect.top
  const goUp=panel.offsetHeight+20>below && above>below
  panel.style.maxHeight=Math.max(85,(goUp?above:below)-22)+'px'
  panel.style.top=(goUp ? rect.top-panel.offsetHeight-7 : rect.bottom+7)+'px'
  panel.style.left=Math.max(12,Math.min(innerWidth-panel.offsetWidth-12,rect.left))+'px'
}
function makeNote(id,record,school){
  const wrap=document.createElement('span')
  wrap.className='note-wrap'
  const button=document.createElement('button')
  button.type='button'
  button.className=school?'venue-note school-note':'venue-note'
  button.textContent=record[+zh]
  button.setAttribute('aria-controls',id)
  button.setAttribute('aria-expanded','false')
  const panel=document.createElement('span')
  panel.id=id
  panel.hidden=true
  panel.className='rank-panel'
  panel.setAttribute('role','group')
  panel.setAttribute('aria-label',button.textContent)
  for(const row of record[2]){
    const link=document.createElement('a')
    link.href=row[4]
    link.target='_blank'
    link.rel='noopener noreferrer'
    const label=document.createElement('strong')
    label.textContent=row[+zh]
    const description=document.createElement('span')
    description.textContent=row[2+(+zh)]
    link.append(label,description)
    panel.append(link)
  }
  bindNote(wrap,button,panel)
  return wrap
}
function bindNote(wrap,button,panel){
  wrap.append(button,panel)
  wrap.onpointerenter=e=>{
    if(e.pointerType==='mouse')showNote(button,panel)
  }
  wrap.onpointerleave=()=>{
    if(activeNote?.button===button&&!wrap.contains(document.activeElement))hideTimer=setTimeout(closeNote,180)
  }
  wrap.onfocusout=e=>{if(activeNote?.button===button&&!wrap.contains(e.relatedTarget))closeNote()}
  button.onfocus=()=>{if(button.matches(':focus-visible'))showNote(button,panel)}
  button.onclick=e=>{
    if(activeNote?.button===button && activeNote.pinned){closeNote();return}
    showNote(button,panel)
    activeNote.pinned=true
  }
}
const termNotes={
  CAADRIA:{
    title:'International Conference on Computer-Aided Architectural Design Research in Asia',
    zhTitle:'亚洲计算机辅助建筑设计研究协会国际会议',
    en:'The association’s flagship annual conference brings architects and researchers together to explore computational design. It began in Hong Kong in 1996.',
    cn:'亚洲计算机辅助建筑设计研究协会的旗舰年会，1996 年创办于香港，聚焦计算技术在建筑与城市设计中的应用。',
    url:'https://caadria.org/'
  },
  eCAADe:{
    title:'Education and Research in Computer Aided Architectural Design in Europe',
    zhTitle:'欧洲计算机辅助建筑设计教育与研究年会',
    en:'An annual European conference on how digital tools are used in architectural education, research and practice.',
    cn:'欧洲建筑计算领域的重要国际年会，讨论数字技术如何应用于建筑教学、研究和设计实践。',
    url:'https://ecaade.org/'
  },
  CHI:{
    title:'ACM CHI Conference on Human Factors in Computing Systems',
    zhTitle:'ACM 计算系统人因会议',
    en:'A leading international conference on human–computer interaction, exploring how people use technology and how we can design it around their needs.',
    cn:'人机交互领域的顶级国际会议之一，研究人们如何使用技术，以及如何让技术更符合人的需求。',
    url:'https://chi2026.acm.org/'
  },
  'PolyU and SCUT':{
    title:'The Hong Kong Polytechnic University and South China University of Technology',
    zhTitle:'香港理工大学与华南理工大学',
    en:'The two universities jointly organised a workshop on participatory design, virtual reality and urban mapping in Guangzhou.',
    cn:'两校在广州联合举办工作坊，探索如何运用虚拟现实和城市地图技术开展参与式设计。',
    url:'https://ai-cid.org/Events/SCUT2025/index.html',
    workshop:true
  }
}
function addTermNotes(){
  const terms=document.querySelectorAll('#news [data-term], #teaching .cv-org')
  terms.forEach((wrap,i)=>{
    const label=wrap.textContent.trim()
    const key=label.replace(/ 20\d{2}$/,'')
    const info=termNotes[key]
    if(!info)return
    const panel=document.createElement('span')
    panel.id='term-note-'+i
    panel.className='rank-panel term-panel'
    panel.hidden=true
    const title=document.createElement('b')
    title.textContent=info.title
    const chinese=document.createElement('b')
    chinese.className='term-name-zh'
    chinese.textContent=info.zhTitle
    const description=document.createElement('span')
    description.textContent=info.en
    description.dataset.z=info.cn
    const source=document.createElement('a')
    source.href=info.url
    source.target='_blank'
    source.rel='noopener noreferrer'
    source.textContent=info.workshop?'Workshop details':'Conference website'
    source.dataset.z=info.workshop?'工作坊介绍':'会议官网'
    panel.append(chinese,title,description,source)
    const button=document.createElement('button')
    button.type='button'
    button.className='term-trigger'
    button.textContent=label
    button.setAttribute('aria-controls',panel.id)
    button.setAttribute('aria-describedby',panel.id)
    button.setAttribute('aria-expanded','false')
    wrap.classList.add('explained-term')
    wrap.replaceChildren()
    bindNote(wrap,button,panel)
  })
}
addTermNotes()
// Each row links to its dated source. The two domestic rankings cover different programmes.
const educationRanks={
  university:{
    label:['University overall','大学综合排名'],source:['QS World University Rankings · 2027','QS 世界大学排名 · 2027'],
    rank:50,url:'https://www.polyu.edu.hk/en/media/media-releases/2026/0618_polyu-rises-steadily-in-the-latest-qs-world-university-rankings-global-top-50/'
  },
  design:{
    label:['Art & Design','艺术与设计'],source:['QS by Subject · 2026','QS 世界大学学科排名 · 2026'],
    rank:24,url:'https://www.polyu.edu.hk/sd/school/our-history/'
  },
  architecture:{
    label:['Architecture & Built Environment','建筑与建成环境'],source:['QS by Subject · 2026','QS 世界大学学科排名 · 2026'],
    rank:42,url:'https://cis.seu.edu.cn/_upload/article/files/6e/4e/7c4c0d2b433b8c6514b4e8624886/ac5c4a1c-0e70-493b-84ad-50d115ef9d73.pdf#page=1'
  },
  subject:{
    label:['Architecture · Discipline','建筑学 · 学科'],source:['ShanghaiRanking’s Best Chinese Subjects · 2026','软科中国最好学科排名 · 2026'],
    rank:1,domestic:true,url:'https://www.shanghairanking.cn/rankings/bcsr/2026/0813'
  },
  major:{
    label:['Architecture · Undergraduate','建筑学 · 本科专业'],source:['ShanghaiRanking’s Best Chinese Majors · 2026','软科中国大学专业排名 · 2026'],
    rank:1,domestic:true,url:'https://www.shanghairanking.cn/rankings/bcmr/2026/082801'
  }
}
function addEducationRanks(){
  function bilingual(tag,labels){
    const el=document.createElement(tag)
    el.textContent=labels[0]
    el.dataset.z=labels[1]
    return el
  }
  document.querySelectorAll('[data-ranks]').forEach((wrap,i)=>{
    const button=bilingual('button',[wrap.textContent,wrap.dataset.z])
    button.type='button'
    button.className='term-trigger'
    const panel=document.createElement('span')
    panel.id='education-rank-'+i
    panel.className='rank-panel education-ranks'
    panel.hidden=true
    button.setAttribute('aria-expanded','false')
    button.setAttribute('aria-controls',panel.id)
    button.setAttribute('aria-describedby',panel.id)
    for(const key of wrap.dataset.ranks.split(' ')){
      const item=educationRanks[key]
      const link=document.createElement('a')
      link.href=item.url
      link.target='_blank'
      link.rel='noopener noreferrer'
      const info=document.createElement('span')
      info.append(bilingual('b',item.label),bilingual('small',item.source))
      const value=document.createElement('span')
      value.append(bilingual('b',['#'+item.rank,'第 '+item.rank+' 名']),
        bilingual('small',item.domestic?['in China','全国']:['worldwide','全球']))
      link.append(info,value)
      panel.append(link)
    }
    wrap.classList.add('explained-term')
    wrap.removeAttribute('data-z')
    wrap.replaceChildren()
    bindNote(wrap,button,panel)
  })
}
addEducationRanks()
document.addEventListener('pointerdown',event=>{
  if(activeNote && !activeNote.button.parentElement.contains(event.target))closeNote()
})
document.addEventListener('keydown',event=>{
  if(event.key==='Escape' && activeNote){
    if(activeNote.panel.contains(document.activeElement))activeNote.button.focus({preventScroll:true})
    closeNote()
  }
})
window.addEventListener('resize',closeNote)
window.addEventListener('scroll',closeNote,{passive:true})
window.addEventListener('hashchange',closeNote)
function makeVenueTags(article,detail=false){
  const key=venueKeys[article.id]||article.id
  const kind=article.dataset.kind
  const tags=document.createElement('div')
  tags.className='venue-tags type-'+kind
  const badge=document.createElement('span')
  badge.className='pub-type'
  badge.textContent=publicationTypes[kind][+zh]
  tags.append(badge)
  const notes=[...(typeRows[key]||[])]
  if(schoolRows[key])notes.push(['School lists','院校认定',schoolRows[key]])
  notes.forEach((note,i)=>tags.append(makeNote((detail?'detail-':'list-')+article.id+'-'+i,note,note[2]===schoolRows[key])))
  return tags
}
function updateVenueTags(){
  closeNote()
  for(const article of document.querySelectorAll('#papers article[data-kind]')){
    const copy=$('.pub-copy',article)
    $('.venue-tags',copy)?.remove()
    copy.prepend(makeVenueTags(article))
  }
}
render()

const paperPage=$('#paper-page')
const publicationIDs=[...document.querySelectorAll('#papers article')].map(item=>item.id)
const originalTitle=document.title
const enlargement=$('#figure-detail')
let activePaper=''
// Autoplay is scoped to visible research media. Explicit pauses are respected.
const watchedMovies=new Map()
function updateMovie(video){
  const state=watchedMovies.get(video)
  if(!state)return
  const canPlay=state.onScreen && !document.hidden && !document.querySelector('dialog[open]') &&
    !video.closest('[hidden]')
  if(!canPlay){
    if(!video.paused){
      state.autoPaused=true
      video.pause()
    }
    return
  }
  if(!state.userPaused && video.paused && !video.ended){
    if(!video.src && state.clip)video.src=reelSource(state.clip)
    video.autoplay=true
    video.muted=true
    video.play().catch(()=>{})
  }
}
const movieVisibility=new IntersectionObserver(entries=>{
  for(const entry of entries){
    const state=watchedMovies.get(entry.target)
    if(!state)continue
    const visible=entry.isIntersecting && entry.intersectionRatio>=.25
    if(state.onScreen===visible)continue
    state.onScreen=visible
    updateMovie(entry.target)
  }
},{threshold:[0,.25]})
function watchMovie(video,clip){
  const state={onScreen:false,autoPaused:false,userPaused:false,clip}
  watchedMovies.set(video,state)
  video.addEventListener('play',()=>{state.userPaused=false;state.autoPaused=false})
  video.addEventListener('pause',()=>{
    if(!state.autoPaused && state.onScreen && !video.ended)state.userPaused=true
    state.autoPaused=false
  })
  movieVisibility.observe(video)
}
function unwatchMovie(video){
  movieVisibility.unobserve(video)
  watchedMovies.delete(video)
  video.pause()
}
function syncMovies(){watchedMovies.forEach((_,video)=>updateMovie(video))}
document.addEventListener('visibilitychange',syncMovies)
reduced.addEventListener('change',syncMovies)
const movieDialogs=new MutationObserver(syncMovies)
document.querySelectorAll('dialog').forEach(el=>movieDialogs.observe(el,{attributes:true,attributeFilter:['open']}))
function clearPaper(){
  const video=$('#paper-asset video')
  if(video){
    unwatchMovie(video)
    video.removeAttribute('src')
    video.load()
  }
  $('#paper-asset').replaceChildren()
  if(enlargement.open) enlargement.close()
}
$('.close',enlargement).onclick=()=>enlargement.close()
$('img',enlargement).onclick=()=>enlargement.classList.toggle('expanded')
enlargement.onclick=e=>{if(e.target===enlargement)enlargement.close()}
function showFigure(src,alt){
  const full=$('img',enlargement)
  full.src=src
  full.alt=alt
  enlargement.classList.remove('expanded')
  enlargement.showModal()
  enlargement.scrollTo(0,0)
}
document.addEventListener('click',e=>{
  if(e.target.closest('.scan-open'))showFigure(publications.forum.image,publications.forum.caption[+zh])
})
function mountMedia(data){
  const target=$('#paper-asset')
  if(data.movie){
    const video=document.createElement('video')
    video.controls=false
    video.loop=true
    video.defaultMuted=true
    video.muted=true
    video.setAttribute('controlslist','nodownload')
    video.playsInline=true
    video.preload='none'
    video.poster=data.image
    video.src=data.movie
    target.append(video)
    watchMovie(video)
    attachVideoTools(target,video)
    return
  }
  const button=document.createElement('button')
  const image=new Image()
  image.src=data.image
  button.setAttribute('aria-haspopup','dialog')
  button.append(image)
  button.onclick=()=>showFigure(image.src,image.alt)
  target.append(button)
}
function paperText(key){
  const item=document.getElementById(key)
  const data=publications[key]
  const year=$('h3',item.closest('.year')).textContent
  const title=$('.title a',item).textContent.trim()
  $('#paper-name').textContent=title
  $('#paper-name').lang=/[\u4e00-\u9fff]/.test(title)?'zh-Hans':'en'
  document.title=title+' · HE Yuhao'
  $('#paper-source').replaceChildren(makeVenueTags(item,true),year+'　'+$('.venue',item).textContent)
  const authors=$('.authors',item).cloneNode(true)
  const equal=$('.equal',authors)
  if(equal) equal.textContent=zh?'† Qianlong Zhao 与何宇皓贡献相同，为共同第一作者。':'† Qianlong Zhao and Yuhao He contributed equally as co-first authors.'
  $('#paper-authors').replaceChildren(authors)
  const links=$('#paper-links')
  links.replaceChildren(...[...$('.paper-links',item).children]
    .filter(a=>a.hash!=='#paper/'+key && !a.href?.startsWith('https://doi.org/'))
    .map(a=>a.cloneNode(true)))
  if(item.dataset.doi){
    const link=document.createElement('a')
    link.className='doi'
    link.href='https://doi.org/'+item.dataset.doi
    link.target='_blank'
    link.rel='noopener noreferrer'
    const label=document.createElement('strong')
    label.textContent='DOI'
    const value=document.createElement('span')
    value.textContent=item.dataset.doi
    link.append(label,' ',value)
    links.prepend(link)
  }
  const caption=data.caption[+zh]
  const media=$('#paper-asset img, #paper-asset video')
  media.setAttribute('aria-label',caption)
  if(!data.movie){
    media.alt=caption
    $('#paper-asset button').title=zh?'放大图片':'Enlarge figure'
  }
  $('#paper-asset .video-tools')?.updateLabel()
  const legend=$('#paper-caption')
  legend.textContent=caption
  if(!data.movie){
    const enlarge=document.createElement('button')
    enlarge.textContent=zh?'放大':'Enlarge'
    enlarge.onclick=()=>$('#paper-asset button').click()
    legend.append('　',enlarge)
  }
  const translated=zh && !['thesis','forum','canyons','smart-home','spectacle','tectonics'].includes(key)
  $('#abstract-label').textContent=zh?(translated?'中文摘要（编译）':'摘要'):'Abstract'
  const content=zh?data.zh:data.en
  const paragraphs=[]
  let part=''
  for(const sentence of content.split(zh?/(?<=。)/:/(?<=[.?!])\s+(?=[A-Z])/)){
    if(part.length>(zh?160:435)){paragraphs.push(part);part=''}
    part+=(part&&!zh?' ':'')+sentence
  }
  if(part)paragraphs.push(part)
  $('#abstract').replaceChildren(...paragraphs.map(text=>{
    const p=document.createElement('p')
    p.textContent=text
    return p
  }))
  $('.back-to-papers').href='#'+key
  const visible=publicationIDs.filter(id=>!document.getElementById(id).hidden)
  const i=visible.indexOf(key)
  for(const [sel,id] of [['#previous-paper',visible[i-1]],['#next-paper',visible[i+1]]]){
    $(sel).hidden=!id
    if(id) $(sel).href='#paper/'+id
  }
}
function paperRoute(){
  const hash=location.hash
  const id=hash==='#paper/home'?'smart-home':hash.startsWith('#paper/')?hash.slice(7):''
  if(!publicationIDs.includes(id)){
    if(activePaper){
      activePaper=''
      clearPaper()
      document.title=originalTitle
      paperPage.hidden=true
      $('#portfolio').hidden=false
      front.hidden=false
      const el=document.getElementById(hash.slice(1))
      if(el && el.id!=='top'){
        el.scrollIntoView()
        if(el.matches('#papers article')) $('.title a',el).focus({preventScroll:true})
      } else scrollTo(0,0)
    }
    return
  }
  if(document.getElementById(id).hidden) filter($('#papers [data-f=all]'))
  clearPaper()
  activePaper=id
  $('#portfolio').hidden=true
  front.hidden=true
  paperPage.hidden=false
  mountMedia(publications[id])
  paperText(id)
  scrollTo(0,0)
  $('#paper-name').focus({preventScroll:true})
}
window.addEventListener('hashchange',paperRoute)
$('#lang').onclick=()=>{zh=!zh;render();if(activePaper)paperText(activePaper)}
paperRoute()

const proofNames={
 'chi-record':['CHI 2026 · Remote presentation record','CHI 2026 · 线上报告记录'],
 caadria26:['CAADRIA 2026 · Certificate of Participation','CAADRIA 2026 · 参会证明'],
 ecaade410:['eCAADe 2026 · StreetCure · Certificate of Acceptance','eCAADe 2026 · StreetCure 录用证明'],
 ecaade283:['eCAADe 2026 · From Workshop to Walkthrough · Certificate of Acceptance','eCAADe 2026 · From Workshop to Walkthrough 录用证明'],
 'iasdr-accept':['IASDR 2025 · XRecycle · Acceptance letter','IASDR 2025 · XRecycle 录用函'],
 tutor:['Best Tutor Award · PolyU & SCUT, 2025','最佳导师奖 · 香港理工大学与华南理工大学联合工作坊，2025'],
 ecaade:['eCAADe 2025 · Certificate of Attendance','eCAADe 2025 · 参会证明'],
 caadria:['CAADRIA 2025 · Certificate of Presentation','CAADRIA 2025 · 会议报告证书'],
 iasdr:['IASDR 2025 · Certificate of Online Presentation','IASDR 2025 · 线上报告证书'],
 futures23:['DigitalFUTURES 2023 · Workshop certificate','DigitalFUTURES 2023 · 工作坊证书'],
 futures22:['DigitalFUTURES 2022 · Workshop certificate','DigitalFUTURES 2022 · 工作坊证书']
}
const proofSource=key=>'proofs/'+key+'.webp'
const proofDialog=$('#proof-dialog')
const proofBody=$('.proof-body',proofDialog)
document.addEventListener('click',event=>{
  const btn=event.target.closest('[data-proof]')
  if(!btn || !Object.hasOwn(proofNames,btn.dataset.proof))return
  const key=btn.dataset.proof
  const name=proofNames[key][+zh]
  const scan=$('img',proofBody)
  scan.alt=name
  scan.src=proofSource(key)
  $('#proof-name').textContent=name
  $('.proof-note',proofDialog).textContent=key==='chi-record'
    ?(zh?'ACM 论文页面截图 · 点击缩放':'ACM paper page screenshots · Click to zoom')
    :(zh?'证明材料展示件 · 点击图片缩放':'Document preview · Click to zoom')
  proofBody.classList.remove('expanded')
  proofDialog.showModal()
  proofBody.scrollTo(0,0)
})
$('.proof-zoom',proofDialog).onclick=()=>proofBody.classList.toggle('expanded')
$('.close',proofDialog).onclick=()=>proofDialog.close()
proofDialog.addEventListener('click',e=>{
  if(e.target===proofDialog)proofDialog.close()
})

const previewClips={chi:'chi-redesign',thesis:'changmen-history'}
function indexPublication(id){
  const article=document.getElementById(id)
  const data=publications[id]
  const clip=previewClips[id]
  const btn=document.createElement('a')
  btn.className='pub-preview'
  btn.draggable=false
  btn.href='#paper/'+id
  const media=document.createElement(clip?'video':'img')
  btn.append(media)
  if(clip){
    media.playsInline=true
    media.defaultMuted=true
    media.loop=true
    media.muted=true
    media.preload='none'
    media.poster=reelPoster({clip})
    media.setAttribute('controlslist','nodownload')
    media.setAttribute('aria-hidden','true')
    watchMovie(media,clip)
  }else{
    media.loading='lazy'
    media.src=data.image
    media.className=['walkthrough','spectacle'].includes(id)?'photo':'diagram'
  }
  btn.updateLabel=()=>{
    btn.setAttribute('aria-label',(zh?'打开论文详情：':'View paper: ')+$('.title a',article).textContent.trim())
    if(!clip) media.alt=data.caption[+zh]
  }
  article.prepend(btn)
  btn.updateLabel()
}
publicationIDs.forEach(indexPublication)
function attachVideoTools(target,video){
  const tools=document.createElement('div')
  tools.className='video-tools'
  tools.innerHTML='<button class="audio-switch" type="button"></button><input type="range" min="0" max="1" step=".1" value="0"><span class="elapsed"></span><button type="button" class="expand-video">⛶</button>'
  target.append(tools)
  const sound=$('.audio-switch',tools)
  const range=$('input',tools)
  const fullscreen=$('.expand-video',tools)
  const clock=$('.elapsed',tools)
  const fmt=n=>Math.floor(n/60)+':'+String(Math.floor(n%60)).padStart(2,'0')
  function update(){
    const max=Number.isFinite(video.duration)?video.duration:0
    range.max=max || 1
    if(!range.matches(':active'))range.value=video.currentTime
    clock.textContent=fmt(video.currentTime)+' / '+fmt(max)
    sound.textContent=video.muted?(zh?'开启声音':'Sound on'):(zh?'静音':'Mute')
    fullscreen.setAttribute('aria-label',zh?'全屏':'Fullscreen')
    range.setAttribute('aria-label',zh?'视频进度':'Seek')
  }
  video.addEventListener('timeupdate',update)
  video.addEventListener('loadedmetadata',update)
  video.addEventListener('volumechange',update)
  tools.updateLabel=update
  update()
  range.oninput=()=>{if(video.readyState)video.currentTime=+range.value}
  sound.onclick=()=>{video.muted=!video.muted;if(video.paused)video.play().catch(()=>{})}
  fullscreen.onclick=()=>{
    if(document.fullscreenElement)document.exitFullscreen()
    else if(target.requestFullscreen)target.requestFullscreen().catch(()=>{})
    else if(video.webkitEnterFullscreen)video.webkitEnterFullscreen()
  }
  video.tabIndex=0
  function playOrStop(){
    if(video.paused)video.play().catch(()=>{})
    else video.pause()
  }
  video.onclick=playOrStop
  video.onkeydown=e=>{
    if(e.key===' '||e.key==='Enter'){e.preventDefault();playOrStop()}
  }
}
