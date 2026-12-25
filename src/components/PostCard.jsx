// ─── POST CARD ───────────────────────────────────────────────────────────────
// One full post: header (avatar + username) → image → actions → like count
//               → caption → timestamp.
//
// State lives here (not in App) because each post manages its own like/save
// independently — sibling posts don't need to know about each other.
//
// Double-tap detection: we track the timestamp of the last tap.
// If two taps arrive within 300 ms we treat it as a double-tap and like the post.

import { useState, useRef } from "react";
import PostActions from "./PostActions";

export default function PostCard({ post }) {
  const [liked, setLiked]   = useState(post.liked);
  const [saved, setSaved]   = useState(post.saved);
  const [likes, setLikes]   = useState(post.likes);
  const [burst, setBurst]   = useState(false);   // controls the ❤️ burst animation

  const lastTap = useRef(0);   // timestamp of the most recent tap

  // ── Toggle like ──────────────────────────────────────────────────────────
  function handleLike() {
    setLiked((prev) => {
      setLikes((count) => (prev ? count - 1 : count + 1));
      return !prev;
    });
  }

  // ── Double-tap on image ──────────────────────────────────────────────────
  function handleImageTap() {
    const now = Date.now();
    if (now - lastTap.current < 300) {
      // Double-tap: like the post (never unlike via double-tap)
      if (!liked) handleLike();
      // Show burst heart
      setBurst(true);
      setTimeout(() => setBurst(false), 800);
    }
    lastTap.current = now;
  }

  return (
    <article className="post-card">
      {/* ── Header ── */}
      <div className="post-card__header">
        <img
          className="post-card__avatar"
          src={post.user.avatar}
          alt={post.user.username}
        />
        <span className="post-card__username">{post.user.username}</span>
        <button className="icon-btn post-card__more" aria-label="More options">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <circle cx="5"  cy="12" r="1.5"/>
            <circle cx="12" cy="12" r="1.5"/>
            <circle cx="19" cy="12" r="1.5"/>
          </svg>
        </button>
      </div>

      {/* ── Image with double-tap overlay ── */}
      <div className="post-card__img-wrap" onClick={handleImageTap}>
        <img
          className="post-card__image"
          src={post.image}
          alt="Post"
          draggable="false"
        />
        {burst && (
          <div className="post-card__burst" aria-hidden="true">❤️</div>
        )}
      </div>

      {/* ── Action buttons ── */}
      <PostActions
        liked={liked}
        saved={saved}
        onLike={handleLike}
        onSave={() => setSaved((s) => !s)}
      />

      {/* ── Like count ── */}
      <p className="post-card__likes">
        {likes.toLocaleString()} {likes === 1 ? "like" : "likes"}
      </p>

      {/* ── Caption ── */}
      <p className="post-card__caption">
        <span className="post-card__caption-user">{post.user.username}</span>{" "}
        {post.caption}
      </p>

      {/* ── Comments hint ── */}
      {post.comments > 0 && (
        <button className="post-card__comments-link">
          View all {post.comments} comments
        </button>
      )}

      {/* ── Timestamp ── */}
      <time className="post-card__time">{post.timestamp}</time>
    </article>
  );
}
