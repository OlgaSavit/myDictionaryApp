import { registerRootComponent } from 'expo';

if (__DEV__) {
  require('./src/config/reactotron')
}

import App from './src/app/App';

registerRootComponent(App);
