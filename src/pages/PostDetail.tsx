import { useParams } from "react-router";

type PostParams = {
  id: string;
};

const PostDetail = () => {
  const { id } = useParams<PostParams>();

  if (!id) {
    return <h1>Id not found!</h1>;
  }
  return <h1>Post number: {id}</h1>;
};

export default PostDetail;
