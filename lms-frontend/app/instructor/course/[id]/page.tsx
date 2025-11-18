'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { courseAPI, chapterAPI } from '@/lib/api';
import dynamic from 'next/dynamic';
import { ChapterListSkeleton } from '@/components/ui/Skeleton';

const PlateEditor = dynamic(() => import('@/components/instructor/PlateEditor'), {
  ssr: false,
});

interface Chapter {
  id: number;
  title: string;
  content: any;
  is_public: boolean;
  order: number;
}

interface Course {
  id: number;
  title: string;
  description: string;
}

export default function CourseManagementPage() {
  const params = useParams();
  const courseId = parseInt(params.id as string);

  const [course, setCourse] = useState<Course | null>(null);
  const [chapters, setChapters] = useState<Chapter[]>([]);
  const [loading, setLoading] = useState(true);
  const [showChapterForm, setShowChapterForm] = useState(false);
  const [editingChapter, setEditingChapter] = useState<Chapter | null>(null);

  const [chapterForm, setChapterForm] = useState({
    title: '',
    content: [{ type: 'p', children: [{ text: '' }] }],
    is_public: false,
    order: 0,
  });

  useEffect(() => {
    fetchCourseData();
  }, [courseId]);

  const fetchCourseData = async () => {
    try {
      const [courseRes, chaptersRes] = await Promise.all([
        courseAPI.retrieve(courseId),
        chapterAPI.list(courseId),
      ]);

      setCourse(courseRes.data);
      setChapters(chaptersRes.data.results || chaptersRes.data);
    } catch (error) {
      console.error('Failed to fetch course data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateChapter = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await chapterAPI.create({
        course: courseId,
        title: chapterForm.title,
        content: chapterForm.content,
        is_public: chapterForm.is_public,
        order: chapters.length,
      });

      setChapterForm({
        title: '',
        content: [{ type: 'p', children: [{ text: '' }] }],
        is_public: false,
        order: 0,
      });

      setShowChapterForm(false);
      fetchCourseData();
    } catch (error) {
      alert('Failed to create chapter');
    }
  };

  const handleUpdateChapter = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!editingChapter) return;

    try {
      await chapterAPI.update(editingChapter.id, {
        title: chapterForm.title,
        content: chapterForm.content,
        is_public: chapterForm.is_public,
      });

      setEditingChapter(null);
      setChapterForm({
        title: '',
        content: [{ type: 'p', children: [{ text: '' }] }],
        is_public: false,
        order: 0,
      });

      fetchCourseData();
    } catch (error) {
      alert('Failed to update chapter');
    }
  };

  const handleToggleVisibility = async (chapterId: number) => {
    try {
      await chapterAPI.toggleVisibility(chapterId);
      fetchCourseData();
    } catch (error) {
      alert('Failed to toggle visibility');
    }
  };

  const handleDeleteChapter = async (chapterId: number) => {
    if (!confirm('Are you sure you want to delete this chapter?')) return;

    try {
      await chapterAPI.delete(chapterId);
      fetchCourseData();
    } catch (error) {
      alert('Failed to delete chapter');
    }
  };

  const startEditChapter = (chapter: Chapter) => {
    setEditingChapter(chapter);
    setChapterForm({
      title: chapter.title,
      content: chapter.content,
      is_public: chapter.is_public,
      order: chapter.order,
    });
    setShowChapterForm(true);
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/3 mb-4"></div>
          <div className="h-4 bg-gray-200 rounded w-1/2 mb-8"></div>
          <ChapterListSkeleton />
        </div>
      </div>
    );
  }

  if (!course) {
    return <div className="max-w-7xl mx-auto px-4 py-8">Course not found</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8 animate-fadeIn">
        <h1 className="text-3xl font-bold text-gradient">{course.title}</h1>
        <p className="text-[var(--text-secondary)] mt-2">{course.description}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 animate-slideIn">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-[var(--foreground)]">Chapters</h2>
            <button
              onClick={() => {
                setEditingChapter(null);
                setChapterForm({
                  title: '',
                  content: [{ type: 'p', children: [{ text: '' }] }],
                  is_public: false,
                  order: 0,
                });
                setShowChapterForm(true);
              }}
              className="btn btn-primary text-sm"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Add
            </button>
          </div>

          <div className="space-y-3">
            {chapters.length === 0 ? (
              <div className="card card-glass p-6 text-center animate-scaleIn">
                <svg className="w-12 h-12 mx-auto text-[var(--accent-purple)] mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <p className="text-[var(--text-secondary)] text-sm">No chapters yet</p>
              </div>
            ) : (
              chapters.map((chapter, index) => (
                <div
                  key={chapter.id}
                  className="card card-glass p-4 hover-lift animate-fadeIn"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="font-semibold text-[var(--foreground)] flex-1 hover:text-[var(--primary)] transition-colors cursor-pointer">
                      {chapter.title}
                    </h3>
                    <span className={chapter.is_public ? 'badge badge-primary' : 'badge'}>
                      {chapter.is_public ? 'Public' : 'Private'}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => startEditChapter(chapter)}
                      className="flex-1 text-xs bg-[var(--grey-100)] text-[var(--foreground)] px-3 py-1.5 rounded-lg hover:bg-[var(--grey-200)] transition-colors font-medium"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleToggleVisibility(chapter.id)}
                      className="flex-1 text-xs bg-[var(--primary)] bg-opacity-10 text-[var(--primary)] px-3 py-1.5 rounded-lg hover:bg-opacity-20 transition-all font-medium"
                    >
                      {chapter.is_public ? 'Hide' : 'Publish'}
                    </button>
                    <button
                      onClick={() => handleDeleteChapter(chapter.id)}
                      className="text-xs bg-red-50 text-red-600 px-3 py-1.5 rounded-lg hover:bg-red-100 transition-colors font-medium"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="lg:col-span-2 animate-slideIn" style={{ animationDelay: '0.1s' }}>
          {showChapterForm ? (
            <div className="card card-glass p-6 shadow-lg">
              <h2 className="text-xl font-bold text-gradient mb-4">
                {editingChapter ? 'Edit Chapter' : 'Create New Chapter'}
              </h2>

              <form onSubmit={editingChapter ? handleUpdateChapter : handleCreateChapter} className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-[var(--foreground)] mb-2">
                    Chapter Title <span className="text-[var(--error)]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={chapterForm.title}
                    onChange={(e) => setChapterForm({ ...chapterForm, title: e.target.value })}
                    className="input hover:border-[var(--primary-light)]"
                    placeholder="Enter chapter title"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[var(--foreground)] mb-2">
                    Chapter Content <span className="text-[var(--error)]">*</span>
                  </label>
                  <PlateEditor
                    value={chapterForm.content}
                    onChange={(value) => setChapterForm({ ...chapterForm, content: value })}
                  />
                </div>

                <div className="flex items-center p-4 bg-[var(--grey-50)] rounded-lg border border-[var(--border)]">
                  <input
                    type="checkbox"
                    id="is_public"
                    checked={chapterForm.is_public}
                    onChange={(e) => setChapterForm({ ...chapterForm, is_public: e.target.checked })}
                    className="h-4 w-4 text-[var(--primary)] focus:ring-[var(--primary)] border-[var(--border)] rounded cursor-pointer"
                  />
                  <label htmlFor="is_public" className="ml-3 text-sm font-medium text-[var(--foreground)] cursor-pointer">
                    Make this chapter public (visible to enrolled students)
                  </label>
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    type="submit"
                    className="btn btn-primary flex-1"
                  >
                    {editingChapter ? (
                      <>
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        Update Chapter
                      </>
                    ) : (
                      <>
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                        Create Chapter
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowChapterForm(false);
                      setEditingChapter(null);
                    }}
                    className="btn btn-secondary"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          ) : (
            <div className="card card-glass p-12 text-center shadow-md">
              <div className="text-[var(--accent-cyan)] mb-4">
                <svg className="w-20 h-20 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-[var(--foreground)] mb-2">No chapter selected</h3>
              <p className="text-[var(--text-secondary)]">Select a chapter to edit or create a new one</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
