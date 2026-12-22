// Light or dark. Without a choice the page follows the system.
const root = document.documentElement
const de = root.lang === 'de'
document.getElementById('theme').addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'night' ? 'day' : 'night'
  try {
    localStorage.setItem('theme', root.dataset.theme)
  } catch {}
})
// The other language: once chosen, it stays chosen.
for (const a of document.querySelectorAll('a[hreflang]')) {
  a.addEventListener('click', () => {
    try {
      localStorage.setItem('lang', a.hreflang)
    } catch {}
  })
}
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
  try {
    if (localStorage.getItem('theme')) return
  } catch {}
  root.dataset.theme = e.matches ? 'night' : 'day'
})

// The skyline: what is left on each of the next two years' days, for a made-up household.
const hero = document.querySelector('.hero')
if (hero) {
  const LEFT = [
    925, 861, 661, 646, 640, 623, 527, 327, 282, 282, 282, 2922, 2922, 2922, 2922, 2007, 1807, 1721,
    1530, 1484, 1478, 1472, 1421, 1221, 1221, 1067, 1061, 1055, 1049, 1208, 1008, 1008, 988, 982,
    961, 956, 894, 694, 694, 688, 682, 676, 3311, 3260, 3060, 3060, 2184, 2178, 2086, 2081, 1990,
    1790, 1790, 1784, 1778, 1772, 1767, 1716, 1516, 1516, 1719, 1714, 1708, 1688, 1637, 1422, 1422,
    1405, 1400, 1394, 1388, 1337, 1137, 3777, 2962, 2956, 2864, 2858, 2767, 2567, 2567, 2562, 2556,
    2550, 2544, 2493, 2293, 2293, 2497, 2491, 2485, 2465, 2415, 2200, 2200, 2183, 2177, 2171, 2166,
    2121, 1921, 4561, 4561, 4555, 4549, 3733, 3682, 3396, 3396, 3351, 3345, 3339, 3333, 3282, 3082,
    3082, 3077, 3071, 3065, 3269, 3218, 3018, 3004, 2998, 2977, 2971, 2955, 2904, 2704, 2704, 2698,
    2692, 5326, 5321, 5070, 4260, 4260, 4168, 4162, 4117, 4117, 4066, 3866, 3866, 2616, 2616, 2616,
    2616, 2571, 2580, 2580, 2580, 2566, 2566, 2551, 2506, 2295, 2295, 2289, 2283, 2278, 2272, 4861,
    4661, 4661, 4655, 3840, 3834, 3742, 3691, 3451, 3451, 3445, 3440, 3434, 3428, 3377, 3177, 3177,
    3171, 3375, 3369, 3363, 3299, 3099, 3084, 3078, 3061, 3055, 3049, 2999, 2799, 2799, 5433, 5427,
    5421, 4605, 4555, 4269, 4269, 4223, 4217, 4211, 4205, 4155, 3955, 3955, 3949, 3943, 3937, 4141,
    4090, 3890, 3876, 3870, 3849, 3844, 3827, 3776, 3576, 3576, 3570, 3564, 6199, 6193, 6142, 5942,
    5132, 5126, 5035, 5029, 4983, 4932, 4732, 4732, 4726, 4721, 4715, 4709, 4658, 4458, 4668, 4662,
    4656, 4636, 4630, 4565, 4365, 4354, 4348, 4342, 4336, 4330, 4280, 6720, 6720, 6714, 6708, 5892,
    5886, 5750, 5550, 5510, 5504, 5498, 5492, 5486, 5436, 5236, 5236, 5230, 5224, 5428, 5422, 5371,
    5157, 5157, 5136, 5130, 5114, 5108, 5057, 4857, 4857, 4851, 7485, 7480, 7474, 6613, 6413, 6327,
    6321, 6276, 6270, 6264, 6213, 6013, 6013, 6007, 6002, 5996, 5990, 6149, 5949, 5949, 5929, 5923,
    5902, 5896, 5835, 5635, 5635, 5629, 5623, 5617, 8251, 8201, 8001, 8001, 7185, 7179, 7087, 7081,
    6991, 6791, 6791, 6785, 6779, 6773, 6767, 6717, 6517, 6517, 6720, 6714, 6709, 6689, 6638, 6423,
    6423, 6406, 6400, 6395, 6389, 6338, 6138, 8778, 8772, 8766, 7951, 7945, 7808, 7608, 7568, 7562,
    7557, 7551, 7545, 7494, 7294, 7294, 7288, 7283, 7486, 7480, 7429, 7215, 7215, 7195, 7189, 7172,
    7166, 6916, 6916, 6916, 6910, 9544, 9538, 9532, 9282, 8472, 8472, 8380, 8188, 8142, 8136, 8086,
    7886, 7886, 7880, 7874, 7868, 7862, 7812, 7821, 7821, 7815, 7795, 7790, 7769, 7718, 7507, 7507,
    7501, 7495, 7490, 7484, 10073, 9873, 9873, 9867, 9052, 9046, 8954, 8903, 8663, 8663, 8657, 8652,
    8646, 8640, 8589, 8389, 8389, 8383, 8587, 8581, 8575, 8510, 8310, 8295, 8290, 8273, 8267, 8261,
    8210, 8010, 8010, 10645, 10639, 9823, 9817, 9681, 9481, 9441, 9435, 9429, 9423, 9417, 9367,
    9167, 9167, 9161, 9155, 9359, 9353, 9302, 9088, 9088, 9067, 9061, 9045, 9039, 8988, 8788, 8788,
    8782, 11416, 11411, 11405, 11354, 10344, 10344, 10252, 10246, 10201, 10195, 10144, 9944, 9944,
    9938, 9932, 9927, 9921, 9876, 9885, 9885, 9885, 9865, 9860, 9839, 9788, 9577, 9577, 9571, 9565,
    9560, 9554, 12143, 11943, 11943, 11133, 11127, 11036, 11030, 10939, 10739, 10739, 10733, 10727,
    9472, 9466, 9415, 9215, 9215, 9419, 9413, 9407, 9387, 9336, 9121, 9121, 9105, 9099, 9093, 9093,
    9042, 8842, 11482, 11476, 11471, 11465, 10649, 10598, 10312, 10312, 10272, 10266, 10261, 10255,
    10204, 10004, 10004, 9998, 9992, 9987, 10190, 10139, 9939, 9925, 9920, 9899, 9893, 9876, 9825,
    9625, 9625, 9620, 9614, 12248, 12242, 12191, 11182, 11182, 11090, 11084, 11038, 11032, 10982,
    10782, 10782, 10776, 10770, 10764, 10758, 10708, 10717, 10717, 10711, 10691, 10686, 10665,
    10614, 10403, 10403, 10397, 10391, 10386, 10380, 12969, 12769, 12769, 12763, 11947, 11942,
    11850, 11799, 11559, 11559, 11553, 11547, 11542, 11536, 11485, 11285, 11285, 11279, 11483,
    11477, 11471, 11406, 11206, 11191, 11186, 11169, 11163, 11157, 11106, 10906, 10906, 13541,
    13535, 13529, 13523, 12663, 12463, 12377, 12371, 12325, 12319, 12313, 12263, 12063, 12063,
    12057, 12051, 12045, 12039, 12198, 11998, 11998, 11978, 11972, 11952, 11946, 11884, 11684,
    11684, 11678, 11672, 11667, 14301, 14250, 14050, 13240, 13234, 13148, 13142, 13097, 13046,
    12846, 12846, 12840, 12834, 12828, 12823, 12772, 12572, 12781, 12775, 12770, 12750, 12744,
    12678, 12478, 12467, 12461, 12456, 12450, 12444, 12393, 14833, 14833, 14827, 14827, 14012,
    14006, 13869, 13669, 13629, 13623, 13618, 13612, 13606, 13555, 13355, 13355, 13349, 13344,
    13547, 13541, 13490, 13276, 13276, 13256, 13250, 13233, 13227, 13177, 12977, 12977, 12971,
    15605, 15599, 15593, 14733, 14533, 14447, 14441, 14395, 14389, 14383, 14333, 14133, 14133,
    14127, 14121, 14115, 14109,
  ]
  const START = Date.UTC(2026, 11, 17)
  const DAY = 86_400_000
  const PHONE = 999
  const FLOOR = 300
  const BLOCK = 250
  const at = (y, m, d) => (Date.UTC(y, m, d) - START) / DAY
  const after = (line, day, cost) => line.map((x, i) => (i < day ? x : x - cost))
  // A washing machine and a PS5 are planned already.
  const plan = after(after(LEFT, at(2027, 1, 20), 549), at(2027, 2, 1), 799)
  const heat = (x) => [400, 900, 1700, 2600, 3500].filter((t) => x >= t).length
  const euro = (x) =>
    de
      ? Math.round(x).toLocaleString('de-DE') + '\u00a0€'
      : '€' + Math.round(x).toLocaleString('en-US')
  const date = new Intl.DateTimeFormat(de ? 'de-DE' : 'en-US', {
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  })

  const city = hero.querySelector('.city')
  // One column a week, one block for every 250 € left. On the first drawing they fall in one after another.
  city.innerHTML = '<span><b></b></span>'.repeat(52)
  let first = true
  const blocks = (box, n, week) => {
    while (box.querySelectorAll(':scope > i').length > n)
      box.querySelector(':scope > i:last-of-type').remove()
    for (let k = box.querySelectorAll(':scope > i').length; k < n; k++) {
      const block = document.createElement('i')
      block.style.animationDelay = first ? `${(0.3 + week * 0.025 + k * 0.03).toFixed(2)}s` : '0s'
      box.append(block)
    }
  }
  const says = hero.querySelector('.says')
  const drag = hero.querySelector('.drag')

  const show = () => {
    const day = Number(drag.value)
    const line = after(plan, day, PHONE)
    // The worst day of the year after buying it decides.
    const low = Math.min(...line.slice(day, day + 365))
    hero.classList.toggle('close', low >= 0 && low < FLOOR)
    hero.classList.toggle('debt', low < 0)
    ;[...city.children].forEach((column, week) => {
      const x = Math.min(...line.slice(week * 7, week * 7 + 7))
      blocks(column, Math.max(0, Math.min(19, Math.ceil(x / BLOCK))), week)
      blocks(column.querySelector('b'), x < 0 ? Math.min(3, Math.ceil(-x / BLOCK)) : 0, week)
      column.style.setProperty('--heat', `var(--z${heat(x)})`)
    })
    first = false
    hero.style.setProperty('--pos', (day / Number(drag.max)).toFixed(4))
    const enough = euro(Math.floor((low - 1) / 50) * 50)
    const text = de
      ? low >= FLOOR
        ? `Das passt. Du hast danach immer mehr als ${enough}.`
        : low >= 0
          ? 'Geht, aber nur knapp.'
          : `Dir fehlen dann bis zu ${euro(-low)}.`
      : low >= FLOOR
        ? `It fits. You always have more than ${enough} left.`
        : low >= 0
          ? 'It works, but only just.'
          : `You will be up to ${euro(-low)} short.`
    const when = date.format(START + day * DAY)
    says.innerHTML = de
      ? `<strong>Handy für 999\u00a0€ am ${when}:</strong> ${text}`
      : `<strong>A phone for €999 on ${when}:</strong> ${text}`
    drag.setAttribute('aria-valuetext', `${when}. ${text}`)
  }
  drag.addEventListener('input', show)
  show()
}

// Below the fold, the motion starts when it comes into view.
const waking = document.querySelectorAll('.wake')
if (waking.length && 'IntersectionObserver' in window) {
  const wake = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue
        e.target.classList.add('on')
        wake.unobserve(e.target)
      }
    },
    { rootMargin: '0px 0px -15%' },
  )
  waking.forEach((w) => wake.observe(w))
} else waking.forEach((w) => w.classList.add('on'))

// Install: one system at a time, the one of this computer first.
const tabs = [...document.querySelectorAll('[role=tab]')]
if (tabs.length) {
  const pick = (tab, focus) => {
    for (const t of tabs) {
      const on = t === tab
      t.setAttribute('aria-selected', on)
      t.tabIndex = on ? 0 : -1
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on
    }
    if (focus) tab.focus()
  }
  tabs.forEach((tab, n) => {
    tab.addEventListener('click', () => pick(tab))
    tab.addEventListener('keydown', (e) => {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
      if (step) pick(tabs[(n + step + tabs.length) % tabs.length], true)
    })
  })
  const system = navigator.userAgent
  pick(
    tabs[/Windows/.test(system) ? 1 : /Linux|X11/.test(system) && !/Android/.test(system) ? 2 : 0],
  )
}

// Guide: marks the chapter that is being read.
const links = [...document.querySelectorAll('.guide > nav > a')]
if (links.length) {
  const seen = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue
        for (const a of links) {
          if (a.hash !== '#' + e.target.id) {
            a.removeAttribute('aria-current')
            continue
          }
          a.setAttribute('aria-current', 'true')
          // The list is taller than most windows, so it follows along.
          const nav = a.parentElement
          nav.scrollTop = a.offsetTop - nav.clientHeight / 2
        }
      }
    },
    { rootMargin: '-20% 0px -70%' },
  )
  document.querySelectorAll('.chapter').forEach((c) => seen.observe(c))
}
