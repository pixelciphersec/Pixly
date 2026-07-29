import api from "@/lib/axios";

export const createPost = async (
  imageUrl: string,
  caption: string
) => {
  const response = await api.post("/posts", {
    imageUrl,
    caption,
  });

  return response.data;
};