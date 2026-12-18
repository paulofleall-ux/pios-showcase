export type AnswerOption = Readonly<{
  id: string;
  label: string;
}>;

export type Challenge = Readonly<{
  id: string;
  prompt: string;
  options: readonly AnswerOption[];
  correctOptionId: string;
  successMessage: string;
  retryMessage: string;
}>;

export type AnswerResult = Readonly<{
  isCorrect: boolean;
  pointsEarned: number;
  message: string;
}>;

const REQUIRED_OPTION_COUNT = 4;

export function validateChallenge(value: Challenge): Challenge {
  if (!value.id.trim() || !value.prompt.trim()) {
    throw new Error('Challenge id and prompt are required.');
  }

  if (value.options.length !== REQUIRED_OPTION_COUNT) {
    throw new Error(`A challenge must contain ${REQUIRED_OPTION_COUNT} options.`);
  }

  const optionIds = new Set(value.options.map((option) => option.id));
  if (optionIds.size !== value.options.length || !optionIds.has(value.correctOptionId)) {
    throw new Error('Challenge options must be unique and include the correct answer.');
  }

  return value;
}

export function evaluateAnswer(challenge: Challenge, selectedOptionId: string): AnswerResult {
  validateChallenge(challenge);

  if (!challenge.options.some((option) => option.id === selectedOptionId)) {
    throw new Error('The selected option does not belong to this challenge.');
  }

  const isCorrect = selectedOptionId === challenge.correctOptionId;
  return {
    isCorrect,
    pointsEarned: isCorrect ? 10 : 0,
    message: isCorrect ? challenge.successMessage : challenge.retryMessage,
  };
}

export function calculateProgress(completed: number, total: number): number {
  if (!Number.isInteger(completed) || !Number.isInteger(total) || total <= 0) {
    throw new Error('Progress requires non-negative integer values and a positive total.');
  }
  return Math.min(100, Math.max(0, Math.round((completed / total) * 100)));
}
