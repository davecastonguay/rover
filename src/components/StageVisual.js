import React from 'react';
import Link from '@docusaurus/Link';
import {stages} from '@site/docs/_data/stages';
import {stageSvg, stageNews} from './buildViews';

/** Top of each stage page: the build strip (every stage as a thumbnail) and this stage's drawing. */
export default function StageVisual({stage}) {
  return (
    <>
      <nav className="jr-strip" aria-label="The build, stage by stage">
        {stages.map((s) => (
          <Link
            key={s.n}
            to={'/book/' + s.doc}
            className={'jr-thumb' + (s.n === stage ? ' current' : s.n < stage ? ' past' : '')}
            title={`Stage ${s.n} · ${s.title}`}>
            <span className="pic" dangerouslySetInnerHTML={{__html: stageSvg(s.n, true)}} />
            <span className="num">{s.n}</span>
          </Link>
        ))}
      </nav>
      <div className="jr-drawing jr-stageview">
        <div dangerouslySetInnerHTML={{__html: stageSvg(stage)}} />
        <p className="cap">
          <b>New in this stage, in orange:</b> {stageNews[stage]}
          {stage >= 2 ? ' Everything before it is drawn in normal colours. Top view, front at the top.' : ''}
        </p>
      </div>
    </>
  );
}
