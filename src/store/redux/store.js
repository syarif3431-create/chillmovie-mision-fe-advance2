import { configureStore } from '@reduxjs/toolkit';
import uiReducer from './uiSlice';
import movieReducer from './movieSlice';

const store = configureStore({
    reducer: {
        ui: uiReducer,
        movies: movieReducer,
    },
});

export default store;
