import supabase from './supabaseClient';
import { Document, Comment } from '../types';


/**
 * 创建新文档
 */
export const createDocument = async (data: {
  content: string;
  title?: string;
  password?: string;
  expires_at?: Date | null;
  allow_comments: boolean;
}): Promise<Document | null> => {
  try {
    // 只有当密码不为空字符串时才存储，否则存储为null
    // 确保完整的密码被保存，不做任何截断
    const passwordToStore = data.password && data.password.trim() !== '' ? data.password.trim() : null;
    
    console.log('保存密码:', passwordToStore); // 添加日志，便于调试
    
    const { data: document, error } = await supabase
      .from('documents')
      .insert({
        content: data.content,
        title: data.title || '无标题文档',
        password: passwordToStore,
        expires_at: data.expires_at,
        allow_comments: data.allow_comments
      })
      .select()
      .single();

    if (error) {
      console.error('创建文档失败:', error);
      return null;
    }

    return document as Document;
  } catch (error) {
    console.error('创建文档异常:', error);
    return null;
  }
};

/**
 * 根据ID获取文档
 */
export const getDocumentById = async (id: string): Promise<Document | null> => {
  try {
    const { data: document, error } = await supabase
      .from('documents')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      console.error('获取文档失败:', error);
      return null;
    }

    return document as Document;
  } catch (error) {
    console.error('获取文档异常:', error);
    return null;
  }
};

/**
 * 获取文档评论
 */
export const getDocumentComments = async (documentId: string): Promise<Comment[]> => {
  try {
    const { data: comments, error } = await supabase
      .from('comments')
      .select('*')
      .eq('document_id', documentId)
      .order('created_at', { ascending: true });

    if (error) {
      console.error('获取评论失败:', error);
      return [];
    }

    return comments as Comment[];
  } catch (error) {
    console.error('获取评论异常:', error);
    return [];
  }
};

/**
 * 添加评论
 */
export const addComment = async (documentId: string, content: string): Promise<Comment | null> => {
  try {
    const { data: comment, error } = await supabase
      .from('comments')
      .insert({
        document_id: documentId,
        content: content
      })
      .select()
      .single();

    if (error) {
      console.error('添加评论失败:', error);
      return null;
    }

    return comment as Comment;
  } catch (error) {
    console.error('添加评论异常:', error);
    return null;
  }
};

/**
 * 验证文档密码
 */
export const verifyDocumentPassword = async (id: string, password: string): Promise<boolean> => {
  try {
    const { data: document, error } = await supabase
      .from('documents')
      .select('password')
      .eq('id', id)
      .single();

    if (error || !document) {
      return false;
    }

    // 这里应该使用密码哈希验证，暂时简化处理
    return document.password === password;
  } catch (error) {
    console.error('验证密码异常:', error);
    return false;
  }
};