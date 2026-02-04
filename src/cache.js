const crypto = require("crypto");

class ResponseCache {
  constructor() {
    this.cache = new Map();
  }

  // Generate hash for diff to use as cache key
  hashDiff(diff) {
    return crypto.createHash("md5").update(diff).digest("hex");
  }

  // Get cached response for a diff
  get(diff, type = "summary") {
    const key = `${this.hashDiff(diff)}_${type}`;
    return this.cache.get(key);
  }

  // Set cache for a diff
  set(diff, value, type = "summary") {
    const key = `${this.hashDiff(diff)}_${type}`;
    this.cache.set(key, value);
  }

  // Check if diff has cached response
  has(diff, type = "summary") {
    const key = `${this.hashDiff(diff)}_${type}`;
    return this.cache.has(key);
  }

  // Clear cache
  clear() {
    this.cache.clear();
  }

  // Get cache size
  size() {
    return this.cache.size;
  }
}

// Global cache instance
const cache = new ResponseCache();

module.exports = { cache };
