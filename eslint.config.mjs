import antfu from "@antfu/eslint-config"
export default antfu({
  typescript: false,
  jsonc: false,
  yaml: false,
  stylistic: {
    "indent": 2,
    "quotes": "double",
  },
  rules: {
    "no-console": "off",
    "node/prefer-global/process": "off",
    "no-unused-vars":"off"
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
    "*.mjs",
    "README.md"
  ],
})