/**
 * Annotations drawn into the page before a capture: a thick ring around the thing to press,
 * an arrow pointing at it, an optional numbered badge and an optional short label.
 * Colours are the design tokens ("the marker": amber with an ink line, DESIGN.md), so a
 * screenshot points at things the way the site itself does. Words come from locales/<lang>.json.
 */
import type { Locator, Page } from '@playwright/test';
import type { Colors } from './tokens.ts';

export type Side = 'left' | 'right' | 'top' | 'bottom';

export interface Mark {
  /** What to point at. */
  target: Locator;
  /** Draw an arrow (true = from the side with the most room, or name the side it comes from). */
  arrow?: boolean | Side;
  /** A numbered badge on the ring (1, 2, 3 … for "first this, then that"). */
  badge?: number;
  /** A short label at the end of the arrow, e.g. t('capture.pressHere'). */
  label?: string;
  /** Room between the thing and the ring, in CSS pixels. Default 8. */
  pad?: number;
  /** Ring the content only (text, icons), not the whole width of a block element. */
  fit?: boolean;
  /** false: no ring, only the badge / arrow (for things close together, like form fields). */
  ring?: boolean;
}

interface Box {
  x: number;
  y: number;
  width: number;
  height: number;
}

const LAYER = 'data-capture-layer';

/** Scroll so the target sits in the middle of the screen (or at its start / end). */
export async function bringIntoView(target: Locator, block: 'start' | 'center' | 'end' = 'center'): Promise<void> {
  await target.evaluate((el, block) => el.scrollIntoView({ block, inline: 'nearest', behavior: 'instant' }), block);
}

/** Draw marks on the page. Call clearMarks() before the next interaction. */
export async function drawMarks(page: Page, marks: Mark[], colors: Colors, font: string): Promise<void> {
  const boxes: { box: Box; mark: Omit<Mark, 'target'> }[] = [];
  for (const { target, ...mark } of marks) {
    const box = mark.fit
      ? await target.evaluate((el) => {
          const range = document.createRange();
          range.selectNodeContents(el);
          const r = range.getBoundingClientRect();
          return { x: r.x, y: r.y, width: r.width, height: r.height };
        })
      : await target.boundingBox();
    if (!box?.width) throw new Error(`capture: cannot point at ${target}, it is not visible`);
    boxes.push({ box, mark });
  }
  await page.evaluate(
    ({ boxes, colors, font, layerAttr }) => {
      const vw = document.documentElement.clientWidth;
      const vh = window.innerHeight;
      const layer = document.createElement('div');
      layer.setAttribute(layerAttr, '');
      Object.assign(layer.style, { position: 'fixed', inset: '0', zIndex: '2147483647', pointerEvents: 'none' });
      const ns = 'http://www.w3.org/2000/svg';
      const ring = 7; // amber band, CSS px
      const line = 3; // ink line on both sides of the band
      for (const { box, mark } of boxes) {
        const pad = mark.pad ?? 8;
        const r = {
          x: box.x - pad - ring - line,
          y: box.y - pad - ring - line,
          w: box.width + 2 * (pad + ring + line),
          h: box.height + 2 * (pad + ring + line),
        };
        const el = document.createElement('div');
        if (mark.ring === false) el.style.display = 'none';
        Object.assign(el.style, {
          position: 'absolute',
          left: `${r.x}px`,
          top: `${r.y}px`,
          width: `${r.w}px`,
          height: `${r.h}px`,
          boxSizing: 'border-box',
          border: `${ring}px solid ${colors.marker}`,
          borderRadius: `${Math.min(28, r.h / 2)}px`,
          boxShadow: `0 0 0 ${line}px ${colors.ink}, inset 0 0 0 ${line}px ${colors.ink}`,
        });
        layer.append(el);

        if (mark.arrow) {
          const room = { left: r.x, right: vw - (r.x + r.w), top: r.y, bottom: vh - (r.y + r.h) };
          const side =
            typeof mark.arrow === 'string'
              ? mark.arrow
              : ((Object.entries(room).sort((a, b) => b[1] - a[1])[0]?.[0] ?? 'left') as 'left' | 'right' | 'top' | 'bottom');
          const len = Math.max(60, Math.min(130, room[side] - 24));
          // Tip touches the ring, the arrow points inward from `side`.
          const cx = r.x + r.w / 2;
          const cy = r.y + r.h / 2;
          const tip: [number, number] = (
            {
              left: [r.x - 6, cy],
              right: [r.x + r.w + 6, cy],
              top: [cx, r.y - 6],
              bottom: [cx, r.y + r.h + 6],
            } satisfies Record<string, [number, number]>
          )[side];
          const angle = { left: 0, right: 180, top: 90, bottom: -90 }[side];
          const svg = document.createElementNS(ns, 'svg');
          const size = len + 20;
          svg.setAttribute('width', String(size));
          svg.setAttribute('height', String(size));
          svg.setAttribute('viewBox', `${-size / 2} ${-size / 2} ${size} ${size}`);
          Object.assign(svg.style, {
            position: 'absolute',
            left: `${tip[0] - size / 2}px`,
            top: `${tip[1] - size / 2}px`,
            overflow: 'visible',
          });
          const g = document.createElementNS(ns, 'g');
          // Drawn pointing right with the tip at (0,0), then rotated so it comes from `side`.
          g.setAttribute('transform', `rotate(${angle})`);
          const head = 34;
          const shaft = 9;
          const path = document.createElementNS(ns, 'path');
          path.setAttribute(
            'd',
            `M0 0 L${-head} ${-head * 0.75} L${-head} ${-shaft} L${-len} ${-shaft} L${-len} ${shaft} L${-head} ${shaft} L${-head} ${head * 0.75} Z`,
          );
          path.setAttribute('fill', colors.marker);
          path.setAttribute('stroke', colors.ink);
          path.setAttribute('stroke-width', String(line));
          path.setAttribute('stroke-linejoin', 'round');
          g.append(path);
          svg.append(g);
          layer.append(svg);

          if (mark.label) {
            const tail: [number, number] = (
              {
                left: [tip[0] - len, tip[1]],
                right: [tip[0] + len, tip[1]],
                top: [tip[0], tip[1] - len],
                bottom: [tip[0], tip[1] + len],
              } satisfies Record<string, [number, number]>
            )[side];
            const label = document.createElement('div');
            label.textContent = mark.label;
            Object.assign(label.style, {
              position: 'absolute',
              font: `700 22px/1.2 ${font}`,
              color: colors.ink,
              background: colors.card,
              border: `${line}px solid ${colors.ink}`,
              borderRadius: '12px',
              padding: '8px 14px',
              whiteSpace: 'nowrap',
              visibility: 'hidden',
            });
            layer.append(label);
            document.documentElement.append(layer);
            const lw = label.offsetWidth;
            const lh = label.offsetHeight;
            let lx = { left: tail[0] - lw - 4, right: tail[0] + 4, top: tail[0] - lw / 2, bottom: tail[0] - lw / 2 }[side];
            let ly = { left: tail[1] - lh / 2, right: tail[1] - lh / 2, top: tail[1] - lh - 4, bottom: tail[1] + 4 }[side];
            lx = Math.max(6, Math.min(vw - lw - 6, lx));
            ly = Math.max(6, Math.min(vh - lh - 6, ly));
            Object.assign(label.style, { left: `${lx}px`, top: `${ly}px`, visibility: 'visible' });
          }
        }

        if (mark.badge !== undefined) {
          // On the ring's left edge, half outside, so it never covers what the ring shows.
          const d = 40;
          const badge = document.createElement('div');
          badge.textContent = String(mark.badge);
          Object.assign(badge.style, {
            position: 'absolute',
            left: `${Math.max(3, Math.min(vw - d - 3, r.x - d / 2 - 4))}px`,
            top: `${Math.max(3, Math.min(vh - d - 3, r.y + r.h / 2 - d / 2))}px`,
            width: `${d}px`,
            height: `${d}px`,
            boxSizing: 'border-box',
            borderRadius: '50%',
            background: colors.marker,
            border: `${line}px solid ${colors.ink}`,
            color: colors.ink,
            font: `800 24px/1 ${font}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          });
          layer.append(badge);
        }
      }
      document.documentElement.append(layer);
    },
    { boxes, colors, font, layerAttr: LAYER },
  );
}

export async function clearMarks(page: Page): Promise<void> {
  await page.evaluate(
    (attr) =>
      document.querySelectorAll(`[${attr}]`).forEach((el) => {
        el.remove();
      }),
    LAYER,
  );
}
