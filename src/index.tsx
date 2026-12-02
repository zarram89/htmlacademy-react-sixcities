import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import { ToastContainer } from 'react-toastify';

import App from './components/app/app';
import { isDemoMode } from './data-mode';
import store from './store';

const theme = document.createElement('link');
theme.rel = 'stylesheet';
theme.href = isDemoMode ? 'demo-media/layout.css' : 'css/main.css';
document.head.prepend(theme);

if (isDemoMode) {
  document.documentElement.classList.add('demo-ui');
}

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement,
);

root.render(
  <Provider store={store}>
    <ToastContainer />
    <App />
  </Provider>
);
