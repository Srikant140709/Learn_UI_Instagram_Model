// ─── STORY AVATAR ───────────────────────────────────────────────────────────
// A single circular avatar with a username label underneath.
// The coloured ring is shown when the story is unseen; grey when already seen.

export default function StoryAvatar({ story }) {
  const { username, avatar, seen } = story;

  return (
    <div className="story-avatar">
      <div className={`story-avatar__ring ${seen ? "story-avatar__ring--seen" : ""}`}>
        <img
          className="story-avatar__img"
          src={avatar}
          alt={`${username}'s story`}
        />
      </div>
      <span className="story-avatar__name">{username}</span>
    </div>
  );
}
