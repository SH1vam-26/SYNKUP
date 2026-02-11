"use client";

import { OnboardingWizard } from '@/components/onboarding/OnboardingWizard';
import { AetherfolioLogo } from '@/components/onboarding/AetherfolioLogo';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { emptyProfile, type StudentProfile, convertAiProfileToFormState } from '@/lib/schema';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';

export default function OnboardingPage() {
  const [initialProfile, setInitialProfile] = useState<StudentProfile | null>(null);
  const [mode, setMode] = useState<'manual' | 'ai'>('manual');
  const { toast } = useToast();

  useEffect(() => {
    try {
      const storedProfile = localStorage.getItem('aetherfolio-profile');
      const storedMode = localStorage.getItem('aetherfolio-mode') as 'manual' | 'ai' | null;

      if (storedMode) setMode(storedMode);
      
      if (storedProfile) {
        const parsedProfile = convertAiProfileToFormState(JSON.parse(storedProfile));
        setInitialProfile(parsedProfile);
        if (storedMode === 'ai') {
          toast({ title: "Profile Auto-filled", description: "Your profile has been populated. Please review each step." });
        }
      } else {
        setInitialProfile(emptyProfile);
      }
    } catch (e) {
      console.error("Failed to parse profile from localStorage", e);
      setInitialProfile(emptyProfile);
    }
  }, [toast]);
  
  return (
    <div className="min-h-screen bg-grid-slate-100/[0.05] dark:bg-grid-slate-900/[0.2]">
      <header className="p-4 border-b bg-background/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto flex justify-between items-center">
            <Link href="/" className="flex items-center gap-2 text-xl font-bold font-headline">
              <AetherfolioLogo className="h-6 w-6 text-primary" />
              Aetherfolio
            </Link>
        </div>
      </header>
      <main className="container mx-auto px-4 py-8 md:py-12">
        {initialProfile ? (
          <OnboardingWizard initialProfile={initialProfile} mode={mode} />
        ) : (
          <div className="w-full max-w-4xl mx-auto">
            <Skeleton className="h-10 w-1/2 mx-auto" />
            <div className="mt-8 bg-card p-10 rounded-lg shadow-lg border">
              <Skeleton className="h-8 w-1/3 mb-6"/>
              <Skeleton className="h-10 w-full mb-4"/>
              <Skeleton className="h-10 w-full mb-4"/>
              <Skeleton className="h-24 w-full"/>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
