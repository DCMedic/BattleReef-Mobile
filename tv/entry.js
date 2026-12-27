// Register before evaluating native storage modules. Apple TV is a session-only
// display and does not rely on the system's purgeable SQLite cache.
const { AppRegistry, Platform } = require('react-native');
if (Platform.OS === 'ios') {
  AppRegistry.registerComponent('main', () => require('./index').default);
} else {
  require('expo').registerRootComponent(require('./stored').default);
}
