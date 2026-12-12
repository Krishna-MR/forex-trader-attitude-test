'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function CompletePage() {
  const router = useRouter();
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    const savedDetails = sessionStorage.getItem('participantDetails');
    const savedAnswers = sessionStorage.getItem('testAnswers');
    if (!savedDetails || !savedAnswers) {
      router.replace('/');
      return;
    }
    setIsChecking(false);
  }, [router]);

  if (isChecking) {
    return (
      <main className="page">
        <p className="loading-state">Loading…</p>
      </main>
    );
  }

  return (
    <main className="page">
      <div className="card complete-card">
        <div className="complete-icon" aria-hidden="true">
          ✓
        </div>
        <h1 className="complete-message">
          Thank you! Your responses have been submitted successfully.
        </h1>
        <p className="complete-sub">
          You can safely close this page now.
        </p>
      </div>
    </main>
  );
}
