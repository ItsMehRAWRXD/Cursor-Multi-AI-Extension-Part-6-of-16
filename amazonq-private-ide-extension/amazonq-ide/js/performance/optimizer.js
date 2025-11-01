class PerformanceOptimizer {
    constructor() {
        this.cache = new Map();
        this.debounceTimers = new Map();
    }

    memoize(fn, key) {
        if (this.cache.has(key)) return this.cache.get(key);
        const result = fn();
        this.cache.set(key, result);
        return result;
    }

    debounce(fn, delay, key) {
        if (this.debounceTimers.has(key)) clearTimeout(this.debounceTimers.get(key));
        const timer = setTimeout(() => {
            fn();
            this.debounceTimers.delete(key);
        }, delay);
        this.debounceTimers.set(key, timer);
    }

    throttle(fn, limit) {
        let inThrottle;
        return function(...args) {
            if (!inThrottle) {
                fn.apply(this, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = PerformanceOptimizer;
}
