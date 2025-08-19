export const users = [
  {
    id: "1",
    name: "Alice",
    avatar: "https://lh3.googleusercontent.com/a/ACg8ocJ7K6pL2Tq9hfR_e2ltXyZAPadgGUPF272q1oKxR28d=s96-c",
    online: true,
  },
  {
    id: "2",
    name: "Bob",
    avatar: "https://lh3.googleusercontent.com/a/ACg8ocL8H-heDkS_T2AK8x2u6B_22Yd--I3mQ0G_XqI-Lg=s96-c",
    online: false,
  },
  {
    id: "3",
    name: "Charlie",
    avatar: "https://lh3.googleusercontent.com/a/ACg8ocKk9C6xY-6z-g6UuS9sL4_2_2s5XyYjY2z-Z0j=s96-c",
    online: true,
  },
  {
    id: "4",
    name: "Diana",
    avatar: "https://lh3.googleusercontent.com/a/ACg8ocLw_b-gq_3sL6B_vY-kX_v_8-wB_zGj_k8Q_xQ=s96-c",
    online: false,
  },
    {
    id: "5",
    name: "Eve",
    avatar: "https://lh3.googleusercontent.com/a/ACg8ocJdG-qg_4sL-B_vY-kXv_8-wB_zGj_k8Q_xQ=s96-c",
    online: true,
  },
];

export const messages = users.map((user) => ({
  userId: user.id,
  messages: [
    {
      id: "1",
      sender: user,
      text: "Hey! How's it going?",
      timestamp: Date.now() - 1000 * 60 * 60 * 2,
    },
    {
      id: "2",
      sender: { id: "0", name: "You", avatar: "https://placehold.co/40x40.png" },
      text: "Hi! I'm doing great, thanks for asking. How about you?",
      timestamp: Date.now() - 1000 * 60 * 59,
    },
    {
      id: "3",
      sender: user,
      text: "I'm good too! Just working on a new project. It's pretty exciting.",
      timestamp: Date.now() - 1000 * 60 * 58,
    },
    {
      id: "4",
      sender: { id: "0", name: "You", avatar: "https://placehold.co/40x40.png" },
      text: "That sounds awesome! What's it about?",
      timestamp: Date.now() - 1000 * 60 * 55,
    },
    {
        id: '5',
        sender: user,
        text: 'It is a super secret project!',
        timestamp: Date.now() - 1000 * 60 * 30
    },
    {
        id: '6',
        sender: { id: "0", name: "You", avatar: "https://placehold.co/40x40.png" },
        media: {
            type: 'image',
            url: 'https://placehold.co/600x400.png'
        },
        text: 'Wow, this looks amazing!',
        timestamp: Date.now() - 1000 * 60 * 10
    },
    {
        id: '7',
        sender: user,
        text: 'Thanks! I appreciate it. We should catch up properly soon.',
        timestamp: Date.now() - 1000 * 5
    }
  ],
}));
