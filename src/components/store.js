import {useEffect, useState, useCallback} from 'react';

// Progress is saved in this browser only (localStorage), one record per rover version.
const EVENT = 'jellyrover-store';
const keyFor = (version) => `jellyrover:${version}`;

export function readAll(version) {
  if (typeof window === 'undefined') return {};
  try {
    return JSON.parse(window.localStorage.getItem(keyFor(version)) || '{}') || {};
  } catch {
    return {};
  }
}

function writeAll(version, data) {
  try {
    window.localStorage.setItem(keyFor(version), JSON.stringify(data));
  } catch {
    /* storage full or blocked: ticks just won't persist */
  }
  window.dispatchEvent(new CustomEvent(EVENT, {detail: version}));
}

/** All ticks for one version, plus a setter. Re-renders when any component changes them. */
export function useTicks(version) {
  const [ticks, setTicks] = useState({});
  useEffect(() => {
    const load = () => setTicks(readAll(version));
    load();
    const onChange = (e) => {
      if (!e.detail || e.detail === version) load();
    };
    window.addEventListener(EVENT, onChange);
    window.addEventListener('storage', load);
    return () => {
      window.removeEventListener(EVENT, onChange);
      window.removeEventListener('storage', load);
    };
  }, [version]);

  const set = useCallback(
    (id, value) => {
      const all = readAll(version);
      if (value) all[id] = true;
      else delete all[id];
      writeAll(version, all);
    },
    [version],
  );

  const reset = useCallback(
    (prefix) => {
      const all = readAll(version);
      for (const k of Object.keys(all)) if (!prefix || k.startsWith(prefix)) delete all[k];
      writeAll(version, all);
    },
    [version],
  );

  return {ticks, set, reset};
}
