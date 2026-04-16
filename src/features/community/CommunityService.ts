interface Post {
  id: string;
  authorName: string;
  authorId: string;
  category: "Segurança" | "Saúde" | "Jogos" | "Dúvida Geral";
  content: string;
  timestamp: Date;
  likesCount: number;
  commentsCount: number;
  isAnonymous: boolean;
}