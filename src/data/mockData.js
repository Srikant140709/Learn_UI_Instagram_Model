// ─── MOCK DATA ───────────────────────────────────────────────────────────────
// All content lives here so components stay clean and data is easy to swap.
// Picsum photos gives stable placeholder images by seed — no sign-up needed.

export const currentUser = {
  id: "me",
  username: "srikant",
  avatar: "https://picsum.photos/seed/srikant/150/150",
};

export const stories = [
  { id: "s1", username: "alex",    avatar: "https://picsum.photos/seed/alex/150/150",    seen: false },
  { id: "s2", username: "priya",   avatar: "https://picsum.photos/seed/priya/150/150",   seen: false },
  { id: "s3", username: "miguel",  avatar: "https://picsum.photos/seed/miguel/150/150",  seen: true  },
  { id: "s4", username: "sara",    avatar: "https://picsum.photos/seed/sara/150/150",    seen: false },
  { id: "s5", username: "james",   avatar: "https://picsum.photos/seed/james/150/150",   seen: true  },
  { id: "s6", username: "nadia",   avatar: "https://picsum.photos/seed/nadia/150/150",   seen: false },
  { id: "s7", username: "tom",     avatar: "https://picsum.photos/seed/tom/150/150",     seen: false },
];

export const posts = [
  {
    id: "p1",
    user: { username: "alex",   avatar: "https://picsum.photos/seed/alex/150/150"   },
    image: "https://picsum.photos/seed/post1/600/600",
    likes: 142,
    liked: false,
    saved: false,
    caption: "Golden hour never gets old ✨",
    timestamp: "2 hours ago",
    comments: 14,
  },
  {
    id: "p2",
    user: { username: "priya",  avatar: "https://picsum.photos/seed/priya/150/150"  },
    image: "https://picsum.photos/seed/post2/600/600",
    likes: 87,
    liked: false,
    saved: false,
    caption: "Homemade ramen hit different tonight 🍜 #foodie",
    timestamp: "5 hours ago",
    comments: 8,
  },
  {
    id: "p3",
    user: { username: "miguel", avatar: "https://picsum.photos/seed/miguel/150/150" },
    image: "https://picsum.photos/seed/post3/600/600",
    likes: 310,
    liked: true,
    saved: true,
    caption: "Weekend hike was everything 🏔️",
    timestamp: "Yesterday",
    comments: 31,
  },
  {
    id: "p4",
    user: { username: "sara",   avatar: "https://picsum.photos/seed/sara/150/150"   },
    image: "https://picsum.photos/seed/post4/600/600",
    likes: 55,
    liked: false,
    saved: false,
    caption: "Coffee shop mornings are my therapy ☕",
    timestamp: "2 days ago",
    comments: 5,
  },
  {
    id: "p5",
    user: { username: "james",  avatar: "https://picsum.photos/seed/james/150/150"  },
    image: "https://picsum.photos/seed/post5/600/600",
    likes: 201,
    liked: false,
    saved: false,
    caption: "Sunset from the rooftop 🌇 #citylife",
    timestamp: "3 days ago",
    comments: 22,
  },
];
