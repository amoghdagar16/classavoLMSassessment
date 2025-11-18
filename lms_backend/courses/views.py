from rest_framework import viewsets, status, permissions
from rest_framework.decorators import action
from rest_framework.response import Response
from .models import Course, Chapter, Enrollment
from .serializers import CourseSerializer, CourseDetailSerializer, ChapterSerializer, EnrollmentSerializer
from .permissions import IsInstructor, IsStudent, IsInstructorOfCourse, IsEnrolledOrInstructor


class CourseViewSet(viewsets.ModelViewSet):
    queryset = Course.objects.all()
    permission_classes = [permissions.IsAuthenticated]

    def get_serializer_class(self):
        return CourseDetailSerializer if self.action == 'retrieve' else CourseSerializer

    def get_queryset(self):
        queryset = super().get_queryset()
        if self.request.query_params.get('my_courses'):
            if self.request.user.role == 'instructor':
                queryset = queryset.filter(instructor=self.request.user)
            elif self.request.user.role == 'student':
                enrolled_courses = Enrollment.objects.filter(student=self.request.user).values_list('course_id', flat=True)
                queryset = queryset.filter(id__in=enrolled_courses)
        return queryset.order_by('-created_at')

    def get_permissions(self):
        if self.action in ['create']:
            permission_classes = [IsInstructor]
        elif self.action in ['update', 'partial_update', 'destroy']:
            permission_classes = [IsInstructorOfCourse]
        elif self.action == 'enroll':
            permission_classes = [IsStudent]
        else:
            permission_classes = [permissions.IsAuthenticated]
        return [permission() for permission in permission_classes]

    @action(detail=True, methods=['post'])
    def enroll(self, request, pk=None):
        course = self.get_object()
        if Enrollment.objects.filter(student=request.user, course=course).exists():
            return Response({'message': 'You are already enrolled in this course.'}, status=status.HTTP_400_BAD_REQUEST)
        enrollment = Enrollment.objects.create(student=request.user, course=course)
        serializer = EnrollmentSerializer(enrollment)
        return Response({'message': 'Successfully enrolled in course.', 'enrollment': serializer.data}, status=status.HTTP_201_CREATED)


class ChapterViewSet(viewsets.ModelViewSet):
    queryset = Chapter.objects.all()
    serializer_class = ChapterSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        queryset = super().get_queryset()
        course_id = self.request.query_params.get('course')
        if course_id:
            queryset = queryset.filter(course_id=course_id)
        if self.request.user.role == 'student':
            enrolled_courses = Enrollment.objects.filter(student=self.request.user).values_list('course_id', flat=True)
            queryset = queryset.filter(course_id__in=enrolled_courses, is_public=True)
        elif self.request.user.role == 'instructor':
            queryset = queryset.filter(course__instructor=self.request.user)
        return queryset.order_by('course', 'order', 'created_at')

    def get_permissions(self):
        if self.action in ['create', 'update', 'partial_update', 'destroy', 'toggle_visibility']:
            permission_classes = [IsInstructorOfCourse]
        elif self.action == 'retrieve':
            permission_classes = [IsEnrolledOrInstructor]
        else:
            permission_classes = [permissions.IsAuthenticated]
        return [permission() for permission in permission_classes]

    @action(detail=True, methods=['patch'])
    def toggle_visibility(self, request, pk=None):
        chapter = self.get_object()
        chapter.is_public = not chapter.is_public
        chapter.save()
        serializer = self.get_serializer(chapter)
        return Response(serializer.data)


class EnrollmentViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Enrollment.objects.all()
    serializer_class = EnrollmentSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        queryset = super().get_queryset()
        if self.request.user.role == 'student':
            queryset = queryset.filter(student=self.request.user)
        elif self.request.user.role == 'instructor':
            queryset = queryset.filter(course__instructor=self.request.user)
        return queryset.order_by('-enrolled_at')
