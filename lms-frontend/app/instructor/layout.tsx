'use client';

import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import Navbar from '@/components/common/Navbar';

export default function InstructorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isAuthenticated, isInstructor, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading) {
      if (!isAuthenticated) {
        router.push('/auth/login');
      } else if (!isInstructor) {
        router.push('/student/dashboard');
      }
    }
  }, [isAuthenticated, isInstructor, loading, router]);

  if (loading || !isAuthenticated || !isInstructor) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main>{children}</main>
    </div>
  );
}
