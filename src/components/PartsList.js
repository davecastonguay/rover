import React from 'react';
import Link from '@docusaurus/Link';
import {useTicks} from './store';

const fmt = (v) => '$' + v.toLocaleString('en-CA', {maximumFractionDigits: 0});

export function partsTotals(parts, ticks) {
  const items = parts.filter((p) => !p.g && !p.opt);
  const total = items.reduce((s, p) => s + p.q * p.p, 0);
  const got = items.filter((p) => ticks['part:' + p.id]);
  return {
    count: items.length,
    done: got.length,
    total,
    ordered: got.reduce((s, p) => s + p.q * p.p, 0),
  };
}

export default function PartsList({parts, version}) {
  const {ticks, set} = useTicks(version);
  const t = partsTotals(parts, ticks);
  return (
    <>
      <div className="jr-totals">
        <span>Estimated total <b>{fmt(t.total)}</b></span>
        <span>Ordered <b>{t.done} / {t.count}</b> items · {fmt(t.ordered)}</span>
        <span>Left to order <b>{fmt(t.total - t.ordered)}</b></span>
      </div>
      <table className="jr-table">
        <thead>
          <tr>
            <th></th><th>Part</th><th className="num">Qty</th><th className="num">Approx. CAD</th>
            <th>Must-have spec</th><th>Where</th>
          </tr>
        </thead>
        <tbody>
          {parts.map((it, i) => {
            if (it.g)
              return (
                <tr className="group" key={'g' + i}>
                  <td colSpan={6}>{it.g}</td>
                </tr>
              );
            const id = 'part:' + it.id;
            const done = !!ticks[id];
            return (
              <tr key={it.id} className={done ? 'done' : ''}>
                <td className="chk">
                  <input
                    type="checkbox"
                    id={id}
                    checked={done}
                    aria-label={'Ordered: ' + it.n}
                    onChange={(e) => set(id, e.target.checked)}
                  />
                </td>
                <td>
                  <label htmlFor={id}>{it.n}</label>
                  {it.crit && <span className="jr-tag crit">critical</span>}
                  {it.opt && <span className="jr-tag">optional</span>}
                  <Link className="jr-whatis" to={'/book/parts-guide#' + it.id} title="What is this part and what is it for?">
                    what is it?
                  </Link>
                </td>
                <td className="num">{it.q}</td>
                <td className="num">{fmt(it.q * it.p)}</td>
                <td>{it.spec}</td>
                <td>
                  <a href={it.u} target="_blank" rel="noopener noreferrer">{it.w}</a>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </>
  );
}
