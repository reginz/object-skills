/**
 * Small, renderer-independent product workspace. Use an empty, sized element.
 * For a single HTML file inline this module and remove the export keyword.
 *
 * const app = mountPlayground(root, {
 *   name: 'Case', subtitle: s => s.width + ' mm', light: s => true,
 *   initial: {width:68, shell:'#c6c1b0', lid:'#fcfcf8'},
 *   views: {Assembled:{lift:0}, Exploded:{lift:1}},
 *   groups: [
 *     {label:'Shape', options:{Slim:{width:56}, Wide:{width:68}}},
 *     {label:'Shell', key:'shell', colors:{Stone:'#c6c1b0', Snow:'#fcfcf8'}},
 *     {label:'Width', key:'width', min:52, max:80, step:1, unit:' mm'}
 *   ],
 *   setup(canvas) { return s => drawCase(canvas, s) }
 * })
 * setup returns your frame function, optionally with a .dispose() method.
 * Frames receive flat design values, numeric pose keys, yaw and pitch (radians)
 * and zoom. Use disjoint pose keys, identical in each view. Draw immediately.
 * Use app.set({width:65}) for a validated edit, app.refresh() after asset
 * loading, app.get() for design/export state, app.destroy() on unmount.
 * Put optional stage tools in app.foot and specific checks in app.rail.
 * Set camera: {yaw, pitch, zoom}, angles: {Front:{yaw:0,pitch:0}}, and
 * pitchRange or zoomRange as [min, max] for scene-specific controls.
 * Keep export, feasibility checks and actual product behavior in the host.
 */
export function mountPlayground(root, cfg) {
  const css = document.createElement('style')
  css.textContent = `
.os-root{display:grid;grid-template-columns:minmax(0,1fr) clamp(290px,24%,342px);min-height:0;overflow:hidden;background:var(--ground);color:var(--ink);--ground:#231e1b;--ink:#fff8ee;--line:#fff3;--chip:#fff1;--active:#241f1b;--sub:#c7bfb8;color-scheme:dark;font:13px/1.4 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}
.os-root.os-day{--ground:#eae6de;--ink:#26231e;--line:#29231a36;--chip:#3225110d;--active:#fffaf0;--sub:#686154;color-scheme:light}
.os-root *{box-sizing:border-box}
.os-stage{position:relative;min-width:0;min-height:0;isolation:isolate}
.os-stage canvas{position:absolute;inset:0;display:block;height:100%;width:100%;touch-action:none;cursor:grab}
.os-stage canvas:active{cursor:grabbing}
.os-top,.os-foot{position:absolute;inset:20px 22px auto;display:flex;align-items:flex-start;flex-wrap:wrap;gap:9px 18px;justify-content:space-between;pointer-events:none}
@container os-shell (min-width:960px){.os-top{justify-content:center}.os-top .os-title{position:absolute;left:0;max-width:22%}}
@container os-shell (max-width:475px){.os-top{justify-content:center;row-gap:7px}.os-top .os-title{display:flex;align-items:center;gap:12px;width:100%;justify-content:space-between}}
.os-top>*:not(.os-title),.os-foot>*{pointer-events:auto}
.os-title{font-weight:600;letter-spacing:-.025em;font-size:15px}
.os-title small{display:block;color:var(--sub);font:11px/1.6 ui-monospace,monospace;letter-spacing:0}
.os-foot{inset:auto 22px 20px;align-items:center}
.os-root button{cursor:pointer;color:inherit;background:none;border:1px solid var(--line);padding:5px 11px;font:inherit;line-height:1.25;border-radius:24px;min-height:30px}
.os-root button:hover{background:var(--chip);border-color:var(--sub)}
.os-root button[aria-pressed=true]{background:var(--ink);color:var(--active);border-color:transparent}
.os-root :focus-visible{outline:2px solid var(--ink);outline-offset:2px}
.os-stage canvas:focus-visible{outline-offset:-3px}
.os-row,.os-seg{display:flex;align-items:center;flex-wrap:wrap;gap:5px}
.os-seg{padding:3px;border-radius:24px;background:var(--chip);backdrop-filter:blur(14px);gap:0}
.os-seg button{border-color:transparent;font-size:12px}
.os-rail{padding:23px 19px 20px 13px;overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;min-height:0}
.os-group{margin:0 0 19px}
.os-label{font-weight:550;display:flex;gap:12px;justify-content:space-between;align-items:baseline;margin-bottom:7px}
.os-label output{font:11px ui-monospace,monospace;color:var(--sub)}
.os-rail input{appearance:none;background:transparent;width:100%;margin:0;color:var(--ink);cursor:pointer;display:block;height:19px}
.os-rail input::-webkit-slider-runnable-track{height:2px;background:var(--line)}
.os-rail input::-webkit-slider-thumb{appearance:none;width:12px;height:12px;margin-top:-5px;border:0;border-radius:50%;background:currentColor}
.os-rail input::-moz-range-track{height:2px;background:var(--line)}
.os-rail input::-moz-range-thumb{width:12px;height:12px;border:0;border-radius:50%;background:currentColor}
.os-root .os-swatch{position:relative;display:flex;align-items:center;gap:3px;margin-bottom:4px;flex-wrap:wrap}
.os-swatch .os-label{min-width:44px;margin:0 5px 0 0;font-weight:400}
.os-root .os-swatch button{border:0;background:transparent;padding:3px;min-height:26px;width:26px}
.os-root .os-swatch button::before{content:'';display:block;height:20px;border-radius:50%;box-shadow:inset 0 0 0 1px #8883;background:var(--paint)}
.os-root .os-swatch button[aria-pressed=true]{box-shadow:inset 0 0 0 1.5px var(--ink)}
.os-swatch+.os-group:not(.os-swatch){margin-top:20px}
.os-rail p{font-size:12px;line-height:1.5;color:var(--sub);margin:16px 0 6px;max-width:35ch}
@media(pointer:coarse){.os-root button{min-height:36px}.os-root .os-swatch button{padding:3px;width:26px;min-height:30px}.os-rail input{height:26px}}
@container os-shell (max-width:720px){.os-root{grid-template-rows:57% minmax(0,1fr);grid-template-columns:100%}.os-rail{padding:14px 18px;border-top:1px solid var(--line)}.os-top{inset:12px 14px auto}.os-foot{inset:auto 14px 10px}.os-title small{font-size:10px}.os-seg button{padding:4px 8px}.os-root .os-swatch{justify-content:flex-start}.os-swatch .os-label{margin-right:10px}}
`
  function add(parent, tag, cls, text) {
    const el = document.createElement(tag)
    if (cls) el.className = cls
    if (text != null) el.textContent = text
    parent.append(el)
    return el
  }
  const host = add(root, 'div')
  host.style.cssText = 'container:os-shell / inline-size;height:100%'
  host.append(css)
  const shell = add(host,'div','os-root')
  shell.style.height = '100%'
  const stage = add(shell,'div','os-stage')
  const canvas = add(stage,'canvas')
  canvas.tabIndex = 0
  canvas.setAttribute('aria-label', cfg.name + '. Drag or use arrows to orbit, + and − to zoom, Home to reset camera.')
  const top = add(stage,'div','os-top')
  const title = add(top,'div','os-title',cfg.name)
  const sub = add(title,'small')
  const foot = add(stage,'div','os-foot')
  const rail = add(shell,'div','os-rail')
  const home = {yaw:0.36,pitch:0.24,zoom:1,...cfg.camera}
  const camera = {...home}
  const values = {...cfg.initial}
  const views = cfg.views || {Assembled:{}}
  let view = Object.keys(views)[0]
  const pose = {...views[view]}
  const updates = []
  let raf, motion, disposed = false
  const draw = cfg.setup(canvas)
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  function frame(now) {
    raf = null
    if (motion) {
      const t = reduced.matches ? 1 : Math.min(1, Math.max(0,(now-motion.start)/motion.ms))
      for (const k of Object.keys(pose)) {
        pose[k] = motion.from[k]+(views[view][k]-motion.from[k])*t*t*(3-2*t)
      }
      if (t === 1) { Object.assign(pose, views[view]); motion = null }
      else refresh()
    }
    draw({...values,...camera,...pose})
  }
  function refresh() {
    if (!disposed && raf == null) raf = requestAnimationFrame(frame)
  }
  function set(patch) {
    Object.assign(values,patch)
    shell.classList.toggle('os-day',!!cfg.light?.(values))
    if (cfg.subtitle) sub.textContent = cfg.subtitle(values)
    updates.forEach(fn=>fn())
    refresh()
  }
  function button(parent,label,click,selected) {
    const el = add(parent,'button','',label)
    el.type = 'button'
    el.onclick = click
    if (selected) updates.push(()=>el.setAttribute('aria-pressed',String(selected())))
    return el
  }
  if (Object.keys(views).length>1) {
    const modes = add(top,'div','os-seg')
    for (const name of Object.keys(views)) button(modes,name,()=>{
      if (view===name) return
      view=name
      motion={start:performance.now(),from:{...pose},ms:cfg.duration||650}
      set({})
    },()=>name===view)
  }
  const cameras = add(foot,'div','os-seg')
  function look(patch) { Object.assign(camera,patch); refresh() }
  for (const [name,target] of Object.entries(cfg.angles || {Front:{yaw:0,pitch:0.02},Side:{yaw:Math.PI/2,pitch:0.02},Top:{yaw:0,pitch:1.55}})) {
    button(cameras,name,()=>look(target))
  }
  button(cameras,'Reset view',()=>look(home))
  for (const g of cfg.groups) {
    const block = add(rail,'div',g.colors?'os-group os-swatch':'os-group')
    const label = add(block,'div','os-label',g.label)
    block.setAttribute('role','group')
    block.setAttribute('aria-label',g.label)
    if (g.colors) {
      for (const [name,color] of Object.entries(g.colors)) {
        const b = button(block,'',()=>set({[g.key]:color}),()=>values[g.key]===color)
        b.setAttribute('aria-label',g.label+' '+name)
        b.title=name
        b.style.setProperty('--paint',color)
      }
    } else if (g.options) {
      const row = add(block,'div','os-row')
      for (const [name,patch] of Object.entries(g.options)) {
        button(row,name,()=>set(patch),()=>Object.keys(patch).every(k=>values[k]===patch[k]))
      }
    } else {
      const out = add(label,'output')
      const input = add(block,'input')
      Object.assign(input,{type:'range',min:g.min,max:g.max,step:g.step??1})
      input.setAttribute('aria-label',g.label)
      input.oninput = ()=>set({[g.key]:input.valueAsNumber})
      updates.push(()=>{
        input.value=values[g.key]
        out.textContent=g.format?.(values[g.key])??(values[g.key]+(g.unit||''))
        input.setAttribute('aria-valuetext',out.textContent)
      })
    }
  }
  if (cfg.note) add(rail,'p','',cfg.note)
  const clamp=(v,a,b)=>Math.min(b,Math.max(a,v))
  const orbit=(x,y)=>look({yaw:camera.yaw+x,pitch:clamp(camera.pitch+y,...(cfg.pitchRange||[-1.54,1.54]))})
  const zoom=f=>look({zoom:clamp(camera.zoom*f,...(cfg.zoomRange||[0.45,2.8]))})
  const pointers=new Map()
  canvas.onpointerdown=e=>{
    canvas.setPointerCapture(e.pointerId)
    pointers.set(e.pointerId,e)
  }
  canvas.onpointermove=e=>{
    const p=pointers.get(e.pointerId)
    if (!p) return
    if (pointers.size===1) orbit((e.clientX-p.clientX)*.009,(e.clientY-p.clientY)*.009)
    if (pointers.size===2) {
      const q=[...pointers.values()].find(u=>u!==p)
      const distance=u=>Math.hypot(u.clientX-q.clientX,u.clientY-q.clientY)
      if (distance(p)>2) zoom(distance(e)/distance(p))
    }
    pointers.set(e.pointerId,e)
  }
  canvas.onlostpointercapture=canvas.onpointercancel=canvas.onpointerup=e=>pointers.delete(e.pointerId)
  canvas.addEventListener('wheel',e=>{e.preventDefault();zoom(Math.exp(-e.deltaY*.0015))},{passive:false})
  canvas.onkeydown=e=>{
    const key={ArrowRight:()=>orbit(.16,0),ArrowLeft:()=>orbit(-.16,0),ArrowUp:()=>orbit(0,.12),ArrowDown:()=>orbit(0,-.12),'+':()=>zoom(1.1),'=':()=>zoom(1.1),'-':()=>zoom(.9),Home:()=>look(home)}[e.key]
    if (typeof key === 'function') {e.preventDefault();key()}
  }
  const resize=new ResizeObserver(()=>{
    const dpr=Math.min(devicePixelRatio||1,2)
    canvas.width=Math.max(1,Math.round(stage.clientWidth*dpr))
    canvas.height=Math.max(1,Math.round(stage.clientHeight*dpr))
    refresh()
  })
  resize.observe(stage)
  set({})
  return {canvas,rail,foot,set,get:()=>({...values}),refresh,destroy(){
    disposed=true
    resize.disconnect()
    cancelAnimationFrame(raf)
    draw.dispose?.()
    host.remove()
  }}
}
