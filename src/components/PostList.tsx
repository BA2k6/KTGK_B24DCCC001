import React, { useMemo, useState } from "react";
import { Post } from "../App";
import PostCard from "./PostCard";
import { Link } from "react-router-dom";

interface Props {
  posts: Post[];
  onDelete: (id: number) => void;
}

const PostList: React.FC<Props> = ({ posts, onDelete }) => {
  const [filter, setFilter] = useState("");
  const filtered = useMemo(
    () => posts.filter((p) => p.title.toLowerCase().includes(filter.toLowerCase())),
    [posts, filter]
  );

  return (
    <div style={{ padding: 20, maxWidth: 1100, margin: "0 auto" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
        <div>
          <h2>Danh sách bài viết ({filtered.length})</h2>
          <div style={{ color: "#666", fontSize: 13 }}>Tổng bài viết: {posts.length}</div>
        </div>

        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <input
            placeholder="Tìm theo tiêu đề..."
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            style={{ padding: "8px 10px", borderRadius: 6, border: "1px solid #ddd", minWidth: 220 }}
          />
          <Link to="/create">
            <button style={{ padding: "8px 12px", background: "#007bff", color: "#fff", border: "none", borderRadius: 6 }}>
              Viết bài mới
            </button>
          </Link>
        </div>
      </div>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: 16,
      }}>
        {filtered.map((p) => (
          <PostCard key={p.id} post={p} onDelete={onDelete} />
        ))}
      </div>
    </div>
  );
};

export default PostList;
