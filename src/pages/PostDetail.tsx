import { useParams } from "react-router";
import { posts } from "../data/posts";

type PostParams = {
  id: string;
};

const PostDetail = () => {
  const { id } = useParams<PostParams>();

  if (!id) {
    return <h1>Id not found!</h1>;
  }

  const postID = Number(id);
  const post = posts.find((post) => post.id === postID);

  if (!post) {
    return <p>Post not found!</p>;
  }
  return <h1>{post.title}</h1>;
};

export default PostDetail;
