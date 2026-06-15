import nextConfig from "eslint-config-next";

/**
 * Next.js 16 ships `eslint-config-next` as a ready-to-use flat config array
 * (covering core-web-vitals + TypeScript rules), so it can be spread
 * directly without the legacy FlatCompat shim.
 */
const eslintConfig = [...nextConfig];

export default eslintConfig;
