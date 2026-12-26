module.exports = {
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/test/setup.cjs'],
  testMatch: ['<rootDir>/test/**/*.test.jsx'],
  collectCoverageFrom: ['src/components/dashboard/{TaskList,RecentNotes}.jsx', 'src/components/noteText.js'],
}
