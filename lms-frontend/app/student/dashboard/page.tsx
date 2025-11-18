'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { courseAPI, enrollmentAPI } from '@/lib/api';
import { CourseCardSkeleton } from '@/components/ui/Skeleton';

interface Enrollment {
  id: number;
  course: number;
  course_title: string;
  course_description: string;
  enrolled_at: string;
}

export default function StudentDashboard() {
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEnrollments();
  }, []);

  const fetchEnrollments = async () => {
    try {
      const response = await enrollmentAPI.list();
      setEnrollments(response.data.results || response.data);
    } catch (error) {
      console.error('Failed to fetch enrollments:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4 animate-fadeIn">
        <div>
          <h1 className="text-4xl font-bold text-gradient">My Courses</h1>
          <p className="text-[var(--text-secondary)] mt-2 text-lg">Continue your learning journey</p>
        </div>
        <Link
          href="/student/explore"
          className="btn btn-primary"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          Explore Courses
        </Link>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <CourseCardSkeleton key={i} />
          ))}
        </div>
      ) : enrollments.length === 0 ? (
        <div className="text-center py-20 glass-strong rounded-2xl shadow-lg animate-scaleIn">
          <div className="text-[var(--accent-purple)] mb-6">
            <svg className="w-24 h-24 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
          <h3 className="text-2xl font-bold text-[var(--foreground)] mb-3">No enrolled courses yet</h3>
          <p className="text-[var(--text-secondary)] mb-8 text-lg">Start your learning journey by exploring available courses</p>
          <Link
            href="/student/explore"
            className="btn btn-primary inline-flex text-lg"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            Browse Courses
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {enrollments.map((enrollment, index) => (
            <div
              key={enrollment.id}
              className="card card-glass card-hover card-glow p-6 group animate-fadeIn"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="badge badge-cyan">Enrolled</span>
                <span className="text-xs text-[var(--text-muted)]">
                  {new Date(enrollment.enrolled_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </span>
              </div>
              <h3 className="text-xl font-bold text-[var(--foreground)] mb-3 group-hover:text-[var(--primary)] transition-colors">
                {enrollment.course_title}
              </h3>
              <p className="text-[var(--text-secondary)] mb-5 line-clamp-2 text-sm">
                {enrollment.course_description}
              </p>
              <Link
                href={`/student/course/${enrollment.course}`}
                className="btn btn-primary w-full group-hover:shadow-lg transition-all"
              >
                View Course
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
