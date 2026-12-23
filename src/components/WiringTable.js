import React from 'react';
import {useTicks} from './store';

// rows: {g: "group title"} or {id, from, to, wire, notes, span?}
// notes may contain simple HTML (<b>, <code>) from the build book.
export default function WiringTable({rows, version}) {
  const {ticks, set} = useTicks(version);
  return (
    <table className="jr-table">
      <thead>
        <tr><th></th><th>ID</th><th>From</th><th>To</th><th>Wire</th><th>How it connects</th><th>Notes</th></tr>
      </thead>
      <tbody>
        {rows.map((r, i) => {
          if (r.g)
            return (
              <tr className="group" key={'g' + i}>
                <td colSpan={7} dangerouslySetInnerHTML={{__html: r.g}} />
              </tr>
            );
          const id = 'wire:' + r.id;
          const done = !!ticks[id];
          return (
            <tr key={r.id} className={done ? 'done' : ''}>
              <td className="chk">
                <input
                  type="checkbox"
                  checked={done}
                  aria-label={'Connected: ' + r.id}
                  onChange={(e) => set(id, e.target.checked)}
                />
              </td>
              <td className="id">{r.id}</td>
              <td>{r.from}</td>
              <td>{r.to}</td>
              <td>{r.wire}</td>
              <td>{r.how || ''}</td>
              <td dangerouslySetInnerHTML={{__html: r.notes || ''}} />
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
