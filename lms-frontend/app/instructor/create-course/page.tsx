'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { courseAPI } from '@/lib/api';

export default function CreateCourse() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await courseAPI.create({ title, description });
      router.push(`/instructor/course/${response.data.id}`);
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Failed to create course');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8 animate-fadeIn">
        <h1 className="text-3xl font-bold text-gradient">Create New Course</h1>
        <p className="text-[var(--text-secondary)] mt-1">Fill in the details to create a new course</p>
      </div>

      <div className="card card-glass p-8 shadow-lg animate-scaleIn">
        {error && (
          <div className="mb-6 p-4 rounded-lg bg-red-50 border border-red-200 animate-slideIn">
            <p className="text-sm text-red-700">{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="animate-slideIn" style={{ animationDelay: '0.1s' }}>
            <label htmlFor="title" className="block text-sm font-semibold text-[var(--foreground)] mb-2">
              Course Title <span className="text-[var(--error)]">*</span>
            </label>
            <input
              id="title"
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="input hover:border-[var(--primary-light)]"
              placeholder="e.g., Introduction to Python Programming"
            />
            <p className="mt-1 text-xs text-[var(--text-muted)]">Choose a clear, descriptive title for your course</p>
          </div>

          <div className="animate-slideIn" style={{ animationDelay: '0.2s' }}>
            <label htmlFor="description" className="block text-sm font-semibold text-[var(--foreground)] mb-2">
              Course Description <span className="text-[var(--error)]">*</span>
            </label>
            <textarea
              id="description"
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={6}
              className="input hover:border-[var(--primary-light)] resize-none"
              placeholder="Describe what students will learn in this course..."
            />
            <p className="mt-1 text-xs text-[var(--text-muted)]">Help students understand what they'll gain from this course</p>
          </div>

          <div className="flex gap-3 pt-4 animate-slideIn" style={{ animationDelay: '0.3s' }}>
            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary flex-1"
            >
              {loading ? (
                <>
                  <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Creating...
                </>
              ) : (
                <>
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  Create Course
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => router.back()}
              className="btn btn-secondary"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
