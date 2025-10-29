module.exports = {
  jest: {
    babel: {
      addPresets: true,
      addPlugins: true,
    },
    configure: {
      roots: ["<rootDir>/lib"],
      verbose: false,
      collectCoverage: true,
      collectCoverageFrom: "lib/**/*.ts",
      coveragePathIgnorePatterns: ["node_modules", "test-config"],
      coverageDirectory: "<rootDir>/coverage/",
      testMatch: ['**/?(*.)+(spec|test).[jt]s?(x)']
    },
  },
};
