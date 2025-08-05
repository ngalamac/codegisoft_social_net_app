# CODEGISOFT Social Network App - Complete Beginner's Guide

## Table of Contents
1. [Project Overview](#project-overview)
2. [Technology Stack](#technology-stack)
3. [Project Structure](#project-structure)
4. [Authentication System](#authentication-system)
5. [User Roles & Permissions](#user-roles--permissions)
6. [Key Features](#key-features)
7. [Code Architecture](#code-architecture)
8. [Components Breakdown](#components-breakdown)
9. [Setup & Installation](#setup--installation)
10. [How to Extend](#how-to-extend)

---

## Project Overview

### What is this app?
The CODEGISOFT Social Network App is a mobile application built for a coding academy. It's like LinkedIn but specifically for students, mentors, and administrators of the CODEGISOFT Academy.

### Who uses it?
- **Students**: Learn, connect with peers, apply for jobs, earn referral rewards
- **Mentors**: Teach courses, manage students, find teaching opportunities
- **Administrators**: Manage the entire platform, users, and system settings

### What does it do?
- Secure login system with different user types
- Social networking features (connect with other users)
- Job/opportunity board
- Student referral program with rewards in CFA Francs
- Role-based dashboards and permissions
- Profile management

---

## Technology Stack

### What technologies are used?

**React Native with Expo**
- **What it is**: A framework to build mobile apps using JavaScript/TypeScript
- **Why**: Write once, run on both iOS and Android
- **Expo**: Makes development easier with built-in tools

**TypeScript**
- **What it is**: JavaScript with type checking
- **Why**: Catches errors before they happen, makes code more reliable

**Expo Router**
- **What it is**: Navigation system for the app
- **Why**: Handles moving between different screens

**Lucide Icons**
- **What it is**: Beautiful, consistent icons
- **Why**: Makes the app look professional

**Context API**
- **What it is**: React's way to share data between components
- **Why**: Manages user login state across the entire app

---

## Project Structure

```
📁 app/
  📁 (tabs)/           # Main app screens (tabs at bottom)
    📄 _layout.tsx     # Tab navigation setup
    📄 index.tsx       # Home screen
    📄 network.tsx     # Network/Users screen
    📄 jobs.tsx        # Jobs/Opportunities screen
    📄 profile.tsx     # User profile screen
    📄 referrals.tsx   # Referral program (students only)
  📄 _layout.tsx       # Main app layout
  📄 +not-found.tsx    # 404 error page

📁 components/
  📄 SplashScreen.tsx    # App loading screen
  📄 LoginScreen.tsx     # User login
  📄 StudentDashboard.tsx # Student-specific features
  📄 MentorDashboard.tsx  # Mentor-specific features
  📄 AdminDashboard.tsx   # Admin-specific features

📁 contexts/
  📄 AuthContext.tsx     # User login/logout management

📁 data/
  📄 authData.ts         # User accounts (mock data)
  📄 mockData.ts         # Sample app data

📁 types/
  📄 index.ts            # TypeScript type definitions
```

---

## Authentication System

### How login works

**Step 1: User selects their role**
```typescript
// Three types of users
type UserRole = 'student' | 'mentor' | 'admin';
```

**Step 2: User enters credentials**
```typescript
interface LoginCredentials {
  email: string;
  password: string;
  role: 'student' | 'mentor' | 'admin';
}
```

**Step 3: System validates**
- Checks if email exists
- Verifies password matches
- Confirms the selected role is correct
- Ensures account is active

**Step 4: User is logged in**
- User data is stored in app memory
- AuthContext provides user info to all screens
- App redirects to main interface

### Demo Accounts

**Student Account:**
- Email: alex.johnson@student.codegisoft.com
- Password: student123
- Role: Student

**Mentor Account:**
- Email: mike.rodriguez@mentor.codegisoft.com
- Password: mentor123
- Role: Mentor

**Admin Account:**
- Email: admin@codegisoft.com
- Password: admin123
- Role: Admin

---

## User Roles & Permissions

### Student Features
**What they can do:**
- View learning progress and GPA
- See active courses and assignments
- Connect with other students and mentors
- Apply for jobs
- Use referral program to earn CFA Francs
- Track achievements and certificates

**What they can't do:**
- Access admin functions
- Manage other users
- View system analytics
- Approve/reject applications

### Mentor Features
**What they can do:**
- Manage their students
- View teaching statistics
- See upcoming mentoring sessions
- Find teaching opportunities
- Grade assignments and give feedback
- Connect with other mentors

**What they can't do:**
- Access student referral program
- Perform admin functions
- Manage system users

### Admin Features
**What they can do:**
- Manage all users (students, mentors, other admins)
- View system-wide analytics
- Approve/reject applications
- Monitor system health
- Access all platform data
- Manage courses and content

**What they can't do:**
- Access student-specific features like referrals
- Directly participate in mentoring sessions

---

## Key Features

### 1. Splash Screen
**File:** `components/SplashScreen.tsx`

**What it does:**
- Shows CODEGISOFT Academy branding when app starts
- Animated logo and text
- Smooth transition to login/main app

**Code example:**
```typescript
// Animated fade-in effect
Animated.timing(fadeAnim, {
  toValue: 1,
  duration: 1000,
  useNativeDriver: true,
}).start();
```

### 2. Authentication
**File:** `contexts/AuthContext.tsx`

**What it does:**
- Manages user login state
- Provides user data to all components
- Handles logout functionality

**Key functions:**
```typescript
// Login function
const login = async (credentials: LoginCredentials) => {
  // Find user in database
  const user = mockUsers.find(u => 
    u.email === credentials.email && 
    u.password === credentials.password
  );
  
  if (user) {
    setAuthState({ user, isAuthenticated: true });
    return { success: true };
  }
  return { success: false, message: 'Invalid credentials' };
};
```

### 3. Role-Based Navigation
**File:** `app/(tabs)/_layout.tsx`

**What it does:**
- Shows different tabs based on user role
- Students see: Home, Network, Jobs, Referrals, Profile
- Mentors see: Home, Network, Opportunities, Profile
- Admins see: Home, Users, System, Profile

**Code example:**
```typescript
// Conditional tab rendering
{user?.role === 'student' && (
  <Tabs.Screen
    name="referrals"
    options={{
      title: 'Referrals',
      tabBarIcon: ({ size, color }) => (
        <Gift size={size} color={color} />
      ),
    }}
  />
)}
```

### 4. Referral System (Students Only)
**File:** `app/(tabs)/referrals.tsx`

**What it does:**
- Students can refer friends to earn CFA Francs
- Tracks referral history and rewards
- Shows different reward tiers
- Restricts access to non-students

**How it works:**
1. Student gets unique referral code
2. They share it with friends
3. When friend completes course, both earn rewards
4. Rewards range from 25,000 to 50,000 CFA

### 5. Role-Specific Dashboards
**Files:** `components/StudentDashboard.tsx`, `MentorDashboard.tsx`, `AdminDashboard.tsx`

**Student Dashboard:**
- Learning progress and GPA
- Upcoming assignments
- Recent achievements
- Quick action buttons

**Mentor Dashboard:**
- Student count and teaching stats
- Upcoming mentoring sessions
- Pending tasks (grading, reviews)
- Performance metrics

**Admin Dashboard:**
- System overview and health
- User management tools
- Pending approvals
- System alerts and analytics

---

## Code Architecture

### Context Pattern
**What it is:** A way to share data between components without passing props down manually.

**Example:**
```typescript
// AuthContext provides user data to entire app
const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  
  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// Any component can access user data
const { user, logout } = useAuth();
```

### Component Composition
**What it is:** Building complex UIs by combining smaller components.

**Example:**
```typescript
// Main Profile component uses role-specific dashboard
export default function ProfileScreen() {
  const { user } = useAuth();
  
  return (
    <SafeAreaView>
      {/* Common profile header */}
      <ProfileHeader user={user} />
      
      {/* Role-specific content */}
      {user?.role === 'student' && <StudentDashboard user={user} />}
      {user?.role === 'mentor' && <MentorDashboard user={user} />}
      {user?.role === 'admin' && <AdminDashboard user={user} />}
    </SafeAreaView>
  );
}
```

### Conditional Rendering
**What it is:** Showing different content based on conditions.

**Example:**
```typescript
// Show different content for different roles
{user?.role === 'admin' ? (
  <AdminContent />
) : user?.role === 'mentor' ? (
  <MentorContent />
) : (
  <StudentContent />
)}
```

---

## Components Breakdown

### 1. SplashScreen Component
```typescript
interface SplashScreenProps {
  onAnimationComplete: () => void;
}

// Shows animated logo and text
// Calls onAnimationComplete when done
// Uses Animated API for smooth transitions
```

### 2. LoginScreen Component
```typescript
// Features:
// - Role selection (Student/Mentor/Admin)
// - Email and password inputs
// - Demo credential buttons
// - Form validation
// - Loading states
```

### 3. Dashboard Components
```typescript
// StudentDashboard: Learning progress, assignments, achievements
// MentorDashboard: Teaching stats, sessions, pending tasks
// AdminDashboard: System overview, user management, approvals
```

### 4. Navigation Components
```typescript
// TabLayout: Bottom tab navigation
// Different tabs per role
// Icon and title configuration
```

---

## Setup & Installation

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn package manager
- Expo CLI
- VS Code (recommended)

### Installation Steps

1. **Clone the repository**
```bash
git clone [repository-url]
cd codegisoft_social_network
```

2. **Install dependencies**
```bash
npm install
```

3. **Start the development server**
```bash
npm run dev
```

4. **Test on device/simulator**
- Install Expo Go app on your phone
- Scan QR code from terminal
- Or use iOS Simulator/Android Emulator

### Project Configuration Files

**package.json**: Lists all dependencies and scripts
**app.json**: Expo configuration
**tsconfig.json**: TypeScript configuration
**expo-env.d.ts**: TypeScript environment types

---

## How to Extend

### Adding a New User Role

1. **Update User Interface**
```typescript
// In data/authData.ts
type UserRole = 'student' | 'mentor' | 'admin' | 'instructor';
```

2. **Add Mock User**
```typescript
// Add new user to mockUsers array
{
  id: '7',
  email: 'instructor@codegisoft.com',
  password: 'instructor123',
  role: 'instructor',
  // ... other properties
}
```

3. **Create Dashboard Component**
```typescript
// components/InstructorDashboard.tsx
export default function InstructorDashboard({ user }) {
  // Instructor-specific features
  return (
    <View>
      {/* Instructor dashboard content */}
    </View>
  );
}
```

4. **Update Navigation**
```typescript
// app/(tabs)/_layout.tsx
// Add instructor-specific tabs
{user?.role === 'instructor' && (
  <Tabs.Screen name="courses" options={{ title: 'My Courses' }} />
)}
```

### Adding a New Feature

1. **Create the Component**
```typescript
// components/NewFeature.tsx
export default function NewFeature() {
  return (
    <View>
      {/* Feature content */}
    </View>
  );
}
```

2. **Add Navigation Route**
```typescript
// Add to appropriate tab or create new screen
```

3. **Update Permissions**
```typescript
// Add role-based access control
if (user?.role !== 'allowedRole') {
  return <AccessDeniedScreen />;
}
```

### Modifying Styles

**Global Styles:**
- Consistent color scheme using hex colors
- Standard spacing and typography
- Shadow and elevation effects

**Component Styles:**
```typescript
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB', // Light gray background
  },
  primaryButton: {
    backgroundColor: '#2563EB', // Blue
    padding: 12,
    borderRadius: 8,
  },
  // ... more styles
});
```

### Adding New Mock Data

1. **Users:** Update `data/authData.ts`
2. **Posts:** Update `data/mockData.ts`
3. **Jobs:** Update job arrays in respective files

---

## Best Practices

### Code Organization
- Keep components small and focused
- Use TypeScript for type safety
- Follow consistent naming conventions
- Comment complex logic

### Security
- Never store real passwords in plain text
- Use proper authentication in production
- Validate user permissions on all actions

### Performance
- Use React.memo for expensive components
- Implement proper loading states
- Optimize images and assets

### User Experience
- Provide clear feedback for all actions
- Handle error states gracefully
- Ensure accessibility compliance

---

## Common Issues & Solutions

### Issue: "Cannot find module" errors
**Solution:** Run `npm install` to install all dependencies

### Issue: Metro bundler errors
**Solution:** Clear cache with `npx expo start -c`

### Issue: Authentication not persisting
**Solution:** The current implementation uses in-memory state. For production, implement AsyncStorage or secure storage.

### Issue: Role-based features not showing
**Solution:** Check user role in AuthContext and ensure proper conditional rendering

---

## Glossary

**Component**: A reusable piece of UI code
**Context**: React pattern for sharing data between components
**Hook**: Special React functions that start with "use"
**Props**: Data passed from parent to child components
**State**: Data that can change and trigger re-renders
**TypeScript**: JavaScript with type checking
**Expo**: Platform for building React Native apps
**Navigation**: Moving between different screens
**Authentication**: Process of verifying user identity
**Role-based Access**: Showing different features based on user type

---

## Further Learning Resources

### React Native
- [React Native Documentation](https://reactnative.dev/)
- [Expo Documentation](https://docs.expo.dev/)

### TypeScript
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

### React Concepts
- [React Documentation](https://react.dev/)
- [React Native Navigation](https://reactnavigation.org/)

### Mobile Development
- [iOS Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/)
- [Android Material Design](https://material.io/design)

---

This documentation provides a comprehensive understanding of the CODEGISOFT Social Network App. Start with the basics and gradually explore more advanced concepts as you become comfortable with the codebase.
