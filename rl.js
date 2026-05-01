class RLEngine {
  constructor() {
    this.correctStreak = 0;
    this.wrongStreak = 0;
    this.totalCorrect = 0;
    this.totalWrong = 0;
    this.currentDifficulty = 1;
  }

  restoreState(state) {
    if (state) {
      this.correctStreak = state.correctStreak || 0;
      this.wrongStreak = state.wrongStreak || 0;
      this.totalCorrect = state.totalCorrect || 0;
      this.totalWrong = state.totalWrong || 0;
      this.currentDifficulty = state.currentDifficulty || 1;
    }
  }

  getState() {
    return {
      correctStreak: this.correctStreak,
      wrongStreak: this.wrongStreak,
      totalCorrect: this.totalCorrect,
      totalWrong: this.totalWrong,
      currentDifficulty: this.currentDifficulty,
    };
  }

  update(isCorrect, currentDifficulty) {
    if (isCorrect) {
      this.correctStreak++;
      this.wrongStreak = 0;
      this.totalCorrect++;

      if (this.correctStreak >= 3 && currentDifficulty < 5) {
        this.currentDifficulty = currentDifficulty + 1;
        this.correctStreak = 0;
        return { newDifficulty: this.currentDifficulty, action: 'increase', reason: '3 correct in a row' };
      }
      return { newDifficulty: this.currentDifficulty, action: 'maintain', reason: 'Correct answer' };
    } else {
      this.wrongStreak++;
      this.correctStreak = 0;
      this.totalWrong++;

      if (this.wrongStreak >= 2 && currentDifficulty > 1) {
        this.currentDifficulty = currentDifficulty - 1;
        this.wrongStreak = 0;
        return { newDifficulty: this.currentDifficulty, action: 'decrease', reason: '2 wrong in a row' };
      }
      return { newDifficulty: this.currentDifficulty, action: 'maintain', reason: 'Wrong answer' };
    }
  }

  getReward(isCorrect) {
    return isCorrect ? 1 : -1;
  }

  getAccuracy() {
    const total = this.totalCorrect + this.totalWrong;
    return total === 0 ? 0 : Math.round((this.totalCorrect / total) * 100);
  }

  reset() {
    this.correctStreak = 0;
    this.wrongStreak = 0;
    this.totalCorrect = 0;
    this.totalWrong = 0;
  }
}

export { RLEngine };
