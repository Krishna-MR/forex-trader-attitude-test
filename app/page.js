import ParticipantForm from '../components/ParticipantForm';

export default function Home() {
  return (
    <main className="page">
      <div className="card card--header">
        <h1 className="main-title">
          Forex Trader – Psychological &amp; Attitude Test
        </h1>
        <p className="intro-text">
          This short assessment helps you understand how ready you are for the
          psychological side of trading. It evaluates emotional control,
          discipline, patience, risk attitude, self-awareness, and long-term
          mindset. There are no right or wrong answers — respond honestly and
          choose the option that describes you best. It takes about 10 minutes
          to complete.
        </p>
      </div>

      <div className="card">
        <ParticipantForm />
      </div>
    </main>
  );
}
