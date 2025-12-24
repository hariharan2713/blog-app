import { useState, useEffect } from "react";
import BlogForm from "./components/BlogForm";
import BlogList from "./components/BlogList";
import ThemeToggle from "./components/ThemeToggle";

function App() {
  const [posts, setPosts] = useState([]);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("posts"));
    if (saved) setPosts(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("posts", JSON.stringify(posts));
  }, [posts]);

  const addPost = (text) => {
    setPosts([...posts, text]);
  };

  return (
    <div className={dark ? "app dark" : "app"}>
      <ThemeToggle dark={dark} setDark={setDark} />
      <h1>🌈 Colorful Blog App</h1>
      <BlogForm addPost={addPost} />
      <BlogList posts={posts} />
    </div>
  );
}

export default App;
