import { useState, useEffect, useRef } from 'react';
import './App.css';

import type { RootState } from './app/store.ts';
import type { IPost } from './stores/posts/types.ts';

import { addPostsToArray } from './stores/posts/postsSlice.ts';
import { Card, List } from 'antd';

import { useSelector, useDispatch } from 'react-redux';
import { getPosts } from './composables/getPosts.ts';

function App() {
    // Номер текущей страницы отображаемых постов
    const [page, setPage] = useState(0);

    // Количество постов на странице
    const [postsInPage] = useState(10);

    // Флаг первичной загрузки постов
    const [isLoadFirstPosts, setIsLoadFirstPosts] = useState(false);

    // Элемент на который будет навешан наблюдатель пересечения, для подгрузки новых постов
    const intersectionElement = useRef<HTMLDivElement>(null);

    // Массив постов
    const postsArray = useSelector((state: RootState) => state.posts);

    // Запись хука в переменную для изменения состояний хранилища
    const dispatch = useDispatch();

    // Функция рендерит пост на основе переданных данных
    const renderPost = (post: IPost) => {
        // Из данных достается количество лайков/дизлайков или 0 по дефолту
        const likes = post.reactions?.likes || 0;
        const dislikes = post.reactions?.dislikes || 0;

        // Достаётся массив строк тегов и приводится к виду например ['qwe', 'asd'] => '#qwe #asd'
        const tags = post.tags?.map((tag) => `#${tag}`).join(' ') || 'No tags';

        return (
            <List.Item key={post.id}>
                <Card
                    title={post.title}
                    className={'flex flex-col text-left min-h-[300px]'}
                    styles={{
                        body: {
                            display: 'flex',
                            flexDirection: 'column',
                            flexGrow: 1,
                        },
                        header: {
                            fontSize: '20px',
                        },
                    }}
                >
                    <span className={'line-clamp-3'}>{post.body}</span>

                    <div className={'flex flex-col items-start gap-1 pt-5 mt-auto'}>
                        <span className={'font-medium text-lg'}>Tags:</span>

                        <span className={'line-clamp-1 text-gray-400'}>{tags}</span>

                        <div className={'flex gap-2 pt-2'}>
                            <span className={'p-2 pt-1 pb-1 bg-green-500 rounded-lg text-white'}>Likes: {likes}</span>
                            <span className={'p-2 pt-1 pb-1 bg-red-500 rounded-lg text-white'}>
                                Dislikes: {dislikes}
                            </span>
                        </div>
                    </div>
                </Card>
            </List.Item>
        );
    };

    // Наблюдатель вызывает функции загрузки постов
    useEffect(() => {
        // Первичная загрузка
        if (!isLoadFirstPosts && page === 0) {
            getPosts(postsInPage, page * postsInPage)
                .then((response) => {
                    // Функция добавляет посты в массив
                    dispatch(addPostsToArray(response.posts));

                    // Увеличивает переменную страницы, чтобы при следующе загрузке
                    // получить другие данные
                    setPage(page + 1);

                    // Флаг первичной загрузки переводится в true
                    setIsLoadFirstPosts(true);
                })
                .catch((error) => console.error(error));
            // Вторичные загрузки будут отрабатывать при увеличении переменной
        } else if (page > 0) {
            getPosts(postsInPage, page * postsInPage)
                .then((response) => {
                    // Функция добавляет посты в массив
                    dispatch(addPostsToArray(response.posts));
                })
                .catch((error) => console.error(error));
        }
    }, [page]);

    // Наблюдатель устанавливает обработку события пересечения элемента
    useEffect(() => {
        // Выйти из функции если нет объекта с наблюдателем пересечения
        // или если была произведена первичная загрузка постов
        if (!intersectionElement.current || !isLoadFirstPosts) return;

        // Создание наблюдателя пересечения
        const observer = new IntersectionObserver(
            // Функция, которая отработает при пересечении элемента
            (entries) => {
                const [entry] = entries;

                if (entry.isIntersecting) {
                    // Будет увеличена переменная setPage
                    setPage((prevValue) => prevValue + 1);
                }
            },
            {
                // Отступ нужен для того чтобы пользователь не видел мелькания при добавлении новых данных
                // Наблюдатель срабатывает за n пикселей до начала наблюдаемого элемента
                rootMargin: '500px',
            }
        );

        // Установка наблюдателя на целевой элемент
        observer.observe(intersectionElement.current);

        // При размонтировании компонента
        return () => {
            // Удаляем все наблюдатели
            observer.disconnect();
        };
    }, [isLoadFirstPosts]);

    return (
        <>
            <div>
                <List
                    grid={{ gutter: 20, column: 2 }}
                    dataSource={postsArray}
                    renderItem={(post) => renderPost(post)}
                />

                <div className={'h-[1px]'} ref={intersectionElement}></div>
            </div>
        </>
    );
}

export default App;
