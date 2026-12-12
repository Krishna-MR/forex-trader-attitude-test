export default function ProgressBar({ answered, total }) {
  const percent = Math.round((answered / total) * 100);
  const isComplete = answered === total;

  return (
    <div>
      <div className="progress-header">
        <span
          className={`progress-count${isComplete ? ' progress-count--done' : ''}`}
        >
          {answered} of {total} answered
        </span>
        <span className="progress-count">{percent}%</span>
      </div>
      <div
        className="progress-track"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={answered}
        aria-label={`${answered} of ${total} questions answered`}
      >
        <div className="progress-fill" style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}
