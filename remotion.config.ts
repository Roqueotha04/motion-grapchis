/**
 * Note: When using the Node.JS APIs, the config file
 * doesn't apply. Instead, pass options directly to the APIs.
 *
 * All configuration options: https://remotion.dev/docs/config
 */

import { Config } from "@remotion/cli/config";

Config.setRspack(true);
Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
// Usa la placa de video: necesario para las escenas 3D (Three.js).
Config.setChromiumOpenGlRenderer("angle");
Config.setDefaultPremountInSeconds(2);
