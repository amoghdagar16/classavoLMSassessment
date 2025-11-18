'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { courseAPI } from '@/lib/api';
import { CourseCardSkeleton } from '@/components/ui/Skeleton';

interface Course {
  id: number;
  title: string;
  description: string;
  chapters_count: number;
  created_at: string;
}

export default function InstructorDashboard() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const response = await courseAPI.list(true);
      setCourses(response.data.results || response.data);
    } catch (error) {
      console.error('Failed to fetch courses:', error);
    } finally {
      setLoading(false);
    }
  };

  const deleteCourse = async (id: number) => {
    if (!confirm('Are you sure you want to delete this course?')) return;

    try {
      await courseAPI.delete(id);
      setCourses(courses.filter(course => course.id !== id));
    } catch (error) {
      alert('Failed to delete course');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4 animate-fadeIn">
        <div>
          <h1 className="text-3xl font-bold text-gradient">My Courses</h1>
          <p className="text-[var(--text-secondary)] mt-1">Manage your courses and chapters</p>
        </div>
        <Link
          href="/instructor/create-course"
          className="btn btn-primary"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Create Course
        </Link>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <CourseCardSkeleton key={i} />
          ))}
        </div>
      ) : courses.length === 0 ? (
        <div className="text-center py-16 glass-strong rounded-2xl shadow-md animate-scaleIn">
          <div className="text-[var(--accent-purple)] mb-4">
            <svg className="w-20 h-20 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-[var(--foreground)] mb-2">No courses yet</h3>
          <p className="text-[var(--text-secondary)] mb-6">Get started by creating your first course</p>
          <Link
            href="/instructor/create-course"
            className="btn btn-primary inline-flex"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Create Your First Course
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course, index) => (
            <div
              key={course.id}
              className="card card-glass card-hover card-glow p-6 animate-fadeIn"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-start justify-between mb-3">
                <span className="badge badge-purple">Course</span>
                <span className="text-xs text-[var(--text-muted)]">
                  {new Date(course.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                </span>
              </div>
              <h3 className="text-xl font-bold text-[var(--foreground)] mb-2 hover:text-[var(--primary)] transition-colors">
                {course.title}
              </h3>
              <p className="text-[var(--text-secondary)] mb-4 line-clamp-2 text-sm">
                {course.description}
              </p>
              <div className="flex items-center gap-2 mb-4 pb-4 border-b border-[var(--border)]">
                <svg className="w-4 h-4 text-[var(--accent-cyan)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <span className="text-sm font-medium text-[var(--text-secondary)]">
                  {course.chapters_count} {course.chapters_count === 1 ? 'chapter' : 'chapters'}
                </span>
              </div>
              <div className="flex gap-2">
                <Link
                  href={`/instructor/course/${course.id}`}
                  className="flex-1 text-center btn btn-primary text-sm"
                >
                  Manage
                </Link>
                <button
                  onClick={() => deleteCourse(course.id)}
                  className="px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 hover:shadow-md transition-all duration-200 text-sm font-medium border border-red-100"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
