import { motion } from 'framer-motion';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import DashboardHeader from '@/components/dashboard/DashboardHeader';
import DataTable from '@/components/dashboard/DataTable';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Eye, MessageSquare, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';

const mockRequests = [
  { id: '1', title: 'E-commerce Mobile App', service: 'Mobile Development', status: 'in_progress', priority: 'high', date: '2025-01-15', progress: 60 },
  { id: '2', title: 'Company Website Redesign', service: 'Website Development', status: 'pending', priority: 'medium', date: '2025-01-20', progress: 15 },
  { id: '3', title: 'Inventory System', service: 'System Development', status: 'completed', priority: 'high', date: '2024-12-01', progress: 100 },
  { id: '4', title: 'Server Setup', service: 'Hosting', status: 'completed', priority: 'low', date: '2024-11-15', progress: 100 },
];

const statusColors: Record<string, string> = {
  pending: 'bg-yellow-500/20 text-yellow-500',
  in_progress: 'bg-blue-500/20 text-blue-500',
  completed: 'bg-green-500/20 text-green-500',
};

const ClientRequests = () => {
  const columns = [
    { key: 'title', label: 'Project', sortable: true },
    { key: 'service', label: 'Service Type', sortable: true },
    {
      key: 'status',
      label: 'Status',
      render: (item: typeof mockRequests[0]) => (
        <Badge className={statusColors[item.status]}>
          {item.status.replace('_', ' ')}
        </Badge>
      ),
    },
    {
      key: 'progress',
      label: 'Progress',
      render: (item: typeof mockRequests[0]) => (
        <div className="flex items-center gap-2 min-w-[120px]">
          <div className="flex-1 h-2 rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-primary"
              style={{ width: `${item.progress}%` }}
            />
          </div>
          <span className="text-sm text-muted-foreground">{item.progress}%</span>
        </div>
      ),
    },
    { key: 'date', label: 'Started', sortable: true },
    {
      key: 'actions',
      label: 'Actions',
      render: () => (
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <Eye size={16} />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <MessageSquare size={16} />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <DashboardLayout>
      <DashboardHeader title="My Requests" />
      
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-foreground">Service Requests</h2>
            <p className="text-muted-foreground">Track and manage your project requests</p>
          </div>
          <Link to="/dashboard/new-request">
            <Button className="btn-primary gap-2">
              <Plus size={18} />
              New Request
            </Button>
          </Link>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="card-glass rounded-xl border border-border/50 p-6">
            <DataTable
              data={mockRequests}
              columns={columns}
              searchable={true}
              searchKey="title"
            />
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  );
};

export default ClientRequests;
