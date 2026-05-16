import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.rll.mobile',
  appName: 'Real Life Leveling',
  webDir: 'dist',
  android: {
    buildOptions: {
      releaseType: 'APK',
    }
  },
  server: {
    androidScheme: 'https'
  }
};

export default config;
