import { createSlice } from '@reduxjs/toolkit';

const uiSlice = createSlice({
    name: 'ui',
    initialState: {
        notification: null,  // { message, type: 'success' | 'error' | 'info' }
        isSearchOpen: false,
        selectedMovie: null,
    },
    reducers: {
        showNotification: (state, action) => {
            state.notification = action.payload;
        },
        clearNotification: (state) => {
            state.notification = null;
        },
        toggleSearch: (state) => {
            state.isSearchOpen = !state.isSearchOpen;
        },
        closeSearch: (state) => {
            state.isSearchOpen = false;
        },
        setSelectedMovie: (state, action) => {
            state.selectedMovie = action.payload;
        },
        clearSelectedMovie: (state) => {
            state.selectedMovie = null;
        },
    },
});

export const {
    showNotification,
    clearNotification,
    toggleSearch,
    closeSearch,
    setSelectedMovie,
    clearSelectedMovie,
} = uiSlice.actions;

export default uiSlice.reducer;
