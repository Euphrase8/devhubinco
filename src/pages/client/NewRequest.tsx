import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Smartphone, Globe, Server, Cloud, Wrench, ArrowRight, Loader2 } from 'lucide-react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import DashboardHeader from '@/components/dashboard/DashboardHeader';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

const services = [
  { id: 'mobile', name: 'Mobile App Development', icon: Smartphone, description: 'iOS & Android apps with React Native' },
  { id: 'website', name: 'Website Development', icon: Globe, description: 'Modern web applications & sites' },
  { id: 'system', name: 'System Development', icon: Server, description: 'Custom enterprise solutions' },
  { id: 'hosting', name: 'Hosting & Infrastructure', icon: Cloud, description: 'VPS setup & server management' },
  { id: 'hardware', name: 'Hardware Maintenance', icon: Wrench, description: 'Repair & network setup' },
];

const NewRequest = () => {
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    budget: '',
    timeline: '',
  });
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = async () => {
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    toast({
      title: 'Request Submitted!',
      description: 'Your service request has been sent. Our team will contact you soon.',
    });
    
    navigate('/dashboard/requests');
  };

  return (
    <DashboardLayout>
      <DashboardHeader title="New Service Request" />
      
      <div className="p-6 max-w-4xl mx-auto">
        {/* Progress Indicator */}
        <div className="flex items-center justify-center mb-8">
          <div className="flex items-center gap-4">
            <div className={cn(
              "w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-colors",
              step >= 1 ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
            )}>
              1
            </div>
            <div className={cn("w-16 h-1 rounded-full", step >= 2 ? "bg-primary" : "bg-muted")} />
            <div className={cn(
              "w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-colors",
              step >= 2 ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
            )}>
              2
            </div>
            <div className={cn("w-16 h-1 rounded-full", step >= 3 ? "bg-primary" : "bg-muted")} />
            <div className={cn(
              "w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-colors",
              step >= 3 ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
            )}>
              3
            </div>
          </div>
        </div>

        {/* Step 1: Select Service */}
        {step === 1 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-foreground">What service do you need?</h2>
              <p className="text-muted-foreground">Select the type of service you're interested in</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {services.map((service) => (
                <button
                  key={service.id}
                  onClick={() => setSelectedService(service.id)}
                  className={cn(
                    "p-6 rounded-xl border-2 transition-all text-left",
                    selectedService === service.id
                      ? "border-primary bg-primary/10"
                      : "border-border hover:border-primary/50 bg-card"
                  )}
                >
                  <service.icon className={cn(
                    "w-8 h-8 mb-3",
                    selectedService === service.id ? "text-primary" : "text-muted-foreground"
                  )} />
                  <h3 className="font-semibold text-foreground mb-1">{service.name}</h3>
                  <p className="text-sm text-muted-foreground">{service.description}</p>
                </button>
              ))}
            </div>
            <div className="flex justify-end mt-8">
              <Button
                onClick={() => setStep(2)}
                disabled={!selectedService}
                className="btn-primary gap-2"
              >
                Continue
                <ArrowRight size={18} />
              </Button>
            </div>
          </motion.div>
        )}

        {/* Step 2: Project Details */}
        {step === 2 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-foreground">Tell us about your project</h2>
              <p className="text-muted-foreground">Provide details to help us understand your needs</p>
            </div>
            <div className="card-glass rounded-xl border border-border/50 p-6 space-y-6">
              <div className="space-y-2">
                <Label htmlFor="title">Project Title</Label>
                <Input
                  id="title"
                  placeholder="e.g., E-commerce Mobile Application"
                  value={formData.title}
                  onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                  className="bg-muted/50"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Project Description</Label>
                <Textarea
                  id="description"
                  placeholder="Describe your project requirements, goals, and any specific features you need..."
                  value={formData.description}
                  onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                  className="bg-muted/50 min-h-[150px]"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="budget">Estimated Budget (Optional)</Label>
                  <Input
                    id="budget"
                    placeholder="e.g., $5,000 - $10,000"
                    value={formData.budget}
                    onChange={(e) => setFormData(prev => ({ ...prev, budget: e.target.value }))}
                    className="bg-muted/50"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="timeline">Preferred Timeline (Optional)</Label>
                  <Input
                    id="timeline"
                    placeholder="e.g., 2-3 months"
                    value={formData.timeline}
                    onChange={(e) => setFormData(prev => ({ ...prev, timeline: e.target.value }))}
                    className="bg-muted/50"
                  />
                </div>
              </div>
            </div>
            <div className="flex justify-between mt-8">
              <Button variant="outline" onClick={() => setStep(1)}>
                Back
              </Button>
              <Button
                onClick={() => setStep(3)}
                disabled={!formData.title || !formData.description}
                className="btn-primary gap-2"
              >
                Review Request
                <ArrowRight size={18} />
              </Button>
            </div>
          </motion.div>
        )}

        {/* Step 3: Review & Submit */}
        {step === 3 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-foreground">Review Your Request</h2>
              <p className="text-muted-foreground">Make sure everything looks correct before submitting</p>
            </div>
            <div className="card-glass rounded-xl border border-border/50 p-6 space-y-6">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Service Type</p>
                <p className="font-medium text-foreground">
                  {services.find(s => s.id === selectedService)?.name}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Project Title</p>
                <p className="font-medium text-foreground">{formData.title}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Description</p>
                <p className="text-foreground">{formData.description}</p>
              </div>
              {formData.budget && (
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Budget</p>
                  <p className="font-medium text-foreground">{formData.budget}</p>
                </div>
              )}
              {formData.timeline && (
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Timeline</p>
                  <p className="font-medium text-foreground">{formData.timeline}</p>
                </div>
              )}
            </div>
            <div className="flex justify-between mt-8">
              <Button variant="outline" onClick={() => setStep(2)}>
                Back
              </Button>
              <Button
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="btn-primary gap-2"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="animate-spin" size={18} />
                    Submitting...
                  </>
                ) : (
                  <>
                    Submit Request
                    <ArrowRight size={18} />
                  </>
                )}
              </Button>
            </div>
          </motion.div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default NewRequest;
