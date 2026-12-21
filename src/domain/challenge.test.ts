import { describe, expect, it } from 'vitest';
import { calculateProgress, evaluateAnswer, validateChallenge, type Challenge } from './challenge';

const challenge: Challenge = {
  id: 'demo',
  prompt: 'What is 3 × 4?',
  options: [
    { id: 'a', label: '7' }, { id: 'b', label: '10' },
    { id: 'c', label: '12' }, { id: 'd', label: '14' },
  ],
  correctOptionId: 'c',
  successMessage: 'Correct',
  retryMessage: 'Try again',
};

describe('challenge domain', () => {
  it('awards points for a correct answer', () => {
    expect(evaluateAnswer(challenge, 'c')).toEqual({ isCorrect: true, pointsEarned: 10, message: 'Correct' });
  });

  it('does not award points for an incorrect answer', () => {
    expect(evaluateAnswer(challenge, 'a')).toEqual({ isCorrect: false, pointsEarned: 0, message: 'Try again' });
  });

  it('rejects answers outside the challenge', () => {
    expect(() => evaluateAnswer(challenge, 'unknown')).toThrow('does not belong');
  });

  it('rejects invalid challenge data', () => {
    expect(() => validateChallenge({ ...challenge, correctOptionId: 'unknown' })).toThrow('include the correct answer');
  });

  it('requires an id, prompt, and exactly four options', () => {
    expect(() => validateChallenge({ ...challenge, id: '' })).toThrow('id and prompt are required');
    expect(() => validateChallenge({ ...challenge, options: challenge.options.slice(0, 3) })).toThrow(
      'must contain 4 options',
    );
  });

  it('calculates and clamps progress', () => {
    expect(calculateProgress(1, 3)).toBe(33);
    expect(calculateProgress(5, 3)).toBe(100);
  });

  it('rejects invalid progress values', () => {
    expect(() => calculateProgress(1, 0)).toThrow('positive total');
    expect(() => calculateProgress(0.5, 3)).toThrow('integer values');
  });
});
