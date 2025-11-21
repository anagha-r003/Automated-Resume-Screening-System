from django.db import models
from django.contrib.auth.models import User,AbstractUser
# Create your models here.


class User(AbstractUser):
    recruiter=models.BooleanField(default=False)
    phone=models.PositiveIntegerField(null=True)
    place=models.CharField(max_length=250,null=True)

class RecruiterModel(models.Model):
    user=models.OneToOneField(User,on_delete=models.CASCADE)
    company_name=models.CharField(max_length=250)
    place=models.CharField(max_length=250)
    description=models.TextField()
    status=models.BooleanField(default=False)

class ResumeObjectives(models.Model):
    name=models.CharField(max_length=200)

class ResumeModel(models.Model):
    user=models.ForeignKey(User,on_delete=models.CASCADE)
    file=models.FileField(upload_to='files',null=True)
    date=models.DateTimeField(auto_now_add=True)



class MessageModel(models.Model):
    sender=models.ForeignKey(User,on_delete=models.CASCADE,related_name='sender')
    receiver=models.ForeignKey(User,on_delete=models.CASCADE,related_name='receiver')
    message=models.TextField()

class UserSelectionModel(models.Model):
    recruiter=models.ForeignKey(User,on_delete=models.CASCADE,related_name='recruitr')
    candidate=models.ForeignKey(User,on_delete=models.CASCADE,related_name='candidate')
    cover_letter=models.TextField()
    status=models.BooleanField(default=False)
    date=models.DateTimeField(auto_now_add=True)


class SkillsModel(models.Model):
    title=models.CharField(max_length=200)

class ExperienceModel(models.Model):
    experience=models.CharField(max_length=100)

class QualificationModel(models.Model):
    qualification=models.CharField(max_length=100)

class JObRoleModel(models.Model):
    user=models.ForeignKey(User,on_delete=models.CASCADE,null=True)
    job_role=models.CharField(max_length=200)
    skills=models.ManyToManyField(SkillsModel)
    internship=models.CharField(max_length=200,null=True,blank=True)
    experience=models.ForeignKey(ExperienceModel,on_delete=models.CASCADE,null=True,blank=True)
    qualification=models.ForeignKey(QualificationModel,on_delete=models.CASCADE,null=True,blank=True)
    employee_count=models.PositiveIntegerField(default=0)

class FeedBackModel(models.Model):
    feedback=models.TextField()
    user=models.ForeignKey(User,on_delete=models.CASCADE)
    rating=models.PositiveIntegerField()



class ResumeResultModel(models.Model):
    user=models.ForeignKey(User,on_delete=models.CASCADE)
    score=models.PositiveIntegerField()
    predicted_role=models.ForeignKey(JObRoleModel,on_delete=models.CASCADE)
    current_skill=models.ManyToManyField(SkillsModel,related_name='current_skill')
    missing_skill=models.ManyToManyField(SkillsModel,related_name='missing_skill')
    current_field=models.ManyToManyField(ResumeObjectives,related_name='current_field')
    missing_field=models.ManyToManyField(ResumeObjectives,related_name='missing_field')
    no_pg=models.PositiveIntegerField(default=0)

