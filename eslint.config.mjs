import { config } from "@remotion/eslint-config-flat";

export default [
  // Código de terceros (video-shotcraft): se controla con tsc, no con el lint.
  { ignores: ["src/shotcraft/demos/**", "src/shotcraft/assets/**"] },
  ...config,
];
