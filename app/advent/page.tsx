'use client';

import Countdown, { isPastTargetDate } from './components/countdown';
import QuizQuestion from './components/quiz-question';

// Set to true to test the post-December 23, 2026 state; set to false for production
const FORCE_PAST_DATE = false;

export default function Page({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const isAvailable = isPastTargetDate(FORCE_PAST_DATE);

  return (
    <>
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Mountains+of+Christmas:wght@700&family=Quicksand:wght@500;700&display=swap');

        .festive-title {
          font-family: 'Mountains of Christmas', cursive;
        }

        .cozy-body {
          font-family: 'Quicksand', sans-serif;
        }

        .advent-card {
          background-color: #fffaf0;
          padding: 36px 32px 32px;
          border-radius: 28px;
          box-shadow: 0 12px 32px rgba(0, 0, 0, 0.3);
          border: 4px solid #f4c430;
          text-align: center;
          max-width: 520px;
          width: 100%;
          /* Shift card upward visually off the exact vertical center */
          transform: translateY(-8vh);
        }

        .advent-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 12px;
        }

        .title-text {
          font-size: 3.6rem;
        }

        /* Mobile & Small Tablet Optimizations */
        @media (max-width: 640px) {
          .advent-card {
            padding: 28px 20px 24px;
            transform: translateY(-4vh);
          }

          .title-text {
            font-size: 2.8rem;
          }

          .advent-grid {
            gap: 8px;
          }
        }

        /* Small Phones (2x2 grid fallback to keep numbers readable) */
        @media (max-width: 380px) {
          .advent-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
      `}</style>

      <main className="cozy-body" style={styles.container}>
        <div className="advent-card">
          <h1 className="festive-title title-text" style={styles.title}>
            {isAvailable ? 'Christmas Quiz' : 'Coming Soon'}{' '}
            <span style={styles.treeIcon}>🎄</span>
          </h1>

          {!isAvailable &&
            <p style={styles.subtitle}>
              🛠️ Still debugging, check back on December 23rd!
            </p>
          }

          <Countdown forcePastDate={FORCE_PAST_DATE} />

          {isAvailable && <QuizQuestion />}
        </div>
      </main>
    </>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#1b4d3e',
    backgroundImage: `
      radial-gradient(white 15%, transparent 16%),
      radial-gradient(white 15%, transparent 16%)
    `,
    backgroundSize: '60px 60px',
    backgroundPosition: '0 0, 30px 30px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '20px',
  },
  title: {
    color: '#d42426',
    margin: '0 0 8px 0',
    lineHeight: 1,
    textShadow: '2px 2px 0px #f4c430',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
  },
  treeIcon: {
    fontSize: '0.8em',
    lineHeight: 1,
  },
  subtitle: {
    fontSize: '1rem',
    color: '#2c3e50',
    marginTop: '20px',
    marginBottom: '16px',
    fontWeight: 500,
    letterSpacing: '0.5px',
  },
};