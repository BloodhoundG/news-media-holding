import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { IPost } from './types.ts';

/**
 * Массив постов
 */
const initialState: IPost[] = [];

export const postsSlice = createSlice({
    name: 'posts',
    initialState,
    reducers: {
        // Метод добавляет новые посты в массив
        addPostsToArray: (state: IPost[], action: PayloadAction<IPost[]>) => {
            state.push(...action.payload);
        },
    },
});

export const { addPostsToArray } = postsSlice.actions;

export default postsSlice.reducer;
