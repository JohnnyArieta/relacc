function filterQuestions(candidates, studentProfile, numQuestions = 5) {
  const skillLevel = studentProfile.skill_level || 1;
  const targetDifficulty = Math.max(1, Math.min(5, skillLevel));

  const scored = candidates.map(q => {
    const diffGap = Math.abs(q.difficulty_level - targetDifficulty);
    let score = diffGap === 0 ? 10 : diffGap === 1 ? 6 : diffGap === 2 ? 3 : 1;
    return { question: q, score };
  });

  scored.sort((a, b) => b.score - a.score);

  const selected = [];
  const added = new Set();

  for (const item of scored) {
    if (selected.length >= numQuestions) break;
    if (!added.has(item.question.question_id)) {
      selected.push(item.question);
      added.add(item.question.question_id);
    }
  }

  return selected;
}

export { filterQuestions };
