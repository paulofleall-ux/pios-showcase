import { useMemo, useState } from 'react';
import { ArrowRight, BookOpen, Check, DoorOpen, RotateCcw, ShieldCheck, Sparkles, Star, X } from 'lucide-react';
import { demoChallenges } from './data/demoChallenges';
import { calculateProgress, evaluateAnswer, type AnswerResult } from './domain/challenge';

type Screen = 'welcome' | 'challenge' | 'complete';

export function App() {
  const [screen, setScreen] = useState<Screen>('welcome');
  const [challengeIndex, setChallengeIndex] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [result, setResult] = useState<AnswerResult | null>(null);
  const [score, setScore] = useState(0);

  const challenge = demoChallenges[challengeIndex];
  const progress = useMemo(
    () => calculateProgress(challengeIndex, demoChallenges.length),
    [challengeIndex],
  );

  function startDemo() {
    setChallengeIndex(0);
    setSelectedOptionId(null);
    setResult(null);
    setScore(0);
    setScreen('challenge');
  }

  function submitAnswer(optionId: string) {
    if (result) return;
    const nextResult = evaluateAnswer(challenge, optionId);
    setSelectedOptionId(optionId);
    setResult(nextResult);
    setScore((current) => current + nextResult.pointsEarned);
  }

  function continueJourney() {
    if (!result) return;
    if (challengeIndex === demoChallenges.length - 1) {
      setScreen('complete');
      return;
    }
    setChallengeIndex((current) => current + 1);
    setSelectedOptionId(null);
    setResult(null);
  }

  return (
    <div className="app-shell">
      <header className="site-header">
        <a className="brand" href="#top" aria-label="PIOS home">
          <span className="brand-mark"><DoorOpen aria-hidden="true" /></span>
          <span><strong>PIOS</strong><small>Kingdom of Doors</small></span>
        </a>
        <span className="demo-badge"><ShieldCheck size={15} /> Public technical demo</span>
      </header>

      {screen === 'welcome' && (
        <main id="top" className="welcome">
          <section className="hero-copy">
            <p className="eyebrow"><Sparkles size={16} /> Learning becomes an adventure</p>
            <h1>Unlocking knowledge,<br /><span>one door at a time.</span></h1>
            <p className="hero-description">
              PIOS is a gamified educational experience for children ages 5–12. Explore a small,
              self-contained preview of the Stone Door—built with fictional local data and no private services.
            </p>
            <div className="hero-actions">
              <button className="primary-button" onClick={startDemo}>
                Enter the demo <ArrowRight size={19} />
              </button>
              <a className="text-link" href="#demo-details">How this demo works</a>
            </div>
            <ul className="trust-list" aria-label="Demo characteristics">
              <li><Check size={16} /> No account required</li>
              <li><Check size={16} /> No child data collected</li>
              <li><Check size={16} /> Runs entirely in the browser</li>
            </ul>
          </section>

          <section className="door-stage" aria-label="The Stone Door preview">
            <div className="stars" aria-hidden="true">✦ · ✧ · ✦ · ✧</div>
            <div className="door-glow" aria-hidden="true" />
            <div className="stone-door" aria-hidden="true">
              <div className="door-arch"><div className="door-core"><span>∑</span></div></div>
              <div className="door-steps"><i /><i /><i /></div>
            </div>
            <div className="stage-card">
              <span className="subject-icon"><BookOpen size={20} /></span>
              <span><small>DEMO REALM</small><strong>The Stone Door</strong><em>Mathematics · 3 challenges</em></span>
            </div>
          </section>

          <section id="demo-details" className="demo-details">
            <article><span>01</span><h2>Choose an answer</h2><p>Each question is validated local data with four possible answers.</p></article>
            <article><span>02</span><h2>Receive feedback</h2><p>Immediate, accessible feedback explains whether the answer was correct.</p></article>
            <article><span>03</span><h2>Unlock the door</h2><p>Complete the short sequence and see a deterministic demo score.</p></article>
          </section>
        </main>
      )}

      {screen === 'challenge' && (
        <main className="challenge-page">
          <div className="challenge-topline">
            <button className="icon-button" onClick={() => setScreen('welcome')} aria-label="Leave demo"><X /></button>
            <div className="progress-block">
              <div className="progress-label"><span>Stone Door</span><span>{challengeIndex + 1} of {demoChallenges.length}</span></div>
              <div className="progress-track" aria-label={`${progress}% complete`}><span style={{ width: `${progress}%` }} /></div>
            </div>
            <div className="score-pill"><Star size={16} /> {score}</div>
          </div>

          <section className="challenge-card" aria-live="polite">
            <p className="eyebrow"><Sparkles size={16} /> Restore the bridge</p>
            <h1>{challenge.prompt}</h1>
            <div className="answer-grid">
              {challenge.options.map((option, index) => {
                const isSelected = selectedOptionId === option.id;
                const isCorrectOption = result && option.id === challenge.correctOptionId;
                const className = [
                  'answer-button',
                  isCorrectOption ? 'correct' : '',
                  isSelected && !result?.isCorrect ? 'incorrect' : '',
                ].filter(Boolean).join(' ');
                return (
                  <button key={option.id} className={className} onClick={() => submitAnswer(option.id)} disabled={Boolean(result)}>
                    <span>{String.fromCharCode(65 + index)}</span><strong>{option.label}</strong>
                    {isCorrectOption && <Check aria-hidden="true" />}
                    {isSelected && result && !result.isCorrect && <X aria-hidden="true" />}
                  </button>
                );
              })}
            </div>
            {result && (
              <div className={`feedback ${result.isCorrect ? 'feedback-correct' : 'feedback-retry'}`} role="status">
                <span>{result.isCorrect ? <Check /> : <X />}</span>
                <div><strong>{result.isCorrect ? `+${result.pointsEarned} knowledge points` : 'Keep exploring'}</strong><p>{result.message}</p></div>
                <button className="primary-button" onClick={continueJourney}>Continue <ArrowRight size={18} /></button>
              </div>
            )}
          </section>
        </main>
      )}

      {screen === 'complete' && (
        <main className="complete-page">
          <div className="completion-orbit" aria-hidden="true"><DoorOpen /></div>
          <p className="eyebrow"><Sparkles size={16} /> Demo complete</p>
          <h1>The Stone Door is open.</h1>
          <p>You earned <strong>{score} knowledge points</strong> in this local demonstration.</p>
          <div className="completion-note">
            This preview demonstrates component state, domain validation, deterministic scoring,
            accessible feedback and responsive interaction without exposing private PIOS services.
          </div>
          <button className="primary-button" onClick={startDemo}><RotateCcw size={18} /> Play again</button>
        </main>
      )}

      <footer><span>© 2026 Paulo Fernando Leal. All Rights Reserved.</span><span>Portfolio demonstration · No personal data collected</span></footer>
    </div>
  );
}
