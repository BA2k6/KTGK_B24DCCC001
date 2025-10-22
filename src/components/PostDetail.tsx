import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Post } from "../App";

interface Props {
  posts: Post[];
  onDelete: (id: number) => void;
}

const PostDetail: React.FC<Props> = ({ posts, onDelete }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const post = posts.find((p) => p.id === Number(id));

  if (!post) return <div style={{ padding: 20 }}>Không tìm thấy bài viết.</div>;

  return (
    <div style={{ padding: 20, maxWidth: 900, margin: "0 auto" }}>
      <img src={post.thumbnail} alt={post.title} style={{ width: "100%", borderRadius: 8, marginBottom: 12 }} />
      <h1>{post.title}</h1>
      <div style={{ color: "#666", marginBottom: 12 }}>{post.author} • {post.createdAt} • {post.category}</div>
      <article style={{ whiteSpace: "pre-wrap", lineHeight: 1.6 }}>{post.content}</article>

      <div style={{ marginTop: 16, display: "flex", gap: 8 }}>
        <button onClick={() => navigate("/")} style={{ padding: "8px 12px", borderRadius: 6 }}>Quay lại</button>
        <button onClick={() => navigate(`/posts/edit/${post.id}`)} style={{ padding: "8px 12px", background: "#007bff", color: "#fff", borderRadius: 6 }}>Chỉnh sửa</button>
        <button onClick={() => {
          if (window.confirm("Bạn có chắc muốn xóa bài viết này?")) {
            onDelete(post.id);
            navigate("/");
          }
        }} style={{ padding: "8px 12px", background: "#dc3545", color: "#fff", borderRadius: 6 }}>Xóa bài viết</button>
      </div>
    </div>
  );
};

export default PostDetail;
