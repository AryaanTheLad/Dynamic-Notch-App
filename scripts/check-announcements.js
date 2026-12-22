#!/usr/bin/env node
/**
 * Checks public/announcements.json before it is deployed.
 *
 *   node scripts/check-announcements.js [file]
 *
 * The app ignores what it cannot read, so a typo does not crash anything: it makes
 * a message silently vanish. This says so beforehand. Exits 1 if anything is wrong.
 */
import { readFileSync } from 'node:fs';

const file = process.argv[2] ?? 'public/announcements.json';
const KINDS = ['normal', 'important', 'update', 'release'];
const FIELDS = ['id', 'title', 'body', 'kind', 'items', 'image', 'action', 'publishedAt', 'expiresAt', 'minVersion', 'maxVersion', 'minOS'];
const LIMITS = { id: 100, title: 140, body: 4000 };

const errors = [];
const warnings = [];

const isObject = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
const isVersion = (v) => typeof v === 'string' && /^\d+(\.\d+)*$/.test(v);
const isDate = (v) =>
  typeof v === 'string' &&
  /^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}:\d{2}(\.\d+)?(Z|[+-]\d{2}:\d{2}))?$/.test(v) &&
  !Number.isNaN(Date.parse(v));
const isHttps = (v) => {
  try {
    return typeof v === 'string' && new URL(v).protocol === 'https:';
  } catch {
    return false;
  }
};
const compare = (a, b) => {
  const x = a.split('.').map(Number);
  const y = b.split('.').map(Number);
  for (let i = 0; i < Math.max(x.length, y.length); i++) {
    if ((x[i] ?? 0) !== (y[i] ?? 0)) return (x[i] ?? 0) - (y[i] ?? 0);
  }
  return 0;
};

function check(entry, name) {
  const fail = (text) => errors.push(`${name}: ${text}`);
  const warn = (text) => warnings.push(`${name}: ${text}`);
  if (!isObject(entry)) return fail('must be an object { … }');

  for (const key of Object.keys(LIMITS)) {
    if (typeof entry[key] !== 'string' || !entry[key].trim()) fail(`"${key}" is required and must be text`);
    else if (entry[key].length > LIMITS[key]) fail(`"${key}" is longer than ${LIMITS[key]} characters`);
  }
  for (const key of Object.keys(entry)) {
    if (!FIELDS.includes(key)) warn(`"${key}" is not a field the app knows. Typo?`);
  }
  for (const key of ['minVersion', 'maxVersion', 'minOS']) {
    if (entry[key] != null && !isVersion(entry[key])) fail(`"${key}" must be a version in quotes, like "5.0"`);
  }
  if (isVersion(entry.minVersion) && isVersion(entry.maxVersion) && compare(entry.minVersion, entry.maxVersion) > 0) {
    fail('"minVersion" is higher than "maxVersion", so nobody would see it');
  }
  if (isVersion(entry.maxVersion) && compare(entry.maxVersion, '5.0') < 0) {
    fail('"maxVersion" is below 5.0. Those versions cannot show messages at all');
  }
  for (const key of ['publishedAt', 'expiresAt']) {
    if (entry[key] != null && !isDate(entry[key])) fail(`"${key}" must look like "2026-12-21T09:00:00Z"`);
  }
  if (entry.publishedAt == null) warn('no "publishedAt": it will sit at the bottom of the list without a date');
  else if (Date.parse(entry.publishedAt) > Date.now()) warn(`scheduled: hidden until ${entry.publishedAt}`);
  if (isDate(entry.expiresAt)) {
    if (Date.parse(entry.expiresAt) <= Date.now()) warn('has expired and is no longer shown');
    if (isDate(entry.publishedAt) && Date.parse(entry.expiresAt) <= Date.parse(entry.publishedAt)) {
      fail('"expiresAt" is before "publishedAt"');
    }
  }
  if (entry.kind != null && !KINDS.includes(entry.kind)) fail(`"kind" must be one of ${KINDS.join(', ')}`);
  if (entry.kind === 'update' && entry.maxVersion == null) {
    fail('an "update" message needs "maxVersion" (the newest version that still has to update), or people who are up to date get it too');
  }
  if (entry.image != null && !isHttps(entry.image)) fail('"image" must start with https://');
  for (const [, url] of String(entry.body ?? '').matchAll(/\]\(([^)]*)\)/g)) {
    if (!isHttps(url)) fail(`link "${url}" must start with https://`);
  }

  if (entry.action != null) {
    const { type, url, label } = isObject(entry.action) ? entry.action : {};
    if (type !== 'open' && type !== 'update') fail('"action.type" must be "open" or "update"');
    if (type === 'open' && !isHttps(url)) fail('"action.url" must start with https://');
    if (label != null && (typeof label !== 'string' || label.length > 40)) fail('"action.label" must be text of at most 40 characters');
  }
  if (entry.items != null) {
    if (!Array.isArray(entry.items)) fail('"items" must be a list [ … ]');
    else {
      if (entry.items.length > 12) fail('at most 12 "items"');
      entry.items.forEach((item, i) => {
        if (!isObject(item) || typeof item.title !== 'string') fail(`item ${i + 1} needs a "title"`);
      });
    }
  }
}

let text;
let feed;
try {
  text = readFileSync(file, 'utf8');
  feed = JSON.parse(text);
} catch (error) {
  console.error(`✗ ${file} could not be read: ${error.message}`);
  console.error('  Usually a missing comma between messages, or one too many after the last.');
  process.exit(1);
}

if (Buffer.byteLength(text) > 256 * 1024) errors.push('the file is larger than 256 KB, and the app will refuse it');
if (!Array.isArray(feed?.announcements)) {
  errors.push('the file must be { "announcements": [ … ] }');
} else {
  if (feed.announcements.length > 50) errors.push('more than 50 messages. Delete old ones');
  const seen = new Set();
  feed.announcements.forEach((entry, i) => {
    const name = `Message ${i + 1}${entry?.id ? ` (${entry.id})` : ''}`;
    if (entry?.id && seen.has(entry.id)) errors.push(`${name}: this "id" is used twice`);
    seen.add(entry?.id);
    check(entry, name);
  });
}

warnings.forEach((line) => console.warn(`! ${line}`));
errors.forEach((line) => console.error(`✗ ${line}`));
if (errors.length) process.exit(1);
console.log(`✓ ${feed.announcements.length} message(s), ready to deploy.`);
