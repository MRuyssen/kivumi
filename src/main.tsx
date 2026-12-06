import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { I18nProvider } from './core/i18n/I18nProvider';
import { DataProvider } from './data/DataProvider';
import { openDatabase } from './data/db';
import { registry } from './modules';
import { PlatformProvider } from './platform/PlatformProvider';
import { createWebPlatform } from './platform/web';
import './index.css';

const db = openDatabase(registry.tables);
// Web adapters everywhere for now, also inside the Android app; native ones arrive in Phase 3.
const platform = createWebPlatform();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PlatformProvider platform={platform}>
      <DataProvider db={db}>
        <I18nProvider messages={registry.messages} storage={window.localStorage} deviceLanguages={navigator.languages}>
          <App registry={registry} />
        </I18nProvider>
      </DataProvider>
    </PlatformProvider>
  </StrictMode>,
);
