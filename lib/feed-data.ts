export type PostKind = "achievement" | "activity" | "announcement";

export type PostAvatar =
  | { type: "initial"; initial: string; bg: string; color: string }
  | { type: "icon"; icon: "announce"; bg: string; color: string };

export type Post = {
  id: string;
  kind: PostKind;
  author: string;
  time: string;
  audience: string;
  body: string;
  likes: number;
  comments: number;
  photoLabel?: string;
  avatar: PostAvatar;
};

export const postKindStyles: Record<
  PostKind,
  { label: string; bg: string; dot: string; text: string }
> = {
  achievement: { label: "LOGRO", bg: "#CFEBD8", dot: "#3E9B6C", text: "#3E9B6C" },
  activity: { label: "ACTIVIDAD", bg: "#C7E7F1", dot: "#2E89A6", text: "#2E89A6" },
  announcement: { label: "ANUNCIO", bg: "#CCD8F4", dot: "#4E72C8", text: "#4E72C8" },
};

export const teacher = {
  name: "Caro Giménez",
  role: "Maestra · Soles",
  initial: "C",
  room: "Sala Soles",
};

export const navItems = [
  { label: "Feed", href: "#", icon: "home", active: true },
  { label: "Niños", href: "#", icon: "kids", active: false },
  { label: "Avisos", href: "#", icon: "bell", active: false },
  { label: "Mi cuenta", href: "#", icon: "user", active: false },
] as const;

export const feedHeader = {
  kicker: "GUARDERÍA · SALA SOLES",
  greeting: "Buenas, Caro",
  subtitle: "12 niños · martes 17 jun",
};

export const composerPlaceholder = "Compartí un momento…";

export const publishedBy = "publicado por vos";

export const posts: Post[] = [
  {
    id: "mateo-achievement",
    kind: "achievement",
    author: "Mateo",
    time: "14:20",
    audience: "familia de Mateo",
    body: "¡Usó el orinal solito por primera vez! Estaba feliz de contárselo a todos. Un gran paso.",
    likes: 3,
    comments: 1,
    avatar: { type: "initial", initial: "M", bg: "#A9D9E8", color: "#1F7A93" },
  },
  {
    id: "mateo-painting",
    kind: "activity",
    author: "Mateo",
    time: "09:40",
    audience: "familia de Mateo",
    body: "Pintamos con témperas esta mañana. Mateo eligió el azul para todo y se concentró un montón mezclando colores.",
    likes: 5,
    comments: 2,
    photoLabel: "Foto · pintando con témperas",
    avatar: { type: "initial", initial: "M", bg: "#A9D9E8", color: "#1F7A93" },
  },
  {
    id: "park-announcement",
    kind: "announcement",
    author: "Anuncio general",
    time: "07:50",
    audience: "toda la sala",
    body: "El viernes salimos al parque por la mañana. Recuerden mandar gorra y una botellita de agua.",
    likes: 8,
    comments: 0,
    avatar: { type: "icon", icon: "announce", bg: "#CCD8F4", color: "#4E72C8" },
  },
];
