import { configureStore } from "@reduxjs/toolkit"
import themeReducer from '../features/themeSlice';
export const store=configureStore({

    // reducer:is an object where you define all your silces of state
    reducer:{
        //theme:name of the state
        //themeReducer: controls how the theme state changes(from slice)
        theme: themeReducer,
    },
});