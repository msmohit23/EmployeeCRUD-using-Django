from django.urls import path 
from .views import EmployeeRegisterView , EmployeeListView , EmployeeDetailView

urlpatterns = [
   
    path("register/", EmployeeRegisterView.as_view(), name="register"),
    path("list/", EmployeeListView.as_view(), name="list"),
    path("delete/<int:pk>/", EmployeeDetailView.as_view(), name="delete"),
]