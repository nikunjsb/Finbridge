import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { elsterForms, elsterHelp, elsterYears } from '../elster-walkthrough.js';

for (const year of elsterYears) {
  const html = execFileSync('curl', ['--fail', '--silent', '--show-error', '--location', '--max-time', '30', elsterHelp(year)], {encoding: 'utf8', maxBuffer: 8 * 1024 * 1024});
  assert.ok(html.includes('Anleitung zur Einkommensteuererklärung ' + year), 'Unexpected return type or year for ' + year);
  for (const [form, anchor] of Object.entries(elsterForms)) {
    const link = new RegExp('<a\\b(?=[^>]*title="' + form + '")(?=[^>]*href="#' + anchor + '")[^>]*>');
    assert.ok(link.test(html) && html.includes('id="' + anchor + '"'), year + ' missing ' + form);
  }
  console.log(year + ': standard return and all six form links verified');
}
