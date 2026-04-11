import { motion } from 'framer-motion';
import {
  Briefcase, Clock, CheckCircle, MessageSquare,
  TrendingUp, AlertCircle, Activity, Plus, ChevronRight,
  Calendar, Bell, ArrowUpRight
} from 'lucide-react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import DashboardHeader from '@/components/dashboard/DashboardHeader';
import StatsCard from '@/components/dashboard/StatsCard';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import StatusBadge from '@/components/ui/StatusBadge';
import { useAuth } from '@/contexts/AuthContext';

const mockActiveProjects = [
  { id: '1', title: 'E-commerce Mobile App', service: 'Mobile Development', status: 'in_progress', progress: 60, lastUpdate: '2 hours ago', engineer: 'Joachim E.' },
  { id: '2', title: 'Company Website Redesign', service: 'Website Development', status: 'pending', progress: 15, lastUpdate: '1 day ago', engineer: 'Kevin M.' },
  { id: '3', title: 'Inventory API System', service: 'System Development', status: 'completed', progress: 100, lastUpdate: '3 days ago', engineer: 'Joachim E.' },
];

const mockTimeline = [
  { id: '1', event: 'Engineer assigned to E-commerce App', time: '1 hour ago', type: 'info', icon: Briefcase },
  { id: '2', event: 'Milestone completed: Phase 1 Design', time: '3 hours ago', type: 'success', icon: CheckCircle },
  { id: '3', event: 'New message from DevHub team', time: '5 hours ago', type: 'message', icon: MessageSquare },
  { id: '4', event: 'Invoice #INV-0043 issued — $2,400', time: '1 day ago', type: 'info', icon: AlertCircle },
];

const typeColors: Record<string, string> = {
  success: 'bg-green-500/20 text-green-500',
  info: 'bg-blue-500/20 text-blue-500',
  message: 'bg-devhub-maroon/20 text-devhub-maroon-glow',
};

const ClientDashboard = () => {
  const { user } = useAuth();

  return (
    <DashboardLayout>
      <DashboardHeader title="My Dashboard" />

      <div className="p-6 space-y-6">
        {/* Welcome Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-2xl border border-devhub-maroon/30 bg-gradient-to-r from-devhub-maroon/10 to-transparent p-6"
        >
          <div className="absolute top-0 right-0 w-40 h-40 rounded-full bg-devhub-maroon/5 blur-2xl -translate-y-1/2 translate-x-1/2" />
          <div className="flex items-center justify-between gap-4 relative">
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-1">
                Welcome back, {user?.fullName?.split(' ')[0] || 'there'} 👋
              </h2>
              <p className="text-muted-foreground text-sm">
                Here's a snapshot of your active projects and recent activity.
              </p>
            </div>
            <Link to="/dashboard/new-request">
              <Button className="btn-primary text-white gap-2 relative z-10 hidden sm:flex">
                <Plus className="w-4 h-4" />
                New Request
              </Button>
            </Link>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatsCard title="Active Projects" value={2} icon={Briefcase} change="+1 this month" changeType="positive" />
          <StatsCard title="Pending Requests" value={1} icon={Clock} change="Awaiting review" changeType="neutral" />
          <StatsCard title="Completed" value={5} icon={CheckCircle} change="All time" changeType="positive" />
          <StatsCard title="Unread Messages" value={3} icon={MessageSquare} change="Reply soon" changeType="neutral" />
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Active Projects */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-2"
          >
            <div className="card-glass rounded-2xl border border-border/50 p-6 h-full">
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-base font-bold text-foreground flex items-center gap-2">
                  <Activity className="w-4 h-4 text-devhub-maroon-glow" />
                  Active Projects
                </h3>
                <Link to="/dashboard/requests">
                  <Button variant="ghost" size="sm" className="text-xs gap-1">
                    View All <ChevronRight className="w-3 h-3" />
                  </Button>
                </Link>
              </div>
              <div className="space-y-4">
                {mockActiveProjects.map((project) => (
                  <div key={project.id} className="p-4 rounded-xl bg-muted/20 border border-border/40 hover:border-devhub-maroon/30 transition-colors">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h4 className="font-semibold text-foreground text-sm">{project.title}</h4>
                        <p className="text-xs text-muted-foreground mt-0.5">{project.service} · {project.engineer}</p>
                      </div>
                      <StatusBadge status={project.status} />
                    </div>
                    {project.status !== 'pending' && (
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-muted-foreground">Progress</span>
                          <span className="font-semibold text-foreground">{project.progress}%</span>
                        </div>
                        <div className="w-full h-1.5 rounded-full bg-muted/40">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${project.progress}%` }}
                            transition={{ duration: 1, delay: 0.3 }}
                            className="h-full rounded-full bg-gradient-to-r from-devhub-maroon to-devhub-maroon-glow"
                          />
                        </div>
                      </div>
                    )}
                    <p className="text-[10px] text-muted-foreground mt-2">Updated {project.lastUpdate}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Activity Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="card-glass rounded-2xl border border-border/50 p-6 h-full">
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-base font-bold text-foreground flex items-center gap-2">
                  <Bell className="w-4 h-4 text-devhub-maroon-glow" />
                  Recent Activity
                </h3>
              </div>
              <div className="relative space-y-5">
                <div className="absolute left-3.5 top-0 bottom-0 w-px bg-border/40" />
                {mockTimeline.map((item) => (
                  <div key={item.id} className="flex gap-4 relative">
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 z-10 ${typeColors[item.type]}`}>
                      <item.icon className="w-3.5 h-3.5" />
                    </div>
                    <div className="flex-1 min-w-0 pb-1">
                      <p className="text-xs text-foreground leading-snug">{item.event}</p>
                      <p className="text-[10px] text-muted-foreground mt-1">{item.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Quick Actions */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <div className="card-glass rounded-2xl border border-border/50 p-6">
            <h3 className="text-base font-bold text-foreground mb-4">Quick Actions</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: 'New Request', icon: Plus, href: '/dashboard/new-request', primary: true },
                { label: 'Messages', icon: MessageSquare, href: '/dashboard/messages' },
                { label: 'All Requests', icon: Briefcase, href: '/dashboard/requests' },
                { label: 'Get Support', icon: AlertCircle, href: '/dashboard/support' },
              ].map((action) => (
                <Link key={action.label} to={action.href}>
                  <button
                    className={`w-full py-4 rounded-xl flex flex-col items-center gap-2 text-xs font-semibold border transition-all ${
                      action.primary
                        ? 'btn-primary text-white border-transparent'
                        : 'bg-muted/20 border-border/40 text-muted-foreground hover:border-devhub-maroon/30 hover:text-foreground'
                    }`}
                  >
                    <action.icon className="w-5 h-5" />
                    {action.label}
                  </button>
                </Link>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  );
};

export default ClientDashboard;
