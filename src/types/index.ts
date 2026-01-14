// 文档类型
export interface Document {
  id: string;
  content: string;
  title: string;
  password?: string;
  expires_at?: Date | null;
  allow_comments: boolean;
  created_at: Date;
  updated_at: Date;
}

// 评论类型
export interface Comment {
  id: string;
  document_id?: string;
  content: string;
  created_at: Date;
  createdAt?: Date;
}

// 分享设置类型
export interface ShareSettings {
  password: string;
  expiresAt: Date | null;
  allowComments: boolean;
}