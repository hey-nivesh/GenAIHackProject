import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import { 
  User, 
  FileText, 
  Upload, 
  Edit, 
  Plus, 
  X,
  CheckCircle,
  Clock,
  MapPin,
  DollarSign,
  Briefcase,
  Star
} from 'lucide-react';

export function ProfileEssentials() {
  const [isAvailable, setIsAvailable] = useState(true);
  const [skills, setSkills] = useState([
    'JavaScript', 'React', 'Node.js', 'TypeScript', 'Python'
  ]);
  const [newSkill, setNewSkill] = useState('');
  const [resumeFile, setResumeFile] = useState<File | null>(null);

  const handleAddSkill = () => {
    if (newSkill.trim() && !skills.includes(newSkill.trim())) {
      setSkills([...skills, newSkill.trim()]);
      setNewSkill('');
    }
  };

  const handleRemoveSkill = (skillToRemove: string) => {
    setSkills(skills.filter(skill => skill !== skillToRemove));
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setResumeFile(file);
    }
  };

  return (
    <div className="space-y-6">
      {/* Profile Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <User className="w-5 h-5 mr-2" />
            Profile Overview
          </CardTitle>
          <CardDescription>
            Manage your professional information
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" defaultValue="John Doe" className="mt-1" />
            </div>
            <div>
              <Label htmlFor="title">Job Title</Label>
              <Input id="title" defaultValue="Senior Software Engineer" className="mt-1" />
            </div>
            <div>
              <Label htmlFor="location">Location</Label>
              <Input id="location" defaultValue="San Francisco, CA" className="mt-1" />
            </div>
            <div>
              <Label htmlFor="experience">Years of Experience</Label>
              <Input id="experience" defaultValue="5 years" className="mt-1" />
            </div>
          </div>
          
          <div>
            <Label htmlFor="bio">Professional Summary</Label>
            <Textarea 
              id="bio" 
              defaultValue="Experienced software engineer with expertise in full-stack development, specializing in React, Node.js, and cloud technologies."
              className="mt-1"
              rows={3}
            />
          </div>
        </CardContent>
      </Card>

      {/* Skills & Experience */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Star className="w-5 h-5 mr-2" />
            Skills & Experience
          </CardTitle>
          <CardDescription>
            Add your key skills and expertise
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {skills.map((skill, index) => (
              <Badge key={index} variant="secondary" className="flex items-center">
                {skill}
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-auto p-0 ml-1 hover:bg-transparent"
                  onClick={() => handleRemoveSkill(skill)}
                >
                  <X className="w-3 h-3" />
                </Button>
              </Badge>
            ))}
          </div>
          
          <div className="flex space-x-2">
            <Input
              placeholder="Add a skill..."
              value={newSkill}
              onChange={(e) => setNewSkill(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleAddSkill()}
              className="flex-1"
            />
            <Button onClick={handleAddSkill} size="sm">
              <Plus className="w-4 h-4" />
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Resume Upload */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <FileText className="w-5 h-5 mr-2" />
            Resume Upload
          </CardTitle>
          <CardDescription>
            Keep your CV up to date
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {resumeFile ? (
            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div className="flex items-center space-x-3">
                <FileText className="w-8 h-8 text-blue-600" />
                <div>
                  <div className="font-medium">{resumeFile.name}</div>
                  <div className="text-sm text-gray-500">
                    {(resumeFile.size / 1024 / 1024).toFixed(2)} MB
                  </div>
                </div>
              </div>
              <Button variant="outline" size="sm">
                <Edit className="w-4 h-4 mr-1" />
                Replace
              </Button>
            </div>
          ) : (
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
              <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <div className="text-lg font-medium text-gray-900 mb-2">
                Upload your resume
              </div>
              <div className="text-sm text-gray-500 mb-4">
                PDF, DOC, or DOCX (max 5MB)
              </div>
              <Label htmlFor="resume-upload" className="cursor-pointer">
                <Button asChild>
                  <span>Choose File</span>
                </Button>
              </Label>
              <Input
                id="resume-upload"
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={handleFileUpload}
                className="hidden"
              />
            </div>
          )}
        </CardContent>
      </Card>

      {/* Availability Status */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Clock className="w-5 h-5 mr-2" />
            Availability Status
          </CardTitle>
          <CardDescription>
            Let employers know your availability
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium">Available for Work</div>
              <div className="text-sm text-gray-500">
                {isAvailable ? 'Employers can see you\'re actively looking' : 'You\'re not currently looking for opportunities'}
              </div>
            </div>
            <Switch
              checked={isAvailable}
              onCheckedChange={setIsAvailable}
            />
          </div>
          
          {isAvailable && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <Label htmlFor="salary-min">Minimum Salary</Label>
                <Input id="salary-min" placeholder="$80,000" className="mt-1" />
              </div>
              <div>
                <Label htmlFor="job-type">Preferred Job Type</Label>
                <Input id="job-type" placeholder="Full-time" className="mt-1" />
              </div>
              <div>
                <Label htmlFor="work-mode">Work Mode</Label>
                <Input id="work-mode" placeholder="Remote/Hybrid" className="mt-1" />
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Contact Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <User className="w-5 h-5 mr-2" />
            Contact Information
          </CardTitle>
          <CardDescription>
            Keep your contact details updated
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="email">Email</Label>
              <Input id="email" defaultValue="john.doe@example.com" className="mt-1" />
            </div>
            <div>
              <Label htmlFor="phone">Phone</Label>
              <Input id="phone" defaultValue="+1 (555) 123-4567" className="mt-1" />
            </div>
            <div>
              <Label htmlFor="linkedin">LinkedIn</Label>
              <Input id="linkedin" defaultValue="linkedin.com/in/johndoe" className="mt-1" />
            </div>
            <div>
              <Label htmlFor="github">GitHub</Label>
              <Input id="github" defaultValue="github.com/johndoe" className="mt-1" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Save Changes */}
      <div className="flex justify-end space-x-4">
        <Button variant="outline">Cancel</Button>
        <Button className="bg-blue-600 hover:bg-blue-700">
          Save Changes
        </Button>
      </div>
    </div>
  );
} 