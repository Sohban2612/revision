import { useEffect, useState } from "react";

export default function App() {
  const [posts, setPosts] = useState([]);
  const [users, setUsers] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);

        // fetch posts
        const postRes = await fetch(
          "https://jsonplaceholder.typicode.com/posts"
        );
        const postData = await postRes.json();

        // fetch users
        const userRes = await fetch(
          "https://jsonplaceholder.typicode.com/users"
        );
        const userData = await userRes.json();

        // convert users array to object for fast lookup
        const userMap = {};
        userData.forEach((user) => {
          userMap[user.id] = user.username;
        });

        setPosts(postData);
        setUsers(userMap);
      } catch (err) {
        setError("Something went wrong");
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  if (loading) return <h2>Loading...</h2>;
  if (error) return <h2>{error}</h2>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>Posts</h1>
      {posts.map((post) => (
        <PostCard
          key={post.id}
          post={post}
          username={users[post.userId]}
        />
      ))}
    </div>
  );
}

function PostCard({ post, username }) {
  const [showComments, setShowComments] = useState(false);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(false);

  async function toggleComments() {
    if (!showComments) {
      setLoading(true);
      const res = await fetch(
        `https://jsonplaceholder.typicode.com/posts/${post.id}/comments`
      );
      const data = await res.json();
      setComments(data);
      setLoading(false);
    }
    setShowComments(!showComments);
  }

  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "15px",
        marginBottom: "15px",
      }}
    >
      <h3>{post.title}</h3>
      <p>{post.body}</p>

      {/* username */}
      <p style={{ fontSize: "12px", color: "gray" }}>
        @{username}
      </p>

      {/* comment button */}
      <button onClick={toggleComments}>
        💬 Comments
      </button>

      {/* comments */}
      {showComments && (
        <div style={{ marginLeft: "20px", marginTop: "10px" }}>
          {loading ? (
            <p>Loading comments...</p>
          ) : (
            comments.map((comment) => (
              <div key={comment.id} style={{ marginBottom: "10px" }}>
                <strong>{comment.email}</strong>
                <p>{comment.body}</p>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
