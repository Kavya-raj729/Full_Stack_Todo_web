from django.shortcuts import render, redirect
from django.contrib.auth.models import User


# =========================
# REGISTER VIEW
# =========================

def register_view(request):

    if request.method == 'POST':

        username = request.POST.get('username')

        password = request.POST.get('password')

        confirm_password = request.POST.get('confirm_password')

        if password != confirm_password:

            return render(request, 'users/register.html', {

                'error': 'Passwords do not match'

            })

        if User.objects.filter(username=username).exists():

            return render(request, 'users/register.html', {

                'error': 'Username already exists'

            })

        User.objects.create_user(

            username=username,
            password=password

        )

        return redirect('/')

    return render(request, 'users/register.html')


# =========================
# LOGIN PAGE VIEW
# =========================

def login_view(request):

    return render(request, 'users/login.html')


# =========================
# LOGOUT VIEW
# =========================

def logout_view(request):

    return redirect('/')