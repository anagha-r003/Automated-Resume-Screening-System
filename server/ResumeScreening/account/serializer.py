from rest_framework import serializers
from .models import *


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model=User
        fields=['id','username','password','email','recruiter','phone','place','is_superuser']

    def create(self, validated_data):
        return User.objects.create_user(**validated_data)

class UserViewSerializer(serializers.ModelSerializer):
    class Meta:
        model=User
        fields=['id','username','email','phone','place']


class RecruiterSerializer(serializers.ModelSerializer):
    user=UserSerializer(read_only=True)
    class Meta:
        model=RecruiterModel
        fields='__all__'

class ResumeSerializer(serializers.ModelSerializer):
    class Meta:
        model=ResumeModel
        fields='__all__'



class ResumeFieldsSerializer(serializers.ModelSerializer):
    class Meta:
        model=ResumeObjectives
        fields='__all__'

class MessageSerializer(serializers.ModelSerializer):
    sender=serializers.CharField(read_only=True)
    receiver=serializers.CharField(read_only=True)

    class Meta:
        model=MessageModel
        fields='__all__'

class UserSelectionSerializer(serializers.ModelSerializer):
    recruiter=serializers.CharField(read_only=True)
    candidate=serializers.CharField(read_only=True)

    class Meta:
        model=UserSelectionModel
        fields='__all__'

class UserSelectionViewSerializer(serializers.ModelSerializer):
    cover_letter = serializers.SerializerMethodField()
    recruiter=UserViewSerializer()
    class Meta:
        model=UserSelectionModel
        fields='__all__'


    def get_cover_letter(self, obj):
        return obj.cover_letter.replace("\n", "<br>")

class SkillSerializer(serializers.ModelSerializer):
    class Meta:
        model=SkillsModel
        fields='__all__'


class ExperienceSerializer(serializers.ModelSerializer):
    class Meta:
        model=ExperienceModel
        fields='__all__'


class QualificationSerializer(serializers.ModelSerializer):
    class Meta:
        model=QualificationModel
        fields='__all__'

class JobroleSerializer(serializers.ModelSerializer):
    user=serializers.CharField(read_only=True)
    skills = serializers.PrimaryKeyRelatedField(
        many=True,queryset=SkillsModel.objects.all()
        
    )
    class Meta:
        model=JObRoleModel
        fields='__all__'

    def create(self, validated_data):
        skill = validated_data.pop('skills')   
        resume = JObRoleModel.objects.create(**validated_data)  
        resume.skills.set(skill)
        return resume
    
class JobroleViewSerializer(serializers.ModelSerializer):
    skills=SkillSerializer(many=True)
    class Meta:
        model=JObRoleModel
        fields='__all__'
    
class FeedbackSerializer(serializers.ModelSerializer):
    user=UserSerializer(read_only=True)
    class Meta:
        model=FeedBackModel
        fields='__all__'


class ResumeResultSerializer(serializers.ModelSerializer):
    user=UserViewSerializer()
    missing_skill = SkillSerializer(many=True)
    current_skill = SkillSerializer(many=True)
    predicted_role=JobroleSerializer()
    missing_field = ResumeFieldsSerializer(many=True)
    current_field = ResumeFieldsSerializer(many=True)
    resume_file = serializers.SerializerMethodField()
    class Meta:
        model=ResumeResultModel
        fields='__all__'

    def get_resume_file(self, obj):
        resume = ResumeModel.objects.filter(user=obj.user).order_by('-date').first()
        return resume.file.url if resume and resume.file else None

