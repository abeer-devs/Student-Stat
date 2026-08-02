export const easeMechanical = [0.16, 1, 0.3, 1] as const;

export const duration = {
  feedback: 0.14,
  swap: 0.18,
  reveal: 0.22,
  focal: 0.42,
} as const;

export const revealTransition = {
  duration: duration.reveal,
  ease: easeMechanical,
} as const;

export const swapTransition = {
  duration: duration.swap,
  ease: easeMechanical,
} as const;
