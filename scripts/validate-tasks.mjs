// Validates data/tasks.json before it goes live on GitHub Pages.
// Run locally:  node scripts/validate-tasks.mjs
import { readFileSync } from 'node:fs';

const FILE = new URL('../data/tasks.json', import.meta.url);
const LANGS = ['fa', 'ckb', 'kmr'];
const STATUSES = ['done', 'progress', 'planned'];
const URL_RE = /^https?:\/\/\S+$/i;

const errors = [];
const warnings = [];

let data;
try {
  data = JSON.parse(readFileSync(FILE, 'utf8'));
} catch (err) {
  console.error('❌ data/tasks.json is not valid JSON:');
  console.error('   ' + err.message);
  process.exit(1);
}

const isObj = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
const checkLocalized = (value, where) => {
  if (typeof value === 'string') {
    if (value.trim()) return;
  } else if (isObj(value)) {
    for (const lang of LANGS) {
      if (typeof value[lang] !== 'string' || !value[lang].trim()) errors.push(`${where}.${lang} is missing or empty`);
    }
    return;
  }
  errors.push(`${where} must be a non-empty string or an object with fa/ckb/kmr`);
};

// ----- site -----
if (!isObj(data.site)) {
  errors.push('site must be an object');
} else {
  if (data.site.updated && !/^\d{4}-\d{2}-\d{2}$/.test(data.site.updated)) {
    warnings.push('site.updated should look like YYYY-MM-DD');
  }
  checkLocalized(data.site.role, 'site.role');
  checkLocalized(data.site.bio, 'site.bio');
  if (!Array.isArray(data.site.links)) {
    errors.push('site.links must be an array');
  } else {
    data.site.links.forEach((link, i) => {
      if (!isObj(link)) return errors.push(`site.links[${i}] must be an object`);
      if (!link.label) errors.push(`site.links[${i}].label is missing`);
      if (!URL_RE.test(String(link.url || ''))) errors.push(`site.links[${i}].url must start with http:// or https://`);
    });
  }
}

// ----- tasks -----
if (!Array.isArray(data.tasks)) {
  errors.push('tasks must be an array');
} else {
  const ids = new Set();
  data.tasks.forEach((task, i) => {
    const where = `tasks[${i}]${task && task.id ? ` (${task.id})` : ''}`;
    if (!isObj(task)) return errors.push(`${where} must be an object`);

    if (typeof task.id !== 'string' || !task.id.trim()) errors.push(`${where}.id is missing`);
    else if (ids.has(task.id)) errors.push(`${where}.id is duplicated`);
    else ids.add(task.id);

    if (!STATUSES.includes(task.status)) errors.push(`${where}.status must be one of: ${STATUSES.join(', ')}`);
    if (task.icon && typeof task.icon !== 'string') errors.push(`${where}.icon must be a string`);

    checkLocalized(task.title, `${where}.title`);
    checkLocalized(task.description, `${where}.description`);
    if (task.category !== undefined) checkLocalized(task.category, `${where}.category`);

    if (task.tags !== undefined) {
      if (!Array.isArray(task.tags) || task.tags.some((tag) => typeof tag !== 'string')) {
        errors.push(`${where}.tags must be an array of strings`);
      }
    }
    if (task.links !== undefined) {
      if (!Array.isArray(task.links)) {
        errors.push(`${where}.links must be an array`);
      } else {
        task.links.forEach((link, j) => {
          if (!isObj(link)) return errors.push(`${where}.links[${j}] must be an object`);
          if (!link.label) errors.push(`${where}.links[${j}].label is missing`);
          if (!URL_RE.test(String(link.url || ''))) errors.push(`${where}.links[${j}].url must start with http:// or https://`);
        });
      }
    }
    if (task.year !== undefined && typeof task.year !== 'string') errors.push(`${where}.year must be a string (e.g. "2026")`);
  });

  const counts = data.tasks.reduce((acc, task) => {
    const key = task && task.status;
    acc[key] = (acc[key] || 0) + 1;
    return acc;
  }, {});
  console.log(`✔ tasks: ${data.tasks.length} — done: ${counts.done || 0}, progress: ${counts.progress || 0}, planned: ${counts.planned || 0}`);
}

for (const warning of warnings) console.warn('⚠ ' + warning);

if (errors.length) {
  console.error(`\n❌ ${errors.length} problem(s) found in data/tasks.json:`);
  for (const error of errors) console.error('   - ' + error);
  process.exit(1);
}

console.log('✅ data/tasks.json is valid.');
