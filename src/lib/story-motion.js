/* Scroll story engine, ported as-is from the prototype (prototypes/story-sf4.src.html).
   Drives the hero, the storyboard flow, the brand demo, the sticky bar and the small widgets.
   Runs once in the browser; StoryMotion calls it after the page has mounted. */
import { seg7 } from './seg7';
import { scrollRevealInto } from '@/components/reactbits/ScrollReveal';
import { track } from './track';

let started = false;
export function startStory(gsap, ScrollTrigger) {
  if (started) return;
  started = true;

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) document.documentElement.classList.add('static');
  var $ = function (id) { return document.getElementById(id); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var seg = function (p, a, b) { return clamp((p - a) / (b - a), 0, 1); };
  var ease = function (t) { return t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; };
  function prog(el) {
    if (reduce) return 1;
    var r = el.getBoundingClientRect(), total = el.offsetHeight - window.innerHeight;
    return total <= 0 ? 1 : clamp(-r.top / total, 0, 1);
  }
  var hero = $('hero'), flow = $('flow'), brand = $('brand'), index = $('index');
  // Lazy asks that earn the generic draft below them. One plays per pass; scroll back to the top and the next one types.
  var PROMPTS = [
    'Write a portfolio homepage for Scott. Make it pop.',
    'Make me sound impressive.',
    'Write my bio. Like everyone else’s, but better.',
    'Describe me in three buzzwords.',
    'Write a homepage that gets me hired.',
    'Make my portfolio stand out. Go.'
  ];
  var pi = 0;
  if (!reduce) { try { var last = sessionStorage.getItem('hb-prompt'); pi = last === null ? 0 : (+last + 1) % PROMPTS.length || 0; } catch (e) { pi = 0; } }
  var promptText = PROMPTS[pi], played = false;
  function setPrompt(i) {
    pi = i; promptText = PROMPTS[i];
    $('hb-prompt').setAttribute('aria-label', 'A prompt that reads: ' + promptText);
    try { sessionStorage.setItem('hb-prompt', i); } catch (e) {}
  }
  var hasPromptHero = !!$('hb-prompt');
  if (hasPromptHero) setPrompt(pi);
  var files = Array.prototype.slice.call(document.querySelectorAll('#files li'));
  var screens = Array.prototype.slice.call(document.querySelectorAll('#bphone .screen'));

  function heroFrame(p) {
    if (!hasPromptHero) return; // the old prompt hero is gone; nothing to drive
    // once the draft has been struck out, the next pass (back at an empty box) gets a new prompt
    if (p > .5) played = true;
    else if (played && p < .02) { played = false; setPrompt((pi + 1) % PROMPTS.length); }
    var typed = promptText.slice(0, Math.round(promptText.length * seg(p, .02, .26)));
    $('hb-typed').textContent = typed; $('hb-ph').style.display = typed ? 'none' : '';
    var g = $('hb-generic');
    g.style.opacity = seg(p, .28, .36);
    g.style.setProperty('--s', ease(seg(p, .44, .58)));
    g.style.color = p > .55 ? '#A3A39F' : '';
    g.style.display = p > .66 ? 'none' : '';
    $('hb-tag').style.opacity = seg(p, .38, .42) * (1 - seg(p, .6, .64));
    $('hb-tag').style.display = p > .66 ? 'none' : '';
    $('hb-h').style.setProperty('--r', ease(seg(p, .6, .82)));
    $('hb-h').style.display = p < .58 ? 'none' : '';
    $('hb-hint').style.opacity = 1 - seg(p, 0, .06);
  }
  // Brand demo: three screens share the files and the hold-to-finish ending; the picker swaps which one shows.
  var LABELS = { chipotle: 'Phone mockup of a free burrito offer', lateplate: 'Phone mockup of a food delivery tracker', alibi: 'Phone mockup of a hotel check-in screen' };
  var bphone = $('bphone'), picks = Array.prototype.slice.call(document.querySelectorAll('[data-pick]'));
  var screen = screens[0], opened = false, hold = 0, holdT = null;
  function setOpen(v) { opened = v; screens.forEach(function (s) { s.classList.toggle('open', v); s.style.setProperty('--h', v ? 1 : 0); }); if (!v) hold = 0; }
  function holdTick() {
    hold = Math.min(1, hold + 1 / 60); screen.style.setProperty('--h', hold);
    if (hold >= 1) { setOpen(true); holdT = null; brandFrame(prog(brand)); return; }
    holdT = requestAnimationFrame(holdTick);
  }
  function holdStart(e) { if (!screen.classList.contains('comps') || opened) return; if (e) e.preventDefault(); if (!holdT) holdT = requestAnimationFrame(holdTick); }
  function holdEnd() { if (holdT) { cancelAnimationFrame(holdT); holdT = null; } if (!opened) { hold = 0; screen.style.setProperty('--h', 0); } }
  screens.forEach(function (s) {
    var cta = s.querySelector('.cta');
    cta.addEventListener('pointerdown', holdStart);
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (t) { cta.addEventListener(t, holdEnd); });
    cta.addEventListener('keydown', function (e) { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) holdStart(e); });
    cta.addEventListener('keyup', holdEnd);
    cta.addEventListener('dblclick', function () { if (screen.classList.contains('comps') && opened) { setOpen(false); brandFrame(prog(brand)); } });
  });
  function pick(k) {
    var next = screens.filter(function (s) { return s.dataset.brand === k; })[0];
    if (!next || next === screen) return;
    holdEnd(); screen = next;
    if (prog(brand) <= .68) setOpen(false);   // before the auto-open point, each brand gets its own hold
    screens.forEach(function (s) { s.hidden = s !== next; });
    picks.forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.pick === k ? 'true' : 'false'); });
    brand.querySelectorAll('.brand-foot .foot').forEach(function (f) { f.hidden = f.dataset.for !== k; });
    bphone.setAttribute('aria-label', LABELS[k] || '');
    brandFrame(prog(brand));
    if (!reduce) {
      next.classList.remove('swap-in'); void next.offsetWidth; next.classList.add('swap-in');
      // the files that are on flick off, then back on one by one, as if the agent re-reads the new brand's brief
      var lit = files.filter(function (li) { return li.classList.contains('on'); });
      lit.forEach(function (li) { li.classList.add('reread'); li.classList.remove('on'); });
      lit.forEach(function (li, i) { setTimeout(function () { li.classList.remove('reread'); li.classList.toggle('on', files.indexOf(li) < Math.floor(seg(prog(brand), .06, .62) * 6)); }, 140 + i * 90); });
    }
    track('brief_brand', { brand: k });
  }
  picks.forEach(function (b) { b.addEventListener('click', function () { pick(b.dataset.pick); }); });
  function brandFrame(p) {
    var k = reduce ? 5 : Math.floor(seg(p, .06, .62) * 6);   // all five files on by ~60%
    files.forEach(function (li, i) { li.classList.toggle('on', i < k); });
    // "Better brief." decrypts (BriefHeading) once the first brand file is on, and scrambles back above that
    var brief = k >= 1 ? 'on' : 'off';
    if (brand.dataset.brief !== brief) { brand.dataset.brief = brief; brand.dispatchEvent(new Event('hb:brief')); }
    var on = function (key) { return files.some(function (li) { return li.dataset.k === key && li.classList.contains('on'); }); };
    var voice = on('voice'), comps = on('comps');
    screens.forEach(function (s) {
      s.classList.toggle('tokens', on('tokens'));
      s.classList.toggle('voice', voice);
      s.classList.toggle('guard', on('guard'));
      s.classList.toggle('comps', comps);
    });
    if (!comps) setOpen(false);
    else if (k >= 6 && p > .68 && !opened) setOpen(true);   // the ending plays, then the section holds so you see it
    var open = comps && opened;
    // copy: the most specific state wins (opened > components > voice > generic); only the visible screen needs it
    screen.querySelectorAll('[data-g]').forEach(function (el) {
      var d = el.dataset, t = (open && d.o) || (comps && d.c) || (voice && d.v) || d.g;
      if (el.textContent !== t) el.textContent = t;
    });
  }
  // The floating menu (.index) frosts and flips light-on-dark in NavScroll.tsx; only the coral flood lives here.
  function barFrame() {
    var r = index.getBoundingClientRect(), y = r.top + r.height / 2 + 6;
    var flr = flow.getBoundingClientRect();
    index.classList.toggle('on-coral', (window.__flowFlood || 0) > .35 && flr.top <= y && flr.bottom > y);
  }
  // FLOW: one ScrollTrigger walks the camera across the storyboard; each step builds as it reaches centre
  var flowAPI = (function () {
    var ft = $('ftrack'), art = $('fart'), G = gsap;
    var W = +ft.dataset.w, GAP = +ft.dataset.g, PL = ft.dataset.pl.split(',').map(Number), PR = ft.dataset.pr.split(',').map(Number), OB = JSON.parse(ft.dataset.ob);
    var threads = art.querySelectorAll('.fthread'), lis = ft.querySelectorAll('.fsteps li');
    var q = function (s) { return art.querySelectorAll(s); };
    var org = function (b, fx, fy) { return (b[0] + (b[2] - b[0]) * fx) + ' ' + (b[1] + (b[3] - b[1]) * fy); };
    threads.forEach(function (t) { var l = t.getTotalLength(); t.style.strokeDasharray = l + ' ' + l; t.style.strokeDashoffset = l; t._l = l; });
    // each step's build timeline is made on demand (or in idle time after load): making all six at once
    // parses ~300 SVG transforms in one go and froze phones for over a second on load
    var tl = [];
    function build(k) {
      if (tl[k]) return tl[k];
      var t = G.timeline({ paused: true, defaults: { ease: 'back.out(1.7)', duration: .4 } });
      var key = function (o) { return '[data-o="' + k + '-' + o + '"]'; };
      // the step slides up with the ScrollReveal tilt (on the step, which this tween already moves, so it costs no extra layout)
      t.from(lis[k], { y: 28, opacity: 0, rotation: 2, transformOrigin: '0% 50%', duration: .35, ease: 'power2.out' }, 0);
      // the caption reveals word by word (React Bits ScrollReveal, scrubbed by this step's build instead of its own trigger)
      var cap = lis[k].querySelector('.scroll-reveal'); if (cap) scrollRevealInto(t, cap, .1, .5);
      if (OB[k + '-arrow']) t.from(q(key('arrow')), { x: -36, opacity: 0, duration: .25, ease: 'power2.out' }, 0);
      if (OB[k + '-blob']) t.from(q(key('blob')), { scale: 0, svgOrigin: org(OB[k + '-blob'], .5, .55), duration: .5 }, .05);
      var objs = Object.keys(OB).filter(function (o) { return o.indexOf(k + '-o') === 0 || o.indexOf(k + '-k') === 0; }).sort(function (a, b) { return OB[a][0] - OB[b][0]; });
      if (k === 0) {
        // 01 the mess: the character pops up, then everything it has to deal with bursts out of its head and lands in a pile
        var head = [OB['0-char'][0] + (OB['0-char'][2] - OB['0-char'][0]) * .4, OB['0-char'][1] + 10];
        t.from(q(key('char')), { scaleY: .1, scaleX: .6, opacity: 0, svgOrigin: org(OB['0-char'], .5, 1), duration: .45, ease: 'back.out(2.2)' }, .2);
        var pile0 = objs.filter(function (o) { return o.charAt(2) === 'k' || o === '0-o299'; }), bits = objs.filter(function (o) { return pile0.indexOf(o) < 0; });
        pile0.forEach(function (o, i) {
          var b = OB[o], cx = (b[0] + b[2]) / 2, cy = (b[1] + b[3]) / 2;
          t.from(q(key(o.slice(2))), { x: head[0] - cx, y: head[1] - cy, scale: .1, opacity: 0, rotation: (i % 2 ? 1 : -1) * (60 + i * 25), svgOrigin: cx + ' ' + cy, duration: .7, ease: 'back.out(1.3)' }, .5 + i * .08);
        });
        bits.forEach(function (o, i) { t.from(q(key(o.slice(2))), { scale: 0, opacity: 0, svgOrigin: org(OB[o], .5, .5), duration: .3 }, 1 + i * .02); });
        tl[k] = t;
        return t;
      }
      // opacity gets its own short tween: a long fade leaves stacked pieces half see-through, which reads as broken art if the scroll stops there
      objs.forEach(function (o, i) {
        var card = o.charAt(2) === 'k', at = .22 + i * (.3 / Math.max(1, objs.length)), el = q(key(o.slice(2)));
        t.from(el, { scale: card ? .15 : .3, rotation: card ? (i % 2 ? 70 : -70) : (i % 2 ? 8 : -8), svgOrigin: org(OB[o], .5, .5), duration: card ? .45 : .35 }, at);
        t.from(el, { opacity: 0, duration: .08, ease: 'none' }, at);
      });
      var cb = OB[k + '-char'];
      if (cb) {
        t.from(q(key('char')), k === 5 ? { scale: .2, svgOrigin: org(cb, .2, 1), duration: .45 } : { scaleY: .1, scaleX: .6, svgOrigin: org(cb, .5, 1), duration: .45, ease: 'back.out(2.2)' }, .4);
        t.from(q(key('char')), { opacity: 0, duration: .1, ease: 'none' }, .4);
      }
      tl[k] = t;
      return t;
    }
    var idle = window.requestIdleCallback || function (cb) { return setTimeout(cb, 60); };
    (function next(k) { idle(function () { if (k < 6) { build(k); next(k + 1); } else if (!reduce) startAmbient(); }); })(0);
    var tw, hover, ambient = [], ambientOn = false, flowOn = false;
    // the idle wiggles are made in idle time too (or the first time the section comes near the screen, if that is sooner)
    function startAmbient() {
      if (ambientOn) return; ambientOn = true; var G = gsap;
      var G0 = G; G = { to: function (a, b) { var t = G0.to(a, b); ambient.push(t); return t; }, timeline: function (v) { var t = G0.timeline(v); ambient.push(t); return t; } };
      for (var k = 0; k < 6; k++) {
        if (OB[k + '-char']) tw = G.to(q('[data-o="' + k + '-char"]'), k === 5 ? { x: 10, y: -14, duration: 1.4, ease: 'sine.inOut', yoyo: true, repeat: -1 } : { y: -5, duration: .9 + k * .13, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: k * .2 });
      }
      hover = tw;
      // 01 the mess never settles: cards drift on their own paths, the motion ticks buzz
      Object.keys(OB).forEach(function (o) {
        if (o.indexOf('0-o') === 0 && o !== '0-o299' && o !== '0-o157' && o !== '0-o163') G.to(q('[data-o="' + o + '"]'), { x: 'random(-3, 3)', y: 'random(-3, 3)', duration: .12, ease: 'none', repeat: -1, repeatRefresh: true, repeatDelay: .05 });
      });
      var pile = Object.keys(OB).filter(function (o) { return (o.indexOf('0-k') === 0 && o !== '0-kchat') || o === '0-o299'; }).map(function (o) { return '[data-o="' + o + '"]'; }).join(',');
      G.timeline({ repeat: -1, yoyo: true, defaults: { ease: 'sine.inOut' } })
        .to(q(pile), { x: 7, y: -12, duration: 1.2 })
        .to(q(pile), { x: -6, y: -4, duration: 1.1 });
      G.to(q('[data-o="0-kchat"]'), { x: -5, y: -9, duration: .8, ease: 'sine.inOut', yoyo: true, repeat: -1 });
      G.to(q('[data-o="0-o157"],[data-o="0-o163"]'), { opacity: .2, duration: .3, ease: 'steps(1)', yoyo: true, repeat: -1, repeatDelay: .4 });
      G.to(q('[data-o="0-char"]'), { rotation: 4, svgOrigin: org(OB['0-char'], .5, 1), duration: 1.3, ease: 'sine.inOut', yoyo: true, repeat: -1 });
      q('.gold').forEach(function (g, i) { G.to(g, { opacity: .45, duration: .6, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: i * .21 }); });
      if (window.__flowFlood > 0 && hover) hover.pause();
      if (!flowOn && 'IntersectionObserver' in window) ambient.forEach(function (t) { t.pause(); });
    }
    if (!reduce) {
      // the idle wiggles repaint a very wide SVG every frame; let them sleep while the section is off-screen (iPad scroll jank)
      if ('IntersectionObserver' in window) new IntersectionObserver(function (es) {
        var on = flowOn = es[es.length - 1].isIntersecting;
        if (on) startAmbient();
        ambient.forEach(function (t) { if (t === hover && window.__flowFlood > 0) return; on ? t.resume() : t.pause(); });
      }, { rootMargin: '200px 0px' }).observe(flow);
      else startAmbient();
    }
    var vw0 = function () { return window.innerWidth; };
    var rkfly = art.querySelector('#rkfly');
    var flowHead = document.querySelector('.flow-head .in') || document.querySelector('.flow-head');
    var puffs = q('[data-o="5-o282"],[data-o="5-o998"],[data-o="5-o145"],.rkbk');  // .rkbk: the cream behind the rocket, which stays put when she takes off
    function puff(v) { puffs.forEach(function (el) { el.style.fillOpacity = v; }); }
    var rocket = q('[data-o="5-char"]'); var s = 1, start = 0, maxX = 0, vw = 0, lastIdx = 0, f = 1, flood = $('fflood'), tr = 0;
    function layout() {
      // size the drawing to the room left under the heading
      var head = document.querySelector('.flow-head').getBoundingClientRect(), stTop = ft.parentNode.getBoundingClientRect().top;
      // keep 40px between the intro copy and the top of the step titles
      var fs = ft.querySelector('.fsteps'), mb = parseFloat(getComputedStyle(fs).marginBottom) || 0, bot = parseFloat(getComputedStyle(ft).bottom) || 0;
      var room = (ft.parentNode.clientHeight || window.innerHeight) - (head.bottom - stTop) - bot - mb - 40;
      if (vw0() < 641) {
        // phones: captions have a fixed height, so the art gets exactly the room left under them (no floor that would push it into the intro)
        if (!reduce) ft.style.setProperty('--H', Math.max(140, Math.min(560, window.innerWidth * 1.12, room + 12 - fs.offsetHeight)).toFixed(1) + 'px');
      } else {
        var ratio = 1 + 170 / 496;
        if (!reduce) ft.style.setProperty('--H', Math.max(220, Math.min(560, window.innerWidth * 1.18, room / ratio)).toFixed(1) + 'px');
      }
      vw = window.innerWidth; s = art.getBoundingClientRect().height / 496;
      start = vw / 2 - (PR[0] - PL[0]) * s / 2 - 20 * s;                 // first step centred
      var lastC = (PL[5] + PR[5]) / 2 + 5 * GAP;
      maxX = lastC * s - vw / 2 + start;                                  // last step centred
      tr = Math.max(0, maxX) * 1.25; var extra = window.innerHeight * .9; f = tr / (tr + extra);
      if (!reduce) flow.style.height = (window.innerHeight + tr + extra) + 'px';
    }
    function render(pAll) {
      var p = reduce ? 1 : Math.min(1, pAll / f), fl = reduce ? 0 : seg(pAll, f + .02, .97);
      // 06 ship it: coral floods the whole page from the rocket
      var x = reduce ? 0 : -start + p * maxX;
      // whole pixels only: the track is its own layer, and a fractional offset resamples every caption and line in it
      ft.style.transform = 'translate3d(' + Math.round(-x) + 'px,0,0)';
      window.__flowFlood = fl;
      if (fl > 0) {
        var fr = flood.getBoundingClientRect(), x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
        var ar = art.getBoundingClientRect(), cb = OB['5-char'];
        var fx = ar.left + ((cb[0] + cb[2]) / 2 + 5 * GAP) * s - fr.left, fy = ar.top + (cb[1] + cb[3]) / 2 * s - fr.top;
        // the rocket takes off as the colour floods in
        if (hover && !hover.paused()) hover.pause();
        var e = fl * fl;
        G.set(rkfly, { x: 520 * e, y: -760 * e });
        puff(Math.max(0, 1 - fl * 4).toFixed(3));   // the clouds go with her
        flood.style.setProperty('--fx', fx.toFixed(1) + 'px'); flood.style.setProperty('--fy', fy.toFixed(1) + 'px');
        var rr = fl * fl * Math.hypot(Math.max(fx, vw - fx), Math.max(fy, window.innerHeight - fy)) * 1.05;
        flood.style.setProperty('--r', rr.toFixed(1) + 'px');
        // the heading turns white once the coral has fully passed behind it
        var hb = flowHead.getBoundingClientRect(), hx = Math.max(Math.abs(hb.left - fr.left - fx), Math.abs(hb.right - fr.left - fx)), hy = Math.max(Math.abs(hb.top - fr.top - fy), Math.abs(hb.bottom - fr.top - fy));
        flow.classList.toggle('flooded', rr > Math.hypot(hx, hy));
      } else { flow.classList.remove('flooded'); flood.style.setProperty('--r', '0px'); puff(''); if (hover && hover.paused()) { G.set(rkfly, { x: 0, y: 0 }); hover.resume(); } }
      var idx = 1;
      for (var k = 0; k < 6; k++) {
        var left = (PL[k] + k * GAP) * s - x, c = (left + (PR[k] + k * GAP) * s - x) / 2;
        var pr = reduce ? 1 : (k === 0 ? 1 : seg(c, vw * .98, vw * .55));
        // step 01 plays on its own trigger below; the rest build as they scroll in
        if (reduce || (k && (tl[k] || pr > 0))) build(k).progress(pr);
        if (pr > .5) idx = k + 1;
        if (k) { var th = threads[k - 1]; th.style.strokeDashoffset = th._l * (1 - (reduce ? 1 : seg(c, vw * 1.35, vw * .9))); }
      }
      // the counter itself (React Bits CountUp, in FlowCounter) counts to the step and fills the bars
      if (idx !== lastIdx) { lastIdx = idx; window.__flowStep = idx; window.dispatchEvent(new CustomEvent('flowstep', { detail: idx })); }
    }
    window.__flowStep = lastIdx = 1;
    layout(); render(0);
    if (!reduce) {
      G.registerPlugin(ScrollTrigger);
      ScrollTrigger.addEventListener('refreshInit', layout);
      ScrollTrigger.create({ trigger: flow, start: 'top top', end: 'bottom bottom', scrub: .9, onUpdate: function (st) { render(st.progress); } });
      // step 01 plays once its drawing is well into view, and resets when you scroll back above the section
      build(0).progress(0);
      ScrollTrigger.create({ trigger: art, start: 'top 72%', onEnter: function () { build(0).timeScale(1).play(); }, onLeaveBack: function () { build(0).pause().progress(0); } });
      if (flow.getBoundingClientRect().top < window.innerHeight * .5) build(0).progress(1);
      // re-measure when the heading changes height (web fonts landing, the counter wrapping on narrow iPads)
      var headEl = document.querySelector('.flow-head'), headH = headEl.offsetHeight, rT;
      var reflow = function () { var h = headEl.offsetHeight; if (h === headH) return; headH = h; clearTimeout(rT); rT = setTimeout(function () { ScrollTrigger.refresh(); }, 120); };
      if ('ResizeObserver' in window) new ResizeObserver(reflow).observe(headEl);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { headH = -1; reflow(); });
    } else render(1);
    return { layout: layout, render: render };
  })();
  var bStage = brand.querySelector('.stage'), bGrid = brand.querySelector('.grid');
  function fitBrand() {
    if (!bStage || !bGrid) return;
    if (window.innerWidth <= 820) {
      // phones: size the phone so roughly its top half fits under the copy; the rest runs off the bottom edge
      bGrid.style.transform = '';
      var phone = bGrid.querySelector('.phone'), copy = bGrid.firstElementChild;
      if (!phone || !copy) return;
      var gap = parseFloat(getComputedStyle(bGrid).rowGap) || 18;
      var pk = bGrid.querySelector('.brief-pick'), pkh = pk ? pk.offsetHeight + 10 : 0;   // the brand picker sits above the phone
      var left = bStage.getBoundingClientRect().bottom - copy.getBoundingClientRect().bottom - gap - pkh;
      var pw = Math.max(220, Math.min(window.innerWidth * .8, 300, left / (2.0556 * .55)));
      phone.style.setProperty('--pw', pw.toFixed(1) + 'px');
      return;
    }
    var cs = getComputedStyle(bStage), room = bStage.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom) - 24;
    var k = Math.min(1, room / bGrid.offsetHeight);
    bGrid.style.transform = k < .995 ? 'scale(' + k.toFixed(3) + ')' : '';
  }
  fitBrand();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitBrand);
  if (!reduce) ScrollTrigger.addEventListener('refresh', fitBrand);
  var ticking = false;
  function frame() {
    ticking = false;
    heroFrame(hero ? prog(hero) : 0); brandFrame(prog(brand)); barFrame();
  }
  function req() { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }
  window.addEventListener('scroll', req, { passive: true });
  window.addEventListener('resize', function () { req(); fitBrand(); });
  frame();


  // Specs components: tick rows (the Specs section is not on the page right now)
  if ($('kp-ticks') && $('ts-scale')) (function () {
    var t = '', n = 60, lit = 42;
    for (var i = 0; i < n; i++) { var x = 1 + i * (298 / (n - 1)); t += '<line x1="' + x + '" x2="' + x + '" y1="1" y2="17" stroke="' + (i < lit ? '#FBFBFA' : '#3A3A37') + '" stroke-width="1.25"/>'; }
    $('kp-ticks').innerHTML = t;
    var u = '', m = 41;
    for (var j = 0; j < m; j++) { var xx = 1 + j * (298 / (m - 1)), tall = j % 5 === 0; u += '<line x1="' + xx + '" x2="' + xx + '" y1="' + (tall ? 8 : 16) + '" y2="36" stroke="#8E8E8A" stroke-width="1"/>'; }
    u += '<line x1="164" x2="164" y1="0" y2="44" style="stroke:var(--led)" stroke-width="2"/>';
    $('ts-scale').innerHTML = u;
  })();

  // product grid click-throughs
  document.querySelectorAll('[data-open]').forEach(function (b) {
    b.addEventListener('click', function () { var d = $(b.dataset.open); if (d.showModal) d.showModal(); else d.setAttribute('open', ''); });
  });
  document.querySelectorAll('dialog.sheet').forEach(function (d) {
    d.querySelector('.close').addEventListener('click', function () { d.close(); });
    d.addEventListener('click', function (e) { if (e.target === d) d.close(); });
  });
}
