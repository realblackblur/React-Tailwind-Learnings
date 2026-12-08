export type Post = {
  id: number;
  title: string;
  liked: boolean;
  count: number;
};

export const posts: Post[] = [
  { id: 1, title: "My First Post", count: 0, liked: false },
  { id: 2, title: "React is fun", count: 0, liked: false },
  { id: 3, title: "Learning TypeScript", count: 0, liked: false },
];
