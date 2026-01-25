import { Users, Briefcase, MessageSquare, DollarSign, TrendingUp, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import DashboardHeader from '@/components/dashboard/DashboardHeader';
import StatsCard from '@/components/dashboard/StatsCard';
import DataTable from '@/components/dashboard/DataTable';
import { Badge } from '@/components/ui/badge';

const mockRecentRequests = [
  { id: '1', client: 'TechCorp Ltd', service: 'Mobile App', status: 'in_progress', date: '2025-01-24' },
  { id: '2', client: 'StartUp Inc', service: 'Website', status: 'pending', date: '2025-01-23' },
  { id: '3', client: 'Enterprise Co', service: 'System Dev', status: 'completed', date: '2025-01-22' },
  { id: '4', client: 'Digital Agency', service: 'Hosting', status: 'in_progress', date: '2025-01-21' },
  { id: '5', client: 'Local Business', service: 'Hardware', status: 'pending', date: '2025-01-20' },
];

const mockRecentActivity = [
  { id: '1', action: 'New service request from TechCorp Ltd', time: '5 minutes ago', type: 'request' },
  { id: '2', action: 'Project milestone completed - Mobile App Phase 2', time: '1 hour ago', type: 'milestone' },
  { id: '3', action: 'New message from StartUp Inc', time: '2 hours ago', type: 'message' },
  { id: '4', action: 'Payment received - Invoice #1234', time: '4 hours ago', type: 'payment' },
  { id: '5', action: 'Client Enterprise Co marked project as complete', time: '1 day ago', type: 'complete' },
];

const statusColors: Record<string, string> = {
  pending: 'bg-yellow-500/20 text-yellow-500',
  in_progress: 'bg-blue-500/20 text-blue-500',
  completed: 'bg-green-500/20 text-green-500',
  cancelled: 'bg-red-500/20 text-red-500',
};

const AdminDashboard = () => {
  const columns = [
    { key: 'client', label: 'Client', sortable: true },
    { key: 'service', label: 'Service', sortable: true },
    {
      key: 'status',
      label: 'Status',
      render: (item: typeof mockRecentRequests[0]) => (
        <Badge className={statusColors[item.status]}>
          {item.status.replace('_', ' ')}
        </Badge>
      ),
    },
    { key: 'date', label: 'Date', sortable: true },
  ];

  return (
    <DashboardLayout>
      <DashboardHeader title="Dashboard Overview" />
      
      <div className="p-6 space-y-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatsCard
            title="Total Clients"
            value={24}
            change="+12% from last month"
            changeType="positive"
            icon={Users}
          />
          <StatsCard
            title="Active Projects"
            value={8}
            change="+2 this week"
            changeType="positive"
            icon={Briefcase}
          />
          <StatsCard
            title="Pending Requests"
            value={5}
            change="3 urgent"
            changeType="neutral"
            icon={Clock}
          />
          <StatsCard
            title="Revenue (MTD)"
            value="$12,450"
            change="+18% from last month"
            changeType="positive"
            icon={DollarSign}
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Requests Table */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-2"
          >
            <div className="card-glass rounded-xl border border-border/50 p-6">
              <h2 className="text-lg font-semibold text-foreground mb-4">Recent Service Requests</h2>
              <DataTable
                data={mockRecentRequests}
                columns={columns}
                searchable={false}
              />
            </div>
          </motion.div>

          {/* Activity Feed */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="card-glass rounded-xl border border-border/50 p-6 h-full">
              <h2 className="text-lg font-semibold text-foreground mb-4">Recent Activity</h2>
              <div className="space-y-4">
                {mockRecentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      {activity.type === 'request' && <Briefcase className="w-4 h-4 text-primary" />}
                      {activity.type === 'milestone' && <TrendingUp className="w-4 h-4 text-green-500" />}
                      {activity.type === 'message' && <MessageSquare className="w-4 h-4 text-blue-500" />}
                      {activity.type === 'payment' && <DollarSign className="w-4 h-4 text-yellow-500" />}
                      {activity.type === 'complete' && <CheckCircle className="w-4 h-4 text-green-500" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-foreground truncate">{activity.action}</p>
                      <p className="text-xs text-muted-foreground">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="card-glass rounded-xl border border-border/50 p-6"
          >
            <div className="flex items-center gap-3">
              <CheckCircle className="w-5 h-5 text-green-500" />
              <span className="text-muted-foreground">Completed Projects</span>
            </div>
            <p className="text-2xl font-bold text-foreground mt-2">156</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="card-glass rounded-xl border border-border/50 p-6"
          >
            <div className="flex items-center gap-3">
              <MessageSquare className="w-5 h-5 text-blue-500" />
              <span className="text-muted-foreground">Unread Messages</span>
            </div>
            <p className="text-2xl font-bold text-foreground mt-2">12</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="card-glass rounded-xl border border-border/50 p-6"
          >
            <div className="flex items-center gap-3">
              <AlertCircle className="w-5 h-5 text-yellow-500" />
              <span className="text-muted-foreground">Pending Reviews</span>
            </div>
            <p className="text-2xl font-bold text-foreground mt-2">3</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
            className="card-glass rounded-xl border border-border/50 p-6"
          >
            <div className="flex items-center gap-3">
              <TrendingUp className="w-5 h-5 text-primary" />
              <span className="text-muted-foreground">Client Satisfaction</span>
            </div>
            <p className="text-2xl font-bold text-foreground mt-2">98%</p>
          </motion.div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AdminDashboard;
