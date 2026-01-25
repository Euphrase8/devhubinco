import { motion } from 'framer-motion';
import { Briefcase, Clock, CheckCircle, MessageSquare, TrendingUp, AlertCircle } from 'lucide-react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import DashboardHeader from '@/components/dashboard/DashboardHeader';
import StatsCard from '@/components/dashboard/StatsCard';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const mockActiveProjects = [
  { id: '1', title: 'E-commerce Mobile App', service: 'Mobile Development', status: 'in_progress', progress: 60, lastUpdate: '2 hours ago' },
  { id: '2', title: 'Company Website Redesign', service: 'Website Development', status: 'pending', progress: 15, lastUpdate: '1 day ago' },
];

const mockNotifications = [
  { id: '1', message: 'Your project "E-commerce App" has a new update', time: '1 hour ago', unread: true },
  { id: '2', message: 'New message from DevHub support team', time: '3 hours ago', unread: true },
  { id: '3', message: 'Invoice #1234 has been sent', time: '1 day ago', unread: false },
];

const statusColors: Record<string, string> = {
  pending: 'bg-yellow-500/20 text-yellow-500',
  in_progress: 'bg-blue-500/20 text-blue-500',
  completed: 'bg-green-500/20 text-green-500',
};

const ClientDashboard = () => {
  return (
    <DashboardLayout>
      <DashboardHeader title="My Dashboard" />
      
      <div className="p-6 space-y-6">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card-glass rounded-xl border border-border/50 p-6"
        >
          <h2 className="text-2xl font-bold text-foreground mb-2">Welcome back!</h2>
          <p className="text-muted-foreground">
            Here's an overview of your projects and activity with DevHub Inc.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatsCard
            title="Active Projects"
            value={2}
            icon={Briefcase}
          />
          <StatsCard
            title="Pending Requests"
            value={1}
            icon={Clock}
          />
          <StatsCard
            title="Completed Projects"
            value={5}
            icon={CheckCircle}
          />
          <StatsCard
            title="Unread Messages"
            value={3}
            icon={MessageSquare}
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Active Projects */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-2"
          >
            <div className="card-glass rounded-xl border border-border/50 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-foreground">Active Projects</h3>
                <Link to="/dashboard/requests">
                  <Button variant="ghost" size="sm">View All</Button>
                </Link>
              </div>
              <div className="space-y-4">
                {mockActiveProjects.map((project) => (
                  <div
                    key={project.id}
                    className="p-4 rounded-lg bg-muted/30 border border-border/50"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h4 className="font-medium text-foreground">{project.title}</h4>
                        <p className="text-sm text-muted-foreground">{project.service}</p>
                      </div>
                      <Badge className={statusColors[project.status]}>
                        {project.status.replace('_', ' ')}
                      </Badge>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Progress</span>
                        <span className="text-foreground">{project.progress}%</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-muted">
                        <div
                          className="h-full rounded-full bg-primary transition-all"
                          style={{ width: `${project.progress}%` }}
                        />
                      </div>
                      <p className="text-xs text-muted-foreground">
                        Last update: {project.lastUpdate}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Notifications */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="card-glass rounded-xl border border-border/50 p-6 h-full">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-foreground">Notifications</h3>
                <Link to="/dashboard/notifications">
                  <Button variant="ghost" size="sm">View All</Button>
                </Link>
              </div>
              <div className="space-y-4">
                {mockNotifications.map((notification) => (
                  <div key={notification.id} className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" style={{ opacity: notification.unread ? 1 : 0 }} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-foreground">{notification.message}</p>
                      <p className="text-xs text-muted-foreground">{notification.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="card-glass rounded-xl border border-border/50 p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              <Link to="/dashboard/new-request">
                <Button variant="outline" className="w-full h-auto py-4 flex-col gap-2">
                  <Briefcase className="w-6 h-6" />
                  <span>New Service Request</span>
                </Button>
              </Link>
              <Link to="/dashboard/messages">
                <Button variant="outline" className="w-full h-auto py-4 flex-col gap-2">
                  <MessageSquare className="w-6 h-6" />
                  <span>Send Message</span>
                </Button>
              </Link>
              <Link to="/dashboard/support">
                <Button variant="outline" className="w-full h-auto py-4 flex-col gap-2">
                  <AlertCircle className="w-6 h-6" />
                  <span>Get Support</span>
                </Button>
              </Link>
              <Link to="/dashboard/requests">
                <Button variant="outline" className="w-full h-auto py-4 flex-col gap-2">
                  <TrendingUp className="w-6 h-6" />
                  <span>View Progress</span>
                </Button>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  );
};

export default ClientDashboard;
