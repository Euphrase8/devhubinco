# Authentication System

## Overview
The DevHub website now includes a comprehensive authentication system with login/signup functionality, protected routes, and user dashboard.

## Features

### 🚀 Authentication Pages
- **Login Page** (`/auth/login`) - Clean, modern authentication interface
- **Signup Functionality** - Email/password registration with validation
- **OAuth Integration** - GitHub and Google login support
- **Password Recovery** - Built-in password reset flows

### 🔐 Security Features
- Form validation with real-time error feedback
- Password strength requirements
- Secure session management
- Protected routes for authenticated users only

### 🎨 UI Components
- Consistent design language matching the DevHub brand
- Responsive layouts for all device sizes
- Smooth animations and transitions
- Dark/light theme support

### 📱 User Experience
- Loading states and feedback indicators
- Intuitive navigation between auth states
- Persistent sessions across browser restarts
- Mobile-friendly touch targets

## File Structure
```
src/
├── components/
│   └── auth/
│       ├── AuthButtons.tsx     # Reusable auth button component
│       └── ProtectedRoute.tsx  # Route protection wrapper
├── contexts/
│   └── AuthContext.tsx         # Global auth state management
├── pages/
│   ├── auth/
│   │   └── LoginPage.tsx       # Main authentication page
│   ├── Dashboard.tsx           # User dashboard
│   └── Profile.tsx             # User profile settings
└── integrations/
    └── supabase/
        ├── client.ts           # Supabase client configuration
        └── types.ts            # TypeScript definitions
```

## Routes
- `/auth/login` - Authentication page (login/signup)
- `/dashboard` - Protected user dashboard
- `/profile` - Protected profile settings page

## Usage

### Adding Protected Routes
Wrap any component that requires authentication:
```tsx
import ProtectedRoute from '@/components/auth/ProtectedRoute';

function MyProtectedComponent() {
  return (
    <ProtectedRoute>
      <div>Your protected content here</div>
    </ProtectedRoute>
  );
}
```

### Using Auth Context
Access user data and auth functions anywhere:
```tsx
import { useAuth } from '@/contexts/AuthContext';

function MyComponent() {
  const { user, signIn, signOut } = useAuth();
  
  return <div>Welcome, {user?.email}</div>;
}
```

### Auth Buttons Component
Reusable authentication buttons for different contexts:
```tsx
import AuthButtons from '@/components/auth/AuthButtons';

// Navbar style
<AuthButtons variant="navbar" />

// Compact style (mobile)
<AuthButtons variant="compact" />

// Sidebar style
<AuthButtons variant="sidebar" />
```

## Supabase Integration
The system uses Supabase for authentication:
- Email/password authentication
- OAuth providers (GitHub, Google)
- Session persistence
- Real-time auth state updates

Environment variables required:
```
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_key
```

## Customization
- Modify colors in `src/index.css` to match brand guidelines
- Update validation rules in `LoginPage.tsx`
- Extend user profiles in `Profile.tsx`
- Add new OAuth providers in the auth configuration

## Testing
The authentication system can be tested locally:
1. Start the development server: `npm run dev`
2. Navigate to `/auth/login`
3. Test login/signup flows
4. Access protected routes like `/dashboard`

Note: For full functionality, configure Supabase credentials in your environment variables.