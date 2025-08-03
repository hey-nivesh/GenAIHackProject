import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { 
  Settings, 
  Zap, 
  DollarSign, 
  MapPin, 
  Briefcase, 
  Clock,
  Target,
  Shield,
  Eye,
  Brain,
  TrendingUp
} from 'lucide-react';

export function AIAutomationSettings() {
  const [autoApply, setAutoApply] = useState(false);
  const [salaryMin, setSalaryMin] = useState('80000');
  const [salaryMax, setSalaryMax] = useState('150000');
  const [jobTypes, setJobTypes] = useState(['full-time']);
  const [workModes, setWorkModes] = useState(['remote', 'hybrid']);
  const [locations, setLocations] = useState(['San Francisco', 'New York', 'Remote']);
  const [matchThreshold, setMatchThreshold] = useState('80');

  const jobTypeOptions = [
    { value: 'full-time', label: 'Full-time' },
    { value: 'part-time', label: 'Part-time' },
    { value: 'contract', label: 'Contract' },
    { value: 'freelance', label: 'Freelance' }
  ];

  const workModeOptions = [
    { value: 'remote', label: 'Remote' },
    { value: 'hybrid', label: 'Hybrid' },
    { value: 'onsite', label: 'On-site' }
  ];

  const handleJobTypeChange = (type: string, checked: boolean) => {
    if (checked) {
      setJobTypes([...jobTypes, type]);
    } else {
      setJobTypes(jobTypes.filter(t => t !== type));
    }
  };

  const handleWorkModeChange = (mode: string, checked: boolean) => {
    if (checked) {
      setWorkModes([...workModes, mode]);
    } else {
      setWorkModes(workModes.filter(m => m !== mode));
    }
  };

  const handleLocationAdd = (location: string) => {
    if (location && !locations.includes(location)) {
      setLocations([...locations, location]);
    }
  };

  return (
    <div className="space-y-6">
      {/* AI Auto-Apply Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Zap className="w-5 h-5 mr-2" />
            AI Auto-Apply Settings
          </CardTitle>
          <CardDescription>
            Let AI automatically apply to matching jobs
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium">Enable Auto-Apply</div>
              <div className="text-sm text-gray-500">
                AI will automatically apply to jobs that match your criteria
              </div>
            </div>
            <Switch
              checked={autoApply}
              onCheckedChange={setAutoApply}
            />
          </div>

          {autoApply && (
            <div className="space-y-4 p-4 bg-blue-50 rounded-lg">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="match-threshold">Minimum Match Score (%)</Label>
                  <Select value={matchThreshold} onValueChange={setMatchThreshold}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="70">70%</SelectItem>
                      <SelectItem value="80">80%</SelectItem>
                      <SelectItem value="90">90%</SelectItem>
                      <SelectItem value="95">95%</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Daily Application Limit</Label>
                  <Input defaultValue="5" className="mt-1" />
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <Checkbox id="custom-cover" />
                <Label htmlFor="custom-cover" className="text-sm">
                  Use custom cover letter template
                </Label>
              </div>
              
              <div className="flex items-center space-x-2">
                <Checkbox id="notify-applications" defaultChecked />
                <Label htmlFor="notify-applications" className="text-sm">
                  Notify me of all auto-applications
                </Label>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Salary Range */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <DollarSign className="w-5 h-5 mr-2" />
            Salary Range
          </CardTitle>
          <CardDescription>
            Set your acceptable salary range
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="salary-min">Minimum Salary</Label>
              <Input 
                id="salary-min" 
                value={salaryMin}
                onChange={(e) => setSalaryMin(e.target.value)}
                placeholder="$80,000"
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="salary-max">Maximum Salary</Label>
              <Input 
                id="salary-max" 
                value={salaryMax}
                onChange={(e) => setSalaryMax(e.target.value)}
                placeholder="$150,000"
                className="mt-1"
              />
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <Checkbox id="flexible-salary" />
            <Label htmlFor="flexible-salary" className="text-sm">
              I'm flexible with salary for the right opportunity
            </Label>
          </div>
        </CardContent>
      </Card>

      {/* Job Preferences */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Briefcase className="w-5 h-5 mr-2" />
            Job Preferences
          </CardTitle>
          <CardDescription>
            Define your preferred job types and work arrangements
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <Label className="text-sm font-medium">Job Types</Label>
            <div className="mt-2 space-y-2">
              {jobTypeOptions.map((option) => (
                <div key={option.value} className="flex items-center space-x-2">
                  <Checkbox 
                    id={`job-type-${option.value}`}
                    checked={jobTypes.includes(option.value)}
                    onCheckedChange={(checked) => handleJobTypeChange(option.value, checked as boolean)}
                  />
                  <Label htmlFor={`job-type-${option.value}`} className="text-sm">
                    {option.label}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          <div>
            <Label className="text-sm font-medium">Work Mode</Label>
            <div className="mt-2 space-y-2">
              {workModeOptions.map((option) => (
                <div key={option.value} className="flex items-center space-x-2">
                  <Checkbox 
                    id={`work-mode-${option.value}`}
                    checked={workModes.includes(option.value)}
                    onCheckedChange={(checked) => handleWorkModeChange(option.value, checked as boolean)}
                  />
                  <Label htmlFor={`work-mode-${option.value}`} className="text-sm">
                    {option.label}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          <div>
            <Label className="text-sm font-medium">Experience Level</Label>
            <Select defaultValue="mid">
              <SelectTrigger className="mt-1">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="entry">Entry Level</SelectItem>
                <SelectItem value="mid">Mid Level</SelectItem>
                <SelectItem value="senior">Senior Level</SelectItem>
                <SelectItem value="executive">Executive Level</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Location Preferences */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <MapPin className="w-5 h-5 mr-2" />
            Location Preferences
          </CardTitle>
          <CardDescription>
            Specify where you'd like to work
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="new-location">Add Location</Label>
            <div className="flex space-x-2 mt-1">
              <Input 
                id="new-location" 
                placeholder="Enter city, state, or country"
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    handleLocationAdd((e.target as HTMLInputElement).value);
                    (e.target as HTMLInputElement).value = '';
                  }
                }}
                className="flex-1"
              />
              <Button size="sm">Add</Button>
            </div>
          </div>

          <div>
            <Label className="text-sm font-medium">Preferred Locations</Label>
            <div className="mt-2 flex flex-wrap gap-2">
              {locations.map((location, index) => (
                <div key={index} className="flex items-center space-x-1 bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-sm">
                  <span>{location}</span>
                  <button
                    onClick={() => setLocations(locations.filter((_, i) => i !== index))}
                    className="text-blue-600 hover:text-blue-800"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox id="relocation" />
            <Label htmlFor="relocation" className="text-sm">
              Open to relocation
            </Label>
          </div>
        </CardContent>
      </Card>

      {/* AI Learning Preferences */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Brain className="w-5 h-5 mr-2" />
            AI Learning Preferences
          </CardTitle>
          <CardDescription>
            Help AI understand your preferences better
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center space-x-2">
            <Checkbox id="learn-preferences" defaultChecked />
            <Label htmlFor="learn-preferences" className="text-sm">
              Allow AI to learn from my job applications and interactions
            </Label>
          </div>
          
          <div className="flex items-center space-x-2">
            <Checkbox id="improve-recommendations" defaultChecked />
            <Label htmlFor="improve-recommendations" className="text-sm">
              Use my feedback to improve job recommendations
            </Label>
          </div>
          
          <div className="flex items-center space-x-2">
            <Checkbox id="share-anonymized" />
            <Label htmlFor="share-anonymized" className="text-sm">
              Share anonymized data to improve AI for all users
            </Label>
          </div>
        </CardContent>
      </Card>

      {/* Privacy & Control */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Shield className="w-5 h-5 mr-2" />
            Privacy & Control
          </CardTitle>
          <CardDescription>
            Manage your data and privacy settings
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium">Profile Visibility</div>
              <div className="text-sm text-gray-500">
                Control who can see your profile
              </div>
            </div>
            <Select defaultValue="public">
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="public">Public</SelectItem>
                <SelectItem value="private">Private</SelectItem>
                <SelectItem value="employers">Employers Only</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="flex items-center space-x-2">
            <Checkbox id="data-export" />
            <Label htmlFor="data-export" className="text-sm">
              Allow data export for transparency
            </Label>
          </div>
          
          <div className="flex items-center space-x-2">
            <Checkbox id="delete-data" />
            <Label htmlFor="delete-data" className="text-sm">
              Request data deletion when needed
            </Label>
          </div>
        </CardContent>
      </Card>

      {/* Save Settings */}
      <div className="flex justify-end space-x-4">
        <Button variant="outline">Reset to Defaults</Button>
        <Button className="bg-blue-600 hover:bg-blue-700">
          Save AI Settings
        </Button>
      </div>
    </div>
  );
} 