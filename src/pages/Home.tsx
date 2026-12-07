import LikeList from "../components/LikeList";
import SearchBox from "../components/SearchBox";
import ThemeMessage from "../components/ThemeMessage";
import ThemeToggle from "../components/ThemeToggle";

const Home = () => {
  return (
    <>
      <LikeList />
      <SearchBox />
      <ThemeToggle />
      <ThemeMessage />
    </>
  );
};

export default Home;
