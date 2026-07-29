import api from "@/lib/axios";

export const getPosts = async () => {
  const response = await api.get("/posts");
  return response.data.posts;
};

export const createPost = async (data: {
  caption: string;
  imageUrl: string;
}) => {
  const response = await api.post("/posts", data);
  return response.data.post;
};

export const toggleLike = async (postId: string) => {
  const response = await api.post(`/posts/${postId}/like`);
  return response.data;
};