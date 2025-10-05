/**
 * Calculates the Simple Moving Average (SMA) for a given dataset.
 * @param {Array<number>} data - The array of numbers (e.g., prices).
 * @param {number} period - The period for the SMA (e.g., 5, 10).
 * @returns {Array<number|null>} - An array of SMA values.
 */
function calculateSMA(data, period) {
    if (period > data.length) return [];
    
    const sma = [];
    for (let i = 0; i <= data.length - period; i++) {
        const slice = data.slice(i, i + period);
        const sum = slice.reduce((acc, val) => acc + val, 0);
        sma.push(sum / period);
    }
    // Pad with nulls for the initial period
    return Array(period - 1).fill(null).concat(sma);
}

/**
 * Debounces a function, ensuring it's only called after a certain delay
 * since the last time it was invoked.
 * @param {Function} func - The function to debounce.
 * @param {number} delay - The debounce delay in milliseconds.
 * @returns {Function} - The debounced function.
 */
function debounce(func, delay) {
    let timeout;
    return function(...args) {
        const context = this;
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(context, args), delay);
    };
}

/**
 * Throttles a function, ensuring it's called at most once per specified interval.
 * @param {Function} func - The function to throttle.
 * @param {number} limit - The throttle interval in milliseconds.
 * @returns {Function} - The throttled function.
 */
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}
