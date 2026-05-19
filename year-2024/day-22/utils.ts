const MOD = 16777216;

function nextSecret(secret: number): number {
  secret = ((secret ^ (secret * 64)) >>> 0) % MOD;
  secret = ((secret ^ Math.floor(secret / 32)) >>> 0) % MOD;
  secret = ((secret ^ (secret * 2048)) >>> 0) % MOD;
  return secret;
}

export function simulate(secret: number, steps: number): number {
  for (let i = 0; i < steps; i++) {
    secret = nextSecret(secret);
  }
  return secret;
}

export function getPrices(initial: number): number[] {
  const prices: number[] = [];
  let secret = initial;

  for (let i = 0; i < 2000; i++) {
    secret = nextSecret(secret);
    prices.push(secret % 10);
  }

  return prices;
}
