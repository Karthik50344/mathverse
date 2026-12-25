/* SPDX-License-Identifier: MIT */
/** Flags wording that claims a trademark for MATHVERSE (decision L-11). Denials of a claim are allowed. */
export function findTrademarkClaims(text: string): string[] {
  const claim =
    /\u00ae|MATHVERSE\s*\u2122|MATHVERSE\s+is\s+(an?\s+)?(registered\s+)?trade\s?mark|registered\s+trade\s?mark\s+of|trade\s?marks?\s+of\s+Karthikeyan/gi;
  return text.match(claim) ?? [];
}
