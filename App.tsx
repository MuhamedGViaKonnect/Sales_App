/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import AppNavigator from '@navigation/index';
import React, { useEffect } from 'react';
import { Provider } from 'react-redux';
import { persistor, store } from './src/store';
import { PersistGate } from 'redux-persist/integration/react';
import { getDBConnection, createTables } from './src/database/db';
// import { getDBConnection, createTables } from '@database/db';

function App() {
  useEffect(() => {
    const initDatabase = async () => {
      try {
        const db = await getDBConnection();
        await createTables(db);
        console.log('✅ Database initialized successfully');
      } catch (error) {
        console.error('❌ Database initialization failed:', error);
      }
    };

    initDatabase();
  }, []);

  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <AppNavigator />
      </PersistGate>
    </Provider>
  );
}

export default App;
