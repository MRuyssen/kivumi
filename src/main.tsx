import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { I18nProvider } from './core/i18n/I18nProvider';
import { registry } from './modules';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <I18nProvider messages={registry.messages} storage={window.localStorage} deviceLanguages={navigator.languages}>
      <App registry={registry} />
    </I18nProvider>
  </StrictMode>,
);
