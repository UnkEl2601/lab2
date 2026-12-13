function calculateAverage(data) {
    const total = data.reduce((sum, s) => sum + s.score, 0);
    return +(total / data.length).toFixed(2);
}

module.exports = { calculateAverage };