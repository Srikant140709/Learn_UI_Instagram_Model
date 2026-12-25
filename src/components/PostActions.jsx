// ─── POST ACTIONS ───────────────────────────────────────────────────────────
// Like / Comment / Share buttons on the left; Save button pushed to the right.
// All toggle state is managed by the parent (PostCard) and passed down as props
// so this component stays simple and reusable.

export default function PostActions({ liked, saved, onLike, onSave }) {
  return (
    <div className="post-actions">
      {/* Left cluster */}
      <div className="post-actions__left">
        {/* Like */}
        <button
          className={`icon-btn ${liked ? "icon-btn--liked" : ""}`}
          onClick={onLike}
          aria-label={liked ? "Unlike" : "Like"}
        >
          <svg viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
               fill={liked ? "currentColor" : "none"} stroke="currentColor">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06
                     a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23
                     l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
        </button>

        {/* Comment */}
        <button className="icon-btn" aria-label="Comment">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
               strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
          </svg>
        </button>

        {/* Share */}
        <button className="icon-btn" aria-label="Share">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
               strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="22" y1="2" x2="11" y2="13"/>
            <polygon points="22 2 15 22 11 13 2 9 22 2"/>
          </svg>
        </button>
      </div>

      {/* Right — Save */}
      <button
        className={`icon-btn ${saved ? "icon-btn--saved" : ""}`}
        onClick={onSave}
        aria-label={saved ? "Unsave" : "Save"}
      >
        <svg viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
             fill={saved ? "currentColor" : "none"} stroke="currentColor">
          <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
        </svg>
      </button>
    </div>
  );
}
