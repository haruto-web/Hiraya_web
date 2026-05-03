import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8000/api',
  headers: { 'Content-Type': 'application/json' },
});

export const getScents = () => api.get('/scents');
export const getScent = (id) => api.get(`/scents/${id}`);

export const getPosts = (scentId) => api.get(`/scents/${scentId}/posts`);
export const createPost = (scentId, data) => api.post(`/scents/${scentId}/posts`, data);
export const deletePost = (id) => api.delete(`/posts/${id}`);
export const flagPost = (id) => api.patch(`/posts/${id}/flag`);
export const toggleLike = (id) => api.post(`/posts/${id}/like`, {}, {
  headers: { 'X-Session-Id': getSessionId() },
});

export const createComment = (postId, data) => api.post(`/posts/${postId}/comments`, data);

export const getReviews = () => api.get('/reviews');
export const createReview = (data) => api.post('/reviews', data);

export const createMessage = (data) => api.post('/messages', data);
export const getMessage = (token) => api.get(`/messages/${token}`);
export const getMessages = () => api.get('/messages');
export const deleteMessage = (id) => api.delete(`/messages/${id}`);

function getSessionId() {
  let id = localStorage.getItem('hiraya_session');
  if (!id) {
    id = Math.random().toString(36).slice(2) + Date.now().toString(36);
    localStorage.setItem('hiraya_session', id);
  }
  return id;
}

export default api;
