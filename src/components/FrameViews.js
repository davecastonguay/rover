import React from 'react';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import Drawing from './Drawing';
import {topView} from '../../docs/_drawings/v1.js';
import {fullFrameSide} from '../../docs/_drawings/fullFrame.js';
import {frameTop, frameFront} from '../../docs/_drawings/frameViews.js';

// Every frame version from the top, the side and the front, one tab per version,
// plus a tab that puts the three side views one after another.
const VERSIONS = {
  base: {
    label: 'V1 base frame (build now)',
    intro: 'The frame the book builds in stages 1 to 3. The cargo deck D2 sits on four 140 mm (5 1/2") posts in the middle of the rails.',
    top: [topView, 'From above, front at the top. Grey is extrusion, tan is the lower deck D1, dark squares are the posts P, dashed blue shows the motors under the rails, and the long dashed outline is the cargo deck D2 above.'],
    side: [fullFrameSide('base'), 'From the left side, front on the left. The posts P carry D2 and the e-stop. The box sits on D1 between the posts, and the battery slides in at the back.'],
    front: [frameFront('base'), 'From the front, so the rover\'s left is on the right. The U bars rest on the post tops, and D2 rests on the U bars.'],
  },
  a: {
    label: 'Full frame A: posts set in',
    intro: 'Optional, after stage 10. Four corner posts F stand 40 mm (1 9/16") in from the rail ends, two top rails T run front to back, and the big top deck D3 replaces D2. The base frame doesn\'t change.',
    top: [frameTop('a'), 'From above, front at the top, with D3 drawn see-through. The top rails T sit right above the side rails, and the F posts are under them, 40 mm in from each end.'],
    side: [fullFrameSide('a'), 'From the left side, front on the left. New parts are orange: the corner posts F, the top rail T, the brackets and D3.'],
    front: [frameFront('a'), 'From the front. The F posts stand in front of the P posts, and the T rails sit on top of them.'],
  },
  b: {
    label: 'Full frame B: real corners',
    intro: 'Optional, after stage 10. Like A, but the corner posts stand at the very ends, bolted through tapped holes, and two top bars B close the top into a rectangle. It looks like the concept picture.',
    top: [frameTop('b'), 'From above, front at the top, with D3 drawn see-through. The F posts are at the very corners, and the B bars join the two T rails at the front and the rear.'],
    side: [fullFrameSide('b'), 'From the left side, front on the left. The corner posts are bolted through the rail and the top rail (dashed), with one bracket behind each.'],
    front: [frameFront('b'), 'From the front. The front top bar B closes the top between the two T rails.'],
  },
};

/** One version from the top, the side and the front. v: 'base', 'a' or 'b'. */
export function FrameSet({v}) {
  const d = VERSIONS[v];
  return (
    <>
      <p>{d.intro}</p>
      <h4>From above</h4>
      <Drawing svg={d.top[0]} caption={d.top[1]} />
      <h4>From the side</h4>
      <Drawing svg={d.side[0]} caption={d.side[1]} />
      <h4>From the front</h4>
      <Drawing svg={d.front[0]} caption={d.front[1]} />
    </>
  );
}

/** The three versions one after another: the side views, then the front views. */
export function FrameCompare() {
  return (
    <>
      <p>The three versions one after another, from the side and then from the front, all at the same scale.</p>
      {Object.entries(VERSIONS).map(([v, d]) => (
        <Drawing key={v + 's'} svg={d.side[0]} caption={d.label + ', from the side.'} />
      ))}
      {Object.entries(VERSIONS).map(([v, d]) => (
        <Drawing key={v + 'f'} svg={d.front[0]} caption={d.label + ', from the front.'} />
      ))}
    </>
  );
}

export default function FrameViews({queryString = 'version'}) {
  return (
    <div className="jr-views">
      <Tabs queryString={queryString}>
        {Object.entries(VERSIONS).map(([v, d]) => (
          <TabItem key={v} value={v} label={d.label} default={v === 'base'}>
            <FrameSet v={v} />
          </TabItem>
        ))}
        <TabItem value="compare" label="Compare all three">
          <FrameCompare />
        </TabItem>
      </Tabs>
    </div>
  );
}
