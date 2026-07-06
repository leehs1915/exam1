export interface Comment {
  author: string
  time: string
  body: string
}

export interface Post {
  id: number
  cat: string
  author: string
  time: string
  likes: number
  views: number
  liked: boolean
  title: string
  /** e.g. "10.2km" — empty when the post is not a run log */
  distance: string
  /** e.g. "5'32\"" */
  pace: string
  /** e.g. "56:24" */
  duration: string
  body: string
  comments: Comment[]
}

export type View = 'feed' | 'detail' | 'write' | 'profile'
export type Sort = 'latest' | 'popular'
