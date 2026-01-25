import { motion } from 'framer-motion';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import DashboardHeader from '@/components/dashboard/DashboardHeader';
import DataTable from '@/components/dashboard/DataTable';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Eye, MessageSquare } from 'lucide-react';

const mockClients = [
  { id: '1', name: 'TechCorp Ltd', email: 'contact@techcorp.com', company: 'TechCorp', projects: 3, status: 'active', joined: '2024-06-15' },
  { id: '2', name: 'StartUp Inc', email: 'hello@startup.io', company: 'StartUp Inc', projects: 1, status: 'active', joined: '2024-09-20' },
  { id: '3', name: 'Enterprise Co', email: 'info@enterprise.com', company: 'Enterprise', projects: 5, status: 'active', joined: '2024-03-10' },
  { id: '4', name: 'Digital Agency', email: 'team@digital.agency', company: 'Digital Agency', projects: 2, status: 'inactive', joined: '2024-11-05' },
  { id: '5', name: 'Local Business', email: 'owner@local.biz', company: 'Local Biz', projects: 1, status: 'active', joined: '2025-01-08' },
];

const statusColors: Record<string, string> = {
  active: 'bg-green-500/20 text-green-500',
  inactive: 'bg-gray-500/20 text-gray-500',
};

const AdminClients = () => {
  const columns = [
    { key: 'name', label: 'Name', sortable: true },
    { key: 'email', label: 'Email', sortable: true },
    { key: 'company', label: 'Company', sortable: true },
    { key: 'projects', label: 'Projects', sortable: true },
    {
      key: 'status',
      label: 'Status',
      render: (item: typeof mockClients[0]) => (
        <Badge className={statusColors[item.status]}>
          {item.status}
        </Badge>
      ),
    },
    { key: 'joined', label: 'Joined', sortable: true },
    {
      key: 'actions',
      label: 'Actions',
      render: (item: typeof mockClients[0]) => (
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
      <DashboardHeader title="Client Management" />
      
      <div className="p-6 space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-foreground">All Clients</h2>
            <p className="text-muted-foreground">View and manage your client accounts</p>
          </div>
          
          <div className="card-glass rounded-xl border border-border/50 p-6">
            <DataTable
              data={mockClients}
              columns={columns}
              searchable={true}
              searchKey="name"
            />
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  );
};

export default AdminClients;
