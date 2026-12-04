// Prints a Markdown summary of a Playwright JSON report, for the GitHub Actions run page.
import { readFileSync } from 'node:fs';

const { stats, suites } = JSON.parse(readFileSync(process.argv[2], 'utf8'));

const lines = [
  '## Test results',
  '',
  '| Passed | Failed | Flaky | Skipped |',
  '|---|---|---|---|',
  `| ${stats.expected} | ${stats.unexpected} | ${stats.flaky} | ${stats.skipped} |`,
];

function findFailures(suite, failures = []) {
  for (const spec of suite.specs ?? []) {
    for (const test of spec.tests) {
      if (test.status === 'unexpected') {
        failures.push(`- [${test.projectName}] ${spec.file}: ${spec.title}`);
      }
    }
  }
  for (const child of suite.suites ?? []) findFailures(child, failures);
  return failures;
}

const failures = suites.flatMap((suite) => findFailures(suite));
if (failures.length > 0) lines.push('', '### Failed tests', '', ...failures);

console.log(lines.join('\n'));
