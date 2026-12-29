import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createInitialQuoteValues,
  todayIsoDate,
  validateQuoteForm,
  buildQuoteMessage,
  buildQuoteEmailSubject,
} from './quoteForm';

test('validateQuoteForm catches all required fields when empty', () => {
  const errors = validateQuoteForm(createInitialQuoteValues());
  assert.ok(errors.name);
  assert.ok(errors.whatsapp);
  assert.ok(errors.email);
  assert.ok(errors.stage);
  assert.ok(errors.subject);
  assert.ok(errors.services);
  assert.ok(errors.wordCount);
  assert.ok(errors.deadline);
  assert.ok(errors.message);
  assert.equal(errors.similarity, undefined);
});

test('validateQuoteForm rejects invalid email, short phone, bad similarity, and non-integer word count', () => {
  const errors = validateQuoteForm({
    name: 'Asha Rao',
    whatsapp: '12345',
    email: 'not-an-email',
    stage: 'PhD',
    subject: 'Atmospheric Science',
    services: ['editing'],
    wordCount: '-50',
    deadline: '2026-08-15',
    similarity: '140',
    message: 'Need chapter 3 edited.',
  });

  assert.equal(errors.name, undefined);
  assert.ok(errors.whatsapp);
  assert.ok(errors.email);
  assert.ok(errors.wordCount);
  assert.ok(errors.similarity);
});

test('validateQuoteForm passes on valid form and buildQuoteMessage includes every submitted detail', () => {
  const values = {
    name: 'Asha Rao',
    whatsapp: '919876543210',
    email: 'asha.rao@example.edu',
    stage: 'PhD' as const,
    subject: 'Climate Science',
    services: ['similarity' as const, 'editing' as const],
    wordCount: '12500',
    deadline: '2026-09-20',
    similarity: '19',
    message: 'Need match-by-match Turnitin review and language edit.',
  };

  const errors = validateQuoteForm(values, '2026-09-01');
  assert.deepEqual(errors, {});

  assert.ok(validateQuoteForm(values, '2026-09-21').deadline, 'yesterday is rejected');
  assert.equal(validateQuoteForm(values, '2026-09-20').deadline, undefined, 'today is allowed');

  const msg = buildQuoteMessage(values);
  assert.ok(msg.includes('Name: Asha Rao'));
  assert.ok(msg.includes('WhatsApp: 919876543210'));
  assert.ok(msg.includes('Email: asha.rao@example.edu'));
  assert.ok(msg.includes('Stage: PhD'));
  assert.ok(msg.includes('Subject: Climate Science'));
  assert.ok(msg.includes('Services needed: Similarity report correction, Thesis and paper editing'));
  assert.ok(msg.includes('Word count: 12500'));
  assert.ok(msg.includes('Deadline: 2026-09-20'));
  assert.ok(msg.includes('Current similarity: 19%'));
  assert.ok(msg.includes('Message: Need match-by-match Turnitin review and language edit.'));

  const subject = buildQuoteEmailSubject(values);
  assert.ok(subject.includes('LemmaScholar'));
  assert.ok(subject.includes('Asha Rao'));
});

test('todayIsoDate uses the local calendar date with zero-padded month and day', () => {
  assert.equal(todayIsoDate(new Date(2027, 0, 5, 0, 30)), '2027-01-05');
  assert.equal(todayIsoDate(new Date(2027, 10, 23, 23, 59)), '2027-11-23');
});

test('buildQuoteMessage omits similarity line when left blank', () => {
  const msg = buildQuoteMessage({
    name: 'Rohan Iyer',
    whatsapp: '919811112222',
    email: 'rohan@example.edu',
    stage: "Master's",
    subject: 'Mechanical Engineering',
    services: ['formatting'],
    wordCount: '6000',
    deadline: '2026-10-01',
    similarity: '',
    message: 'LaTeX thesis template formatting.',
  });

  assert.equal(msg.includes('Current similarity:'), false);
});
