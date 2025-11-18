from django.contrib import admin
from .models import Course, Chapter, Enrollment


class ChapterInline(admin.TabularInline):
    model = Chapter
    extra = 1
    fields = ['title', 'is_public', 'order']
    ordering = ['order']


@admin.register(Course)
class CourseAdmin(admin.ModelAdmin):
    list_display = ['title', 'instructor', 'chapters_count', 'created_at']
    list_filter = ['created_at', 'instructor']
    search_fields = ['title', 'description', 'instructor__username']
    inlines = [ChapterInline]
    readonly_fields = ['created_at', 'updated_at']


@admin.register(Chapter)
class ChapterAdmin(admin.ModelAdmin):
    list_display = ['title', 'course', 'is_public', 'order', 'created_at']
    list_filter = ['is_public', 'created_at', 'course']
    search_fields = ['title', 'course__title']
    list_editable = ['is_public', 'order']
    readonly_fields = ['created_at', 'updated_at']


@admin.register(Enrollment)
class EnrollmentAdmin(admin.ModelAdmin):
    list_display = ['student', 'course', 'enrolled_at']
    list_filter = ['enrolled_at', 'course']
    search_fields = ['student__username', 'course__title']
    readonly_fields = ['enrolled_at']
