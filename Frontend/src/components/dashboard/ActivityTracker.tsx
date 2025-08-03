import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Activity, 
  Clock, 
  CheckCircle, 
  XCircle, 
  AlertCircle,
  Calendar,
  MapPin,
  Building,
  DollarSign,
  TrendingUp,
  Eye,
  MessageSquare
} from 'lucide-react';

interface Application {
  id: string;
  jobTitle: string;
  company: string;
  appliedDate: string;
  status: 'pending' | 'shortlisted' | 'rejected' | 'interview';
  location: string;
  salary: string;
  lastUpdate: string;
}

interface Interview {
  id: string;
  jobTitle: string;
  company: string;
  date: string;
  time: string;
  type: 'phone' | 'video' | 'onsite';
  status: 'scheduled' | 'completed' | 'cancelled';
  location: string;
}

const mockApplications: Application[] = [
  {
    id: '1',
    jobTitle: 'Senior Software Engineer',
    company: 'TechCorp Inc.',
    appliedDate: '2024-01-15',
    status: 'shortlisted',
    location: 'San Francisco, CA',
    salary: '$120,000 - $150,000',
    lastUpdate: '2 hours ago'
  },
  {
    id: '2',
    jobTitle: 'Frontend Developer',
    company: 'StartupXYZ',
    appliedDate: '2024-01-14',
    status: 'pending',
    location: 'Remote',
    salary: '$80,000 - $100,000',
    lastUpdate: '1 day ago'
  },
  {
    id: '3',
    jobTitle: 'Product Manager',
    company: 'Innovation Labs',
    appliedDate: '2024-01-13',
    status: 'interview',
    location: 'New York, NY',
    salary: '$110,000 - $130,000',
    lastUpdate: '3 hours ago'
  },
  {
    id: '4',
    jobTitle: 'Data Scientist',
    company: 'Analytics Pro',
    appliedDate: '2024-01-12',
    status: 'rejected',
    location: 'Austin, TX',
    salary: '$90,000 - $120,000',
    lastUpdate: '2 days ago'
  },
  {
    id: '5',
    jobTitle: 'DevOps Engineer',
    company: 'CloudTech',
    appliedDate: '2024-01-11',
    status: 'pending',
    location: 'Seattle, WA',
    salary: '$100,000 - $130,000',
    lastUpdate: '3 days ago'
  }
];

const mockInterviews: Interview[] = [
  {
    id: '1',
    jobTitle: 'Product Manager',
    company: 'Innovation Labs',
    date: '2024-01-20',
    time: '10:00 AM',
    type: 'video',
    status: 'scheduled',
    location: 'Zoom Meeting'
  },
  {
    id: '2',
    jobTitle: 'Senior Software Engineer',
    company: 'TechCorp Inc.',
    date: '2024-01-18',
    time: '2:00 PM',
    type: 'onsite',
    status: 'scheduled',
    location: 'San Francisco Office'
  }
];

export function ActivityTracker() {
  const [applications] = useState<Application[]>(mockApplications);
  const [interviews] = useState<Interview[]>(mockInterviews);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'shortlisted':
        return 'bg-green-100 text-green-800';
      case 'interview':
        return 'bg-blue-100 text-blue-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'shortlisted':
        return <CheckCircle className="w-4 h-4" />;
      case 'interview':
        return <Calendar className="w-4 h-4" />;
      case 'pending':
        return <Clock className="w-4 h-4" />;
      case 'rejected':
        return <XCircle className="w-4 h-4" />;
      default:
        return <AlertCircle className="w-4 h-4" />;
    }
  };

  const getInterviewTypeIcon = (type: string) => {
    switch (type) {
      case 'video':
        return <MessageSquare className="w-4 h-4" />;
      case 'phone':
        return <MessageSquare className="w-4 h-4" />;
      case 'onsite':
        return <MapPin className="w-4 h-4" />;
      default:
        return <Calendar className="w-4 h-4" />;
    }
  };

  const statusCounts = applications.reduce((acc, app) => {
    acc[app.status] = (acc[app.status] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const totalApplications = applications.length;
  const successRate = totalApplications > 0 
    ? Math.round(((statusCounts.shortlisted || 0) + (statusCounts.interview || 0)) / totalApplications * 100)
    : 0;

  return (
    <div className="space-y-6">
      {/* Activity Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Activity className="w-8 h-8 text-blue-600" />
              <div>
                <div className="text-2xl font-bold">{totalApplications}</div>
                <div className="text-sm text-gray-600">Total Applications</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-8 h-8 text-green-600" />
              <div>
                <div className="text-2xl font-bold">{statusCounts.shortlisted || 0}</div>
                <div className="text-sm text-gray-600">Shortlisted</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Calendar className="w-8 h-8 text-blue-600" />
              <div>
                <div className="text-2xl font-bold">{interviews.length}</div>
                <div className="text-sm text-gray-600">Interviews</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <TrendingUp className="w-8 h-8 text-green-600" />
              <div>
                <div className="text-2xl font-bold">{successRate}%</div>
                <div className="text-sm text-gray-600">Success Rate</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Application Status Progress */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <TrendingUp className="w-5 h-5 mr-2" />
            Application Status Overview
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Success Rate</span>
              <span className="text-sm text-gray-600">{successRate}%</span>
            </div>
            <Progress value={successRate} className="w-full" />
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-yellow-600">{statusCounts.pending || 0}</div>
                <div className="text-sm text-gray-600">Pending</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">{statusCounts.shortlisted || 0}</div>
                <div className="text-sm text-gray-600">Shortlisted</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">{statusCounts.interview || 0}</div>
                <div className="text-sm text-gray-600">Interviews</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-red-600">{statusCounts.rejected || 0}</div>
                <div className="text-sm text-gray-600">Rejected</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recent Applications */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Activity className="w-5 h-5 mr-2" />
            Recent Applications (5 latest)
          </CardTitle>
          <CardDescription>
            Track your application progress
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {applications.slice(0, 5).map((application) => (
              <div key={application.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <h4 className="font-medium">{application.jobTitle}</h4>
                    <Badge className={getStatusColor(application.status)}>
                      {getStatusIcon(application.status)}
                      <span className="ml-1 capitalize">{application.status}</span>
                    </Badge>
                  </div>
                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    <span className="flex items-center">
                      <Building className="w-4 h-4 mr-1" />
                      {application.company}
                    </span>
                    <span className="flex items-center">
                      <MapPin className="w-4 h-4 mr-1" />
                      {application.location}
                    </span>
                    <span className="flex items-center">
                      <DollarSign className="w-4 h-4 mr-1" />
                      {application.salary}
                    </span>
                    <span className="flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      {application.lastUpdate}
                    </span>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <Button variant="outline" size="sm">
                    <Eye className="w-4 h-4 mr-1" />
                    View
                  </Button>
                  {application.status === 'interview' && (
                    <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                      <Calendar className="w-4 h-4 mr-1" />
                      Schedule
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Interview Invitations */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Calendar className="w-5 h-5 mr-2" />
            Interview Invitations
          </CardTitle>
          <CardDescription>
            Upcoming and scheduled interviews
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {interviews.length > 0 ? (
              interviews.map((interview) => (
                <div key={interview.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h4 className="font-medium">{interview.jobTitle}</h4>
                      <Badge variant="outline" className="text-blue-600 border-blue-600">
                        {getInterviewTypeIcon(interview.type)}
                        <span className="ml-1 capitalize">{interview.type}</span>
                      </Badge>
                    </div>
                    <div className="flex items-center space-x-4 text-sm text-gray-600">
                      <span className="flex items-center">
                        <Building className="w-4 h-4 mr-1" />
                        {interview.company}
                      </span>
                      <span className="flex items-center">
                        <Calendar className="w-4 h-4 mr-1" />
                        {interview.date} at {interview.time}
                      </span>
                      <span className="flex items-center">
                        <MapPin className="w-4 h-4 mr-1" />
                        {interview.location}
                      </span>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm">
                      <Eye className="w-4 h-4 mr-1" />
                      Details
                    </Button>
                    <Button size="sm" className="bg-green-600 hover:bg-green-700">
                      <MessageSquare className="w-4 h-4 mr-1" />
                      Join
                    </Button>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-gray-500">
                <Calendar className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                <p>No upcoming interviews</p>
                <p className="text-sm">Interviews will appear here when scheduled</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Application Timeline */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Clock className="w-5 h-5 mr-2" />
            Application Timeline
          </CardTitle>
          <CardDescription>
            Your job search journey
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center space-x-4">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <div className="flex-1">
                <div className="font-medium">Applied to Senior Software Engineer at TechCorp</div>
                <div className="text-sm text-gray-500">2 hours ago</div>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
              <div className="flex-1">
                <div className="font-medium">Interview scheduled for Product Manager at Innovation Labs</div>
                <div className="text-sm text-gray-500">1 day ago</div>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
              <div className="flex-1">
                <div className="font-medium">Application submitted for Frontend Developer at StartupXYZ</div>
                <div className="text-sm text-gray-500">2 days ago</div>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <div className="flex-1">
                <div className="font-medium">Application rejected for Data Scientist at Analytics Pro</div>
                <div className="text-sm text-gray-500">3 days ago</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
} 