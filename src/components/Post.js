import { useState } from "react";

function Post({ title }) {
  const [likes, setLikes] = useState(0);
  const [love, setLove] = useState(0);

  return (
    <div className="card">
      <h3>{title}</h3>
      <button onClick={() => setLikes(likes + 1)}>👍 {likes}</button>
      <button onClick={() => setLove(love + 1)}>❤️ {love}</button>
    </div>
  );
}

export default Post;
