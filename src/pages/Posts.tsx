import { Link, useNavigate } from "react-router";
import { posts } from "../data/posts";

const Posts = () => {
  const navigate = useNavigate();

  const handleSurprise = () => {
    const randomIndex = Math.floor(Math.random() * posts.length);
    const randomPost = posts[randomIndex];
    navigate(`/posts/${randomPost.id}`);
  };

  return (
    <>
      <button type="button" onClick={handleSurprise}>
        Surprise Me
      </button>
      <ul>
        {posts.map((post) => (
          <li key={post.id}>
            <Link to={`/posts/${post.id}`}>{post.title}</Link>
          </li>
        ))}
      </ul>
    </>
  );
};

export default Posts;
