import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import App from './App.jsx';
import store from './store/redux/store.js';
import './css/app.css';
import { HelmetProvider as SEOProvider } from 'react-helmet-async';

ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <Provider store={store}>
            <SEOProvider>
                <App />
            </SEOProvider>
        </Provider>
    </React.StrictMode>,
)