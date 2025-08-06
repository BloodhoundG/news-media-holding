import { configureStore } from '@reduxjs/toolkit';
import postsReducer from '../stores/posts/postsSlice';

export const store = configureStore({
    reducer: {
        posts: postsReducer,
    },
});

// Тип для хранилища
export type RootState = ReturnType<typeof store.getState>;
