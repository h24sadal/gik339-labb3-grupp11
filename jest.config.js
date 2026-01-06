/** @type {import('jest').Config} */
module.exports = {
  testEnvironment: 'node',
  testTimeout: 15000,
  verbose: false,
  testMatch: [
    '<rootDir>/tests/**/*.test.js',
    '<rootDir>/hidden-tests/**/*.test.js' // gör att hidden hittas
  ],
  reporters: ['<rootDir>/minimalReporter.cjs'], // ENDAST vår reporter
  displayName: 'Labb 3 – Backend med Node.js och Express'
};
