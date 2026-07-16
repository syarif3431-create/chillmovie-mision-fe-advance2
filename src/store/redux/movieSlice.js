import { createSlice } from '@reduxjs/toolkit';

const movieSlice = createSlice({
    name: 'movies',
    initialState: {
        searchQuery: '',
        searchResults: [],
        recentlyViewed: [],
        activeGenre: 'Semua',
    },
    reducers: {
        setSearchQuery: (state, action) => {
            state.searchQuery = action.payload;
        },
        setSearchResults: (state, action) => {
            state.searchResults = action.payload;
        },
        clearSearch: (state) => {
            state.searchQuery = '';
            state.searchResults = [];
        },
        addRecentlyViewed: (state, action) => {
            const movie = action.payload;
            // Hindari duplikat
            state.recentlyViewed = [
                movie,
                ...state.recentlyViewed.filter(m => m.id !== movie.id)
            ].slice(0, 10); // max 10 item
        },
        setActiveGenre: (state, action) => {
            state.activeGenre = action.payload;
        },
    },
});

export const {
    setSearchQuery,
    setSearchResults,
    clearSearch,
    addRecentlyViewed,
    setActiveGenre,
} = movieSlice.actions;

export default movieSlice.reducer;
