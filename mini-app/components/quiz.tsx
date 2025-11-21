'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Share } from '@/components/share';
import { url } from '@/lib/metadata';

const questions = [
  {
    question: 'What is your favorite type of environment?',
    options: [
      { text: 'Quiet and cozy', animal: 'cat' },
      { text: 'Open and adventurous', animal: 'dog' },
      { text: 'Forest and mysterious', animal: 'fox' },
      { text: 'Small and hidden', animal: 'hamster' },
      { text: 'Majestic and wide', animal: 'horse' },
    ],
  },
  {
    question: 'Which activity do you enjoy most?',
    options: [
      { text: 'Reading a book', animal: 'cat' },
      { text: 'Playing fetch', animal: 'dog' },
      { text: 'Exploring trails', animal: 'fox' },
      { text: 'Nibbling snacks', animal: 'hamster' },
      { text: 'Riding a bike', animal: 'horse' },
    ],
  },
  {
    question: 'What is your preferred social style?',
    options: [
      { text: 'Independent', animal: 'cat' },
      { text: 'Friendly', animal: 'dog' },
      { text: 'Curious', animal: 'fox' },
      { text: 'Quiet', animal: 'hamster' },
      { text: 'Leader', animal: 'horse' },
    ],
  },
  {
    question: 'Which color do you like the most?',
    options: [
      { text: 'Black', animal: 'cat' },
      { text: 'Brown', animal: 'dog' },
      { text: 'Orange', animal: 'fox' },
      { text: 'Pink', animal: 'hamster' },
      { text: 'White', animal: 'horse' },
    ],
  },
  {
    question: 'What is your favorite snack?',
    options: [
      { text: 'Fish', animal: 'cat' },
      { text: 'Bones', animal: 'dog' },
      { text: 'Berries', animal: 'fox' },
      { text: 'Seeds', animal: 'hamster' },
      { text: 'Hay', animal: 'horse' },
    ],
  },
];

function shuffleArray<T>(array: T[]): T[] {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function Quiz() {
  const [current, setCurrent] = useState(0);
  const [scores, setScores] = useState<Record<string, number>>({
    cat: 0,
    dog: 0,
    fox: 0,
    hamster: 0,
    horse: 0,
  });
  const [shuffledOptions, setShuffledOptions] = useState(
    shuffleArray(questions[current].options)
  );

  const handleAnswer = (animal: string) => {
    setScores((prev) => ({ ...prev, [animal]: prev[animal] + 1 }));
    if (current + 1 < questions.length) {
      const next = current + 1;
      setCurrent(next);
      setShuffledOptions(shuffleArray(questions[next].options));
    } else {
      setCurrent(-1); // finished
    }
  };

  const getResult = () => {
    const max = Math.max(...Object.values(scores));
    const winner = Object.keys(scores).find((k) => scores[k] === max);
    return winner;
  };

  if (current === -1) {
    const result = getResult();
    if (!result) return null;
    const imageSrc = `/${result}.png`;
    const animalName = result.charAt(0).toUpperCase() + result.slice(1);
    return (
      <div className="flex flex-col items-center gap-4">
        <h2 className="text-2xl font-semibold">You are a {animalName}!</h2>
        <img src={imageSrc} alt={animalName} width={512} height={512} />
        <Share text={`I am a ${animalName}! Check out my quiz result: ${url}`} />
        <Button onClick={() => {
          setCurrent(0);
          setScores({
            cat: 0,
            dog: 0,
            fox: 0,
            hamster: 0,
            horse: 0,
          });
          setShuffledOptions(shuffleArray(questions[0].options));
        }}>
          Retake Quiz
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <h3 className="text-xl font-medium">{questions[current].question}</h3>
      <div className="flex flex-col gap-2">
        {shuffledOptions.map((opt, idx) => (
          <Button key={idx} onClick={() => handleAnswer(opt.animal)}>
            {opt.text}
          </Button>
        ))}
      </div>
    </div>
  );
}
