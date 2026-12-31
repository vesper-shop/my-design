import { defineConfig } from "vite-plus";

const ignorePatterns = ["**/dist/**", "**/node_modules/**", ".idea/**"];

const restrictedImports = (group: string[], message: string): ["error", object] => [
  "error",
  { patterns: [{ group, message }] },
];

export default defineConfig({
  lint: {
    options: { typeAware: true, typeCheck: true },
    ignorePatterns,
    overrides: [
      {
        files: ["packages/ui/src/**"],
        rules: {
          "no-restricted-imports": restrictedImports(
            ["**/apps/**", "@my-design/**", "@ui/**"],
            "The component package does not know the site. Import its own files by relative path.",
          ),
        },
      },
      {
        files: ["packages/ui/src/*/*.tsx"],
        excludeFiles: ["**/*.demo.tsx"],
        rules: {
          "no-restricted-imports": restrictedImports(
            ["**/apps/**", "@my-design/**", "@ui/**", "**/*.doc", "**/*.demo", "**/doc", "**/docs"],
            "Components take their text as props and do not read documentation or demos.",
          ),
        },
      },
      {
        files: ["apps/site/src/**"],
        rules: {
          "no-restricted-imports": restrictedImports(
            ["@ui-sdk/**"],
            "Use the component from @my-design/ui instead of the primitive.",
          ),
        },
      },
    ],
  },
  fmt: { ignorePatterns },
});
