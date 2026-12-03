from django.contrib import admin
from .models import Category, ProviderProfile


@admin.action(description="Approve selected providers")
def approve(modeladmin, request, queryset):
    queryset.update(status='approved')


@admin.action(description="Reject selected providers")
def reject(modeladmin, request, queryset):
    queryset.update(status='rejected')


@admin.register(ProviderProfile)
class ProviderProfileAdmin(admin.ModelAdmin):
    list_display = ('business_name', 'category', 'location', 'status')
    list_filter = ('status', 'category')
    actions = [approve, reject]


admin.site.register(Category)
