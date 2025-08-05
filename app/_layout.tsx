import React, { useState, useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { AuthProvider, useAuth } from '@/contexts/AuthContext';
import SplashScreen from '@/components/SplashScreen';
import LoginScreen from '@/components/LoginScreen';
import { useFrameworkReady } from '@/hooks/useFrameworkReady';

function AppContent() {
  const [showSplash, setShowSplash] = useState(true);
  const [isAppReady, setIsAppReady] = useState(false);
  const { isAuthenticated, isLoading } = useAuth();
  
  useFrameworkReady();

  useEffect(() => {
    // Simulate app initialization
    const timer = setTimeout(() => {
      setIsAppReady(true);
    }, 100);
    
    return () => clearTimeout(timer);
  }, []);

  // Show splash screen on first load
  if (!isAppReady || showSplash) {
    return (
      <SplashScreen 
        onAnimationComplete={() => setShowSplash(false)} 
      />
    );
  }

  // Show loading or login screen if not authenticated
  if (isLoading) {
    return (
      <SplashScreen 
        onAnimationComplete={() => {}} 
      />
    );
  }

  if (!isAuthenticated) {
    return <LoginScreen />;
  }

  // Show main app if authenticated
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="+not-found" />
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <AppContent />
      <StatusBar style="auto" />
    </AuthProvider>
  );
}
