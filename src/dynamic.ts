// Effets dynamiques AJFIC : reveal, split, count, tilt, parallax, pin, hscroll
// Retourne une fonction de nettoyage (à appeler au démontage / changement de page).

export function initAjficDynamic(): () => void {
  const cleanups: Array<() => void> = []
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  // ── data-reveal + data-split ───────────────────────────────────────────────
  document.querySelectorAll<HTMLElement>('[data-split]:not([data-split-done])').forEach(el => {
    if (el.children.length > 0) return // on ne split que le texte brut
    const text = el.textContent ?? ''
    el.setAttribute('data-split-done', '')
    el.innerHTML = text
      .split(' ')
      .filter(Boolean)
      .map((w, i) => `<span class="split-word" style="--wi:${i}">${w}</span>`)
      .join(' ')
  })

  const revealObserver = new IntersectionObserver(
    entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('revealed')
          revealObserver.unobserve(e.target)
        }
      })
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
  )
  document
    .querySelectorAll('[data-reveal]:not(.revealed), [data-split]:not(.revealed)')
    .forEach(el => revealObserver.observe(el))
  cleanups.push(() => revealObserver.disconnect())

  // ── data-count ─────────────────────────────────────────────────────────────
  const countObserver = new IntersectionObserver(
    entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return
        const el = e.target as HTMLElement
        countObserver.unobserve(el)
        const target = parseInt(el.dataset.count ?? '0', 10)
        const suffix = el.dataset.suffix ?? ''
        const pad = parseInt(el.dataset.pad ?? '0', 10)
        const dur = 1600
        const start = performance.now()
        const tick = (t: number) => {
          const p = Math.min(1, (t - start) / dur)
          const eased = 1 - Math.pow(1 - p, 3)
          el.textContent = String(Math.round(target * eased)).padStart(pad, '0') + suffix
          if (p < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
      })
    },
    { threshold: 0.4 }
  )
  document.querySelectorAll('[data-count]').forEach(el => countObserver.observe(el))
  cleanups.push(() => countObserver.disconnect())

  if (!reduced) {
    // ── tilt ─────────────────────────────────────────────────────────────────
    document.querySelectorAll<HTMLElement>('.tilt').forEach(el => {
      const move = (e: MouseEvent) => {
        const r = el.getBoundingClientRect()
        const x = (e.clientX - r.left) / r.width - 0.5
        const y = (e.clientY - r.top) / r.height - 0.5
        el.style.transform = `perspective(800px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) scale(1.02)`
      }
      const leave = () => {
        el.style.transform = ''
      }
      el.addEventListener('mousemove', move)
      el.addEventListener('mouseleave', leave)
      cleanups.push(() => {
        el.removeEventListener('mousemove', move)
        el.removeEventListener('mouseleave', leave)
      })
    })

    // ── parallax / pin / hscroll (un seul handler scroll) ────────────────────
    const layers = Array.from(document.querySelectorAll<HTMLElement>('.parallax__layer'))
    const pins = Array.from(document.querySelectorAll<HTMLElement>('[data-pin]')).map(pin => ({
      pin,
      media: pin.querySelector<HTMLElement>('.pin__media img'),
      title: pin.querySelector<HTMLElement>('.pin__title'),
      steps: Array.from(pin.querySelectorAll<HTMLElement>('.pin__step')),
      counter: pin.querySelector<HTMLElement>('.pin__counter'),
    }))
    const hscrolls = Array.from(document.querySelectorAll<HTMLElement>('[data-hscroll]'))
      .map(sec => ({ sec, track: sec.querySelector<HTMLElement>('.hscroll__track') }))
      .filter(h => h.track)

    const clamp01 = (v: number) => Math.min(1, Math.max(0, v))
    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        ticking = false
        const vh = window.innerHeight
        const vw = window.innerWidth

        layers.forEach(layer => {
          const speed = parseFloat(layer.dataset.parallax ?? '0.2')
          const parent = layer.closest('.parallax') as HTMLElement | null
          if (!parent) return
          const rect = parent.getBoundingClientRect()
          if (rect.bottom < 0 || rect.top > vh) return
          const center = rect.top + rect.height / 2 - vh / 2
          layer.style.transform = `translateY(${-center * speed}px)`
        })

        pins.forEach(({ pin, media, title, steps, counter }) => {
          const rect = pin.getBoundingClientRect()
          if (rect.bottom < 0 || rect.top > vh) return
          const p = clamp01(-rect.top / (rect.height - vh || 1))
          if (media) {
            media.style.transform = `scale(${1 + p * 0.18})`
            media.style.filter = `brightness(${1 - p * 0.45})`
          }
          if (title) {
            title.style.transform = `translateY(${-p * 80}px)`
            title.style.opacity = String(Math.max(0, 1 - p * 1.6))
          }
          const idx = Math.min(steps.length - 1, Math.floor(p * steps.length))
          steps.forEach((s, i) => s.classList.toggle('active', i === idx))
          if (counter) {
            counter.textContent = `${String(idx + 1).padStart(2, '0')} / ${String(steps.length).padStart(2, '0')}`
          }
        })

        hscrolls.forEach(({ sec, track }) => {
          if (!track) return
          const rect = sec.getBoundingClientRect()
          if (rect.bottom < 0 || rect.top > vh) return
          const p = clamp01(-rect.top / (rect.height - vh || 1))
          const maxX = track.scrollWidth - vw
          track.style.transform = `translateX(${-p * Math.max(0, maxX)}px)`
        })
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    onScroll()
    cleanups.push(() => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    })
  }

  return () => cleanups.forEach(fn => fn())
}
