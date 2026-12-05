import React from 'react';
import Link from '@docusaurus/Link';
import {useActiveVersion} from '@docusaurus/plugin-content-docs/client';
import {useTicks} from './store';
import {partsTotals} from './PartsList';

function Meter({label, done, total, children}) {
  const pct = total ? Math.round((done / total) * 100) : 0;
  return (
    <div className="jr-meter">
      <div className="row">
        <span>{label}</span>
        <span>
          {done} / {total} · {pct}%
        </span>
      </div>
      <div className="bar" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
        <div className="fill" style={{width: pct + '%'}} />
      </div>
      {children}
    </div>
  );
}

export default function Progress({version, parts, wiring, stages}) {
  const {ticks, reset} = useTicks(version);
  const active = useActiveVersion(undefined);
  const pathOf = (docId) => active?.docs.find((d) => d.id === docId)?.path;
  const p = partsTotals(parts, ticks);
  const wires = wiring.filter((r) => !r.g);
  const wiresDone = wires.filter((r) => ticks['wire:' + r.id]).length;
  const stagesDone = stages.filter((s) => ticks['stage:' + s.n]).length;
  const next = stages.find((s) => !ticks['stage:' + s.n]);

  return (
    <div>
      <Meter label="Build stages passed" done={stagesDone} total={stages.length} />
      <table className="jr-table">
        <thead>
          <tr><th></th><th>Stage</th><th>Status</th></tr>
        </thead>
        <tbody>
          {stages.map((s) => {
            const ok = !!ticks['stage:' + s.n];
            return (
              <tr key={s.n}>
                <td className="id">{s.n}</td>
                <td>
                  {pathOf(s.doc) ? <Link to={pathOf(s.doc)}>{s.title}</Link> : s.title}
                </td>
                <td>{ok ? '✅ Passed' : next === s ? '👉 Next' : '—'}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <Meter label="Parts ordered" done={p.done} total={p.count} />
      <Meter label="Wires connected" done={wiresDone} total={wires.length} />
      <p style={{fontSize: '.9rem', color: 'var(--jr-muted)'}}>
        Ticks are saved in this browser only, separately for each rover version.{' '}
        <button
          className="button button--sm button--outline button--secondary"
          onClick={() => {
            if (window.confirm('Clear every tick for this version in this browser?')) reset();
          }}>
          Reset this version
        </button>
      </p>
    </div>
  );
}
