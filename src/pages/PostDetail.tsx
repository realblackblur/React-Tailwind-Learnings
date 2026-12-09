import { Link, useParams } from "react-router";
import { posts } from "../data/posts";

type PostParams = {
  id: string;
};

const PostDetail = () => {
  const { id } = useParams<PostParams>();

  if (!id) {
    return <p>Id not found!</p>;
  }

  const postId = Number(id);
  const post = posts.find((post) => post.id === postId);

  return (
    <div>
      {post ? <h1>{post.title}</h1> : <p>No post found!</p>}
      <Link to="/posts">Back to Posts</Link>
    </div>
  );
};

export default PostDetail;
