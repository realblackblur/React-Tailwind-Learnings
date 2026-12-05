import { useReducer, useState } from "react";
import useDebounce from "../hooks/useDebounce";
import useTimer from "../hooks/useTimer";
import LikeButton from "./LikeButton";

type Post = {
  id: number;
  title: string;
  liked: boolean;
  count: number;
};

type Action = { type: "toggle_like"; id: number } | { type: "reset_all" };

const posts: Post[] = [
  { id: 1, title: "My First Post", count: 0, liked: false },
  { id: 2, title: "React is fun", count: 0, liked: false },
  { id: 3, title: "Learning TypeScript", count: 0, liked: false },
];

const reducer = (state: Post[], action: Action) => {
  switch (action.type) {
    case "toggle_like":
      return state.map((post) =>
        post.id === action.id
          ? {
              ...post,
              liked: !post.liked,
              count: post.liked ? post.count - 1 : post.count + 1,
            }
          : post,
      );

    case "reset_all":
      return state.map((post) => ({
        ...post,
        liked: false,
        count: 0,
      }));

    default:
      return state;
  }
};

const LikeList = () => {
  const [postsState, dispatch] = useReducer(reducer, posts);
  const { seconds, isRunning, pause, resume, reset } = useTimer();
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 500);

  const getLabel = () => {
    if (isRunning) return "Pause";
    if (seconds === 0) return "Start";
    return "Resume";
  };

  const filteredPosts = postsState.filter((post) => {
    return post.title.toLowerCase().includes(debouncedSearch.toLowerCase());
  });

  return (
    <>
      <p>Time on page: {seconds}</p>
      <button onClick={reset}>Reset Timer</button>
      <button onClick={isRunning ? pause : resume}>{getLabel()}</button>
      <button onClick={() => dispatch({ type: "reset_all" })}>Reset All</button>
      <input
        type="search"
        placeholder="Search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {filteredPosts.length === 0 ? (
        <p>No post found!</p>
      ) : (
        filteredPosts.map((post) => (
          <LikeButton
            key={post.id}
            title={post.title}
            liked={post.liked}
            count={post.count}
            onLike={() => dispatch({ type: "toggle_like", id: post.id })}
          />
        ))
      )}
    </>
  );
};

export default LikeList;
