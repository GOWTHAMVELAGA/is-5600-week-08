module.exports = {
  // Use an in-memory MongoDB server for tests to avoid persistent state
  preset: '@shelf/jest-mongodb',
  testEnvironment: 'node',
};
