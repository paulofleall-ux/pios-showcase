import { validateChallenge, type Challenge } from '../domain/challenge';

const localChallenges: readonly Challenge[] = [
  {
    id: 'stone-door-1',
    prompt: 'A bridge has 4 rows of 6 stones. How many stones are there?',
    options: [
      { id: 'a', label: '18' },
      { id: 'b', label: '20' },
      { id: 'c', label: '24' },
      { id: 'd', label: '28' },
    ],
    correctOptionId: 'c',
    successMessage: 'Correct! The Stone Door is responding.',
    retryMessage: 'Not quite. Think of 4 equal groups of 6.',
  },
  {
    id: 'stone-door-2',
    prompt: 'The gate needs 35 crystals. You found 19. How many are still missing?',
    options: [
      { id: 'a', label: '14' },
      { id: 'b', label: '16' },
      { id: 'c', label: '18' },
      { id: 'd', label: '54' },
    ],
    correctOptionId: 'b',
    successMessage: 'Well done! One more lock has opened.',
    retryMessage: 'Try subtracting the crystals found from the crystals needed.',
  },
  {
    id: 'stone-door-3',
    prompt: 'Three explorers share 27 map pieces equally. How many pieces does each receive?',
    options: [
      { id: 'a', label: '7' },
      { id: 'b', label: '8' },
      { id: 'c', label: '9' },
      { id: 'd', label: '12' },
    ],
    correctOptionId: 'c',
    successMessage: 'Excellent! The Stone Door is unlocked.',
    retryMessage: 'Look for the number that makes 3 equal groups total 27.',
  },
];

export const demoChallenges = Object.freeze(localChallenges.map(validateChallenge));
