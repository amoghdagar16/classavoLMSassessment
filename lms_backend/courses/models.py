from django.db import models
from django.conf import settings


class Course(models.Model):
    title = models.CharField(max_length=200)
    description = models.TextField()
    instructor = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE,
                                    related_name='courses_taught', limit_choices_to={'role': 'instructor'})
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'courses'
        ordering = ['-created_at']
        indexes = [models.Index(fields=['instructor']), models.Index(fields=['-created_at'])]

    def __str__(self):
        return f"{self.title} by {self.instructor.username}"

    @property
    def chapters_count(self):
        return self.chapters.count()

    @property
    def public_chapters_count(self):
        return self.chapters.filter(is_public=True).count()


class Chapter(models.Model):
    course = models.ForeignKey(Course, on_delete=models.CASCADE, related_name='chapters')
    title = models.CharField(max_length=200)
    content = models.JSONField(default=dict)
    is_public = models.BooleanField(default=False)
    order = models.PositiveIntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'chapters'
        ordering = ['course', 'order', 'created_at']
        indexes = [models.Index(fields=['course', 'order']), models.Index(fields=['course', 'is_public'])]

    def __str__(self):
        visibility = "Public" if self.is_public else "Private"
        return f"{self.title} ({visibility}) - {self.course.title}"


class Enrollment(models.Model):
    student = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE,
                                related_name='enrollments', limit_choices_to={'role': 'student'})
    course = models.ForeignKey(Course, on_delete=models.CASCADE, related_name='enrollments')
    enrolled_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'enrollments'
        unique_together = ['student', 'course']
        ordering = ['-enrolled_at']
        indexes = [models.Index(fields=['student']), models.Index(fields=['course']), models.Index(fields=['-enrolled_at'])]

    def __str__(self):
        return f"{self.student.username} enrolled in {self.course.title}"
