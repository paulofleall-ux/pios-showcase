import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { App } from './App';

function enterDemo() {
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: /enter the demo/i }));
}

function answerAndContinue(answer: RegExp) {
  fireEvent.click(screen.getByRole('button', { name: answer }));
  fireEvent.click(screen.getByRole('button', { name: /continue/i }));
}

describe('Stone Door interaction flow', () => {
  it('counts an answer once and separates completion from points', () => {
    enterDemo();
    const choice = screen.getByRole('button', { name: /24/ });
    fireEvent.click(choice);
    expect(choice).toBeDisabled();
    fireEvent.click(choice);
    expect(screen.getByText('10')).toBeInTheDocument();
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '33');
    fireEvent.click(screen.getByRole('button', { name: /continue/i }));
    answerAndContinue(/16/);
    fireEvent.click(screen.getByRole('button', { name: /12/ }));
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '100');
    expect(screen.getByText('20')).toBeInTheDocument();
  });

  it('completes the journey and displays the final score', () => {
    enterDemo();

    expect(screen.getByText(/4 rows of 6 stones/i)).toBeInTheDocument();
    answerAndContinue(/24/);

    expect(screen.getByText(/35 crystals/i)).toBeInTheDocument();
    answerAndContinue(/16/);

    expect(screen.getByText(/share 27 map pieces/i)).toBeInTheDocument();
    answerAndContinue(/9/);

    expect(screen.getByRole('heading', { name: /the stone door is open/i })).toBeInTheDocument();
    expect(screen.getByText(/30 knowledge points/i)).toBeInTheDocument();
  });

  it('shows accessible feedback for an incorrect answer without awarding points', () => {
    enterDemo();

    fireEvent.click(screen.getByRole('button', { name: /18/ }));

    expect(screen.getByRole('status')).toHaveTextContent(/keep exploring/i);
    expect(screen.getByRole('status')).toHaveTextContent(/4 equal groups of 6/i);
    expect(screen.getByText('0')).toBeInTheDocument();
  });

  it('allows the learner to leave the challenge safely', () => {
    enterDemo();

    fireEvent.click(screen.getByRole('button', { name: /leave demo/i }));

    expect(screen.getByRole('button', { name: /enter the demo/i })).toBeInTheDocument();
  });

  it('allows the learner to restart after completing the demo', () => {
    enterDemo();
    answerAndContinue(/24/);
    answerAndContinue(/16/);
    answerAndContinue(/9/);

    fireEvent.click(screen.getByRole('button', { name: /play again/i }));

    expect(screen.getByText(/4 rows of 6 stones/i)).toBeInTheDocument();
    expect(screen.getByText('0')).toBeInTheDocument();
    expect(screen.getByText(/1 of 3/i)).toBeInTheDocument();
  });
});
