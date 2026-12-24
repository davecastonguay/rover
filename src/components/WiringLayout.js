import React, {useEffect, useMemo, useRef, useState} from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {K, C, GROUPS, VERSIONS, HINTS, CIRCUITS, boxSVG, roverSVG, sideSVG, highlight, panelHTML} from './wiringLayout/model';
import {breadboardSVG, breadboardList} from './breadboardDrawing';
import {perfboardSVG, perfboardList} from './perfboardDrawing';

const BOARDS = {
  breadboard: {ver: 'first', svg: breadboardSVG, list: breadboardList, hint: 'First build only. Column 1 on the left, rows a–e on top; only the bottom half and the blue (−) rail are used. Shaded strips are the metal inside: legs in the same strip are connected. Every coloured lead is a wire from “Inside the box”: tap it.'},
  perfboard: {ver: 'final', svg: perfboardSVG, list: perfboardList, hint: 'Final build only. Seen from the front (parts side), terminals at the top. Silver lines are bare wire on the back, seen through the board. Every coloured lead is a wire from “Inside the box”: tap it.'},
};

const VIEWS = [['rover', 'Whole rover'], ['box', 'Inside the box'], ['side', 'Side view'], ['breadboard', 'Breadboard'], ['perfboard', 'Perfboard']];

/** Interactive wiring layout: tap a part or a wire to see its connections. */
export default function WiringLayout({view: startView = 'box', version: startVersion = 'first', list = true}) {
  const [view, setView] = useState(startView);
  const [ver, setVer] = useState(startVersion);
  const [sel, setSel] = useState(null);
  const [hidden, setHidden] = useState([]);
  const [zoom, setZoom] = useState(1);
  const guide = useBaseUrl('/book/parts-guide#');
  const stage = useRef(null);
  const top = useRef(null);

  const board = BOARDS[view];
  const pver = board ? board.ver : ver;
  const svg = useMemo(() => (board ? board.svg() : view === 'box' ? boxSVG(ver) : view === 'rover' ? roverSVG(ver) : sideSVG()), [view, ver]);
  useEffect(() => highlight(stage.current && stage.current.querySelector('svg'), sel), [svg, sel]);

  const onStage = (e) => {
    const w = e.target.closest('.w'), c = e.target.closest('.c');
    if (w) setSel({t: 'w', id: w.dataset.w});
    else if (c) setSel((s) => (s && s.t === 'c' && s.id === c.dataset.c ? null : {t: 'c', id: c.dataset.c}));
    else setSel(null);
  };
  const pick = (id) => {
    setSel({t: 'c', id});
    if (C[id].only) setVer(C[id].only);
    if (['out', 'deck', 'under'].includes(C[id].g)) setView('rover');
    else if (view === 'rover') setView('box');
    top.current && top.current.scrollIntoView({block: 'start'});
  };
  const circuit = (id) => {
    const k = CIRCUITS.find((x) => x.id === id);
    if (k.only) setVer(k.only);
    if (view === 'side' || BOARDS[view]) setView('box');
    setSel({t: 'k', id});
  };
  const onPanel = (e) => {
    const k = e.target.closest('[data-k]');
    if (k) circuit(k.dataset.k);
    else if (e.target.closest('[data-clear]')) setSel(null);
  };
  const stageClass = ['jr-wl-stage'].concat(hidden.map((k) => 'hide-' + k)).join(' ');

  return (
    <div className="jr-wl" ref={top}>
      <div className="jr-wl-tabs" role="tablist" aria-label="Views">
        {VIEWS.map(([v, l]) => (
          <button key={v} role="tab" aria-selected={view === v} onClick={() => { setView(v); setZoom(1); }}>{l}</button>
        ))}
      </div>
      <div className="jr-wl-bar">
        {!board && <div className="jr-wl-seg" role="group" aria-label="Version">
          {Object.entries(VERSIONS).map(([v, l]) => (
            <button key={v} aria-pressed={ver === v} onClick={() => setVer(v)}>{l}</button>
          ))}
        </div>}
        {Object.entries(K).map(([k, l]) => (
          <button key={k} className={'jr-wl-chip k-' + k} aria-pressed={!hidden.includes(k)}
            onClick={() => setHidden((h) => (h.includes(k) ? h.filter((x) => x !== k) : h.concat(k)))}>
            <i />{l}
          </button>
        ))}
        {(view === 'box' || board) && (
          <div className="jr-wl-zoom" aria-label="Zoom">
            {[1, 2, 3].map((z) => <button key={z} aria-pressed={zoom === z} onClick={() => setZoom(z)}>{z}×</button>)}
          </div>
        )}
      </div>
      <div className="jr-wl-circuits" role="group" aria-label="Follow a circuit">
        <span>Follow a circuit:</span>
        {CIRCUITS.map((k, i) => (
          <button key={k.id} aria-pressed={!!sel && sel.t === 'k' && sel.id === k.id} onClick={() => circuit(k.id)}>
            {i + 1}. {k.t}{k.only ? ' (final)' : ''}
          </button>
        ))}
      </div>
      <div className="jr-wl-main">
        <div>
          <div className={stageClass} data-z={zoom} ref={stage} onClick={onStage} dangerouslySetInnerHTML={{__html: svg}} />
          <p className="jr-wl-hint">{board ? board.hint : view === 'box' && ver === 'first' ? HINTS.first : HINTS[view]}</p>
        </div>
        <aside className="jr-wl-info" aria-live="polite"
          onClick={onPanel}
          dangerouslySetInnerHTML={{__html: board && !sel ? board.list() : panelHTML(sel, pver, guide)}} />
      </div>
      {list && (
        <div className="jr-wl-groups">
          {GROUPS.map(([g, t]) => (
            <div className="jr-wl-group" key={g}>
              <h4>{t}</h4>
              {Object.entries(C).filter(([, c]) => c.g === g).map(([id, c]) => (
                <button key={id} onClick={() => pick(id)}>{c.n}<span>{c.at.split(': ')[1] || ''}</span></button>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
