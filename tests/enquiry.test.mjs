import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import vm from 'node:vm';
import ts from 'typescript';
import { validateEnquiry } from '../lib/enquiry.ts';
import { site } from '../lib/site.ts';

const valid = { name: 'Test Student', phone: '+91 98765 43210', email: '', course: '', joiningDate: '', message: '' };
const today = '2026-12-22';

test('optional fields can be empty and international phone formats are accepted', () => {
  assert.deepEqual(validateEnquiry(valid, today), {});
});

test('required fields and malformed contact details have specific errors', () => {
  assert.equal(validateEnquiry({ ...valid, name: '  ' }, today).name, 'errName');
  assert.equal(validateEnquiry({ ...valid, phone: '' }, today).phone, 'errPhoneRequired');
  assert.equal(validateEnquiry({ ...valid, phone: 'abcdefghij9876543210' }, today).phone, 'errPhoneValid');
  assert.equal(validateEnquiry({ ...valid, phone: '12345' }, today).phone, 'errPhoneValid');
  assert.equal(validateEnquiry({ ...valid, email: 'invalid@' }, today).email, 'errEmail');
});

test('dates must be real calendar dates and cannot be in the past', () => {
  assert.equal(validateEnquiry({ ...valid, joiningDate: '2026-02-30' }, today).joiningDate, 'errDate');
  assert.equal(validateEnquiry({ ...valid, joiningDate: '2026-12-21' }, today).joiningDate, 'errPastDate');
  assert.deepEqual(validateEnquiry({ ...valid, joiningDate: today }, today), {});
  assert.deepEqual(validateEnquiry({ ...valid, joiningDate: '2028-02-29' }, today), {});
});

test('oversized entries are rejected rather than silently truncated', () => {
  assert.equal(validateEnquiry({ ...valid, name: 'a'.repeat(121) }, today).name, 'errLength');
  assert.equal(validateEnquiry({ ...valid, course: 'a'.repeat(161) }, today).course, 'errLength');
  assert.equal(validateEnquiry({ ...valid, message: 'a'.repeat(3001) }, today).message, 'errLength');
});

const routeSource = readFileSync(new URL('../app/api/enquiry/route.ts', import.meta.url), 'utf8');
const routeJs = ts.transpileModule(routeSource, { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText;

const emailModule = { exports: {} };
const emailSource = readFileSync(new URL('../lib/enquiry-email.ts', import.meta.url), 'utf8');
vm.runInNewContext(ts.transpileModule(emailSource, { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText, {
  module: emailModule, exports: emailModule.exports, require: () => ({ site }),
});

function route({ configured = true, fetch = async () => { throw new Error('Unexpected network call'); } } = {}) {
  const routeModule = { exports: {} };
  vm.runInNewContext(routeJs, {
    module: routeModule, exports: routeModule.exports,
    require: (name) => name === '@/lib/enquiry-email' ? emailModule.exports : { validateEnquiry },
    Response, Request, AbortSignal, Error,
    process: { env: configured ? { RESEND_API_KEY: 're_test', RESEND_FROM_EMAIL: 'office@example.test' } : {} },
    fetch, console: { error() {} },
  });
  return routeModule.exports.POST;
}

function request(body = valid) {
  return new Request('https://example.test/api/enquiry', {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body),
  });
}

test('malformed JSON and array payloads return 400 without sending email', async () => {
  const post = route();
  const badJson = new Request('https://example.test/api/enquiry', { method: 'POST', body: '{' });
  assert.equal((await post(badJson)).status, 400);
  assert.equal((await post(request([]))).status, 400);
});

test('API validation returns field errors without sending email', async () => {
  const response = await route()(request({ ...valid, name: '', email: 'bad' }));
  assert.equal(response.status, 400);
  assert.deepEqual((await response.json()).fieldErrors, { name: 'errName', email: 'errEmail' });
});

test('missing email configuration returns a safe 503 message', async () => {
  const response = await route({ configured: false })(request());
  assert.equal(response.status, 503);
  assert.match((await response.json()).error, /temporarily unavailable/);
});

test('provider rejection and network failures return 502', async () => {
  const rejected = route({ fetch: async () => new Response('{}', { status: 403 }) });
  assert.equal((await rejected(request())).status, 502);
  const disconnected = route({ fetch: async () => { throw new Error('Connection failed'); } });
  assert.equal((await disconnected(request())).status, 502);
});

test('provider timeout returns 504 with no automatic retry', async () => {
  let calls = 0;
  const post = route({ fetch: async () => {
    calls++;
    const error = new Error('Timed out'); error.name = 'TimeoutError'; throw error;
  } });
  assert.equal((await post(request())).status, 504);
  assert.equal(calls, 1);
});

test('successful submission escapes user content in the email', async () => {
  let email;
  const post = route({ fetch: async (_url, options) => {
    email = JSON.parse(options.body);
    return Response.json({ id: 'test-email' });
  } });
  const response = await post(request({ ...valid, name: '<Test>\r\nStudent', message: '<script>alert(1)</script>' }));
  assert.deepEqual(await response.json(), { sent: true });
  assert.equal(email.from, 'Shri Agrasen Progressive Foundation <office@example.test>');
  assert.ok(!email.subject.includes('\n'));
  assert.ok(email.html.includes('&lt;script&gt;'));
  assert.ok(!email.html.includes('<script>'));
});

test('email template includes readable dates, message line breaks and contact links', () => {
  const { html, text } = emailModule.exports.buildEnquiryEmail({
    ...valid, email: 'student@example.test', joiningDate: '2026-12-25', message: 'First line\nSecond line',
  }, new Date('2026-12-22T10:00:00Z'));
  assert.ok(html.includes('25 Dec 2026'));
  assert.ok(html.includes('First line<br>Second line'));
  assert.ok(html.includes('mailto:student@example.test'));
  assert.ok(html.includes('tel:+919876543210'));
  assert.ok(text.includes('First line\nSecond line'));
});

test('email template handles missing optional details without a reply link', () => {
  const { html, text } = emailModule.exports.buildEnquiryEmail(valid);
  assert.ok(!html.includes('mailto:'));
  assert.ok(html.includes('No email address was provided'));
  assert.ok(text.includes('Not specified'));
  assert.ok(text.includes('No additional message was provided'));
});
