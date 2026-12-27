// The Breadboard and Perfboard tabs of the wiring layout, each with and without encoders.
// Shared by src/components/WiringLayout.js and the artifact.
import {panelHTML, boardPartsHTML} from './wiringLayout/model.js';
import {breadboardSVG, breadboardList, breadboardFix} from './breadboardDrawing.js';
import {perfboardSVG, perfboardList} from './perfboardDrawing.js';

export const BOARD_TABS = {breadboard: 'Breadboard', perfboard: 'Perfboard'};
const TAP = ' Every coloured lead is a wire: tap it.';
const HINT = {
  'breadboard-first': 'Breadboard without encoders (the first build). Column 1 on the left, rows a–e on top; only the bottom half and the bottom blue (−) rail are used. Shaded strips are the metal inside: legs in the same strip are connected.' + TAP,
  'breadboard-final': 'Breadboard with encoders. The bottom half is the same as without; the top half holds the 8 encoder pull-ups, the top red rail is 3V3 and the top blue rail is GND (joined to the bottom one by J1). Same wires as the perfboard, pushed in instead of soldered.' + TAP,
  'perfboard-first': 'Perfboard without encoders: the first build, soldered instead of on a breadboard. Only the GND rail, the 4 PWM pull-downs and the battery divider; the encoder section stays empty until later.' + TAP,
  'perfboard-final': 'Perfboard with encoders (the final build). Seen from the front (parts side), terminals at the top. Silver lines are bare wire on the back, seen through the board.' + TAP,
};

export function boardView(view, ver) {
  const enc = ver === 'final';
  const bb = view === 'breadboard';
  return {
    svg: () => (bb ? breadboardSVG(enc) : perfboardSVG(enc)),
    hint: HINT[view + '-' + ver],
    verLabels: {first: 'Without encoders', final: 'With encoders'},
    // Nothing selected: every wire on the board. A wire or part: its details, from the build whose wires the board carries.
    panel: (sel, guide) => {
      if (!sel) return (bb ? breadboardList(enc) : perfboardList(enc)).replace(/(<\/p><p class="note">)/, '</p>' + `<div class="why">${boardPartsHTML(view, enc)}</div>` + '<p class="note">');
      if (sel.t === 'k') return panelHTML(sel, ver, guide);
      const h = panelHTML(sel, bb && !enc ? 'first' : 'final', guide);
      return bb && enc ? breadboardFix(h) : h;
    },
  };
}
