import { createNodeApp } from '@rezi-ui/node';

import Index from './screens/index.js';

const app = createNodeApp({
  initialState: {
    page: 'menu:create-room',
    menuView: {
      roomName: '',
    },
    chatView: {
      messages: [],
      roomName: '',
      input: '',
    },
  },
  config: {
    fpsCap: 30,
  },
});

app.keys({
  q: () => {
    app.stop();
    app.dispose();
  },
});

const index = new Index(app);
app.view((state) => index.renderCurrentScreen(state));

await app.start();
