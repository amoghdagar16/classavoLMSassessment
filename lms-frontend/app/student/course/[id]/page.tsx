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
  instructor_name: string;
}

export default function StudentCoursePage() {
  const params = useParams();
  const courseId = parseInt(params.id as string);

  const [course, setCourse] = useState<Course | null>(null);
  const [chapters, setChapters] = useState<Chapter[]>([]);
  const [selectedChapter, setSelectedChapter] = useState<Chapter | null>(null);
  const [loading, setLoading] = useState(true);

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
      const chapterList = chaptersRes.data.results || chaptersRes.data;
      setChapters(chapterList);

      // Auto-select first chapter
      if (chapterList.length > 0) {
        setSelectedChapter(chapterList[0]);
      }
    } catch (error) {
      console.error('Failed to fetch course data:', error);
    } finally {
      setLoading(false);
    }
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
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-center animate-scaleIn">
          <svg className="w-16 h-16 mx-auto text-red-400 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <p className="text-red-600 font-medium">Course not found or you are not enrolled</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8 animate-fadeIn">
        <h1 className="text-3xl font-bold text-gradient">{course.title}</h1>
        <div className="flex items-center gap-2 mt-2">
          <svg className="w-4 h-4 text-[var(--accent-purple)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
          <p className="text-[var(--text-secondary)] font-medium">{course.instructor_name}</p>
        </div>
        <p className="text-[var(--text-secondary)] mt-3">{course.description}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-1 animate-slideIn">
          <h2 className="text-xl font-bold text-[var(--foreground)] mb-4">Chapters</h2>

          <div className="space-y-3">
            {chapters.length === 0 ? (
              <div className="card card-glass p-6 text-center animate-scaleIn">
                <svg className="w-12 h-12 mx-auto text-[var(--accent-cyan)] mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <p className="text-[var(--text-secondary)] text-sm">No public chapters available yet</p>
              </div>
            ) : (
              chapters.map((chapter, index) => (
                <button
                  key={chapter.id}
                  onClick={() => setSelectedChapter(chapter)}
                  className={`w-full text-left card card-glass p-4 transition-all hover-lift ${
                    selectedChapter?.id === chapter.id
                      ? 'ring-2 ring-[var(--primary)] bg-gradient-to-r from-[var(--primary)]/10 to-[var(--accent-cyan)]/10'
                      : 'hover:border-[var(--primary-light)]'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                      selectedChapter?.id === chapter.id
                        ? 'bg-gradient-to-r from-[var(--primary)] to-[var(--accent-cyan)] text-white'
                        : 'bg-[var(--grey-100)] text-[var(--text-secondary)]'
                    }`}>
                      {index + 1}
                    </span>
                    <div className="flex-1 min-w-0">
                      <h3 className={`font-semibold text-sm transition-colors ${
                        selectedChapter?.id === chapter.id
                          ? 'text-[var(--primary)]'
                          : 'text-[var(--foreground)]'
                      }`}>
                        {chapter.title}
                      </h3>
                    </div>
                  </div>
                </button>
              ))
            )}
          </div>
        </div>

        <div className="lg:col-span-3 animate-slideIn" style={{ animationDelay: '0.1s' }}>
          {selectedChapter ? (
            <div className="card card-glass p-8 shadow-lg">
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-[var(--border)]">
                <div className="w-10 h-10 bg-gradient-to-r from-[var(--accent-purple)] to-[var(--accent-cyan)] rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-[var(--foreground)]">{selectedChapter.title}</h2>
              </div>

              <PlateEditor value={selectedChapter.content} onChange={() => {}} readOnly />
            </div>
          ) : (
            <div className="card card-glass p-12 text-center shadow-md">
              <div className="text-[var(--accent-cyan)] mb-4">
                <svg className="w-20 h-20 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-[var(--foreground)] mb-2">No chapter selected</h3>
              <p className="text-[var(--text-secondary)]">Select a chapter from the list to view its content</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
