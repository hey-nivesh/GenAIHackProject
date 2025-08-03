import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { 
  Bell, 
  Star, 
  CheckCircle, 
  XCircle, 
  AlertCircle,
  Calendar,
  MessageSquare,
  Building,
  MapPin,
  DollarSign,
  Settings,
  Eye,
  Bookmark,
  Share2
} from 'lucide-react';

interface Notification {
  id: string;
  type: 'job-match' | 'application-update' | 'interview' | 'message' | 'system';
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
  priority: 'high' | 'medium' | 'low';
  action?: {
    label: string;
    onClick: () => void;
  };
}

const mockNotifications: Notification[] = [
  {
    id: '1',
    type: 'job-match',
    title: 'New Job Match: Senior Software Engineer',
    message: 'TechCorp Inc. has a position that matches your profile 95%',
    timestamp: '2 hours ago',
    isRead: false,
    priority: 'high',
    action: {
      label: 'View Job',
      onClick: () => console.log('View job')
    }
  },
  {
    id: '2',
    type: 'application-update',
    title: 'Application Status Updated',
    message: 'Your application for Product Manager at Innovation Labs has been shortlisted',
    timestamp: '4 hours ago',
    isRead: false,
    priority: 'high',
    action: {
      label: 'View Details',
      onClick: () => console.log('View details')
    }
  },
  {
    id: '3',
    type: 'interview',
    title: 'Interview Invitation',
    message: 'You have been invited for a video interview with TechCorp Inc.',
    timestamp: '1 day ago',
    isRead: true,
    priority: 'high',
    action: {
      label: 'Schedule',
      onClick: () => console.log('Schedule interview')
    }
  },
  {
    id: '4',
    type: 'message',
    title: 'Message from Employer',
    message: 'Sarah from StartupXYZ sent you a message about your application',
    timestamp: '2 days ago',
    isRead: true,
    priority: 'medium',
    action: {
      label: 'Reply',
      onClick: () => console.log('Reply to message')
    }
  },
  {
    id: '5',
    type: 'job-match',
    title: 'New Job Match: Frontend Developer',
    message: 'StartupXYZ has a remote position that matches your skills',
    timestamp: '3 days ago',
    isRead: true,
    priority: 'medium',
    action: {
      label: 'View Job',
      onClick: () => console.log('View job')
    }
  },
  {
    id: '6',
    type: 'system',
    title: 'Profile Completion Reminder',
    message: 'Complete your profile to get better job matches',
    timestamp: '1 week ago',
    isRead: true,
    priority: 'low'
  }
];

export function NotificationsPanel() {
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);
  const [settings, setSettings] = useState({
    emailNotifications: true,
    pushNotifications: true,
    jobMatches: true,
    applicationUpdates: true,
    interviewInvitations: true,
    employerMessages: true,
    systemNotifications: false
  });

  const markAsRead = (id: string) => {
    setNotifications(notifications.map(notification =>
      notification.id === id ? { ...notification, isRead: true } : notification
    ));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(notification => ({ ...notification, isRead: true })));
  };

  const deleteNotification = (id: string) => {
    setNotifications(notifications.filter(notification => notification.id !== id));
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'job-match':
        return <Star className="w-5 h-5 text-blue-600" />;
      case 'application-update':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'interview':
        return <Calendar className="w-5 h-5 text-purple-600" />;
      case 'message':
        return <MessageSquare className="w-5 h-5 text-orange-600" />;
      case 'system':
        return <AlertCircle className="w-5 h-5 text-gray-600" />;
      default:
        return <Bell className="w-5 h-5 text-gray-600" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'border-l-red-500';
      case 'medium':
        return 'border-l-yellow-500';
      case 'low':
        return 'border-l-green-500';
      default:
        return 'border-l-gray-500';
    }
  };

  const unreadCount = notifications.filter(n => !n.isRead).length;
  const highPriorityCount = notifications.filter(n => n.priority === 'high' && !n.isRead).length;

  return (
    <div className="space-y-6">
      {/* Notification Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Bell className="w-8 h-8 text-blue-600" />
              <div>
                <div className="text-2xl font-bold">{notifications.length}</div>
                <div className="text-sm text-gray-600">Total Notifications</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <AlertCircle className="w-8 h-8 text-red-600" />
              <div>
                <div className="text-2xl font-bold">{unreadCount}</div>
                <div className="text-sm text-gray-600">Unread</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Star className="w-8 h-8 text-yellow-600" />
              <div>
                <div className="text-2xl font-bold">{highPriorityCount}</div>
                <div className="text-sm text-gray-600">High Priority</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Notification Actions */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center">
              <Bell className="w-5 h-5 mr-2" />
              Notifications
            </CardTitle>
            <div className="flex space-x-2">
              <Button variant="outline" size="sm" onClick={markAllAsRead}>
                Mark All Read
              </Button>
              <Button variant="outline" size="sm">
                <Settings className="w-4 h-4 mr-1" />
                Settings
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {notifications.length > 0 ? (
              notifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`flex items-start space-x-3 p-4 border rounded-lg hover:bg-gray-50 transition-colors ${
                    !notification.isRead ? 'bg-blue-50 border-blue-200' : ''
                  } ${getPriorityColor(notification.priority)} border-l-4`}
                >
                  <div className="flex-shrink-0 mt-1">
                    {getNotificationIcon(notification.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <h4 className="font-medium text-sm">{notification.title}</h4>
                          {!notification.isRead && (
                            <Badge variant="secondary" className="bg-blue-100 text-blue-800 text-xs">
                              New
                            </Badge>
                          )}
                          <Badge 
                            variant="outline" 
                            className={`text-xs ${
                              notification.priority === 'high' ? 'text-red-600 border-red-600' :
                              notification.priority === 'medium' ? 'text-yellow-600 border-yellow-600' :
                              'text-green-600 border-green-600'
                            }`}
                          >
                            {notification.priority}
                          </Badge>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">{notification.message}</p>
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-gray-500">{notification.timestamp}</span>
                          <div className="flex space-x-2">
                            {notification.action && (
                              <Button size="sm" variant="outline" onClick={notification.action.onClick}>
                                {notification.action.label}
                              </Button>
                            )}
                            {!notification.isRead && (
                              <Button 
                                size="sm" 
                                variant="ghost" 
                                onClick={() => markAsRead(notification.id)}
                              >
                                <Eye className="w-4 h-4" />
                              </Button>
                            )}
                            <Button 
                              size="sm" 
                              variant="ghost" 
                              onClick={() => deleteNotification(notification.id)}
                            >
                              <XCircle className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-gray-500">
                <Bell className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                <p>No notifications</p>
                <p className="text-sm">You're all caught up!</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Notification Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Settings className="w-5 h-5 mr-2" />
            Notification Settings
          </CardTitle>
          <CardDescription>
            Customize your notification preferences
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">Email Notifications</div>
                <div className="text-sm text-gray-500">Receive notifications via email</div>
              </div>
              <Switch
                checked={settings.emailNotifications}
                onCheckedChange={(checked) => setSettings({...settings, emailNotifications: checked})}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">Push Notifications</div>
                <div className="text-sm text-gray-500">Receive browser notifications</div>
              </div>
              <Switch
                checked={settings.pushNotifications}
                onCheckedChange={(checked) => setSettings({...settings, pushNotifications: checked})}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">Job Matches</div>
                <div className="text-sm text-gray-500">New job recommendations</div>
              </div>
              <Switch
                checked={settings.jobMatches}
                onCheckedChange={(checked) => setSettings({...settings, jobMatches: checked})}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">Application Updates</div>
                <div className="text-sm text-gray-500">Status changes on applications</div>
              </div>
              <Switch
                checked={settings.applicationUpdates}
                onCheckedChange={(checked) => setSettings({...settings, applicationUpdates: checked})}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">Interview Invitations</div>
                <div className="text-sm text-gray-500">New interview requests</div>
              </div>
              <Switch
                checked={settings.interviewInvitations}
                onCheckedChange={(checked) => setSettings({...settings, interviewInvitations: checked})}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">Employer Messages</div>
                <div className="text-sm text-gray-500">Direct messages from employers</div>
              </div>
              <Switch
                checked={settings.employerMessages}
                onCheckedChange={(checked) => setSettings({...settings, employerMessages: checked})}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Bell className="w-5 h-5 mr-2" />
            Quick Actions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button variant="outline" className="h-auto p-4 flex-col">
              <Bookmark className="w-6 h-6 mb-2" />
              <span className="text-sm">Saved Jobs</span>
            </Button>
            <Button variant="outline" className="h-auto p-4 flex-col">
              <Calendar className="w-6 h-6 mb-2" />
              <span className="text-sm">Interviews</span>
            </Button>
            <Button variant="outline" className="h-auto p-4 flex-col">
              <MessageSquare className="w-6 h-6 mb-2" />
              <span className="text-sm">Messages</span>
            </Button>
            <Button variant="outline" className="h-auto p-4 flex-col">
              <Share2 className="w-6 h-6 mb-2" />
              <span className="text-sm">Share Profile</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
} 