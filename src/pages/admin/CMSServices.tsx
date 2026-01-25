import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Edit2, Trash2, Eye, EyeOff, GripVertical } from 'lucide-react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import DashboardHeader from '@/components/dashboard/DashboardHeader';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';

interface Service {
  id: string;
  title: string;
  slug: string;
  shortDescription: string;
  fullDescription: string;
  icon: string;
  imageUrl: string;
  technologies: string[];
  isActive: boolean;
  displayOrder: number;
}

const mockServices: Service[] = [
  {
    id: '1',
    title: 'Mobile Application Development',
    slug: 'mobile-development',
    shortDescription: 'Cross-platform mobile apps with React Native',
    fullDescription: 'We build high-performance, cross-platform mobile applications using React Native. Our team delivers apps for both iOS and Android from a single codebase.',
    icon: 'Smartphone',
    imageUrl: '/placeholder.svg',
    technologies: ['React Native', 'TypeScript', 'Node.js'],
    isActive: true,
    displayOrder: 1,
  },
  {
    id: '2',
    title: 'Website Development',
    slug: 'website-development',
    shortDescription: 'Modern, responsive websites with React & PHP',
    fullDescription: 'From landing pages to complex web applications, we create responsive, SEO-optimized websites using modern technologies.',
    icon: 'Globe',
    imageUrl: '/placeholder.svg',
    technologies: ['React', 'PHP', 'Laravel', 'PostgreSQL'],
    isActive: true,
    displayOrder: 2,
  },
  {
    id: '3',
    title: 'System Development',
    slug: 'system-development',
    shortDescription: 'Enterprise systems and custom solutions',
    fullDescription: 'We develop robust enterprise systems and custom solutions tailored to your business needs.',
    icon: 'Server',
    imageUrl: '/placeholder.svg',
    technologies: ['Go', 'Node.js', 'PostgreSQL', 'MongoDB'],
    isActive: true,
    displayOrder: 3,
  },
];

const CMSServices = () => {
  const [services, setServices] = useState(mockServices);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingService, setEditingService] = useState<Service | null>(null);
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    title: '',
    shortDescription: '',
    fullDescription: '',
    technologies: '',
  });

  const handleEdit = (service: Service) => {
    setEditingService(service);
    setFormData({
      title: service.title,
      shortDescription: service.shortDescription,
      fullDescription: service.fullDescription,
      technologies: service.technologies.join(', '),
    });
    setIsDialogOpen(true);
  };

  const handleSave = () => {
    if (editingService) {
      setServices(prev => prev.map(s => 
        s.id === editingService.id 
          ? { 
              ...s, 
              ...formData, 
              technologies: formData.technologies.split(',').map(t => t.trim()),
              slug: formData.title.toLowerCase().replace(/\s+/g, '-')
            }
          : s
      ));
      toast({ title: 'Service updated', description: 'Changes saved successfully.' });
    } else {
      const newService: Service = {
        id: Date.now().toString(),
        ...formData,
        slug: formData.title.toLowerCase().replace(/\s+/g, '-'),
        technologies: formData.technologies.split(',').map(t => t.trim()),
        icon: 'Box',
        imageUrl: '/placeholder.svg',
        isActive: true,
        displayOrder: services.length + 1,
      };
      setServices(prev => [...prev, newService]);
      toast({ title: 'Service created', description: 'New service added successfully.' });
    }
    setIsDialogOpen(false);
    setEditingService(null);
    setFormData({ title: '', shortDescription: '', fullDescription: '', technologies: '' });
  };

  const handleToggleActive = (id: string) => {
    setServices(prev => prev.map(s => 
      s.id === id ? { ...s, isActive: !s.isActive } : s
    ));
  };

  const handleDelete = (id: string) => {
    setServices(prev => prev.filter(s => s.id !== id));
    toast({ title: 'Service deleted', description: 'Service removed successfully.', variant: 'destructive' });
  };

  return (
    <DashboardLayout>
      <DashboardHeader title="CMS - Services" />
      
      <div className="p-6 space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold text-foreground">Manage Services</h2>
            <p className="text-muted-foreground">Create, edit, and organize your service offerings</p>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button 
                className="btn-primary gap-2"
                onClick={() => {
                  setEditingService(null);
                  setFormData({ title: '', shortDescription: '', fullDescription: '', technologies: '' });
                }}
              >
                <Plus size={18} />
                Add Service
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-card border-border max-w-2xl">
              <DialogHeader>
                <DialogTitle>{editingService ? 'Edit Service' : 'Add New Service'}</DialogTitle>
                <DialogDescription>
                  {editingService ? 'Update the service details below.' : 'Fill in the details to create a new service.'}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Service Title</Label>
                  <Input
                    id="title"
                    value={formData.title}
                    onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                    placeholder="e.g., Mobile Application Development"
                    className="bg-muted/50"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="shortDesc">Short Description</Label>
                  <Input
                    id="shortDesc"
                    value={formData.shortDescription}
                    onChange={(e) => setFormData(prev => ({ ...prev, shortDescription: e.target.value }))}
                    placeholder="Brief description for cards and previews"
                    className="bg-muted/50"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="fullDesc">Full Description</Label>
                  <Textarea
                    id="fullDesc"
                    value={formData.fullDescription}
                    onChange={(e) => setFormData(prev => ({ ...prev, fullDescription: e.target.value }))}
                    placeholder="Detailed description for the service page"
                    className="bg-muted/50 min-h-[120px]"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="tech">Technologies (comma-separated)</Label>
                  <Input
                    id="tech"
                    value={formData.technologies}
                    onChange={(e) => setFormData(prev => ({ ...prev, technologies: e.target.value }))}
                    placeholder="React Native, TypeScript, Node.js"
                    className="bg-muted/50"
                  />
                </div>
                <div className="flex justify-end gap-3 pt-4">
                  <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleSave} className="btn-primary">
                    {editingService ? 'Save Changes' : 'Create Service'}
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Services List */}
        <div className="space-y-4">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="card-glass rounded-xl border border-border/50 p-6"
            >
              <div className="flex items-start gap-4">
                <button className="p-2 text-muted-foreground hover:text-foreground cursor-grab">
                  <GripVertical size={20} />
                </button>
                <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl">📱</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-lg font-semibold text-foreground">{service.title}</h3>
                    {!service.isActive && (
                      <span className="text-xs px-2 py-0.5 rounded bg-muted text-muted-foreground">
                        Hidden
                      </span>
                    )}
                  </div>
                  <p className="text-muted-foreground text-sm mb-2">{service.shortDescription}</p>
                  <div className="flex flex-wrap gap-1">
                    {service.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-2 mr-4">
                    <Switch
                      checked={service.isActive}
                      onCheckedChange={() => handleToggleActive(service.id)}
                    />
                    <span className="text-sm text-muted-foreground">
                      {service.isActive ? <Eye size={16} /> : <EyeOff size={16} />}
                    </span>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleEdit(service)}
                    className="text-muted-foreground hover:text-foreground"
                  >
                    <Edit2 size={18} />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleDelete(service.id)}
                    className="text-muted-foreground hover:text-destructive"
                  >
                    <Trash2 size={18} />
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default CMSServices;
