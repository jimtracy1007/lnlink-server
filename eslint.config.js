const { antfu } = require("@antfu/eslint-config")

module.exports = antfu({
  typescript: true,
  jsonc: false,
  yaml: false,
  stylistic: {
    indent: 2,
    quotes: "double",
  },
  rules: {
    "no-console": "off",
    "node/prefer-global/process": "off",
    // "max-len": [
    //   "error",
    //   {
    //     code: 12,
    //     tabWidth: 2,
    //     comments: 80,
    //     ignoreUrls: true,
    //     ignoreStrings: true,
    //     ignoreTemplateLiterals: true,
    //     ignoreRegExpLiterals: true,
    //   },
    // ],
  },
  ignores: [
    "*.d.ts",
    "*.json",
    "*.jsonc",
    "*.yaml",
    "*.yml",
    "*.md",
    "*.html",
    "*.svg",
    "*.css",
    "*.less",
    "*.scss",
  ],
})
