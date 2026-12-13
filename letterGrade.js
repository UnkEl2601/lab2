function addLetterGrade(data) {
    return data.map(s => {
        const letter = s.score >= 90 ? "A" : s.score >= 75 ? "B" : "C";
        return { ...s, letter };
    });
}

module.exports = { addLetterGrade };