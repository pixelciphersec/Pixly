import api from "@/lib/axios";

export const searchUsers = async (query: string) => {
  const response = await api.get(`/users/search?q=${query}`);
  return response.data.users;
};