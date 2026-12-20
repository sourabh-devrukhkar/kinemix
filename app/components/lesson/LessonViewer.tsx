"use client";

import Link from 'next/link';
import { useState } from 'react';
import { electronicsPilotLesson as lesson } from '../../../content/electronics/EL-M01-C01-L01';
import { getKnowledgeArticlesForLesson } from '../../../lib/knowledge-articles/learning-links';

export default function LessonViewer() {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);\n  const knowledgeArticles = getKnowledgeArticlesForLesson(lesson.id);
  const score = lesson.questions.reduce((total, item, index) => total + (answers[index] === item.answer ? 1 : 0), 0);

  return (
    <main className="lesson-page">
      <header className="nav-wrap">
        <Link className="brand" href="/"><span className="brand-mark">K<span>✳</span></span><span>KINEMIX</span></Link>
        <nav className="nav-links"><Link href="/learning">Learning Hub</Link><Link href="/knowledge">Knowledge Library</Link><Link href="/domains/electronics">Electronics</Link><Link href="/">Home</Link></nav>
        <Link className="nav-cta" href="/learning">Learning Hub <span>↗</span></Link>
      </header>
      <div className="lesson-shell">
        <Link className="lesson-back" href="/domains/electronics">← BACK TO ELECTRONICS</Link>
        <div className="lesson-layout">
          <aside className="lesson-sidebar">
            <div className="lesson-side-kicker">LESSON MAP</div>
            <div className="lesson-side-domain">⌁ Electronics</div>
            <div className="lesson-side-module">{lesson.module}</div>
            <div className="lesson-side-current"><span>01</span><div><small>CHAPTER 01 · LESSON 01</small><b>Electrical quantities</b></div></div>
            <div className="lesson-side-note">PILOT LESSON<br/>BEGINNER LEVEL</div>
          </aside>
          <article className="lesson-main">
            <div className="lesson-eyebrow">KINEMIX LEARNING ENGINE <span> / </span> {lesson.id}</div>
            <div className="lesson-tags"><span>{lesson.level}</span><span>{lesson.duration}</span><span>THEORY + PRACTICE</span></div>
            <h1>{lesson.title}</h1>
            <p className="lesson-summary">{lesson.summary}</p>
            <section className="lesson-block lesson-objectives">
              <div className="lesson-block-kicker">01 / YOUR TARGETS</div><h2>What you’ll learn</h2>
              <ul>{lesson.objectives.map((objective) => <li key={objective}>{objective}</li>)}</ul>
            </section>
            {lesson.sections.map((section, index) => (
              <section className="lesson-block" key={section.heading}>
                <div className="lesson-block-kicker">{String(index + 2).padStart(2, '0')} / CORE CONCEPT</div>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {index === 1 && <div className="lesson-equation-grid"><div><small>CURRENT</small><b>I = Q / t</b><span>charge per unit time</span></div><div><small>OHM’S LAW</small><b>V = I × R</b><span>voltage, current, resistance</span></div><div><small>POWER</small><b>P = V × I</b><span>rate of energy transfer</span></div></div>}
              </section>
            ))}
            <section className="lesson-block lesson-example"><div className="lesson-block-kicker">07 / FOLLOW THE METHOD</div><h2>{lesson.example.title}</h2><ol>{lesson.example.steps.map((step) => <li key={step}>{step}</li>)}</ol></section>
            <section className="lesson-block lesson-practical"><div className="lesson-block-kicker">08 / APPLY YOUR KNOWLEDGE</div><h2>{lesson.practical.title}</h2><p><b>Materials:</b> {lesson.practical.materials}</p><ol>{lesson.practical.steps.map((step) => <li key={step}>{step}</li>)}</ol><div className="lesson-safety"><b>SAFETY NOTE</b><p>{lesson.practical.safety}</p></div></section>
            <section className="lesson-block lesson-quiz" id="knowledge-check">
              <div className="lesson-block-kicker">09 / CHECK YOUR UNDERSTANDING</div><h2>Knowledge check</h2><p className="lesson-quiz-intro">Choose one answer for each question, then check your result.</p>
              {lesson.questions.map((question, index) => (
                <fieldset className="lesson-question" key={question.q}>
                  <legend>{index + 1}. {question.q}</legend>
                  {question.options.map((option, optionIndex) => <label key={option}><input type="radio" name={`question-${index}`} checked={answers[index] === optionIndex} onChange={() => { setAnswers((current) => ({ ...current, [index]: optionIndex })); setSubmitted(false); }} />{option}</label>)}
                  {submitted && <div className={answers[index] === question.answer ? 'lesson-feedback correct' : 'lesson-feedback'}><b>{answers[index] === question.answer ? 'Correct' : 'Review this one'}</b> — {question.explanation}</div>}
                </fieldset>
              ))}
              <button className="lesson-submit" type="button" onClick={() => setSubmitted(true)} disabled={Object.keys(answers).length !== lesson.questions.length}>Check answers</button>
              {submitted && <div className="lesson-score" role="status">Your score: {score} / {lesson.questions.length}. {score === lesson.questions.length ? 'Excellent work — all correct.' : 'Review the explanations and try again.'}</div>}
            </section>
            <section className="lesson-block lesson-challenge"><div className="lesson-block-kicker">10 / MINI CHALLENGE</div><h2>Design a 5 V LED circuit</h2><p>Plan a series circuit for a 5 V supply and a target LED current of 10 mA. Use the LED forward-voltage value from a real component datasheet. Calculate the resistor value and its expected power dissipation, then select suitable standard-rated components.</p><p className="lesson-note">This is a calculation and design exercise. Verify component ratings and safety before building.</p></section>
            {knowledgeArticles.length > 0 && (
              <section className="lesson-block lesson-knowledge-links" aria-labelledby="lesson-knowledge-heading">
                <div className="lesson-block-kicker">CONNECTED KNOWLEDGE</div>
                <h2 id="lesson-knowledge-heading">Explore the supporting knowledge article</h2>
                <p>Review the related reference material, concepts and recorded learning connections.</p>
                <div className="lesson-knowledge-link-list">
                  {knowledgeArticles.map((article) => (
                    <Link className="lesson-knowledge-link-card" href={`/knowledge/articles/${article.slug}`} key={article.id}>
                      <span>{article.id} · {article.status.toUpperCase()}</span>
                      <strong>{article.title}</strong>
                      <small>{article.summary}</small>
                      <b>Open knowledge article ↗</b>
                    </Link>
                  ))}
                </div>
              </section>
            )}
            <div className="lesson-next"><div><small>NEXT IN ELECTRONICS</small><b>Series and parallel circuits</b><span>Coming in a later lesson release</span></div><Link href="/domains/electronics">Explore domain ↗</Link></div>
          </article>
        </div>
      </div>
      <footer className="footer"><div className="footer-main"><Link className="brand" href="/"><span className="brand-mark">K<span>✳</span></span><span>KINEMIX</span></Link><p>Where mechanics meets intelligence.<br/>An open space for the curious and the builders.</p><Link className="footer-mail" href="/learning">Back to Learning Hub ↗</Link></div><div className="footer-bottom"><span>© 2026 KINEMIX · LESSON ENGINE PILOT</span><span>LEARN DEEPLY. BUILD BOLDLY.</span><Link href="/">BACK TO HOME ↑</Link></div></footer>
    </main>
  );
}
