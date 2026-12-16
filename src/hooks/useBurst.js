import { useLayoutEffect } from 'react'

/**
 * Moves every `[data-burst]` element inside `containerRef` from the center of
 * `anchorRef` to wherever the layout put it.
 *
 * - Add a new item: just give any element `data-burst` inside the container.
 *   No props, no list to update.
 * - Positions are measured live when `active` turns true, so changing the
 *   layout (CSS, breakpoints, more/fewer items) needs no changes here.
 * - Stagger order = DOM order (override per item with style={{'--bi': n}}).
 */
export function useBurst(containerRef, anchorRef, active) {
  useLayoutEffect(() => {
    const box = containerRef.current
    const anchor = anchorRef.current
    if (!active || !box || !anchor) return

    const a = anchor.getBoundingClientRect()
    const ax = a.left + a.width / 2
    const ay = a.top + a.height / 2

    box.querySelectorAll('[data-burst]').forEach((el, i) => {
      const r = el.getBoundingClientRect()
      el.style.setProperty('--bx', `${ax - (r.left + r.width / 2)}px`)
      el.style.setProperty('--by', `${ay - (r.top + r.height / 2)}px`)
      if (!el.style.getPropertyValue('--bi')) el.style.setProperty('--bi', i)
      el.classList.add('burst-go')
    })
  }, [active, containerRef, anchorRef])
}