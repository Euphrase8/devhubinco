import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, 
  Settings, 
  LogOut, 
  User, 
  BarChart3, 
  Code, 
  Database,
  Calendar,
  Bell,
  Search,
  Filter,
  Plus,
  MoreHorizontal
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/contexts/AuthContext';
import ProtectedRoute from '@/components/auth/ProtectedRoute';

interface UserProfile {
  id: string;
  email: string;
  full_name?: string;
  created_at: string;
}

export default function DashboardPage() {
  const { user, signOut } = useAuth();
  const [loading] = useState(false);

  const handleLogout = async () => {
    await signOut();
    window.location.href = '/auth/login';
  };

  const stats = [
    { title: 'Active Projects', value: '12', change: '+2', icon: Code, color: 'text-devhub-maroon' },
    { title: 'Hours Tracked', value: '142', change: '+12%', icon: Calendar, color: 'text-blue-500' },
    { title: 'API Calls', value: '2.4K', change: '+18%', icon: Database, color: 'text-green-500' },
    { title: 'Performance', value: '98%', change: '+3%', icon: BarChart3, color: 'text-purple-500' },
  ];

  const recentProjects = [
    {
      id: 1,
      name: 'E-commerce Platform',
      status: 'In Progress',
      progress: 75,
      lastUpdated: '2 hours ago',
      team: 3
    },
    {
      id: 2,
      name: 'Mobile Banking App',
      status: 'Review',
      progress: 90,
      lastUpdated: '1 day ago',
      team: 2
    },
    {
      id: 3,
      name: 'Analytics Dashboard',
      status: 'Planning',
      progress: 15,
      lastUpdated: '3 days ago',
      team: 1
    }
  ];

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-background dark">
        {/* Header */}
        <header className="border-b border-border bg-card">
          <div className="container-wide py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-devhub-maroon to-devhub-maroon-glow flex items-center justify-center">
                    <LayoutDashboard className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h1 className="text-xl font-bold text-foreground">Dashboard</h1>
                    <p className="text-sm text-muted-foreground">Welcome back, {user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'User'}</p>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <Button variant="ghost" size="sm" className="rounded-lg">
                  <Bell className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="sm" className="rounded-lg">
                  <Settings className="w-4 h-4" />
                </Button>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="rounded-lg flex items-center gap-2"
                  onClick={handleLogout}
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </Button>
              </div>
            </div>
          </div>
        </header>

        <main className="container-wide py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="card-elevated hover:border-devhub-maroon/30 transition-all duration-300">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    {stat.title}
                  </CardTitle>
                  <stat.icon className={`w-5 h-5 ${stat.color}`} />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                  <p className="text-xs text-green-500 mt-1">↑ {stat.change} from last month</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Projects */}
          <div className="lg:col-span-2">
            <Card className="card-elevated">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-lg">Recent Projects</CardTitle>
                    <CardDescription>Your active development projects</CardDescription>
                  </div>
                  <Button className="rounded-lg">
                    <Plus className="w-4 h-4 mr-2" />
                    New Project
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentProjects.map((project) => (
                    <div 
                      key={project.id} 
                      className="flex items-center justify-between p-4 rounded-xl border border-border hover:bg-muted/30 transition-colors cursor-pointer"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-devhub-maroon/20 to-devhub-navy/20 flex items-center justify-center">
                          <Code className="w-5 h-5 text-devhub-maroon" />
                        </div>
                        <div>
                          <h3 className="font-medium text-foreground">{project.name}</h3>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge 
                              variant={project.status === 'In Progress' ? 'default' : 'secondary'}
                              className={project.status === 'In Progress' ? 'bg-devhub-maroon' : ''}
                            >
                              {project.status}
                            </Badge>
                            <span className="text-xs text-muted-foreground">
                              Updated {project.lastUpdated}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <div className="text-sm font-medium text-foreground">{project.progress}%</div>
                          <div className="w-24 h-2 bg-muted/30 rounded-full mt-1">
                            <div 
                              className="h-full bg-devhub-maroon rounded-full" 
                              style={{ width: `${project.progress}%` }}
                            ></div>
                          </div>
                        </div>
                        <Button variant="ghost" size="sm">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions & Activity */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card className="card-elevated">
              <CardHeader>
                <CardTitle className="text-lg">Quick Actions</CardTitle>
                <CardDescription>Frequently used tools</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full justify-start rounded-lg" variant="outline">
                  <Code className="w-4 h-4 mr-2" />
                  New Repository
                </Button>
                <Button className="w-full justify-start rounded-lg" variant="outline">
                  <Database className="w-4 h-4 mr-2" />
                  Database Setup
                </Button>
                <Button className="w-full justify-start rounded-lg" variant="outline">
                  <BarChart3 className="w-4 h-4 mr-2" />
                  Analytics Report
                </Button>
                <Button className="w-full justify-start rounded-lg" variant="outline">
                  <Settings className="w-4 h-4 mr-2" />
                  Project Settings
                </Button>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card className="card-elevated">
              <CardHeader>
                <CardTitle className="text-lg">Recent Activity</CardTitle>
                <CardDescription>Last 7 days</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { action: 'Pushed to main branch', project: 'ecommerce-platform', time: '2 hours ago' },
                    { action: 'Created new API endpoint', project: 'banking-api', time: '5 hours ago' },
                    { action: 'Fixed critical bug', project: 'analytics-dashboard', time: '1 day ago' },
                    { action: 'Deployed to production', project: 'mobile-app', time: '1 day ago' },
                  ].map((activity, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-devhub-maroon mt-2 flex-shrink-0"></div>
                      <div>
                        <p className="text-sm text-foreground">{activity.action}</p>
                        <p className="text-xs text-muted-foreground">{activity.project} • {activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
    </ProtectedRoute>
  );
}