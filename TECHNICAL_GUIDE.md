# CODEGISOFT Social Network App - Technical Implementation Guide

## Detailed Code Analysis for Beginners

### Authentication Flow - Step by Step

#### 1. App Startup Process

**File: `app/_layout.tsx`**
```typescript
export default function RootLayout() {
  return (
    <AuthProvider>           // Wraps entire app with authentication
      <AppContent />         // Main app logic
      <StatusBar style="auto" />
    </AuthProvider>
  );
}
```

**What happens:**
1. App starts
2. AuthProvider component wraps everything
3. AppContent checks if user is logged in
4. Shows splash screen → login → or main app

#### 2. Authentication Context Explained

**File: `contexts/AuthContext.tsx`**

**Key Concepts:**
```typescript
// 1. User Interface - defines what a user looks like
interface User {
  id: string;           // Unique identifier
  email: string;        // Login email
  password: string;     // Login password (in real app, this would be hashed)
  name: string;         // Display name
  role: 'student' | 'mentor' | 'admin';  // User type
  avatar?: string;      // Profile picture URL (optional)
  phone?: string;       // Phone number (optional)
  courses?: string[];   // Array of courses (optional)
  status: 'active' | 'inactive';  // Account status
}

// 2. Login Credentials - what user enters to login
interface LoginCredentials {
  email: string;
  password: string;
  role: 'student' | 'mentor' | 'admin';
}

// 3. Authentication State - current login status
interface AuthState {
  user: User | null;        // Current logged-in user (null if not logged in)
  isAuthenticated: boolean; // True if logged in, false if not
  isLoading: boolean;       // True while checking login status
}
```

**Login Function Breakdown:**
```typescript
const login = async (credentials: LoginCredentials) => {
  try {
    // Step 1: Find user in mock database
    const user = mockUsers.find(
      u => u.email.toLowerCase() === credentials.email.toLowerCase() && 
           u.password === credentials.password &&
           u.role === credentials.role
    );

    // Step 2: Check if user exists
    if (!user) {
      return { success: false, message: 'Invalid credentials or role mismatch' };
    }

    // Step 3: Check if account is active
    if (user.status !== 'active') {
      return { success: false, message: 'Account is inactive' };
    }

    // Step 4: Login successful - update app state
    setAuthState({
      user,                    // Store user data
      isAuthenticated: true,   // Mark as logged in
      isLoading: false,        // Stop loading
    });

    return { success: true, message: 'Login successful' };
  } catch (error) {
    console.error('Login error:', error);
    return { success: false, message: 'Login failed' };
  }
};
```

#### 3. Role-Based Access Control

**How it works in every component:**
```typescript
// 1. Get current user from context
const { user } = useAuth();

// 2. Check user role and show appropriate content
if (user?.role === 'student') {
  return <StudentContent />;
} else if (user?.role === 'mentor') {
  return <MentorContent />;
} else if (user?.role === 'admin') {
  return <AdminContent />;
} else {
  return <AccessDeniedContent />;
}
```

### Component Architecture Explained

#### 1. Screen Components vs. Reusable Components

**Screen Components** (in `app/(tabs)/`)
- Full-screen views
- Handle navigation
- Manage their own state
- Examples: `index.tsx`, `profile.tsx`, `jobs.tsx`

**Reusable Components** (in `components/`)
- Smaller, focused pieces
- Receive data via props
- Can be used in multiple places
- Examples: `StudentDashboard.tsx`, `SplashScreen.tsx`

#### 2. Props vs. State vs. Context

**Props** - Data passed from parent to child:
```typescript
// Parent component
<StudentDashboard user={user} />

// Child component receives props
interface StudentDashboardProps {
  user: User;  // This is a prop
}

export default function StudentDashboard({ user }: StudentDashboardProps) {
  // Use the user prop here
  return <Text>{user.name}</Text>;
}
```

**State** - Data that can change within a component:
```typescript
export default function LoginScreen() {
  // This is component state - data that can change
  const [credentials, setCredentials] = useState({
    email: '',
    password: '',
    role: 'student'
  });
  
  // When user types, state updates
  const handleEmailChange = (email: string) => {
    setCredentials({ ...credentials, email });
  };
}
```

**Context** - Data shared across many components:
```typescript
// AuthContext shares user data with entire app
const { user, login, logout } = useAuth();  // Available anywhere in app
```

#### 3. Conditional Rendering Patterns

**Simple Conditional:**
```typescript
{user?.role === 'student' && <StudentFeatures />}
// Shows StudentFeatures only if user is a student
```

**If-Else Pattern:**
```typescript
{user?.role === 'student' ? (
  <StudentFeatures />     // Show this if student
) : (
  <NonStudentMessage />   // Show this if not student
)}
```

**Multiple Conditions:**
```typescript
{user?.role === 'student' && <StudentFeatures />}
{user?.role === 'mentor' && <MentorFeatures />}
{user?.role === 'admin' && <AdminFeatures />}
```

**Early Return Pattern:**
```typescript
// Check condition first, return early if needed
if (!user || user.role !== 'student') {
  return <AccessDenied />;
}

// Continue with main component logic
return <StudentContent />;
```

### Data Flow Explanation

#### 1. How User Data Flows Through the App

```
1. User logs in → AuthContext stores user data
2. AuthContext provides user to all components
3. Components check user.role to show appropriate content
4. User interacts with app → components update
5. User logs out → AuthContext clears user data
```

#### 2. Mock Data Structure

**File: `data/authData.ts`**
```typescript
export const mockUsers: User[] = [
  {
    id: '1',                    // Unique identifier
    email: 'alex@student.com',  // Login email
    password: 'student123',     // Login password
    name: 'Alex Johnson',       // Display name
    role: 'student',           // Determines what features they see
    avatar: 'https://...',     // Profile picture
    phone: '+237 650 123 456', // Contact info
    courses: ['React Native'], // What they're studying
    status: 'active'           // Account status
  },
  // More users...
];
```

#### 3. How Referral System Works

**File: `app/(tabs)/referrals.tsx`**

**Data Structure:**
```typescript
const mockReferralData = {
  totalReferrals: 8,           // How many people they've referred
  pendingRewards: 75000,       // CFA Francs waiting to be paid
  totalEarned: 225000,         // CFA Francs earned so far
  referralCode: 'ALEX2024',    // Unique code to share
  referrals: [                 // List of people they referred
    {
      id: 1,
      name: 'Sarah Johnson',    // Who they referred
      status: 'completed',     // Has the person finished their course?
      course: 'React Native',  // What course they took
      reward: 25000,           // How much CFA earned
      date: '2024-01-15'       // When they signed up
    }
  ]
};
```

**Business Logic:**
1. Student gets unique referral code
2. They share code with friends
3. Friend signs up using code
4. Friend completes course
5. Both student and friend earn CFA Francs
6. Rewards vary by course type (25,000 - 50,000 CFA)

### Styling and UI Patterns

#### 1. StyleSheet Pattern

```typescript
const styles = StyleSheet.create({
  container: {
    flex: 1,                    // Takes up full available space
    backgroundColor: '#F9FAFB', // Light gray background
  },
  card: {
    backgroundColor: '#FFFFFF',  // White background
    padding: 20,                // Internal spacing
    borderRadius: 12,           // Rounded corners
    margin: 16,                 // External spacing
    shadowColor: '#000',        // Drop shadow color
    shadowOffset: { width: 0, height: 2 },  // Shadow position
    shadowOpacity: 0.05,        // Shadow transparency
    shadowRadius: 4,            // Shadow blur
    elevation: 2,               // Android shadow
  },
});
```

#### 2. Color System

**Primary Colors:**
- `#2563EB` - Blue (primary buttons, links)
- `#10B981` - Green (success, completed states)
- `#F59E0B` - Orange (warnings, pending states)
- `#EF4444` - Red (errors, dangerous actions)

**Text Colors:**
- `#111827` - Dark gray (main text)
- `#6B7280` - Medium gray (secondary text)
- `#9CA3AF` - Light gray (placeholder text)

**Background Colors:**
- `#FFFFFF` - White (cards, containers)
- `#F9FAFB` - Very light gray (page backgrounds)
- `#F3F4F6` - Light gray (input backgrounds)

#### 3. Layout Patterns

**Flex Layout:**
```typescript
flexDirection: 'row',        // Arrange children horizontally
justifyContent: 'center',    // Center horizontally
alignItems: 'center',        // Center vertically
gap: 12,                     // Space between children
```

**Card Layout:**
```typescript
backgroundColor: '#FFFFFF',
padding: 20,
borderRadius: 12,
margin: 16,
shadowColor: '#000',
shadowOffset: { width: 0, height: 2 },
shadowOpacity: 0.05,
shadowRadius: 4,
elevation: 2,
```

### Navigation System

#### 1. Tab Navigation Structure

**File: `app/(tabs)/_layout.tsx`**

```typescript
<Tabs>
  <Tabs.Screen name="index" />     // Home screen (index.tsx)
  <Tabs.Screen name="network" />   // Network screen (network.tsx)
  <Tabs.Screen name="jobs" />      // Jobs screen (jobs.tsx)
  <Tabs.Screen name="profile" />   // Profile screen (profile.tsx)
  <Tabs.Screen name="referrals" /> // Referrals screen (referrals.tsx)
</Tabs>
```

**How it works:**
- Each `Tabs.Screen` corresponds to a file in the `(tabs)` folder
- Users tap tabs at bottom to switch between screens
- Navigation state is managed automatically

#### 2. Role-Based Tab Visibility

```typescript
// Students see all tabs
Home | Network | Jobs | Referrals | Profile

// Mentors see these tabs
Home | Network | Opportunities | Profile

// Admins see these tabs
Home | Users | System | Profile
```

**Implementation:**
```typescript
{/* Show referrals tab only for students */}
{user?.role === 'student' && (
  <Tabs.Screen
    name="referrals"
    options={{
      title: 'Referrals',
      tabBarIcon: ({ size, color }) => <Gift size={size} color={color} />
    }}
  />
)}
```

### State Management Patterns

#### 1. Component State (useState)

**When to use:** Data that only one component needs
```typescript
const [searchQuery, setSearchQuery] = useState('');
const [isLoading, setIsLoading] = useState(false);
```

#### 2. Context State (useContext)

**When to use:** Data that many components need
```typescript
// Available anywhere in app after user logs in
const { user, isAuthenticated, logout } = useAuth();
```

#### 3. Props for Data Flow

**When to use:** Passing data from parent to specific child
```typescript
// Parent passes user data to dashboard
<StudentDashboard user={user} />
```

### Error Handling Patterns

#### 1. Try-Catch for Async Operations

```typescript
const handleLogin = async () => {
  try {
    const result = await login(credentials);
    if (!result.success) {
      Alert.alert('Login Failed', result.message);
    }
  } catch (error) {
    Alert.alert('Error', 'An unexpected error occurred');
  }
};
```

#### 2. Conditional Rendering for Error States

```typescript
if (!user) {
  return <LoginRequired />;
}

if (user.role !== 'student') {
  return <AccessDenied />;
}

// Continue with normal component
return <StudentContent />;
```

#### 3. Loading States

```typescript
if (isLoading) {
  return <LoadingSpinner />;
}

return <MainContent />;
```

### Performance Considerations

#### 1. List Rendering Optimization

```typescript
// Use key prop for efficient re-rendering
{items.map((item) => (
  <ItemComponent key={item.id} item={item} />
))}
```

#### 2. Conditional Imports

```typescript
// Only import dashboard components when needed
{user?.role === 'student' && <StudentDashboard user={user} />}
{user?.role === 'mentor' && <MentorDashboard user={user} />}
{user?.role === 'admin' && <AdminDashboard user={user} />}
```

#### 3. Image Optimization

```typescript
<Image 
  source={{ uri: user.avatar }} 
  style={{ width: 50, height: 50 }}
  resizeMode="cover"  // Optimize image rendering
/>
```

### Security Considerations

#### 1. Input Validation

```typescript
if (!credentials.email || !credentials.password) {
  Alert.alert('Error', 'Please fill in all fields');
  return;
}
```

#### 2. Role-Based Access Control

```typescript
// Always check user role before showing sensitive content
if (user?.role !== 'admin') {
  return <AccessDenied />;
}
```

#### 3. Secure Storage (Production)

```typescript
// Current implementation (development only)
// In production, use secure storage for tokens
// Never store passwords in plain text
```

### Testing the App

#### 1. Manual Testing Steps

1. **Start the app:** `npm run dev`
2. **Test login flow:**
   - Try each user role
   - Test with wrong credentials
   - Test with correct credentials
3. **Test role-based features:**
   - Login as student → check referral access
   - Login as mentor → check teaching features
   - Login as admin → check user management
4. **Test navigation:**
   - Ensure correct tabs show for each role
   - Test logout functionality

#### 2. Common Test Cases

**Authentication:**
- Valid login succeeds
- Invalid login fails with error message
- Logout clears user data
- Role mismatch shows appropriate error

**Role-Based Access:**
- Students can access referrals
- Mentors cannot access referrals
- Admins see system management tools
- Access denied pages work correctly

**Navigation:**
- Correct tabs show for each role
- Tab navigation works smoothly
- Back navigation works properly

### Deployment Considerations

#### 1. Environment Configuration

**Development:**
- Uses mock data
- Console logging enabled
- Hot reloading active

**Production:**
- Real database connection
- API endpoints configured
- Error tracking enabled
- Performance monitoring

#### 2. Build Process

```bash
# For development
npm run dev

# For production build
npm run build:web
expo build:android
expo build:ios
```

#### 3. App Store Deployment

1. Configure app.json
2. Generate app icons
3. Create screenshots
4. Submit to app stores
5. Handle app store reviews

This technical guide provides deep insights into how every part of the codebase works. Use it alongside the main documentation to fully understand the implementation details.
