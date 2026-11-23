// All money in this codebase is an integer number of piasters (1 EGP = 100 piasters).
// Never use floats for money. Use these helpers.

export type Piasters = number;

export function fromEGP(egp: number): Piasters {
  return Math.round(egp * 100);
}

/** Percentage in basis points (1400 = 14%). Rounds half up to a whole piaster. */
export function percentOf(amount: Piasters, basisPoints: number): Piasters {
  return Math.floor((amount * basisPoints + 5000) / 10000);
}

export function format(amount: Piasters): string {
  return (amount / 100).toFixed(2);
}
