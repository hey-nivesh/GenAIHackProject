import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Briefcase, 
  Bookmark, 
  Share2, 
  Flag, 
  MapPin, 
  DollarSign, 
  Calendar,
  Clock,
  Building,
  Star,
  Search,
  Filter
} from 'lucide-react';

interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  salary: string;
  type: string;
  posted: string;
  isFeatured: boolean;
  isSaved: boolean;
  matchScore: number;
  description: string;
}

const mockJobs: Job[] = [
  {
    id: '1',
    title: 'Senior Software Engineer',
    company: 'TechCorp Inc.',
    location: 'San Francisco, CA',
    salary: '$120,000 - $150,000',
    type: 'Full-time',
    posted: '2 hours ago',
    isFeatured: true,
    isSaved: false,
    matchScore: 95,
    description: 'We are looking for a Senior Software Engineer to join our growing team...'
  },
  {
    id: '2',
    title: 'Frontend Developer',
    company: 'StartupXYZ',
    location: 'Remote',
    salary: '$80,000 - $100,000',
    type: 'Full-time',
    posted: '1 day ago',
    isFeatured: true,
    isSaved: true,
    matchScore: 88,
    description: 'Join our dynamic team as a Frontend Developer...'
  },
  {
    id: '3',
    title: 'Product Manager',
    company: 'Innovation Labs',
    location: 'New York, NY',
    salary: '$110,000 - $130,000',
    type: 'Full-time',
    posted: '3 hours ago',
    isFeatured: false,
    isSaved: false,
    matchScore: 75,
    description: 'Lead product strategy and development...'
  },
  {
    id: '4',
    title: 'Data Scientist',
    company: 'Analytics Pro',
    location: 'Austin, TX',
    salary: '$90,000 - $120,000',
    type: 'Full-time',
    posted: '5 hours ago',
    isFeatured: false,
    isSaved: false,
    matchScore: 82,
    description: 'Apply machine learning to solve complex problems...'
  }
];

export function JobFeed() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [jobs, setJobs] = useState<Job[]>(mockJobs);

  const handleSaveJob = (jobId: string) => {
    setJobs(jobs.map(job => 
      job.id === jobId ? { ...job, isSaved: !job.isSaved } : job
    ));
  };

  const handleApplyJob = (jobId: string) => {
    console.log(`Applying to job ${jobId}`);
    // Handle application logic
  };

  const handleShareJob = (jobId: string) => {
    console.log(`Sharing job ${jobId}`);
    // Handle share logic
  };

  const handleReportJob = (jobId: string) => {
    console.log(`Reporting job ${jobId}`);
    // Handle report logic
  };

  const featuredJobs = jobs.filter(job => job.isFeatured);
  const savedJobs = jobs.filter(job => job.isSaved);
  const recentJobs = jobs.filter(job => !job.isFeatured);

  const renderJobCard = (job: Job) => (
    <Card key={job.id} className="hover:shadow-lg transition-shadow">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-2">
              <CardTitle className="text-lg">{job.title}</CardTitle>
              {job.isFeatured && (
                <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                  <Star className="w-3 h-3 mr-1" />
                  Featured
                </Badge>
              )}
              {job.matchScore > 80 && (
                <Badge variant="outline" className="text-green-600 border-green-600">
                  {job.matchScore}% Match
                </Badge>
              )}
            </div>
            <CardDescription className="flex items-center space-x-4 text-sm">
              <span className="flex items-center">
                <Building className="w-4 h-4 mr-1" />
                {job.company}
              </span>
              <span className="flex items-center">
                <MapPin className="w-4 h-4 mr-1" />
                {job.location}
              </span>
              <span className="flex items-center">
                <DollarSign className="w-4 h-4 mr-1" />
                {job.salary}
              </span>
              <span className="flex items-center">
                <Calendar className="w-4 h-4 mr-1" />
                {job.type}
              </span>
              <span className="flex items-center">
                <Clock className="w-4 h-4 mr-1" />
                {job.posted}
              </span>
            </CardDescription>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handleSaveJob(job.id)}
            className={job.isSaved ? 'text-blue-600' : 'text-gray-400'}
          >
            <Bookmark className="w-4 h-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-gray-600 mb-4">{job.description}</p>
        <div className="flex items-center justify-between">
          <div className="flex space-x-2">
            <Button 
              size="sm" 
              onClick={() => handleApplyJob(job.id)}
              className="bg-blue-600 hover:bg-blue-700"
            >
              Apply Now
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => handleShareJob(job.id)}
            >
              <Share2 className="w-4 h-4 mr-1" />
              Share
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => handleReportJob(job.id)}
            >
              <Flag className="w-4 h-4 mr-1" />
              Report
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-6">
      {/* Search and Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Search className="w-5 h-5 mr-2" />
            Find Your Perfect Job
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <Input
                placeholder="Search jobs, companies, or keywords..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full"
              />
            </div>
            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="Filter by type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Jobs</SelectItem>
                <SelectItem value="featured">Featured Only</SelectItem>
                <SelectItem value="saved">Saved Jobs</SelectItem>
                <SelectItem value="recent">Recently Posted</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Featured Jobs */}
      {featuredJobs.length > 0 && (
        <div>
          <h3 className="text-xl font-semibold mb-4 flex items-center">
            <Star className="w-5 h-5 mr-2 text-blue-600" />
            Featured Jobs - AI Recommended Matches
          </h3>
          <div className="space-y-4">
            {featuredJobs.map(renderJobCard)}
          </div>
        </div>
      )}

      {/* All Available Jobs */}
      <div>
        <h3 className="text-xl font-semibold mb-4 flex items-center">
          <Briefcase className="w-5 h-5 mr-2" />
          All Available Jobs
        </h3>
        <div className="space-y-4">
          {recentJobs.map(renderJobCard)}
        </div>
      </div>

      {/* Saved Jobs */}
      {savedJobs.length > 0 && (
        <div>
          <h3 className="text-xl font-semibold mb-4 flex items-center">
            <Bookmark className="w-5 h-5 mr-2 text-blue-600" />
            Saved Jobs
          </h3>
          <div className="space-y-4">
            {savedJobs.map(renderJobCard)}
          </div>
        </div>
      )}
    </div>
  );
} 