export interface Post {
  id: string;
  caption: string;
  imageUrl: string;
  likesCount: number;
  commentsCount: number;
  likedByMe: boolean;
  author: {
    username: string;
    avatar: string | null;
  };
}