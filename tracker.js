import { supabase } from '../supabase.js';

async function logResult(userId, questionId, selectedAnswerId, score, attempts, timeSpent, difficultyUsed) {
  const { data, error } = await supabase
    .from('results')
    .insert([{
      user_id: userId,
      question_id: questionId,
      selected_answer_id: selectedAnswerId,
      score,
      attempts,
      time_spent: timeSpent,
      datetime: new Date().toISOString(),
      difficulty_used: difficultyUsed,
    }])
    .select()
    .single();

  if (error) {
    console.error('Error logging result:', error);
    return null;
  }
  return data;
}

async function updateSkillLevel(userId, newLevel) {
  const { error } = await supabase
    .from('users')
    .update({ skill_level: newLevel })
    .eq('user_id', userId);

  if (error) console.error('Error updating skill level:', error);
  return !error;
}

async function getUserStats(userId) {
  const { data: results, error } = await supabase
    .from('results')
    .select('*, questions(topic_id, difficulty_level, topics(topic_name))')
    .eq('user_id', userId)
    .order('datetime', { ascending: false });

  if (error) return { totalAttempts: 0, avgScore: 0, totalTime: 0, topicMastery: [], recentResults: [] };

  const totalAttempts = results.length;
  const avgScore = totalAttempts > 0 ? (results.reduce((sum, r) => sum + (r.score || 0), 0) / totalAttempts) : 0;
  const totalTime = results.reduce((sum, r) => sum + (r.time_spent || 0), 0);

  const topicMap = {};
  results.forEach(r => {
    const topicName = r.questions?.topics?.topic_name || 'Unknown';
    if (!topicMap[topicName]) {
      topicMap[topicName] = { total: 0, correct: 0 };
    }
    topicMap[topicName].total++;
    if (r.score >= 1) topicMap[topicName].correct++;
  });

  const topicMastery = Object.entries(topicMap).map(([name, stats]) => ({
    name,
    total: stats.total,
    correct: stats.correct,
    accuracy: Math.round((stats.correct / stats.total) * 100),
  }));

  return { totalAttempts, avgScore: Math.round(avgScore * 100) / 100, totalTime, topicMastery, recentResults: results.slice(0, 10) };
}

async function getClassStats() {
  const { data: users, error: uErr } = await supabase
    .from('users')
    .select('user_id, name, username, block, skill_level')
    .eq('role', 'student');

  if (uErr) return { students: [], atRisk: [], sectionAvg: {} };

  const { data: results } = await supabase
    .from('results')
    .select('user_id, score');

  const userScores = {};
  results?.forEach(r => {
    if (!userScores[r.user_id]) userScores[r.user_id] = { total: 0, count: 0 };
    userScores[r.user_id].total += r.score || 0;
    userScores[r.user_id].count++;
  });

  const students = users.map(u => {
    const s = userScores[u.user_id];
    return {
      ...u,
      avgScore: s ? Math.round((s.total / s.count) * 100) / 100 : 0,
      attempts: s ? s.count : 0,
    };
  });

  const atRisk = students.filter(s => s.avgScore < 0.5 && s.attempts > 2);

  const sectionMap = {};
  students.forEach(s => {
    if (!sectionMap[s.block]) sectionMap[s.block] = { total: 0, count: 0 };
    sectionMap[s.block].total += s.avgScore;
    sectionMap[s.block].count++;
  });

  const sectionAvg = {};
  Object.entries(sectionMap).forEach(([block, data]) => {
    sectionAvg[block] = { avg: Math.round((data.total / data.count) * 100) / 100, count: data.count };
  });

  return { students, atRisk, sectionAvg };
}

export { logResult, updateSkillLevel, getUserStats, getClassStats };
