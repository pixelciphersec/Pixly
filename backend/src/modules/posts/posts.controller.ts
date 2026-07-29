import { Response } from "express";
import { AuthRequest } from "../../middleware/auth.middleware.js";
import { createPost as createPostService, getPosts, toggleLike as toggleLikeService, } from "./posts.service.js";

export async function createPost(req: AuthRequest, res: Response) {
  try {
    const { caption, imageUrl } = req.body;

    const post = await createPostService({
      caption,
      imageUrl,
      authorId: req.user!.id,
    });

    return res.status(201).json({
      success: true,
      post,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
}

export async function getPostsController(
  req: AuthRequest,
  res: Response
) {
  try {
    const posts = await getPosts(req.user!.id);

    return res.status(200).json({
      success: true,
      posts,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
}

export async function toggleLike(
  req: AuthRequest,
  res: Response
) {
  try {
    const postId = req.params.id as string;
    const userId = req.user!.id;

    const result = await toggleLikeService(postId, userId);

    return res.status(200).json({
      success: true,
      ...result,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
}