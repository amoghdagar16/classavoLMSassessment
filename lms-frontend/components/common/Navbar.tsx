'use client';

import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const { user, logout, isAuthenticated, isInstructor, isStudent } = useAuth();
  const pathname = usePathname();

  if (!isAuthenticated) {
    return null;
  }

  return (
    <nav className="glass-strong sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center animate-fadeIn">
            <Link
              href={isInstructor ? '/instructor/dashboard' : '/student/dashboard'}
              className="text-2xl font-bold text-gradient hover:scale-105 transition-transform duration-200"
            >
              Classavo
            </Link>
          </div>

          <div className="flex items-center space-x-2">
            {isInstructor && (
              <>
                <Link
                  href="/instructor/dashboard"
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    pathname === '/instructor/dashboard'
                      ? 'bg-gradient-to-r from-[var(--primary)] to-[var(--accent-cyan)] text-white shadow-md'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--grey-100)] hover:text-[var(--foreground)]'
                  }`}
                >
                  My Courses
                </Link>
                <Link
                  href="/instructor/create-course"
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    pathname === '/instructor/create-course'
                      ? 'bg-gradient-to-r from-[var(--primary)] to-[var(--accent-cyan)] text-white shadow-md'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--grey-100)] hover:text-[var(--foreground)]'
                  }`}
                >
                  Create Course
                </Link>
              </>
            )}

            {isStudent && (
              <>
                <Link
                  href="/student/dashboard"
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    pathname === '/student/dashboard'
                      ? 'bg-gradient-to-r from-[var(--primary)] to-[var(--accent-cyan)] text-white shadow-md'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--grey-100)] hover:text-[var(--foreground)]'
                  }`}
                >
                  My Courses
                </Link>
                <Link
                  href="/student/explore"
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    pathname === '/student/explore'
                      ? 'bg-gradient-to-r from-[var(--primary)] to-[var(--accent-cyan)] text-white shadow-md'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--grey-100)] hover:text-[var(--foreground)]'
                  }`}
                >
                  Explore
                </Link>
              </>
            )}

            <div className="flex items-center space-x-3 ml-6 pl-6 border-l border-[var(--border)]">
              <span className="text-sm font-medium text-[var(--foreground)] hidden sm:block">
                {user?.first_name || user?.username}
              </span>
              <span className={`badge ${
                user?.role === 'instructor' ? 'badge-purple' : 'badge-cyan'
              } capitalize`}>
                {user?.role}
              </span>
              <button
                onClick={logout}
                className="text-[var(--text-secondary)] hover:text-[var(--error)] px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:bg-red-50"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
