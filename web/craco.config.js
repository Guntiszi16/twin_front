module.exports = {
  webpack: {
    configure: (webpackConfig) => ({
      ...webpackConfig,
      module: {
        ...webpackConfig.module,
        rules: webpackConfig.module.rules.map((rule) => {
          if (!rule.oneOf) return rule;
          return {
            ...rule,
            oneOf: rule.oneOf.map((ruleObject) => {
              if (
                !new RegExp(ruleObject.test).test(".ts") ||
                !ruleObject.include
              )
                return ruleObject;
              return { ...ruleObject, include: undefined };
            }),
          };
        }),
      },
    }),
  },
  jest: {
    babel: {
      addPresets: true,
      addPlugins: true
    },
    configure: {
      verbose: false,
      collectCoverage: true,
      collectCoverageFrom: "src/**/*.ts",
      coveragePathIgnorePatterns: [
        "node_modules",
        "test-config",
        "interfaces",
        "jestGlobalMocks.ts",
        ".module.ts",
        "<rootDir>/src/app/main.ts",
        ".mock.ts",
        "./src/App.tsx",
        "./src/index.tsx",
        "./src/reportWebVitals.ts",
        "./src/features/index.ts",
        "./src/components/index.ts",
        "./src/components/Flight/index.ts",
        "./src/components/Hotel/index.ts",
        "./src/features/cartlist/index.ts",
        "./src/features/chat/index.ts",
        "./src/features/message/index.ts",
        "./src/hooks/index.ts",
        "./src/providers/index.ts",
        "./src/screens/index.ts",
        "./src/services/index.ts"
      ],
      coverageDirectory: "<rootDir>/coverage/",
      mapCoverage: true,
      moduleNameMapper: {
        'react-dotenv': '<rootDir>/stub-react-dotenv.js'
      },
      setupFilesAfterEnv: ["<rootDir>/jest.setup.js"]
    },
  },
};
