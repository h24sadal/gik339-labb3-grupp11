// minimalReporter.cjs
const chalk = require('chalk');
const path = require('path');

class MinimalReporter {
  constructor(globalConfig) {
    this.pattern = globalConfig.testNamePattern ? new RegExp(globalConfig.testNamePattern) : null;
  }

  onRunComplete(_, results) {
    const green = chalk.green.bold;
    const red = chalk.red.bold;
    const dim = chalk.gray;

    console.log(chalk.bold('\nLabb 3 – API-tester\n'));

    const suites = results.testResults
      .slice()
      .sort((a, b) =>
        path.basename(a.testFilePath).localeCompare(path.basename(b.testFilePath), 'sv', { numeric: true })
      );

    for (const suite of suites) {
      const tests = suite.testResults
        // visa bara körda tester
        .filter((t) => t.status === 'passed' || t.status === 'failed')
        // respektera -t / testNamePattern
        .filter((t) => !this.pattern || this.pattern.test(t.fullName))
        .sort((a, b) => a.fullName.localeCompare(b.fullName, 'sv', { numeric: true }));

      for (const t of tests) {
        const mark = t.status === 'passed' ? green('✓') : red('✗');
        console.log(`${mark} ${t.fullName}`);

        if (t.status === 'failed' && t.failureMessages?.length) {
          const msg = t.failureMessages.join('\n');
          const exp = (msg.match(/^\s*Expected:\s*(.+)$/m) || [])[1];
          const rec = (msg.match(/^\s*Received:\s*(.+)$/m) || [])[1];
          if (exp || rec) {
            if (exp) console.log(dim(`   Expected: ${exp.trim()}`));
            if (rec) console.log(dim(`   Received: ${rec.trim()}`));
          }
        }
      }
    }

    const { numPassedTests, numFailedTests, numTotalTests } = results;
    console.log(
      dim('\n───────────────────────────────'),
      '\n',
      numFailedTests > 0
        ? red(`${numFailedTests} fel`) + dim(`, ${numPassedTests} passerade av ${numTotalTests} tester\n`)
        : green(`Alla ${numPassedTests} tester passerade!\n`)
    );
  }
}

module.exports = MinimalReporter;
