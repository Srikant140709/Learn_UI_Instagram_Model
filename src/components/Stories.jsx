// ─── STORIES ROW ────────────────────────────────────────────────────────────
// Horizontally scrollable strip of story avatars.
// Renders the current user's "Add Story" bubble first, then each story.

import StoryAvatar from "./StoryAvatar";
import { currentUser, stories } from "../data/mockData";

export default function Stories() {
  return (
    <section className="stories" aria-label="Stories">
      {/* "Your story" bubble — always first */}
      <div className="story-avatar">
        <div className="story-avatar__ring story-avatar__ring--add">
          <img
            className="story-avatar__img"
            src={currentUser.avatar}
            alt="Your story"
          />
          <span className="story-avatar__plus">+</span>
        </div>
        <span className="story-avatar__name">Your story</span>
      </div>

      {stories.map((story) => (
        <StoryAvatar key={story.id} story={story} />
      ))}
    </section>
  );
}
