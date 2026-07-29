import api from "@/lib/axios";

export const updateProfile = async (data: {
  name?: string;
  bio?: string;
  avatar?: string;
}) => {
  const response = await api.patch("/users/me", data);
  return response.data.user;
};