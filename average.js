function calculateAverage(data) {
    if (!Array.isArray(data) || data.length === 0) return 0;
    const total = data.reduce((sum, s) => sum + s.score, 0);
    return +(total / data.length).toFixed(2);
}

module.exports = { calculateAverage };