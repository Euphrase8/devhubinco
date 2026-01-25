import { motion } from 'framer-motion';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import DashboardHeader from '@/components/dashboard/DashboardHeader';
import DataTable from '@/components/dashboard/DataTable';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Eye, MessageSquare, CheckCircle, Clock } from 'lucide-react';

const mockRequests = [
  { id: '1', client: 'TechCorp Ltd', service: 'Mobile App Development', title: 'E-commerce App', status: 'in_progress', priority: 'high', date: '2025-01-24' },
  { id: '2', client: 'StartUp Inc', service: 'Website Development', title: 'Landing Page Redesign', status: 'pending', priority: 'medium', date: '2025-01-23' },
  { id: '3', client: 'Enterprise Co', service: 'System Development', title: 'ERP Integration', status: 'completed', priority: 'high', date: '2025-01-22' },
  { id: '4', client: 'Digital Agency', service: 'Hosting', title: 'Server Migration', status: 'in_progress', priority: 'low', date: '2025-01-21' },
  { id: '5', client: 'Local Business', service: 'Hardware Maintenance', title: 'Network Setup', status: 'pending', priority: 'medium', date: '2025-01-20' },
];

const statusColors: Record<string, string> = {
  pending: 'bg-yellow-500/20 text-yellow-500',
  in_progress: 'bg-blue-500/20 text-blue-500',
  completed: 'bg-green-500/20 text-green-500',
  cancelled: 'bg-red-500/20 text-red-500',
};

const priorityColors: Record<string, string> = {
  low: 'bg-gray-500/20 text-gray-500',
  medium: 'bg-yellow-500/20 text-yellow-500',
  high: 'bg-red-500/20 text-red-500',
};

const AdminRequests = () => {
  const columns = [
    { key: 'client', label: 'Client', sortable: true },
    { key: 'title', label: 'Request', sortable: true },
    { key: 'service', label: 'Service Type', sortable: true },
    {
      key: 'priority',
      label: 'Priority',
      render: (item: typeof mockRequests[0]) => (
        <Badge className={priorityColors[item.priority]}>
          {item.priority}
        </Badge>
      ),
    },
    {
      key: 'status',
      label: 'Status',
      render: (item: typeof mockRequests[0]) => (
        <Badge className={statusColors[item.status]}>
          {item.status.replace('_', ' ')}
        </Badge>
      ),
    },
    { key: 'date', label: 'Date', sortable: true },
    {
      key: 'actions',
      label: 'Actions',
      render: (item: typeof mockRequests[0]) => (
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <Eye size={16} />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <MessageSquare size={16} />
          </Button>
          {item.status === 'pending' && (
            <Button variant="ghost" size="icon" className="h-8 w-8 text-green-500">
              <CheckCircle size={16} />
            </Button>
          )}
        </div>
      ),
    },
  ];

  return (
    <DashboardLayout>
      <DashboardHeader title="Service Requests" />
      
      <div className="p-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="card-glass rounded-xl border border-border/50 p-4"
          >
            <div className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-yellow-500" />
              <span className="text-muted-foreground">Pending</span>
            </div>
            <p className="text-2xl font-bold text-foreground mt-2">2</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="card-glass rounded-xl border border-border/50 p-4"
          >
            <div className="flex items-center gap-3">
              <div className="w-5 h-5 rounded-full border-2 border-blue-500 border-t-transparent animate-spin" />
              <span className="text-muted-foreground">In Progress</span>
            </div>
            <p className="text-2xl font-bold text-foreground mt-2">2</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="card-glass rounded-xl border border-border/50 p-4"
          >
            <div className="flex items-center gap-3">
              <CheckCircle className="w-5 h-5 text-green-500" />
              <span className="text-muted-foreground">Completed</span>
            </div>
            <p className="text-2xl font-bold text-foreground mt-2">1</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="card-glass rounded-xl border border-border/50 p-4"
          >
            <div className="flex items-center gap-3">
              <Badge className="bg-red-500/20 text-red-500">!</Badge>
              <span className="text-muted-foreground">High Priority</span>
            </div>
            <p className="text-2xl font-bold text-foreground mt-2">2</p>
          </motion.div>
        </div>

        {/* Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="card-glass rounded-xl border border-border/50 p-6">
            <DataTable
              data={mockRequests}
              columns={columns}
              searchable={true}
              searchKey="client"
            />
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  );
};

export default AdminRequests;
