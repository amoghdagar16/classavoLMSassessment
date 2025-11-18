from rest_framework import permissions


class IsInstructor(permissions.BasePermission):
    def has_permission(self, request, view):
        return request.user.is_authenticated and request.user.role == 'instructor'


class IsStudent(permissions.BasePermission):
    def has_permission(self, request, view):
        return request.user.is_authenticated and request.user.role == 'student'


class IsInstructorOfCourse(permissions.BasePermission):
    def has_object_permission(self, request, view, obj):
        if request.method in permissions.SAFE_METHODS:
            return True
        if hasattr(obj, 'instructor'):
            return obj.instructor == request.user and request.user.role == 'instructor'
        elif hasattr(obj, 'course'):
            return obj.course.instructor == request.user and request.user.role == 'instructor'
        return False


class IsEnrolledOrInstructor(permissions.BasePermission):
    def has_object_permission(self, request, view, obj):
        if hasattr(obj, 'instructor') and obj.instructor == request.user:
            return True
        if hasattr(obj, 'course'):
            if obj.course.instructor == request.user:
                return True
            if request.user.role == 'student':
                from .models import Enrollment
                is_enrolled = Enrollment.objects.filter(student=request.user, course=obj.course).exists()
                return is_enrolled and obj.is_public
        return False
