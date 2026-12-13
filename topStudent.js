function findTopStudent(data) {
    const top = data.reduce((best, s) => s.score > best.score ? s : best);
    return top.name;
}

module.exports = { findTopStudent };