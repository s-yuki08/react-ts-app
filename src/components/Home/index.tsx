import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import classes from './Home.module.css'
import Category from '../Category'

type Post = {
  id: number
  thumbnailUrl: string
  createdAt: string
  categories: string[]
  title: string
  content: string
}

const Home = () => {
  const [posts, setPosts] = useState<Post[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetcher = async () => {
      const res = await fetch(
        `https://1hmfpsvto6.execute-api.ap-northeast-1.amazonaws.com/dev/posts`
      )
      console.log(res)
      const data = await res.json()

      setPosts(data.posts)
      setIsLoading(false)
    }

    fetcher()
  }, [])

  if (isLoading) {
    return <p>読み込み中...</p>
  }

  return (
    <div className={classes.posts}>
      <div className="inner">
        <h1 className={classes.posts__title}>記事一覧</h1>
        <div className={classes.posts__lists}>
          {posts.map((post) => (
            <Link
              to={`/posts/${post.id}`}
              className={classes['posts__list-archive-link']}
              key={post.id}
            >
              <div className={classes['posts__list-archive']}>
                <div className={classes['posts__list-img']}>
                  <img
                    src={post.thumbnailUrl}
                    alt={post.title}
                  />
                </div>
                <div className={classes['posts__list-body']}>
                  <div className={classes['posts__list-body-top']}>
                    <time
                      className={classes['posts__list-body-time']}
                      dateTime={post.createdAt}
                    >
                      {new Date(post.createdAt).toLocaleDateString('ja-JP', { year: 'numeric', month: 'long', day: 'numeric' })}
                    </time>
                    <div className={classes['posts__list-body-categories']}>
                      {post.categories.map((category) => (
                        <Category key={category}>{category}</Category>
                      ))}
                    </div>
                  </div>
                  <div className={classes['posts__list-body-title']}>
                    {post.title}
                  </div>
                  <div
                    className={classes['posts__list-body-text']}
                    dangerouslySetInnerHTML={{ __html: post.content }}
                  ></div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Home
