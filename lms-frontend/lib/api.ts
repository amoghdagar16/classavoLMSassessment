import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
}, (error) => Promise.reject(error));

api.interceptors.response.use((response) => response, async (error) => {
  const originalRequest = error.config;
  if (error.response?.status === 401 && !originalRequest._retry) {
    originalRequest._retry = true;
    try {
      const refreshToken = localStorage.getItem('refresh_token');
      if (refreshToken) {
        const response = await axios.post(`${API_URL}/auth/token/refresh/`, { refresh: refreshToken });
        const { access } = response.data;
        localStorage.setItem('access_token', access);
        originalRequest.headers.Authorization = `Bearer ${access}`;
        return api(originalRequest);
      }
    } catch (refreshError) {
      localStorage.removeItem('access_token');
      localStorage.removeItem('refresh_token');
      localStorage.removeItem('user');
      window.location.href = '/auth/login';
      return Promise.reject(refreshError);
    }
  }
  return Promise.reject(error);
});

export default api;

export const authAPI = {
  register: (data: { username: string; email: string; password: string; password2: string; first_name: string; last_name: string; role: 'instructor' | 'student' }) => api.post('/auth/register/', data),
  login: (username: string, password: string) => api.post('/auth/login/', { username, password }),
  refreshToken: (refresh: string) => api.post('/auth/token/refresh/', { refresh }),
  getCurrentUser: () => api.get('/auth/me/'),
};

export const courseAPI = {
  list: (myCourses = false) => api.get(`/courses/${myCourses ? '?my_courses=true' : ''}`),
  retrieve: (id: number) => api.get(`/courses/${id}/`),
  create: (data: { title: string; description: string }) => api.post('/courses/', data),
  update: (id: number, data: { title: string; description: string }) => api.put(`/courses/${id}/`, data),
  delete: (id: number) => api.delete(`/courses/${id}/`),
  enroll: (id: number) => api.post(`/courses/${id}/enroll/`),
};

export const chapterAPI = {
  list: (courseId?: number) => api.get(`/chapters/${courseId ? `?course=${courseId}` : ''}`),
  retrieve: (id: number) => api.get(`/chapters/${id}/`),
  create: (data: { course: number; title: string; content: any; is_public: boolean; order: number }) => api.post('/chapters/', data),
  update: (id: number, data: Partial<{ title: string; content: any; is_public: boolean; order: number }>) => api.put(`/chapters/${id}/`, data),
  delete: (id: number) => api.delete(`/chapters/${id}/`),
  toggleVisibility: (id: number) => api.patch(`/chapters/${id}/toggle_visibility/`),
};

export const enrollmentAPI = {
  list: () => api.get('/enrollments/'),
};
