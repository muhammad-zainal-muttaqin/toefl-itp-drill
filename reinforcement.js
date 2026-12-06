import wordClasses from './reinforcement/01.js';
import nouns from './reinforcement/02.js';
import pronouns from './reinforcement/03.js';
import verbs from './reinforcement/04.js';
import tenses from './reinforcement/05.js';
import adjectives from './reinforcement/06.js';
import adverbs from './reinforcement/07.js';
import prepositions from './reinforcement/08.js';
import conjunctions from './reinforcement/09.js';
import articles from './reinforcement/10.js';
import modals from './reinforcement/11.js';
import general from './reinforcement/12.js';

const topics = [wordClasses, nouns, pronouns, verbs, tenses, adjectives, adverbs, prepositions, conjunctions, articles, modals, general];
const letters = 'ABCD';

export const units = Object.fromEntries(topics.flatMap((topic, t) => topic.map((unit, u) => {
  const [title, rule, commonReasons, ...rows] = unit.trim().split('\n');
  const id = `drill-${t + 1}-${u + 1}`;
  const distractorReasons = commonReasons.split('|');

  const questions = rows.map((row, index) => {
    const [prompt, ...fields] = row.split('|');
    const itemId = `${id}-practice-${index + 1}`;
    if (prompt.includes('___')) {
      const [key, first, second, third, analysis, ...specificReasons] = fields;
      const answers = key.split(' / ').map(part => part === '(no article)' ? '' : part);
      let slot = 0;
      const correction = prompt.replace(/___/g, () => answers[slot++]).replace(/ {2,}/g, ' ').trim();
      return {
        id: itemId, type: 'completion', prompt, options: [key, first, second, third], answer: 0, analysis, correction,
        rationales: [answers.length > 1 ? 'Kedua bagian sesuai dengan petunjuk di kalimat.' : `Gunakan *${key}* pada bagian kosong.`, ...(specificReasons.length ? specificReasons : distractorReasons)],
      };
    }

    const [letter, replacement, analysis, ...roles] = fields;
    const answer = letters.indexOf(letter);
    const options = [...prompt.matchAll(/\[([^\]]+)\]/g)].map(match => match[1]);
    const sentenceParts = prompt.split(/\[[^\]]+\]/);
    const correction = sentenceParts.map((part, i) => part + (i === answer ? replacement : options[i] ?? '')).join('');
    return {
      id: itemId, type: 'error', options, answer, sentenceParts, correction, analysis,
      rationales: roles.map((role, i) => i === answer ? `Ganti *${options[i]}* dengan *${replacement}*.` : role.endsWith('.') ? role : role + '.'),
    };
  });

  return [id, { title, rule, questions }];
})));

export function newPracticeOrders(unit) {
  // Keep the underlined parts of Written Expression in reading order.
  return Object.fromEntries(unit.questions.filter(q => q.type === 'completion').map(question => {
    const order = question.options.map((_, index) => index);
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    return [question.id, order];
  }));
}

export function displayQuestion(question, order) {
  if (!order) return question;
  return {
    ...question,
    options: order.map(index => question.options[index]),
    rationales: order.map(index => question.rationales[index]),
    answer: order.indexOf(question.answer),
  };
}
