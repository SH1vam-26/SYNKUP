"use client";

import { useState, useTransition, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Upload, FileText, Loader2, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { ScanningAnimation } from './ScanningAnimation';
import { parseResumeAction } from '@/lib/actions';
import type { StudentProfile } from '@/lib/schema';

export function ModeSelection() {
  const router = useRouter();
  const [isParsing, startParsing] = useTransition();
  const [showScanning, setShowScanning] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      handleResumeParse(file);
    }
  };

  const handleResumeParse = (file: File) => {
    if (file.type !== 'application/pdf') {
      toast({
        variant: "destructive",
        title: "Invalid File Type",
        description: "Please upload a PDF file.",
      });
      return;
    }

    setShowScanning(true);

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const resumeDataUri = reader.result as string;
      startParsing(async () => {
        const result = await parseResumeAction({ resumeDataUri });
        if (result.success && result.data) {
          localStorage.setItem('aetherfolio-profile', JSON.stringify(result.data));
          localStorage.setItem('aetherfolio-mode', 'ai');
          router.push('/onboarding');
        } else {
          setShowScanning(false);
          toast({
            variant: "destructive",
            title: "AI Parsing Failed",
            description: result.error || "Could not parse resume. Please try manual entry.",
          });
        }
      });
    };
    reader.onerror = (error) => {
      setShowScanning(false);
      toast({
        variant: "destructive",
        title: "File Read Error",
        description: "There was an error reading your file.",
      });
      console.error("FileReader error: ", error);
    };
  };

  const handleAiStart = () => {
    fileInputRef.current?.click();
  };
  
  const handleManualStart = () => {
    localStorage.removeItem('aetherfolio-profile');
    localStorage.setItem('aetherfolio-mode', 'manual');
  };

  if (showScanning && isParsing) {
    return <ScanningAnimation />;
  }

  return (
    <div className="grid md:grid-cols-2 gap-8 w-full max-w-3xl">
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
        accept="application/pdf"
      />
      <Card className="flex flex-col text-center items-center justify-between hover:border-primary transition-colors duration-300 transform hover:-translate-y-1 hover:shadow-xl">
        <CardHeader>
          <div className="mx-auto bg-primary/10 p-4 rounded-full mb-4">
            <FileText className="h-10 w-10 text-primary" />
          </div>
          <CardTitle className="font-headline text-2xl">Fill Manually</CardTitle>
          <CardDescription>Craft your portfolio from scratch, step by step.</CardDescription>
        </CardHeader>
        <CardContent>
          <Link href="/onboarding" passHref>
            <Button size="lg" onClick={handleManualStart}>
                Start Building <ArrowRight className="ml-2" />
            </Button>
          </Link>
        </CardContent>
      </Card>
      <Card className="flex flex-col text-center items-center justify-between hover:border-primary transition-colors duration-300 transform hover:-translate-y-1 hover:shadow-xl">
        <CardHeader>
          <div className="mx-auto bg-primary/10 p-4 rounded-full mb-4">
            <Upload className="h-10 w-10 text-primary" />
          </div>
          <CardTitle className="font-headline text-2xl">Upload Resume</CardTitle>
          <CardDescription>Let our AI auto-fill your profile from your PDF resume.</CardDescription>
        </CardHeader>
        <CardContent>
          <Button onClick={handleAiStart} size="lg" disabled={isParsing}>
            {isParsing ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Parsing...
              </>
            ) : (
              <>
                Upload & Go <ArrowRight className="ml-2" />
              </>
            )}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
