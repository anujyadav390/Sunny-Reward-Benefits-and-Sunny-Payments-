import React from "react";
import ReactDOM from 'react-dom/client';
import App from "./App";
import { Provider } from 'react-redux'
import {configureStore} from './store';
const store = configureStore();
const root = ReactDOM.createRoot(
    document.getElementById('app') as HTMLElement
  );
root.render(<Provider store={store}><App /></Provider>);