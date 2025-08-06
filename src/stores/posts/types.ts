/**
 * Интерфейс объекта реакций
 */
interface IReactions {
    /** Количество лайков */
    likes: number;

    /** Количество дизлайков */
    dislikes: number;
}

/**
 * Интерфейс поста
 */
export interface IPost {
    /** Уникальный идентификатор */
    id?: number;

    /** Заголовок поста */
    title?: string;

    /** Тело поста */
    body?: string;

    /** Теги поста */
    tags?: string[];

    /** Объект реакций поста */
    reactions?: IReactions;

    /** Количество просмотров поста */
    views?: number;

    /** Уникальный идентификатор пользователя, отправившего пост */
    userId?: number;
}
