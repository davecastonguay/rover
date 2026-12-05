import React from 'react';
import {useTicks} from './store';

/** The "Done when" test at the end of a stage, with a tick box that feeds the Progress page. */
export default function StageDone({version, stage, children}) {
  const {ticks, set} = useTicks(version);
  const id = 'stage:' + stage;
  return (
    <div className="jr-done">
      <label>
        <input type="checkbox" checked={!!ticks[id]} onChange={(e) => set(id, e.target.checked)} />
        <span>
          <b>Done when:</b> {children}
        </span>
      </label>
    </div>
  );
}
