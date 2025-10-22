import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Post } from "../App";

interface Props {
  onSubmit?: (p: Omit<Post, "id" | "createdAt">) => void;
  updatePost?: (p: Post) => void; 
  posts?: Post[]; 
}

const categories = ["Công nghệ", "Du lịch", "Ẩm thực", "Đời sống", "Khác"] as const;

const PostForm: React.FC<Props> = ({ onSubmit, updatePost, posts }) => {
  const { id } = useParams();
  const editing = Boolean(id);
  const navigate = useNavigate();

  const existing = editing ? posts?.find((p) => p.id === Number(id)) : undefined;

  const [title, setTitle] = useState(existing?.title ?? "");
  const [author, setAuthor] = useState(existing?.author ?? "");
  const [thumbnail, setThumbnail] = useState(existing?.thumbnail ?? "");
  const [content, setContent] = useState(existing?.content ?? "");
  const [category, setCategory] = useState<Post["category"]>(existing?.category ?? "Khác");

  useEffect(() => {
    if (existing) {
      setTitle(existing.title);
      setAuthor(existing.author);
      setThumbnail(existing.thumbnail);
      setContent(existing.content);
      setCategory(existing.category);
    }
  }, [existing]);

  const validate = () => {
    if (!title || title.trim().length < 10) return "Tiêu đề phải có ít nhất 10 ký tự";
    if (!author || author.trim().length < 3) return "Tác giả phải có ít nhất 3 ký tự";
    if (!content || content.trim().length < 50) return "Nội dung phải có ít nhất 50 ký tự";
    return null;
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const err = validate();
    if (err) return alert(err);
    if (!onSubmit) return;
    onSubmit({
      title: title.trim(),
      author: author.trim(),
      thumbnail: thumbnail.trim() || `https://picsum.photos/seed/${Math.random()}/800/450`,
      content: content.trim(),
      category,
    });
    navigate("/");
  };

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    const err = validate();
    if (err) return alert(err);
    if (!updatePost || !existing) return;
    const updated: Post = {
      id: existing.id,
      title: title.trim(),
      author: author.trim(),
      thumbnail: thumbnail.trim() || existing.thumbnail,
      content: content.trim(),
      category,
      createdAt: existing.createdAt,
    };
    updatePost(updated);
    navigate(`/posts/${existing.id}`);
  };

  return (
    <div style={{ padding: 20, maxWidth: 800, margin: "0 auto" }}>
      <h2>{editing ? "Chỉnh sửa bài viết" : "Tạo bài viết mới"}</h2>

      <form onSubmit={editing ? handleUpdate : handleCreate} style={{ display: "grid", gap: 12 }}>
        <label>
          Tiêu đề
          <input value={title} onChange={(e) => setTitle(e.target.value)} style={input} />
        </label>

        <label>
          Tác giả
          <input value={author} onChange={(e) => setAuthor(e.target.value)} style={input} />
        </label>

        <label>
          URL ảnh thumbnail
          <input value={thumbnail} onChange={(e) => setThumbnail(e.target.value)} style={input} />
        </label>

        <label>
          Thể loại
          <select value={category} onChange={(e) => setCategory(e.target.value as Post["category"])} style={input}>
            {categories.map((c) => <option key={c}>{c}</option>)}
          </select>
        </label>

        <label>
          Nội dung
          <textarea value={content} onChange={(e) => setContent(e.target.value)} rows={12} style={{ ...input, minHeight: 200 }} />
        </label>

        <div style={{ display: "flex", gap: 8 }}>
          <button type="submit" style={primaryBtn}>{editing ? "Cập nhật" : "Đăng bài"}</button>
          <button
            type="button"
            onClick={() => {
              if (editing) navigate(`/posts/${existing?.id}`);
              else navigate("/");
            }}
            style={btn}
          >
            Hủy
          </button>
        </div>
      </form>
    </div>
  );
};

const input: React.CSSProperties = { width: "100%", padding: "8px 10px", borderRadius: 6, border: "1px solid #ddd", boxSizing: "border-box" };
const primaryBtn: React.CSSProperties = { padding: "8px 12px", background: "#007bff", color: "#fff", border: "none", borderRadius: 6 };
const btn: React.CSSProperties = { padding: "8px 12px", background: "#f2f2f2", border: "none", borderRadius: 6 };

export default PostForm;
