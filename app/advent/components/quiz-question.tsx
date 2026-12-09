'use client';

import { useState } from 'react';

interface QuizQuestionItem {
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
}

const CHRISTMAS_QUESTIONS: QuizQuestionItem[] = [
  {
    question: 'In which town was Jesus born according to the Gospels?',
    options: ['Bethlehem', 'Nazareth', 'Jerusalem', 'Jericho'],
    correctIndex: 0,
  },
  {
    question: 'Which angel appeared to Mary to tell her she would give birth to Jesus?',
    options: ['Michael', 'Gabriel', 'Raphael', 'Uriel'],
    correctIndex: 1,
  },
  {
    question: 'Which of the following was NOT one of the gifts brought by the Wise Men?',
    options: ['Gold', 'Frankincense', 'Silver', 'Myrrh'],
    correctIndex: 2,
  },
];

export default function QuizQuestion() {
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);

  const currentQuestion = CHRISTMAS_QUESTIONS[questionIndex];

  const handleSelect = (optionIndex: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(optionIndex);
    if (optionIndex === currentQuestion.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    setSelectedOption(null);
    if (questionIndex + 1 < CHRISTMAS_QUESTIONS.length) {
      setQuestionIndex((prev) => prev + 1);
    } else {
      setCompleted(true);
    }
  };

  const handleRestart = () => {
    setQuestionIndex(0);
    setSelectedOption(null);
    setScore(0);
    setCompleted(false);
  };

  if (completed) {
    return (
      <div style={styles.quizBox}>
        <h3 className="festive-title" style={styles.quizTitle}>
          🎄 Christmas Quiz Complete!
        </h3>
        <p style={styles.scoreText}>
          You scored <strong>{score}</strong> out of <strong>{CHRISTMAS_QUESTIONS.length}</strong>!
        </p>
        <button type="button" onClick={handleRestart} style={styles.actionButton}>
          Play Again
        </button>
      </div>
    );
  }

  return (
    <div style={styles.quizBox}>
      <div style={styles.metaRow}>
        <span style={styles.badge}>
          Question {questionIndex + 1} of {CHRISTMAS_QUESTIONS.length}
        </span>
        <span style={styles.badge}>Score: {score}</span>
      </div>

      <h3 style={styles.questionText}>{currentQuestion.question}</h3>

      <div style={styles.optionsGrid}>
        {currentQuestion.options.map((option, idx) => {
          const isPicked = selectedOption === idx;
          const isCorrect = idx === currentQuestion.correctIndex;

          let optionStyle = styles.optionButton;
          if (selectedOption !== null) {
            if (isCorrect) {
              optionStyle = { ...styles.optionButton, ...styles.correctOption };
            } else if (isPicked) {
              optionStyle = { ...styles.optionButton, ...styles.wrongOption };
            }
          }

          return (
            <button
              key={option}
              type="button"
              disabled={selectedOption !== null}
              onClick={() => handleSelect(idx)}
              style={optionStyle}
            >
              <span style={styles.optionLetter}>{String.fromCharCode(65 + idx)}.</span>
              <span>{option}</span>
            </button>
          );
        })}
      </div>

      {selectedOption !== null && (
        <div style={styles.footerRow}>
          <span style={styles.feedbackText}>
            {selectedOption === currentQuestion.correctIndex
              ? '✨ Nice work!'
              : `🎄 Answer: ${currentQuestion.options[currentQuestion.correctIndex]}`}
          </span>
          <button type="button" onClick={handleNext} style={styles.actionButton}>
            {questionIndex + 1 < CHRISTMAS_QUESTIONS.length ? 'Next Question' : 'See Results'}
          </button>
        </div>
      )}
    </div>
  );
}

const styles = {
  quizBox: {
    marginTop: '20px',
    paddingTop: '18px',
    borderTop: '2px dashed #d6c7a1',
    textAlign: 'left' as const,
  },
  metaRow: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '10px',
  },
  badge: {
    fontSize: '0.75rem',
    fontWeight: 700,
    color: '#1b4d3e',
    backgroundColor: '#eaf4f1',
    padding: '4px 10px',
    borderRadius: '999px',
  },
  questionText: {
    fontSize: '1.05rem',
    fontWeight: 700,
    color: '#2c3e50',
    margin: '0 0 14px 0',
    lineHeight: 1.4,
  },
  optionsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
    gap: '10px',
  },
  optionButton: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '10px 12px',
    borderRadius: '14px',
    border: '2px solid #1b4d3e',
    backgroundColor: '#ffffff',
    color: '#1b4d3e',
    fontWeight: 700,
    fontSize: '0.92rem',
    cursor: 'pointer',
    textAlign: 'left' as const,
  },
  optionLetter: {
    color: '#d42426',
    fontWeight: 700,
  },
  correctOption: {
    backgroundColor: '#d8f3dc',
    borderColor: '#1b4d3e',
    color: '#1b4d3e',
  },
  wrongOption: {
    backgroundColor: '#fde2e4',
    borderColor: '#d42426',
    color: '#9b2226',
  },
  footerRow: {
    marginTop: '14px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '10px',
  },
  feedbackText: {
    fontSize: '0.9rem',
    fontWeight: 700,
    color: '#2c3e50',
  },
  actionButton: {
    display: 'block',
    margin: 'auto',
    padding: '8px 14px',
    borderRadius: '12px',
    border: 'none',
    backgroundColor: '#d42426',
    color: '#fffaf0',
    fontWeight: 700,
    fontSize: '0.88rem',
    cursor: 'pointer',
  },
  quizTitle: {
    color: '#d42426',
    fontSize: '1.8rem',
    margin: '0 0 8px 0',
    textAlign: 'center' as const,
  },
  scoreText: {
    fontSize: '1rem',
    color: '#2c3e50',
    textAlign: 'center' as const,
    margin: '0 0 14px 0',
  },
};