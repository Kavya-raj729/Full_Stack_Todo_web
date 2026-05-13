from django.shortcuts import render, redirect, get_object_or_404
from django.urls import reverse_lazy
from django.views.generic import ListView, CreateView, UpdateView, DeleteView
from .models import Task
from django.contrib.auth.mixins import LoginRequiredMixin
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from rest_framework.decorators import permission_classes

@api_view(['GET'])

@permission_classes([IsAuthenticated])

def task_list_api(request):

    tasks = Task.objects.all()

    data = []

    for task in tasks:

        data.append({

            'id': task.id,

            'title': task.title,

            'completed': task.completed

        })

    return Response(data)

@api_view(['POST'])

@permission_classes([IsAuthenticated])

def create_task_api(request):

    title = request.data.get('title')

    Task.objects.create(

        title=title

    )

    return Response({

        'message':'Task Created'

    })

@api_view(['DELETE'])

@permission_classes([IsAuthenticated])

def delete_task_api(request, pk):

    task = Task.objects.get(id=pk)

    task.delete()

    return Response({

        'message':'Task Deleted'

    })

@api_view(['PUT'])

@permission_classes([IsAuthenticated])

def toggle_task_api(request, pk):

    task = Task.objects.get(id=pk)

    task.completed = not task.completed

    task.save()

    return Response({

        'message':'Task Updated'

    })

class TaskListView(LoginRequiredMixin,ListView):
    model = Task
    context_object_name = 'tasks'
    login_url = '/'   
    template_name = 'tasks/task_list.html'
    ordering = ['completed', '-created_at']

class TaskCreateView(CreateView):
    model = Task
    fields = ['title', 'description']
    success_url = reverse_lazy('task-list')
    template_name = 'tasks/task_form.html'

class TaskUpdateView(UpdateView):
    model = Task
    fields = ['title', 'description']
    success_url = reverse_lazy('task-list')
    template_name = 'tasks/task_form.html'
    
    def get_context_data(self, **kwargs):
        context = super().get_context_data(**kwargs)
        context['is_update'] = True
        return context

class TaskDeleteView(DeleteView):
    model = Task
    context_object_name = 'task'
    success_url = reverse_lazy('task-list')
    template_name = 'tasks/task_confirm_delete.html'

def toggle_task_complete(request, pk):
    task = get_object_or_404(Task, pk=pk)
    task.completed = not task.completed
    task.save()
    return redirect('task-list')
