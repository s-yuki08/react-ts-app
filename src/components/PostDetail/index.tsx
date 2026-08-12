import { useParams, Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import classes from './PostDetail.module.css'
import Category from '../Category'

type Post = {
  id: number
  thumbnailUrl: string
  createdAt: string
  categories: string[]
  title: string
  content: string
}

const PostDetail = () => {
  const { id } = useParams()
  const [post, setPost] = useState<Post | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetcher = async () => {
      const res = await fetch(
        `https://1hmfpsvto6.execute-api.ap-northeast-1.amazonaws.com/dev/posts/${id}`
      )

      const data = await res.json()

      setPost(data.post)
      setIsLoading(false)
    }

    fetcher()
  }, [id])

  if (isLoading) {
    return <p>読み込み中...</p>
  }

  if (!post) {
    return <p>記事がありませんでした</p>
  }

  return (
    <div className={classes.detail} >
      <div className="inner">
        <div className={classes.detail__img}>
          <img
            src={post.thumbnailUrl}
            alt={post.title}
          />
        </div>

        <div className={classes['detail__body']}>
          <div className={classes['detail__body-top']}>
            <time
              className={classes['detail__body-time']}
              dateTime={post.createdAt}
            >
              {new Date(post.createdAt).toLocaleDateString('ja-JP', { year: 'numeric', month: 'long', day: 'numeric' })}
            </time>
            <div className={classes['detail__body-categories']}>
              {post.categories.map((category) => (
                <Category key={category}>{category}</Category>
              ))}
            </div>
          </div>
          <div className={classes['detail__body-title']}>
            {post.title}
          </div>
          <div
            className={classes['detail__body-text']}
            dangerouslySetInnerHTML={{ __html: post.content }}
          ></div>

          <div className={classes['detail__back']}>
            <Link to="/" className={classes['detail__back-link']}>
              記事一覧へ戻る
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostDetail;