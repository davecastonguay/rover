import React from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import styles from './index.module.css';

const cards = [
  {to: '/book', title: 'Build book', text: 'The rover, the design decisions and the key numbers. Start here.'},
  {to: '/book/shopping', title: 'Shopping list', text: 'Every part, the spec to check, where to buy it, and a tick box.'},
  {to: '/book/stages/get-ready', title: 'Build stages', text: '11 stages in order, each ending with a test you must pass.'},
  {to: '/book/wiring', title: 'Wiring', text: 'The diagram and every connection, ticked off as you go.'},
  {to: '/book/firmware', title: 'Firmware', text: 'The ESP32 sketch with the phone joystick page built in.'},
  {to: '/book/progress', title: 'Progress', text: 'Stages passed, parts ordered, wires connected.'},
  {to: '/journal', title: 'Journal', text: 'What actually happened: measurements, problems, photos.'},
  {to: '/evolution', title: 'Evolution', text: 'From V1 onward: every version and what changed.'},
];

export default function Home() {
  return (
    <Layout title="Home" description="Everything to build JellyRover, version by version.">
      <header className={styles.hero}>
        <div className="container">
          <p className={styles.eyebrow}>Father-and-son robotics build</p>
          <h1 className={styles.title}>JellyRover</h1>
          <p className={styles.lead}>
            A four-wheel, phone-driven cargo rover on an aluminum frame. This site holds every step
            and everything you need to know to build it, and it grows with each new version.
          </p>
          <div className={styles.buttons}>
            <Link className="button button--primary button--lg" to="/book">
              Open the V1 build book
            </Link>
            <Link className="button button--secondary button--lg" to="/book/progress">
              See progress
            </Link>
          </div>
        </div>
      </header>
      <main className="container margin-vert--xl">
        <div className={styles.grid}>
          {cards.map((c) => (
            <Link key={c.to} to={c.to} className={styles.card}>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </Link>
          ))}
        </div>
      </main>
    </Layout>
  );
}
