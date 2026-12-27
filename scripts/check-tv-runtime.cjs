const assert = require('node:assert/strict');
const lock = require('../tv/package-lock.json');
const runtimes = Object.keys(lock.packages).filter(key => key.endsWith('/react-native'));
assert.deepEqual(runtimes, ['node_modules/react-native'], 'Multiple React Native registries break TV startup');
assert.equal(lock.packages[runtimes[0]].name, 'react-native-tvos');
