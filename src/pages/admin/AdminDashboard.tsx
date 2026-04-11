import {
  Users, Briefcase, MessageSquare, DollarSign, TrendingUp,
  Clock, CheckCircle, AlertCircle, ArrowUpRight, Activity,
  BarChart3, Filter, ChevronRight
} from 'lucide-react';
import { motion } from 'framer-motion';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import DashboardHeader from '@/components/dashboard/DashboardHeader';
import StatsCard from '@/components/dashboard/StatsCard';
import DataTable from '@/components/dashboard/DataTable';
import StatusBadge from '@/components/ui/StatusBadge';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const mockRecentRequests = [
  { id: '1', client: 'TechCorp Ltd', service: 'Mobile App', status: 'in_progress', date: '2026-04-09', value: '$6,500' },
  { id: '2', client: 'StartUp Inc', service: 'Website', status: 'pending', date: '2026-04-08', value: '$2,400' },
  { id: '3', client: 'Enterprise Co', service: 'System Dev', status: 'completed', date: '2026-04-07', value: '$9,500' },
  { id: '4', client: 'Digital Agency', service: 'Hosting', status: 'active', date: '2026-04-06', value: '$250/mo' },
  { id: '5', client: 'AgroTech TZ', service: 'API Dev', status: 'in_progress', date: '2026-04-05', value: '$3,500' },
];

const mockActivity = [
  { id: '1', action: 'New service request from TechCorp Ltd', time: '5 min ago', type: 'request', icon: Briefcase, color: 'text-blue-400 bg-blue-400/10' },
  { id: '2', action: 'Milestone completed — Mobile App Phase 2', time: '1 hr ago', type: 'milestone', icon: CheckCircle, color: 'text-green-400 bg-green-400/10' },
  { id: '3', action: 'New message from StartUp Inc', time: '2 hrs ago', type: 'message', icon: MessageSquare, color: 'text-devhub-maroon-glow bg-devhub-maroon/10' },
  { id: '4', action: 'Payment received — Invoice #INV-0043: $2,400', time: '4 hrs ago', type: 'payment', icon: DollarSign, color: 'text-yellow-400 bg-yellow-400/10' },
  { id: '5', action: 'Enterprise Co signed off on System Dev delivery', time: '1 day ago', type: 'complete', icon: CheckCircle, color: 'text-green-400 bg-green-400/10' },
];

const revenueChartData = [65, 45, 80, 60, 90, 75, 95, 70, 85, 92, 78, 100];
const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const maxVal = Math.max(...revenueChartData);

const AdminDashboard = () => {
  const columns = [
    { key: 'client', label: 'Client', sortable: true },
    { key: 'service', label: 'Service', sortable: true },
    { key: 'value', label: 'Value', sortable: false },
    {
      key: 'status',
      label: 'Status',
      render: (item: typeof mockRecentRequests[0]) => <StatusBadge status={item.status} />,
    },
    { key: 'date', label: 'Date', sortable: true },
  ];

  return (
    <DashboardLayout>
      <DashboardHeader title="Dashboard Overview" />

      <div className="p-6 space-y-6">
        {/* KPI Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatsCard title="Total Clients" value={24} change="+12% from last month" changeType="positive" icon={Users} />
          <StatsCard title="Active Projects" value={8} change="+2 this week" changeType="positive" icon={Briefcase} />
          <StatsCard title="Pending Requests" value={5} change="3 urgent" changeType="neutral" icon={Clock} />
          <StatsCard title="Revenue (MTD)" value="$12,450" change="+18% from last month" changeType="positive" icon={DollarSign} />
        </div>

        {/* Revenue Chart + Quick Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Mini Bar Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-2 card-glass rounded-2xl border border-border/50 p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-base font-bold text-foreground flex items-center gap-2">
                  <BarChart3 className="w-4 h-4 text-devhub-maroon-glow" />
                  Revenue Trend (2026)
                </h3>
                <p className="text-xs text-muted-foreground mt-0.5">Monthly revenue in thousands USD</p>
              </div>
              <div className="flex items-center gap-1.5 text-sm font-bold text-green-400">
                <ArrowUpRight className="w-4 h-4" />
                +18%
              </div>
            </div>
            <div className="flex items-end gap-2 h-32">
              {revenueChartData.map((val, i) => (
                <motion.div
                  key={i}
                  initial={{ height: 0 }}
                  animate={{ height: `${(val / maxVal) * 100}%` }}
                  transition={{ duration: 0.6, delay: i * 0.03 }}
                  className="flex-1 rounded-t-sm bg-gradient-to-t from-devhub-maroon to-devhub-maroon-glow opacity-80 hover:opacity-100 transition-opacity cursor-default"
                  title={`${months[i]}: $${val * 120}`}
                />
              ))}
            </div>
            <div className="flex gap-2 mt-2">
              {months.map((m) => (
                <div key={m} className="flex-1 text-center text-[9px] text-muted-foreground/60">{m}</div>
              ))}
            </div>
          </motion.div>

          {/* Quick Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="space-y-3"
          >
            {[
              { label: 'Completed Projects', value: '156', icon: CheckCircle, color: 'text-green-400' },
              { label: 'Unread Messages', value: '12', icon: MessageSquare, color: 'text-blue-400' },
              { label: 'Pending Reviews', value: '3', icon: AlertCircle, color: 'text-yellow-400' },
              { label: 'Client Satisfaction', value: '98%', icon: TrendingUp, color: 'text-devhub-maroon-glow' },
            ].map((stat) => (
              <div key={stat.label} className="card-glass rounded-xl border border-border/50 p-4 flex items-center gap-4">
                <div className={`p-2 rounded-lg bg-muted/20 ${stat.color}`}>
                  <stat.icon className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-muted-foreground truncate">{stat.label}</p>
                  <p className="text-xl font-bold text-foreground">{stat.value}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Requests Table + Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-2"
          >
            <div className="card-glass rounded-2xl border border-border/50 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-base font-bold text-foreground">Recent Service Requests</h3>
                <Link to="/admin/requests">
                  <Button variant="ghost" size="sm" className="gap-1 text-xs">
                    View All <ChevronRight className="w-3 h-3" />
                  </Button>
                </Link>
              </div>
              <DataTable data={mockRecentRequests} columns={columns} searchable={false} />
            </div>
          </motion.div>

          {/* Activity Feed */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
          >
            <div className="card-glass rounded-2xl border border-border/50 p-6 h-full">
              <h3 className="text-base font-bold text-foreground mb-5 flex items-center gap-2">
                <Activity className="w-4 h-4 text-devhub-maroon-glow" />
                Live Activity
              </h3>
              <div className="relative space-y-5">
                <div className="absolute left-3.5 top-0 bottom-0 w-px bg-border/30" />
                {mockActivity.map((item) => (
                  <div key={item.id} className="flex gap-3 relative">
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 z-10 ${item.color}`}>
                      <item.icon className="w-3.5 h-3.5" />
                    </div>
                    <div className="flex-1 pb-1">
                      <p className="text-xs text-foreground leading-snug">{item.action}</p>
                      <p className="text-[10px] text-muted-foreground mt-0.5">{item.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AdminDashboard;
