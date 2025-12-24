function BlogList({ posts }) {
  return (
    <div className="list">
      {posts.length === 0 && <p>No blogs yet 😴</p>}
      {posts.map((post, index) => (
        <div className="card" key={index}>
          {post}
        </div>
      ))}
    </div>
  );
}

export default BlogList;
