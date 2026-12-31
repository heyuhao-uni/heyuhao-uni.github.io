// Loaded only by the public build, after the portfolio has initialized.
(() => {
  'use strict'
  const host = 'heyuhao-uni.github.io'
  const website = document.currentScript?.dataset.websiteId
  if (!website || location.origin !== 'https://' + host || window.top !== window ||
      navigator.globalPrivacyControl || navigator.doNotTrack === '1' ||
      window.doNotTrack === '1') return
  try {
    if (localStorage.getItem('umami.disabled')) return
  } catch { /* No browser storage required. */ }

  // Send only known page names, not raw URLs, search strings or fragments.
  const pages = new Map([
    ['#top', '/'], ['#news', '/news'], ['#cv', '/cv'],
    ['#papers', '/publications'], ['#projects', '/projects'], ['#awards', '/honours']
  ])
  const papers = new Set([...document.querySelectorAll('#papers article[id]')].map(el => el.id))
  const paperPage = document.querySelector('#paper-page')
  const header = document.querySelector('body > header')
  const gallery = document.querySelector('#gallery')
  const tracker = document.createElement('script')
  tracker.async = true
  tracker.src = 'https://cloud.umami.is/script.js'
  tracker.referrerPolicy = 'no-referrer'
  Object.assign(tracker.dataset, {
    websiteId: website, domains: host, autoTrack: 'false', doNotTrack: 'true',
    excludeSearch: 'true', excludeHash: 'true', fetchCredentials: 'omit'
  })

  let source = ''
  try {
    const from = new URL(document.referrer)
    if (from.origin !== location.origin && /^https?:$/.test(from.protocol)) source = from.origin
  } catch { /* Direct visits have no referrer. */ }

  const queue = []
  let ready = false
  function deliver(payload) {
    try {
      Promise.resolve(window.umami.track(payload)).catch(() => {})
    } catch { /* Analytics must never interrupt navigation. */ }
  }
  function send(payload) {
    const event = { website, hostname: host, language: navigator.language, ...payload }
    if (ready) deliver(event)
    else if (queue.length < 30) queue.push(event)
  }
  tracker.onload = () => {
    ready = true
    queue.splice(0).forEach(deliver)
  }
  tracker.onerror = () => { queue.length = 0 }

  function currentPaper() {
    if (paperPage.hidden) return ''
    const id = paperPage.querySelector('.back-to-papers')?.hash.slice(1)
    return papers.has(id) ? id : ''
  }
  function route() {
    const id = currentPaper()
    if (id) return '/publications/' + id
    return pages.get(header.querySelector('a[aria-current]')?.hash) || '/'
  }
  let page = ''
  let dwell
  function visit() {
    if (document.hidden) return
    const url = route()
    if (page === url) return
    send({ url, title: url === '/' ? 'Home' : url.slice(1), referrer: page || source })
    page = url
  }
  function scheduleVisit() {
    clearTimeout(dwell)
    // Passing a section on the way to another one isn't a visit.
    dwell = setTimeout(visit, currentPaper() ? 0 : 850)
  }
  new MutationObserver(scheduleVisit).observe(header, {
    subtree: true, attributes: true, attributeFilter: ['aria-current']
  })
  window.addEventListener('hashchange', scheduleVisit)
  requestAnimationFrame(() => requestAnimationFrame(visit))

  function action(name, data) {
    if (document.hidden) return
    visit()
    send({ name, url: page, data })
  }
  // One view per project per page load. Do not count automatic carousel changes.
  const viewed = new Set()
  const explored = new Set()
  const projectByImage = new Map()
  const timers = new Map()
  const visible = new Set()
  function recordProject(id) {
    if (!id || viewed.has(id) || document.hidden) return
    viewed.add(id)
    action('Project view', { project: id })
  }
  function explore(id) {
    if (!id || explored.has(id) || document.hidden) return
    recordProject(id)
    explored.add(id)
    action('Project gallery', { project: id })
  }
  function observeProject(el) {
    clearTimeout(timers.get(el))
    timers.delete(el)
    if (!document.hidden && visible.has(el) && !viewed.has(el.id)) {
      timers.set(el, setTimeout(() => recordProject(el.id), 1600))
    }
  }
  const views = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const el = entry.target
      if (entry.intersectionRatio >= 0.35) visible.add(el)
      else visible.delete(el)
      observeProject(el)
    }
  }, { threshold: 0.35 })
  for (const project of document.querySelectorAll('#projects article[id]')) {
    views.observe(project)
    for (const fig of project.querySelectorAll('figure[data-photos]')) {
      for (const key of fig.dataset.photos.split(' ')) projectByImage.set(key, project.id)
      new MutationObserver(([change]) => {
        if (change.oldValue !== fig.dataset.index) explore(project.id)
      }).observe(fig, { attributes: true, attributeOldValue: true, attributeFilter: ['data-index'] })
    }
  }
  new MutationObserver(() => {
    if (gallery.open) explore(projectByImage.get(gallery.querySelector('.viewer').dataset.image))
  }).observe(gallery, { attributes: true, attributeFilter: ['open'] })

  // Use fixed labels for links. Never transmit the mailto address or URL.
  const profiles = new Map([
    ['ai-cid.org', 'AiCID Lab'], ['scholar.google.com', 'Google Scholar'],
    ['orcid.org', 'ORCID'], ['www.researchgate.net', 'ResearchGate']
  ])
  function linkClick(event) {
    if (!event.isTrusted || event.defaultPrevented ||
        (event.type === 'auxclick' && event.button !== 1)) return
    const a = event.target.closest('a[href]')
    if (!a) return
    if (a.closest('.links')) {
      const link = a.protocol === 'mailto:' ? 'Email' : profiles.get(a.hostname)
      if (link) action('Profile link', { link })
    } else if (a.closest('.paper-links, #paper-links') && a.protocol === 'https:') {
      const paper = a.closest('article')?.id || currentPaper()
      if (papers.has(paper)) action('Publication link', { paper, link: a.classList.contains('doi') ? 'DOI' : 'Source' })
    }
  }
  document.addEventListener('click', linkClick)
  document.addEventListener('auxclick', linkClick)
  let visibleSince = document.hidden ? null : performance.now()
  function finish() {
    clearTimeout(dwell)
    if (visibleSince === null) return
    const seconds = Math.round((performance.now() - visibleSince) / 1000)
    visibleSince = null
    if (page && seconds >= 2) send({ name: 'Visible time', url: page, data: { seconds } })
  }
  function resume() {
    if (document.hidden || visibleSince !== null) return
    visibleSince = performance.now()
    scheduleVisit()
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) finish()
    else resume()
    visible.forEach(observeProject)
  })
  window.addEventListener('pagehide', finish)
  window.addEventListener('pageshow', resume)
  document.head.append(tracker)
})()
