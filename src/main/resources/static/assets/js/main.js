/*!
 * Lantern — Bootstrap 6 hotel & resort template (잉글랜드 캠핑장에서 쓰는 것만 남김)
 */

import { initBase, onReady } from './base.js'

/* The booking bar straddles the hero seam. Once it scrolls out of view a
   compact version docks to the top — IntersectionObserver rather than a scroll
   handler so it costs nothing while idle.
   (메인 예약 바 #bookBar 가 화면 밖으로 나가면 위에 작은 바 #bookDock 을 붙임) */
const initBookDock = () => {
    const bar = document.getElementById('bookBar')
    const dock = document.getElementById('bookDock')
    if (!bar || !dock) return

    // 바가 "위로" 지나갔을 때만 작은 바를 붙임 (boundingClientRect.top < 0)
    // → 예약 바가 아직 화면 아래쪽에 있는 첫 화면에서는 안 붙음
    new IntersectionObserver(
        ([entry]) => dock.classList.toggle('is-docked',
            !entry.isIntersecting && entry.boundingClientRect.top < 0),
        { rootMargin: '-80px 0px 0px 0px', threshold: 0 },
    ).observe(bar)

    dock.querySelector('[data-scroll-top]')?.addEventListener('click', (e) => {
        e.preventDefault()
        bar.scrollIntoView({ behavior: 'smooth', block: 'center' })
        bar.querySelector('input')?.focus({ preventScroll: true })
    })
}

/* 메인 예약 바 접기·펼치기 (12-02)
   - 맨 위(40px 안쪽)면 접힘(한 줄), 조금이라도 내리면 펼침, 다시 맨 위로 오면 접힘
   - 한 줄을 눌러서 연 경우엔 맨 위로 돌아와도 안 접음
   - 접혔을 때는 안쪽 예약처 링크로 Tab 이동이 안 되게 inert */
const initBookFold = () => {
    const wrap = document.querySelector('.book-bar-wrap')
    const summary = wrap?.querySelector('.book-summary')
    const more = document.getElementById('bookMore')
    if (!wrap || !summary || !more) return

    let keepOpen = false

    const setFolded = (folded) => {
        wrap.classList.toggle('is-folded', folded)
        more.inert = folded
        summary.setAttribute('aria-expanded', String(!folded))
    }

    const update = () => setFolded(!keepOpen && window.scrollY < 40)

    summary.addEventListener('click', () => {
        keepOpen = true
        update()
        // 한 줄이 사라지니까 키보드 사용자는 첫 예약처 로고로 이동
        more.querySelector('a')?.focus({ preventScroll: true })
    })

    window.addEventListener('scroll', update, { passive: true })
    update()
}

onReady(() => {
    initBase()
    initBookDock()
    initBookFold()
})