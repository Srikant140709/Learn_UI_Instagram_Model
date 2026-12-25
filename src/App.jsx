// ─── APP ROOT ────────────────────────────────────────────────────────────────
// loggedIn === false  →  LoginScreen
// loggedIn === true   →  Home feed

import { useState } from "react";
import LoginScreen from "./components/LoginScreen";
import TopBar      from "./components/TopBar";
import Stories     from "./components/Stories";
import PostCard    from "./components/PostCard";
import BottomNav   from "./components/BottomNav";
import { posts }   from "./data/mockData";
import "./App.css";

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);

  if (!loggedIn) {
    return <LoginScreen onLogin={() => setLoggedIn(true)} />;
  }

  return (
    <div className="app">
      <div className="feed-column">
        <TopBar />
        <main className="feed-scroll">
          <Stories />
          <div className="divider" />
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </main>
        <BottomNav />
      </div>
    </div>
  );
}
