import React from 'react';
import {K, KIND_V, batterySenseHTML, boardPartsHTML} from './wiringLayout/model';

/** Every kind of wire in the box, with its voltage and what that means for the ESP32. Same text as the wiring layout panels. */
export function VoltageGuide() {
  return (
    <div className="jr-wl jr-explain">
      <table className="jr-table">
        <thead><tr><th>Wire colour in the drawings</th><th>Voltage</th><th>What it means</th></tr></thead>
        <tbody>
          {Object.entries(KIND_V).map(([k, [v, d]]) => (
            <tr key={k} className={'k-' + k}><td><p className="volt"><i />{K[k]}</p></td><td>{v}</td><td>{d}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** The battery-sense wire P13 explained, with its small divider drawing. */
export function BatterySense({top, bottom}) {
  return <div className="jr-wl jr-explain"><div className="why" dangerouslySetInnerHTML={{__html: batterySenseHTML(top, bottom)}} /></div>;
}

/** What each part on a board does, and why. board: 'breadboard' | 'perfboard'. */
export function BoardParts({board, enc}) {
  return <div className="jr-wl jr-explain"><div className="why" dangerouslySetInnerHTML={{__html: boardPartsHTML(board, !!enc)}} /></div>;
}
