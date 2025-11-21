"""
URL configuration for ResumeScreening project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/5.1/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""
from django.contrib import admin
from django.urls import path
from rest_framework.routers import DefaultRouter
from account.views import *
from rest_framework.authtoken.views import obtain_auth_token
from django.conf import settings
from django.conf.urls.static import static

router=DefaultRouter()

router.register('user',UserView,basename='user')

router.register('upload/resume',ResumeUploadView,basename='resumeupload')
router.register('skills',SkillsView,basename='skills')
router.register('experience',ExperienceView,basename='experience')
router.register('qualification',QualificationView,basename='qualification')
router.register('jobrole',JobRoleView,basename='jobrole')
router.register('feedback',FeedbackView,basename='feedback')
router.register('fields',ResumeFields,basename='resumefields')






urlpatterns = [
    path('admin/', admin.site.urls),
    path('token',obtain_auth_token,name='token'),
    path('user/result',UserResultView.as_view(),name='userresult'),
    path('user/result/admin',AdminResultView.as_view(),name='adminreslut'),
    path('recriter/actions/<int:id>/',RecruiterActions.as_view(),name='recriteractions'),
    path('message/<int:id>/',MessageView.as_view(),name='message'),
    path('user/<int:id>/select',UserSelectionView.as_view(),name='selectuser'),
    path('user/offer/<int:id>/',UserAcceptOfferView.as_view(),name='offeraccept'),
    path('logged/user',LoggedUserView.as_view(),name='loggeduser'),
    path('logged/recruiter',LoggedRecruiterView.as_view(),name='loggedrecruiter'),
    path('recruiter/',RecruiterView.as_view(),name='recruiter'),
    path('candidate/shortlisted/<int:id>',ShortlistedCandidate.as_view(),name='shortlisted'),
    path('user/notification',NotificationView.as_view(),name='notification'),
    path('textextract',TextExtract.as_view(),name='textextract'),
    path('recruiter/view',RecruiterActions.as_view(),name='recruiterview')




]+router.urls

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
