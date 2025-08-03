import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Plus, 
  Upload, 
  Edit, 
  Settings, 
  Bell, 
  Calendar,
  MessageSquare,
  FileText,
  Star,
  TrendingUp,
  Zap
} from 'lucide-react';

export function QuickActions() {
  const quickActions = [
    {
      title: 'Upload Resume',
      description: 'Update your CV',
      icon: Upload,
      action: () => console.log('Upload resume'),
      color: 'bg-blue-500'
    },
    {
      title: 'Edit Profile',
      description: 'Update your skills',
      icon: Edit,
      action: () => console.log('Edit profile'),
      color: 'bg-green-500'
    },
    {
      title: 'AI Settings',
      description: 'Configure automation',
      icon: Settings,
      action: () => console.log('AI settings'),
      color: 'bg-purple-500'
    },
    {
      title: 'Notifications',
      description: 'Manage alerts',
      icon: Bell,
      action: () => console.log('Notifications'),
      color: 'bg-orange-500'
    }
  ];

  const stats = [
    {
      label: 'Applications',
      value: '12',
      change: '+3',
      positive: true
    },
    {
      label: 'Interviews',
      value: '3',
      change: '+1',
      positive: true
    },
    {
      label: 'Saved Jobs',
      value: '8',
      change: '+2',
      positive: true
    },
    {
      label: 'Match Rate',
      value: '85%',
      change: '+5%',
      positive: true
    }
  ];

  return (
    <div className="space-y-6">
      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Zap className="w-5 h-5 mr-2" />
            Quick Actions
          </CardTitle>
          <CardDescription>
            Common tasks and shortcuts
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {quickActions.map((action, index) => (
            <Button
              key={index}
              variant="outline"
              className="w-full justify-start h-auto p-3"
              onClick={action.action}
            >
              <div className={`w-8 h-8 rounded-lg ${action.color} flex items-center justify-center mr-3`}>
                <action.icon className="w-4 h-4 text-white" />
              </div>
              <div className="text-left">
                <div className="font-medium">{action.title}</div>
                <div className="text-xs text-gray-500">{action.description}</div>
              </div>
            </Button>
          ))}
        </CardContent>
      </Card>

      {/* Stats Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <TrendingUp className="w-5 h-5 mr-2" />
            Your Stats
          </CardTitle>
          <CardDescription>
            This month's activity
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat, index) => (
              <div key={index} className="text-center p-3 bg-gray-50 rounded-lg">
                <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
                <div className={`text-xs ${stat.positive ? 'text-green-600' : 'text-red-600'}`}>
                  {stat.change}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Calendar className="w-5 h-5 mr-2" />
            Recent Activity
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <div className="flex-1">
                <div className="text-sm font-medium">Applied to Senior Developer</div>
                <div className="text-xs text-gray-500">2 hours ago</div>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <div className="flex-1">
                <div className="text-sm font-medium">Interview scheduled</div>
                <div className="text-xs text-gray-500">1 day ago</div>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50">
              <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
              <div className="flex-1">
                <div className="text-sm font-medium">Resume updated</div>
                <div className="text-xs text-gray-500">3 days ago</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* AI Recommendations */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Star className="w-5 h-5 mr-2" />
            AI Recommendations
          </CardTitle>
          <CardDescription>
            Based on your profile
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="p-3 bg-blue-50 rounded-lg">
              <div className="text-sm font-medium text-blue-900">Update your skills</div>
              <div className="text-xs text-blue-700">Add React and TypeScript to improve match rate</div>
            </div>
            <div className="p-3 bg-green-50 rounded-lg">
              <div className="text-sm font-medium text-green-900">Apply to similar roles</div>
              <div className="text-xs text-green-700">5 new jobs match your experience</div>
            </div>
            <div className="p-3 bg-purple-50 rounded-lg">
              <div className="text-sm font-medium text-purple-900">Enable auto-apply</div>
              <div className="text-xs text-purple-700">Let AI apply to high-match jobs</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
} 