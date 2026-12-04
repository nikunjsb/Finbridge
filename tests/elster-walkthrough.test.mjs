import assert from 'node:assert/strict';
import test from 'node:test';
import { elsterSteps, elsterYears } from '../elster-walkthrough.js';

test('employee routes use the selected standard return and open Anlage N for work', () => {
  for (const year of elsterYears) {
    for (const route of ['full', 'newcomer']) {
      for (const foreign of ['yes', 'no', 'unsure']) {
        const steps = elsterSteps(route, foreign, year);
        assert.ok(steps.length >= 5);
        for (const [, form, , url] of steps) {
          const target = new URL(url);
          assert.equal(target.searchParams.get('themaGlobal'), 'help_est_ufa_10_' + year);
          if (form.startsWith('Anlage N ·')) assert.equal(target.hash, '#c9718');
        }
      }
    }
  }
});
