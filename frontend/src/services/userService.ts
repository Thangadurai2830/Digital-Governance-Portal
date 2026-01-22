import apiClient from './apiClient';

export interface UserProfile {
  firstName?: string;
  lastName?: string;
  phone?: string;
  address?: {
    street?: string;
    city?: string;
    state?: string;
    pincode?: string;
    country?: string;
  };
}

export interface Document {
  _id: string;
  docId: string;
  name: string;
  type: 'pdf' | 'image';
  verified: boolean;
  verificationDate?: string;
  issuer: string;
  fileUrl: string;
  fileSize: number;
  mimeType: string;
  createdAt: string;
  updatedAt: string;
}

export const userService = {
  /**
   * Get user profile
   */
  getProfile: async () => {
    const response = await apiClient.get('/users/profile');
    return response.data;
  },

  /**
   * Update user profile
   */
  updateProfile: async (profile: UserProfile) => {
    const response = await apiClient.put('/users/profile', { profile });
    return response.data;
  },

  /**
   * Get user's documents
   */
  getDocuments: async () => {
    const response = await apiClient.get('/users/documents');
    return response.data;
  },

  /**
   * List documents (alias for getDocuments)
   */
  listDocuments: async () => {
    const response = await apiClient.get('/users/documents');
    return response.data;
  },

  /**
   * Upload document
   */
  uploadDocument: async (file: File, name?: string, issuer?: string) => {
    const formData = new FormData();
    formData.append('file', file);
    if (name) formData.append('name', name);
    if (issuer) formData.append('issuer', issuer);

    const response = await apiClient.post('/users/documents/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  /**
   * Delete document
   */
  deleteDocument: async (documentId: string) => {
    const response = await apiClient.delete(`/users/documents/${documentId}`);
    return response.data;
  },
};

