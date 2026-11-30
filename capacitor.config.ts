/**
 * Capacitor configuration for Android (.apk) & iOS (.ipa) mobile builds.
 * When building via GitHub Actions (`.github/workflows/build-mobile.yml`),
 * set `CAPACITOR_SERVER_URL` to your deployed HTTPS URL (e.g. https://martinto.app)
 * so the native shell loads your live Next.js + PostgreSQL + Offline PWA app.
 */
const serverUrl = process.env.CAPACITOR_SERVER_URL?.trim();

const config = {
  appId: "app.martinto.spanish",
  appName: "MARTINTO",
  webDir: "capacitor-www",
  bundledWebRuntime: false,
  server: serverUrl
    ? {
        url: serverUrl,
        cleartext: serverUrl.startsWith("http://"),
        androidScheme: "https",
      }
    : {
        androidScheme: "https",
      },
  android: {
    allowMixedContent: true,
    backgroundColor: "#0f0d1b",
  },
  ios: {
    contentInset: "automatic",
    backgroundColor: "#0f0d1b",
  },
};

export default config;
