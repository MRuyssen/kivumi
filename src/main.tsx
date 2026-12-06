import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { I18nProvider } from './core/i18n/I18nProvider';
import { DataProvider } from './data/DataProvider';
import { openDatabase } from './data/db';
import { registry } from './modules';
import './index.css';

const db = openDatabase(registry.tables);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <DataProvider db={db}>
      <I18nProvider messages={registry.messages} storage={window.localStorage} deviceLanguages={navigator.languages}>
        <App registry={registry} />
      </I18nProvider>
    </DataProvider>
  </StrictMode>,
);
