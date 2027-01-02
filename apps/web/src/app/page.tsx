import Link from "next/link";
import { germanLevels, learningAreas } from "@/data/german-curriculum";
import { LearnerAccount } from "@/components/LearnerAccount";

const tones = ["mint", "blue", "violet", "amber", "rose", "cyan", "ink"];

export default function Home() {
  return (
    <main className="shell">
      <aside className="sidebar" aria-label="Primary navigation">
        <a className="brand" href="#"><b>L</b> lingura<span>.</span></a>
        <small>LEARNING</small>
        <a className="nav active" href="#journey"><svg className="nav-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M4 5.5v16M8 7h8M8 11h7"/></svg><span>My learning</span></a>
        <a className="nav" href="#levels"><svg className="nav-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m2 9 10-5 10 5-10 5z"/><path d="M6 11v5c3.5 3 8.5 3 12 0v-5M22 9v6"/></svg><span>German course</span></a>
        <a className="nav" href="#skills"><svg className="nav-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/></svg><span>Skills library</span></a>
        <div className="course"><small>YOUR COURSE</small><p>🇩🇪　<strong>German</strong><br/><span>　　 English explanations</span></p></div>
      </aside>
      <section className="main">
        <header><span>My learning　/　German</span><LearnerAccount /></header>
        <div className="content">
          <section className="hero" id="journey">
            <div>
              <small>✦　YOUR LANGUAGE JOURNEY</small>
              <h1>German, from <i>the very beginning.</i></h1>
              <p>A structured path from your first German words to confident, nuanced communication — with every lesson explained in English.</p>
              <Link className="button" href="/learn/german/a0/course">Explore the A0 course　→</Link>
            </div>
            <div className="word-card"><small>WORT DES TAGES</small><strong>die Sprache</strong><span>/ˈʃpʁaːxə/</span><p>language · speech</p><hr/>⌁　Listen to pronunciation</div>
          </section>
          <section id="levels">
            <div className="section-title"><div><small>YOUR ROADMAP</small><h2>One language. Every level.</h2><p>Build your skills step by step, with a clear destination at every stage.</p></div><span>7 learning stages</span></div>
            <div className="levels">
              {germanLevels.map((level, index) => (
                <article className={level.status === "in_progress" ? "current" : ""} key={level.id}>
                  <div className="cardtop"><b className={tones[index]}>{level.cefr}</b><small>0{index + 1}</small></div>
                  <h3>{level.title}</h3><label>{level.stage}</label><p>{level.description}</p>
                  <ul>{level.focus.slice(0, 3).map((item) => <li key={item}>{item}</li>)}</ul>
                  {level.id === "a0" ? <Link href="/learn/german/a0/course">Open A0 course　↗</Link> : level.id === "a1" ? <Link href="/learn/german/a1/course">Open A1 course　↗</Link> : level.id === "a2" ? <Link href="/learn/german/a2/course">Open A2 course　↗</Link> : level.id === "b1" ? <Link href="/learn/german/b1/course">Open B1 course　↗</Link> : level.id === "b2" ? <Link href="/learn/german/b2/course">Open B2 course　↗</Link> : <a href="#skills">View learning goals　↗</a>}
                </article>
              ))}
            </div>
          </section>
          <section id="skills" className="skills">
            <div className="section-title"><div><small>A COMPLETE LEARNING SYSTEM</small><h2>More than grammar and words.</h2><p>Every level develops the skills you need to use German in real life.</p></div></div>
            <div className="skillgrid">
              {learningAreas.map((area, index) => <article key={area.id}><b>{["Aa", "▦", "♫", "◖", "◉", "▤", "✎", "◎"][index]}</b><div><h3>{area.label}</h3><p>{area.description}</p></div></article>)}
            </div>
          </section>
          <section className="callout"><b>✦</b><div><h3>Built for real progress.</h3><p>Clear explanations. Meaningful practice. No skipped foundations.</p></div><strong>A0 → C2</strong></section>
          <footer>© 2027 Lingura <span>Learn languages. Open worlds.</span><span>Made for curious minds.</span></footer>
        </div>
      </section>
    </main>
  );
}
