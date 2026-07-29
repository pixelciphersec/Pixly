import api from "@/lib/axios";

export const getUserProfile = async (username: string) => {
  console.log("Base URL:", process.env.NEXT_PUBLIC_API_URL);
  console.log("Request:", `/users/${username}`);

  const response = await api.get(`/users/${username}`);
  return response.data.user;
};