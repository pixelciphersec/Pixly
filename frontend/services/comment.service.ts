import api from "@/lib/axios";

export const getComments = async (postId: string) => {
  const response = await api.get(`/comments/${postId}`);
  return response.data.comments;
};

export const createComment = async (
  postId: string,
  text: string
) => {
  const response = await api.post(`/comments/${postId}`, {
    text,
  });

  return response.data.comment;
};

export const deleteComment = async (commentId: string) => {
  const response = await api.delete(`/comments/${commentId}`);
  return response.data;
};