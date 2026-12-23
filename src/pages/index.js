import React from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import {useTicks} from '@site/src/components/store';
import {VERSION} from '@site/docs/_data/version';
import {stages} from '@site/docs/_data/stages';
import styles from './index.module.css';

// The first stage whose "Check" isn't ticked yet, from the ticks saved in this browser.
function useNextStage() {
  const {ticks} = useTicks(VERSION);
  const next = stages.find((s) => !ticks['stage:' + s.n]);
  const started = stages.some((s) => ticks['stage:' + s.n]);
  return {next, started};
}

export default function Home() {
  const {next, started} = useNextStage();
  const cards = [
    {
      to: '/book/how-to',
      title: 'Start here',
      text: 'How the stages, the simulator and the workshop fit together.',
    },
    next
      ? {
          to: '/book/' + next.doc,
          title: started ? 'Continue' : 'First stage',
          text: `Stage ${next.n} · ${next.title}`,
          primary: true,
        }
      : {to: '/book/stages/outdoor', title: 'All done', text: 'Every stage passed. That is JellyRover V1!', primary: true},
    {
      to: '/book/progress',
      title: 'Progress',
      text: 'Stages passed, parts ordered, wires connected.',
    },
  ];

  return (
    <Layout title="Home" description="Everything to build JellyRover, version by version.">
      <header className={styles.hero}>
        <div className="container">
          <p className={styles.eyebrow}>Father-and-son robotics build</p>
          <h1 className={styles.title}>JellyRover</h1>
          <p className={styles.lead}>
            A four-wheel, phone-driven cargo rover on an aluminum frame. Rehearse each step in the
            simulator, then build it for real. This site holds every step, and it grows with each
            new version.
          </p>
        </div>
      </header>
      <main className="container margin-vert--xl">
        <div className={styles.grid}>
          {cards.map((c) => (
            <Link key={c.title} to={c.to} className={c.primary ? `${styles.card} ${styles.primary}` : styles.card}>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </Link>
          ))}
        </div>
        <p className={styles.more}>
          Also: <Link to="/book/shopping">shopping list</Link> · <Link to="/book/parts-guide">what's this part?</Link> ·{' '}
          <Link to="/journal">the build journal</Link> · <Link to="/book/roadmap">future versions</Link> ·{' '}
          <Link to="/evolution">evolution</Link>
        </p>
      </main>
    </Layout>
  );
}
