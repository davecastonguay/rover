import React from 'react';

/** Renders an SVG drawing (string) so it picks up the site's light/dark colours. */
export default function Drawing({svg, caption, minWidth}) {
  return (
    <div className="jr-drawing">
      <div style={minWidth ? {minWidth} : undefined} dangerouslySetInnerHTML={{__html: svg}} />
      {caption && <p className="cap">{caption}</p>}
    </div>
  );
}
