from django.shortcuts import render
from rest_framework.response import Response
from .serializer import *
from .models import *
from rest_framework.viewsets import ModelViewSet
from rest_framework import permissions
from rest_framework import authentication
import random
from django.db.models import Q
from rest_framework.views import APIView
from rest_framework import status
import fitz  
from django.db.models.functions import Lower
import math

def extract_text_and_pages(pdf_path):
    doc = fitz.open(pdf_path)
    num_pages = len(doc)  
    text = ""

    for page in doc:
        text += page.get_text("text") + "\n"

    return text.lower(), num_pages 

def aimodelMissingskill(model,text):
    notin=[]
    current=[]
    count=0

    for i in model:
        if i.title.lower() in text:
            current.append(i)
            count+=1
        else:
            notin.append(i.id)

    return notin,current,count

def aimodelMissingField(model,text):
    notin=[]
    count=0
    current=[]
    for i in model:
        if i.name.lower() in text:
            count+=1
            current.append(i)
        else:
            notin.append(i.id)

    return notin,count,current

class UserView(ModelViewSet):
    serializer_class=UserSerializer
    queryset=User.objects.all()


class RecruiterView(APIView):

    def post(self, request, *args, **kwargs):
        serializer=UserSerializer(data=request.data)

        if serializer.is_valid():
            
            company_name=request.data.get('company_name')
            place=request.data.get('place')
            description=request.data.get('description')
            try:
                data=serializer.save(recruiter=1)
                RecruiterModel.objects.create(user_id=data.id,company_name=company_name,place=place,description=description)
                return Response(data='added')
                
            except Exception as e:
                return Response(data='error',status=status.HTTP_500_INTERNAL_SERVER_ERROR)

                
        else:
            return Response(data=serializer.errors,status=status.HTTP_400_BAD_REQUEST)
        
      
class ResumeUploadView(ModelViewSet):
    authentication_classes=[authentication.TokenAuthentication]
    permission_classes=[permissions.IsAuthenticated]

    serializer_class=ResumeSerializer
    queryset=ResumeModel.objects.all()

    def create(self, request, *args, **kwargs):
        user=request.user

        job = request.data.get('job', '').lower() 
        text = request.data.get('text')
        total_pages = request.data.get('total_pages') 

        try:
            predicted_role = JObRoleModel.objects.get(job_role__iexact=job)  
            field=ResumeObjectives.objects.annotate(lower_name=Lower('name'))
            skill=predicted_role.skills.all()
            notin,current_skill,skillcount=aimodelMissingskill(skill,text)

            missing_field,current_fieldCount,current_field=aimodelMissingField(field,text)
            total_fields=field.count()
            total_skills=skill.count()

            if total_fields > 0 and total_skills > 0:
                perceg_fields = (current_fieldCount / total_fields) * 100
                perceg_skills = (skillcount / total_skills) * 100

            
                perceg = round((perceg_fields + perceg_skills) / 2, 2)
            else:
                perceg = 0 

            
            
            result=ResumeResultModel.objects.filter(user_id=user.id)
            if result:
                for i in result:
                    i.delete()
            resume=ResumeResultModel.objects.create(user_id=user.id,score=perceg,predicted_role=predicted_role,no_pg=total_pages)         
            resume.missing_skill.set(notin)
            resume.missing_field.set(missing_field)
            resume.current_skill.set(current_skill)
            resume.current_field.set(current_field)
            resume.save()
            return Response(data='added')
        except JObRoleModel.DoesNotExist:
            return Response(data='NO jobrole matched',status=status.HTTP_400_BAD_REQUEST)

        
    

        
class AdminResultView(APIView):
    authentication_classes=[authentication.TokenAuthentication]
    permission_classes=[permissions.IsAdminUser]

    def get(self, request, *args, **kwargs):
        resume=ResumeResultModel.objects.all()
        serializer=ResumeResultSerializer(resume,many=True)
        return Response(data=serializer.data)
    
class RecruiterActions(APIView):
    authentication_classes=[authentication.TokenAuthentication]
    permission_classes=[permissions.IsAdminUser]


    def get(self, request, *args, **kwargs):
        if request.user.is_superuser:
            data=RecruiterModel.objects.filter()
            serializer=RecruiterSerializer(data,many=True)
            return Response(data=serializer.data)
        else:
            return Response(data='no permission',status=status.HTTP_401_UNAUTHORIZED)


    def put(self, request, *args, **kwargs):
        id=kwargs.get('id')
        recruiter=RecruiterModel.objects.get(id=id)
        stats=request.data.get('status')
        recruiter.status=stats
        recruiter.save()
        return Response(data='updated',status=status.HTTP_200_OK)
    
    def delete(self, request, *args, **kwargs):
        id=kwargs.get('id')
        recruiter=RecruiterModel.objects.get(id=id)
        user=User.objects.get(id=recruiter.user_id)
        recruiter.delete()
        user.delete()
        return Response(data='deleted',status=status.HTTP_200_OK)
    
    
class MessageView(APIView):
    authentication_classes=[authentication.TokenAuthentication]
    permission_classes=[permissions.IsAuthenticated]

    def post(self, request, *args, **kwargs):
        id=kwargs.get('id')
        sender=request.user
        receiver=User.objects.get(id=id)
        message=request.data.get('message')
        MessageModel.objects.create(sender=sender,receiver=receiver,message=message)
        return Response(data='sent')
    
    def get(self, request, *args, **kwargs):
        id=kwargs.get('id')
        user=request.user
        message=MessageModel.objects.filter(Q(sender=user) | Q(receiver=user))
        final=message.filter(Q(sender_id=id) | Q(receiver_id=id))
        final.order_by('id')
        
        serializzer=MessageSerializer(final,many=True)
        return Response(data=serializzer.data)

class UserSelectionView(APIView):
    authentication_classes=[authentication.TokenAuthentication]
    permission_classes=[permissions.IsAuthenticated]

    def post(self, request, *args, **kwargs):
        id=kwargs.get('id')
        user=User.objects.get(id=id)
        candidate=user
        recruiter=request.user
        Cover_letter=request.data.get('cover_letter')
        UserSelectionModel.objects.create(candidate=candidate,recruiter=recruiter,cover_letter=Cover_letter)
        return Response(data='sent')
    
    
class SkillsView(ModelViewSet):
    authentication_classes=[authentication.TokenAuthentication]
    permission_classes=[permissions.IsAdminUser]
    queryset=SkillsModel.objects.all()
    serializer_class=SkillSerializer
    def get_permissions(self):
        if self.action == 'list':  
            return [permissions.IsAuthenticated()]  
        return [permissions.IsAdminUser()]

class ExperienceView(ModelViewSet):
    authentication_classes=[authentication.TokenAuthentication]
    permission_classes=[permissions.IsAdminUser]
    queryset=ExperienceModel.objects.all()
    serializer_class=ExperienceSerializer

    def get_permissions(self):
        if self.action == 'list':  
            return [permissions.IsAuthenticated()]  
        return [permissions.IsAdminUser()]


class QualificationView(ModelViewSet):
    authentication_classes=[authentication.TokenAuthentication]
    permission_classes=[permissions.IsAdminUser]
    queryset=QualificationModel.objects.all()
    serializer_class=QualificationSerializer

    def get_permissions(self):
        if self.action == 'list':  
            return [permissions.IsAuthenticated()]  
        return [permissions.IsAdminUser()]

class JobRoleView(ModelViewSet):
    authentication_classes=[authentication.TokenAuthentication]
    permission_classes=[permissions.IsAuthenticated]

    serializer_class=JobroleSerializer
    queryset=JObRoleModel.objects.all()

    def create(self,request,*args,**kwargs):
        user=request.user
        if user.recruiter:
            serializer=JobroleSerializer(data=request.data)
            if serializer.is_valid():
                serializer.save(user=user)
                return Response(data=serializer.data)
            else:
                return Response(data=serializer.errors,status=status.HTTP_500_INTERNAL_SERVER_ERROR)
        else:
                return Response(data='no permission',status=status.HTTP_401_UNAUTHORIZED) 
    
    def list(self,request,*args,**kwargs):
        if request.user.recruiter:
            data=self.get_queryset()
            serializer=JobroleViewSerializer(data,many=True)
            return Response(data=serializer.data)
        else:
            return Response(data='no permission',status=status.HTTP_401_UNAUTHORIZED)

class ResumeFields(ModelViewSet):
    authentication_classes=[authentication.TokenAuthentication]
    permission_classes=[permissions.IsAuthenticated]
    serializer_class=ResumeFieldsSerializer
    queryset=ResumeObjectives.objects.all()
    def get_permissions(self):
        if self.action == 'list':  
            return [permissions.IsAuthenticated()]  
        return [permissions.IsAdminUser()]

class UserResultView(APIView):
    authentication_classes=[authentication.TokenAuthentication]
    permission_classes=[permissions.IsAuthenticated]

    def get(self, request, *args, **kwargs):
        user=request.user
        resume=ResumeResultModel.objects.filter(user=user).last()
        serializer=ResumeResultSerializer(resume)
        return Response(data=serializer.data)
    
class UserAcceptOfferView(APIView):
    authentication_classes=[authentication.BasicAuthentication]
    permission_classes=[permissions.IsAuthenticated]


    def put(self, request, *args, **kwargs):
        id=kwargs.get('id')
        instance=UserSelectionModel.objects.get(id=id)
        if instance.candidate==request.user:

            status=request.data.get('status')
            instance.status=status
            instance.save()
            return Response(data='updated')
        else:
            return Response(data='you have no permission')
        

class FeedbackView(ModelViewSet):
    authentication_classes=[authentication.TokenAuthentication]
    permission_classes=[permissions.IsAuthenticated]

    serializer_class=FeedbackSerializer
    queryset=FeedBackModel.objects.all()

    def create(self, request, *args, **kwargs):
        user=request.user
        serializer=FeedbackSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save(user=user)
            return Response(data='added')
        else:
            return Response(data=serializer.errors)
        
class LoggedUserView(APIView):
    authentication_classes=[authentication.TokenAuthentication]
    permission_classes=[permissions.IsAuthenticated]

    def get(self, request, *args, **kwargs):
        user=request.user
        data=User.objects.get(id=user.id)
        serializer=UserSerializer(data)
        return Response(data=serializer.data)
    
class LoggedRecruiterView(APIView):
    authentication_classes=[authentication.TokenAuthentication]
    permission_classes=[permissions.IsAuthenticated]

    def get(self, request, *args, **kwargs):
        user=request.user
        data=RecruiterModel.objects.get(user_id=user.id)
        serializer=RecruiterSerializer(data)
        return Response(data=serializer.data)
    

class ShortlistedCandidate(APIView):
    authentication_classes=[authentication.TokenAuthentication]
    permission_classes=[permissions.IsAuthenticated]
    def get(self,request,*args,**kw):
        if request.user.recruiter:
            user=RecruiterModel.objects.get(user=request.user)
            if user.status:
                id=kw.get('id')
                job=JObRoleModel.objects.get(id=id)
                count=job.employee_count
               
                data = ResumeResultModel.objects.filter(predicted_role=job).order_by('-score')[:count]
                serializer=ResumeResultSerializer(data,many=True)
                return Response(data=serializer.data)
            else:
                return Response(data='no permission',status=status.HTTP_401_UNAUTHORIZED)

        else:
            return Response(data='no permission or authorized',status=status.HTTP_401_UNAUTHORIZED)
    
class NotificationView(APIView):
    authentication_classes=[authentication.TokenAuthentication]
    permission_classes=[permissions.IsAuthenticated]

    def get(self,request,*args,**kw):

        user=request.user
        data=UserSelectionModel.objects.filter(candidate=user)
        serializer=UserSelectionViewSerializer(data,many=True)
        return Response(data=serializer.data)

    
class TextExtract(APIView):
    authentication_classes=[authentication.TokenAuthentication]
    permission_classes=[permissions.IsAuthenticated]
    def post(self,request,*args,**kw):
        user=request.user
        serializer=ResumeSerializer(data=request.data,partial=True)
        if serializer.is_valid():
            resume=ResumeModel.objects.filter(user=user).last()
            if resume:
                resume.delete()
            userdetail=serializer.save(user=user)
            pdf_path = userdetail.file.path
            text, total_pages = extract_text_and_pages(pdf_path)
            return Response(data={"text":text,"total_pages":total_pages})
        else:
            return Response(data='error',status=status.HTTP_400_BAD_REQUEST)












           
