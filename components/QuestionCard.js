export default function QuestionCard({ question, questionNumber, selectedOption, onSelect }) {
  return (
    <div className="card question-card">
      <fieldset style={{ border: 'none', margin: 0, padding: 0 }}>
        <legend className="question-title">
          <span className="question-number">Q{questionNumber}.</span>
          {question.question}
        </legend>
        <ul className="options-list">
          {question.options.map((option) => {
            const isSelected = selectedOption === option.label;
            return (
              <li key={option.label}>
                <label
                  className={`option${isSelected ? ' option--selected' : ''}`}
                >
                  <input
                    type="radio"
                    name={`question-${question.id}`}
                    value={option.label}
                    checked={isSelected}
                    onChange={() => onSelect(question.id, option.label)}
                    className="option-radio"
                  />
                  <span className="option-label">
                    <span className="option-letter">{option.label})</span>
                    {option.text}
                  </span>
                </label>
              </li>
            );
          })}
        </ul>
      </fieldset>
    </div>
  );
}
