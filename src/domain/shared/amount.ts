const CENTS_PER_UNIT = 100n;

export function normalizeAmount(amount: string): string {
  return amount.trim().replace(",", ".");
}

/** Sums decimal amount strings (up to 2 decimals) exactly, using integer cents. */
export function sumAmounts(amounts: string[]): string {
  return formatCents(amounts.reduce((sum, amount) => sum + toCents(amount), 0n));
}

/** Average rounded half-up to cents. Returns "0.00" for an empty list. */
export function averageAmounts(amounts: string[]): string {
  return divideAmount(sumAmounts(amounts), amounts.length);
}

/** Divides a total by a count, rounded half-up to cents. Returns "0.00" when count is 0. */
export function divideAmount(total: string, count: number): string {
  if (count === 0) return formatCents(0n);

  const divisor = BigInt(count);
  return formatCents((toCents(total) * 2n + divisor) / (divisor * 2n));
}

export function subtractAmounts(minuend: string, subtrahend: string): string {
  return formatCents(toCents(minuend) - toCents(subtrahend));
}

export function compareAmounts(left: string, right: string): number {
  const difference = toCents(left) - toCents(right);

  if (difference > 0n) return 1;
  return difference < 0n ? -1 : 0;
}

function formatCents(totalCents: bigint): string {
  const sign = totalCents < 0n ? "-" : "";
  const absoluteCents = totalCents < 0n ? -totalCents : totalCents;
  const units = absoluteCents / CENTS_PER_UNIT;
  const cents = (absoluteCents % CENTS_PER_UNIT).toString().padStart(2, "0");

  return `${sign}${units}.${cents}`;
}

function toCents(amount: string): bigint {
  const [units, fraction = ""] = amount.split(".");
  return BigInt(units) * CENTS_PER_UNIT + BigInt(fraction.padEnd(2, "0"));
}
