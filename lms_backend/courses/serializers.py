from rest_framework import serializers
from .models import Course, Chapter, Enrollment
from users.serializers import UserSerializer


class ChapterSerializer(serializers.ModelSerializer):
    course_title = serializers.CharField(source='course.title', read_only=True)

    class Meta:
        model = Chapter
        fields = ['id', 'course', 'course_title', 'title', 'content', 'is_public', 'order', 'created_at', 'updated_at']
        read_only_fields = ['id', 'created_at', 'updated_at']

    def validate_course(self, value):
        request = self.context.get('request')
        if request and request.user != value.instructor:
            raise serializers.ValidationError("You can only create chapters for your own courses.")
        return value


class CourseSerializer(serializers.ModelSerializer):
    instructor_name = serializers.CharField(source='instructor.username', read_only=True)
    chapters_count = serializers.IntegerField(read_only=True)
    is_enrolled = serializers.SerializerMethodField()
    instructor_details = UserSerializer(source='instructor', read_only=True)

    class Meta:
        model = Course
        fields = ['id', 'title', 'description', 'instructor', 'instructor_name',
                  'instructor_details', 'chapters_count', 'is_enrolled', 'created_at', 'updated_at']
        read_only_fields = ['id', 'instructor', 'created_at', 'updated_at']

    def get_is_enrolled(self, obj):
        request = self.context.get('request')
        if request and request.user.is_authenticated and request.user.role == 'student':
            return Enrollment.objects.filter(student=request.user, course=obj).exists()
        return False

    def create(self, validated_data):
        request = self.context.get('request')
        validated_data['instructor'] = request.user
        return super().create(validated_data)


class CourseDetailSerializer(CourseSerializer):
    chapters = serializers.SerializerMethodField()

    class Meta(CourseSerializer.Meta):
        fields = CourseSerializer.Meta.fields + ['chapters']

    def get_chapters(self, obj):
        request = self.context.get('request')
        if not request or not request.user.is_authenticated:
            return []
        if request.user.role == 'instructor' and obj.instructor == request.user:
            chapters = obj.chapters.all()
        elif request.user.role == 'student':
            is_enrolled = Enrollment.objects.filter(student=request.user, course=obj).exists()
            chapters = obj.chapters.filter(is_public=True) if is_enrolled else []
        else:
            chapters = []
        return ChapterSerializer(chapters, many=True, context=self.context).data


class EnrollmentSerializer(serializers.ModelSerializer):
    student_name = serializers.CharField(source='student.username', read_only=True)
    student_email = serializers.CharField(source='student.email', read_only=True)
    course_title = serializers.CharField(source='course.title', read_only=True)
    course_description = serializers.CharField(source='course.description', read_only=True)

    class Meta:
        model = Enrollment
        fields = ['id', 'student', 'student_name', 'student_email',
                  'course', 'course_title', 'course_description', 'enrolled_at']
        read_only_fields = ['id', 'student', 'enrolled_at']

    def validate(self, attrs):
        request = self.context.get('request')
        course = attrs.get('course')
        if request and Enrollment.objects.filter(student=request.user, course=course).exists():
            raise serializers.ValidationError("You are already enrolled in this course.")
        return attrs

    def create(self, validated_data):
        request = self.context.get('request')
        validated_data['student'] = request.user
        return super().create(validated_data)
