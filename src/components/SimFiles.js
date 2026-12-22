import React from 'react';

/** Download buttons for simulator files. files = [{name, text}] (text from raw-loader). */
export default function SimFiles({files}) {
  return (
    <div className="jr-simfiles">
      {files.map((f) => (
        <a
          key={f.name}
          className="button button--secondary button--sm"
          href={'data:text/plain;charset=utf-8,' + encodeURIComponent(f.text)}
          download={f.name}>
          ⬇ {f.label || f.name}
        </a>
      ))}
    </div>
  );
}
