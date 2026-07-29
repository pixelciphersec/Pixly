import api from "@/lib/axios";

export const followUser = async (userId: string) => {
  const response = await api.post(`/follow/${userId}`);
  return response.data;
};

export const unfollowUser = async (userId: string) => {
  const response = await api.delete(`/follow/${userId}`);
  return response.data;
};