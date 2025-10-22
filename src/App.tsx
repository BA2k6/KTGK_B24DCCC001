import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import PostList from "./components/PostList";
import PostForm from "./components/PostForm";
import PostDetail from "./components/PostDetail";

export interface Post {
  id: number;
  title: string;
  author: string;
  thumbnail: string;
  content: string;
  category: "Công nghệ" | "Du lịch" | "Ẩm thực" | "Đời sống" | "Khác";
  createdAt: string; 
}

const initialPosts: Post[] = [

  {
    id: 1,
    title: "10 Điểm đến du lịch không thể bỏ lỡ ở Việt Nam",
    author: "Minh Hoàng",
    thumbnail: "https://picsum.photos/seed/travel/800/450",
    content:
      "Từ Hạ Long đến Đà Lạt, Việt Nam có rất nhiều điểm du lịch đẹp. Bài viết này liệt kê 10 điểm nổi bật, kèm gợi ý lịch trình cho 3-5 ngày, đồ dùng cần mang theo, và mẹo tiết kiệm chi phí.",
    category: "Du lịch",
    createdAt: "2025-10-05",
  },
  {
    id: 2,
    title: "Công thức phở gà truyền thống: Món ăn của gia đình",
    author: "Lan Anh",
    thumbnail: "https://picsum.photos/seed/food/800/450",
    content:
      "Phở gà thơm ngon cần nước dùng hầm xương, gia vị đúng chuẩn và kỹ thuật thái thịt. Hướng dẫn chi tiết từng bước để bạn thực hiện tại nhà.",
    category: "Ẩm thực",
    createdAt: "2025-10-10",
  },
  {
    id: 3,
    title: "Thói quen tốt cho sức khỏe tinh thần",
    author: "Mai Anh",
    thumbnail: "https://picsum.photos/seed/life/800/450",
    content:
      "Chăm sóc sức khỏe tinh thần bao gồm: ngủ đủ giấc, tập thể dục đều đặn, kết nối xã hội, và thực hành mindfulness. Bài viết này trình bày chiến lược đơn giản để duy trì tâm lý cân bằng.",
    category: "Đời sống",
    createdAt: "2025-10-12",
  },


];

export default function App() {
  const [posts, setPosts] = useState<Post[]>(initialPosts);


  const addPost = (p: Omit<Post, "id" | "createdAt">) => {
    const newPost: Post = {
      ...p,
      id: Date.now(),
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setPosts((s) => [newPost, ...s]);
    alert("Đăng bài thành công!");
  };


  const updatePost = (updated: Post) => {
    setPosts((s) => s.map((x) => (x.id === updated.id ? updated : x)));
    alert("Cập nhật thành công!");
  };


  const deletePost = (id: number) => {
    setPosts((s) => s.filter((x) => x.id !== id));
  };

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<PostList posts={posts} onDelete={deletePost} />} />
        <Route path="/posts" element={<PostList posts={posts} onDelete={deletePost} />} />
        <Route path="/create" element={<PostForm onSubmit={addPost} />} />
        <Route path="/posts/create" element={<PostForm onSubmit={addPost} />} />
        <Route path="/posts/:id" element={<PostDetail posts={posts} onDelete={deletePost} />} />
        <Route path="/posts/edit/:id" element={<PostForm onSubmit={addPost} updatePost={updatePost} posts={posts} />} />
        <Route path="*" element={<div style={{ padding: 20 }}>Không tìm thấy trang. <a href="/">Về trang chủ</a></div>} />
      </Routes>
    </BrowserRouter>
  );
}
