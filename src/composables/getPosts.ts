import axios from 'axios';

/**
 * Функция возвращает заданный диапазон данных начиная со skip заканчивая limit (включительно)
 * @param limit - количество запрашиваемых объектов данных
 * @param skip - с какой позиции данные будут запрашиваться
 */
export const getPosts = async (limit: number, skip: number) => {
    try {
        const response = await axios(`https://dummyjson.com/posts?limit=${limit}&skip=${skip}`);

        if (response.status !== 200) {
            throw new Error('Ошибка запроса');
        }

        return response.data;
    } catch (error) {
        console.error(error);
    }
};
