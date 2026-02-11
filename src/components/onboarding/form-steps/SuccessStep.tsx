"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PartyPopper } from 'lucide-react';

export default function SuccessStep() {
  return (
    <div className="flex flex-col items-center justify-center text-center py-12">
      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
        <PartyPopper className="h-10 w-10 text-green-600" />
      </div>
      <h2 className="text-3xl font-bold mb-2 font-headline">All Set!</h2>
      <p className="text-muted-foreground text-lg max-w-md mb-8">
        Your Aetherfolio is ready. You've successfully created your profile.
      </p>
      <Link href="/">
        <Button size="lg">Back to Home</Button>
      </Link>
    </div>
  );
}
