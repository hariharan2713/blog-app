import { useState } from "react";

function BlogForm({ addPost }) {
  const [text, setText] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    addPost(text);
    setText("");
  };

  return (
    <form onSubmit={submitHandler} className="form">
      <input
        placeholder="Write something awesome ✨"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button>Add Blog</button>
    </form>
  );
}

export default BlogForm;
