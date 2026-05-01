import { supabase } from '../supabase.js';

async function getQuestionWithAnswers(questionId) {
  const { data: question, error: qErr } = await supabase
    .from('questions')
    .select('*, topics(topic_name)')
    .eq('question_id', questionId)
    .single();

  if (qErr || !question) return null;

  const { data: answers } = await supabase
    .from('answers')
    .select('*')
    .eq('question_id', questionId)
    .order('answer_id');

  return { ...question, answers: answers || [] };
}

async function checkAnswer(questionId, selectedAnswerId) {
  const { data: answer, error } = await supabase
    .from('answers')
    .select('is_correct, answer_text')
    .eq('answer_id', selectedAnswerId)
    .eq('question_id', questionId)
    .single();

  if (error || !answer) return { isCorrect: false, message: 'Invalid answer.' };

  return {
    isCorrect: !!answer.is_correct,
    correctAnswer: answer.is_correct ? null : answer.answer_text,
  };
}

async function getQuestionsByTopic(topicId, difficultyLevel, limit = 5) {
  const { data, error } = await supabase
    .from('questions')
    .select('*, topics(topic_name)')
    .eq('topic_id', topicId)
    .eq('difficulty_level', difficultyLevel)
    .limit(limit);

  if (error) return [];
  return data;
}

async function getRandomQuestions(topicId, difficultyLevel, excludeIds = [], limit = 5) {
  const { data, error } = await supabase
    .from('questions')
    .select('*, topics(topic_name)')
    .eq('topic_id', topicId)
    .eq('difficulty_level', difficultyLevel)
    .not('question_id', 'in', `(${excludeIds.join(',')})`)
    .limit(limit);

  if (error) return [];
  return data;
}

export { getQuestionWithAnswers, checkAnswer, getQuestionsByTopic, getRandomQuestions };
