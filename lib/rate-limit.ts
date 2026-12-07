/**
 * Rate limiter léger en mémoire avec purge automatique des entrées expirées
 * et plafond de taille pour éviter toute fuite mémoire sous forte charge.
 */
export class BoundedRateLimiter {
  private readonly store = new Map<string, number[]>();
  private readonly windowMs: number;
  private readonly maxRequests: number;
  private readonly maxKeys: number;

  constructor(
    windowMs = 10 * 60 * 1000,
    maxRequests = 5,
    maxKeys = 10_000
  ) {
    this.windowMs = windowMs;
    this.maxRequests = maxRequests;
    this.maxKeys = maxKeys;
  }

  isLimited(ip: string): boolean {
    const now = Date.now();

    // Purge préventive si le store dépasse le plafond
    if (this.store.size >= this.maxKeys) {
      for (const [key, timestamps] of this.store) {
        const active = timestamps.filter((ts) => now - ts < this.windowMs);
        if (active.length === 0) {
          this.store.delete(key);
        } else {
          this.store.set(key, active);
        }
      }
      // Si toujours plein, on supprime les plus anciennes entrées
      if (this.store.size >= this.maxKeys) {
        const firstKey = this.store.keys().next().value;
        if (firstKey) this.store.delete(firstKey);
      }
    }

    const timestamps = this.store.get(ip) ?? [];
    const recent = timestamps.filter((ts) => now - ts < this.windowMs);

    if (recent.length >= this.maxRequests) {
      this.store.set(ip, recent);
      return true;
    }

    recent.push(now);
    this.store.set(ip, recent);
    return false;
  }
}
