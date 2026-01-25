import { Button } from '@/components/ui/button';
import { LogOut, User } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { Link } from 'react-router-dom';

interface AuthButtonsProps {
  variant?: 'navbar' | 'sidebar' | 'compact';
}

export default function AuthButtons({ variant = 'navbar' }: AuthButtonsProps) {
  const { user, signOut } = useAuth();

  const handleLogout = async () => {
    await signOut();
    window.location.href = '/';
  };

  if (user) {
    // User is logged in
    switch (variant) {
      case 'compact':
        return (
          <div className="flex items-center gap-2">
            <span className="text-sm text-foreground truncate max-w-[120px]">
              {user.user_metadata?.full_name || user.email?.split('@')[0]}
            </span>
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={handleLogout}
              className="h-8 w-8 p-0"
            >
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        );
      
      case 'sidebar':
        return (
          <div className="space-y-2">
            <div className="flex items-center gap-3 p-2 rounded-lg bg-muted/50">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-devhub-maroon to-devhub-maroon-glow flex items-center justify-center">
                <User className="w-4 h-4 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">
                  {user.user_metadata?.full_name || user.email?.split('@')[0]}
                </p>
                <p className="text-xs text-muted-foreground truncate">
                  {user.email}
                </p>
              </div>
            </div>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={handleLogout}
              className="w-full justify-start"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        );
      
      case 'navbar':
      default:
        return (
          <div className="flex items-center gap-2">
            <Link to="/dashboard">
              <Button variant="ghost" size="sm" className="rounded-lg">
                <User className="w-4 h-4 mr-2" />
                Dashboard
              </Button>
            </Link>
            <Link to="/profile">
              <Button variant="ghost" size="sm" className="rounded-lg">
                Profile
              </Button>
            </Link>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={handleLogout}
              className="rounded-lg"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        );
    }
  }

  // User is not logged in
  switch (variant) {
    case 'compact':
      return (
        <Link to="/auth/login">
          <Button variant="ghost" size="sm" className="h-8">
            Login
          </Button>
        </Link>
      );
    
    case 'sidebar':
      return (
        <div className="space-y-2">
          <Link to="/auth/login">
            <Button variant="outline" size="sm" className="w-full">
              Login
            </Button>
          </Link>
        </div>
      );
    
    case 'navbar':
    default:
      return (
        <div className="flex items-center gap-3">
          <Link to="/auth/login">
            <Button variant="ghost" size="sm" className="rounded-lg">
              Login
            </Button>
          </Link>
        </div>
      );
  }
}