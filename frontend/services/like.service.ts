import api from "@/lib/axios";

export const likePost = async (postId: string) => {
  const response = await api.post(`/likes/${postId}`);
  return response.data;
};

export const unlikePost = async (postId: string) => {
  const response = await api.delete(`/likes/${postId}`);
  return response.data;
};