import React from "react";
import { useNavigate, Link } from "react-router-dom";
import { Post } from "../App";

interface Props {
  post: Post;
  onDelete: (id: number) => void;
}

const PostCard: React.FC<Props> = ({ post, onDelete }) => {
  const navigate = useNavigate();
  return (
    <div style={card}>
      <img src={post.thumbnail} alt={post.title} style={thumb} />
      <div style={{ padding: 12, display: "flex", flexDirection: "column", gap: 8 }}>
        <h3 style={{ margin: 0 }}>{post.title}</h3>
        <div style={{ color: "#666", fontSize: 13 }}>{post.author} • {post.createdAt}</div>
        <p style={{ marginTop: 6 }}>{post.content.slice(0, 100)}{post.content.length > 100 ? "..." : ""}</p>

        <div style={{ marginTop: "auto", display: "flex", gap: 8 }}>
          <Link to={`/posts/${post.id}`}>
            <button style={btnPrimary}>Đọc thêm</button>
          </Link>
          <button
            style={{ ...btnSecondary, background: "#fff", border: "1px solid #f2dede", color: "#a94442" }}
            onClick={() => {
              if (window.confirm("Bạn có chắc muốn xóa bài viết này?")) onDelete(post.id);
            }}
          >
            Xóa
          </button>
        </div>
      </div>
    </div>
  );
};

const card: React.CSSProperties = {
  background: "#fff",
  borderRadius: 8,
  boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
  overflow: "hidden",
  display: "flex",
  flexDirection: "column",
  height: "100%",
};

const thumb: React.CSSProperties = { width: "100%", height: 160, objectFit: "cover" };
const btnPrimary: React.CSSProperties = { padding: "8px 10px", background: "#007bff", color: "#fff", border: "none", borderRadius: 6, cursor: "pointer" };
const btnSecondary: React.CSSProperties = { padding: "8px 10px", borderRadius: 6, cursor: "pointer" };

export default PostCard;
