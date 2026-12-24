import React, {useState} from 'react';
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

const BUILDS = [['all', 'Everything for V1'], ['first', 'First build only']];
export const forBuild = (parts, build) => parts.filter((p) => build !== 'first' ? true : p.b !== 'final');

export default function PartsList({parts: all, version, build: startBuild = 'all'}) {
  const {ticks, set} = useTicks(version);
  const [build, setBuild] = useState(startBuild);
  const parts = forBuild(all, build);
  const t = partsTotals(parts, ticks);
  return (
    <>
      <div className="jr-build-seg" role="group" aria-label="Which build">
        {BUILDS.map(([b, l]) => <button key={b} aria-pressed={build === b} onClick={() => setBuild(b)}>{l}</button>)}
      </div>
      {build === 'first' && <p className="jr-build-note">The first build: no encoders wired, a breadboard instead of the perfboard. The perfboard is hidden; the specs below say what the first build needs.</p>}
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
                  {it.b === 'final' && <span className="jr-tag">final build</span>}
                  {it.b === 'first' && <span className="jr-tag">first build</span>}
                  <Link className="jr-whatis" to={'/book/parts-guide#' + it.id} title="What is this part and what is it for?">
                    what is it?
                  </Link>
                </td>
                <td className="num">{it.q}</td>
                <td className="num">{fmt(it.q * it.p)}</td>
                <td>{build === 'first' && it.s1 ? it.s1 : it.spec}</td>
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
