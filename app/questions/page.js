'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { questionSections, totalQuestions } from '../../lib/questions';
import QuestionCard from '../../components/QuestionCard';
import ProgressBar from '../../components/ProgressBar';

export default function QuestionsPage() {
  const router = useRouter();
  const [isChecking, setIsChecking] = useState(true);
  const [answers, setAnswers] = useState({});
  const [showErrorSummary, setShowErrorSummary] = useState(false);

  useEffect(() => {
    const savedDetails = sessionStorage.getItem('participantDetails');
    if (!savedDetails) {
      router.replace('/');
      return;
    }
    setIsChecking(false);
  }, [router]);

  const answeredCount = Object.keys(answers).length;

  function handleSelect(questionId, optionLabel) {
    setAnswers((previous) => ({ ...previous, [questionId]: optionLabel }));
    setShowErrorSummary(false);
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (answeredCount < totalQuestions) {
      setShowErrorSummary(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    sessionStorage.setItem(
      'testAnswers',
      JSON.stringify({
        submittedAt: new Date().toISOString(),
        answers,
      })
    );
    router.push('/complete');
  }

  if (isChecking) {
    return (
      <main className="page">
        <p className="loading-state">Loading your test…</p>
      </main>
    );
  }

  return (
    <main className="page">
      <form onSubmit={handleSubmit} noValidate>
        <div className="card card--header">
          <h1 className="main-title">Questionnaire</h1>
          <p className="subtitle">
            Forex Trader – Psychological &amp; Aptitude Test
          </p>
          <p className="intro-text">
            All {totalQuestions} questions are mandatory. Choose the one option
            per question that describes you best.
          </p>
        </div>

        <div className="card">
          <ProgressBar answered={answeredCount} total={totalQuestions} />
        </div>

        {showErrorSummary && (
          <p className="summary-error" role="alert">
            Please answer all {totalQuestions} questions before submitting.
            {answeredCount < totalQuestions
              ? ` ${totalQuestions - answeredCount} remaining.`
              : ''}
          </p>
        )}

        {questionSections.map((section, sectionIndex) => (
          <section key={section.title} className="card section-card">
            <h2 className="section-title">
              {sectionIndex + 1}. {section.title}
            </h2>
            <hr className="section-divider" />
            {section.questions.map((question) => (
              <QuestionCard
                key={question.id}
                question={question}
                questionNumber={question.id}
                selectedOption={answers[question.id] || ''}
                onSelect={handleSelect}
              />
            ))}
          </section>
        ))}

        <div className="btn-row">
          <button type="submit" className="btn">
            Submit Test
          </button>
        </div>
      </form>
    </main>
  );
}
