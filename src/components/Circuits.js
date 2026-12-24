import React from 'react';
import {CIRCUITS} from './wiringLayout/model';

/** The wiring explained circuit by circuit: the same text as "Follow a circuit" in the wiring layout. */
export default function Circuits() {
  return (
    <div className="jr-circuits">
      {CIRCUITS.map((k, i) => (
        <section key={k.id} className="jr-circuit">
          <h3 id={'circuit-' + k.id}>{i + 1}. {k.t}{k.only ? ' (final build)' : ''}</h3>
          <p>{k.what}</p>
          <table className="jr-table">
            <tbody>
              {k.steps.map(([id, t]) => (
                <tr key={id}><td><code>{id}</code></td><td>{t}</td></tr>
              ))}
            </tbody>
          </table>
          <p><b>Why:</b> {k.why}</p>
          <p><b>Check:</b> {k.check}</p>
        </section>
      ))}
    </div>
  );
}
