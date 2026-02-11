"use client";

import { useFormContext } from 'react-hook-form';
import { use, useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { StudentProfile } from '@/lib/schema';
import { getSuggestionsAction } from '@/lib/actions';
import type { MissingDataSuggestionsOutput } from '@/ai/flows/missing-data-suggestions';
import { SuggestionTooltip } from '../SuggestionTooltip';
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';

const DataRow = ({ label, value, suggestion }: { label: string; value?: string | string[]; suggestion?: string | string[] }) => {
  if (!value || (Array.isArray(value) && value.length === 0)) return null;

  return (
    <div className="flex flex-col sm:flex-row sm:items-start py-3">
      <dt className="w-full sm:w-1/4 font-medium text-muted-foreground flex items-center">
        {label}
        <SuggestionTooltip suggestion={suggestion} />
      </dt>
      <dd className="w-full sm:w-3/4 mt-1 sm:mt-0">
        {typeof value === 'string' ? (
          <p>{value}</p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {value.map((item, index) => (
              <Badge key={index} variant="secondary">{item}</Badge>
            ))}
          </div>
        )}
      </dd>
    </div>
  );
};

const DataList = ({ label, items, suggestion }: { label: string; items?: {value: string}[]; suggestion?: string | string[] }) => {
    if (!items || items.length === 0) return null;

    return (
        <div className="py-3">
            <h4 className="font-medium text-muted-foreground flex items-center mb-2">
                {label}
                <SuggestionTooltip suggestion={suggestion} />
            </h4>
            <ul className="list-disc list-inside space-y-1 pl-2">
                {items.map((item, index) => <li key={index}>{item.value}</li>)}
            </ul>
        </div>
    )
}

export default function ReviewStep() {
  const { getValues } = useFormContext<StudentProfile>();
  const [suggestions, setSuggestions] = useState<MissingDataSuggestionsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const profile = getValues();

  useEffect(() => {
    async function fetchSuggestions() {
      setIsLoading(true);
      const result = await getSuggestionsAction(profile);
      if (result.success) {
        setSuggestions(result.data);
      }
      setIsLoading(false);
    }
    fetchSuggestions();
  }, [profile]);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold font-headline">Review Your Profile</h2>
        <p className="text-muted-foreground">
          This is it! Please review your information below. Look for the ✨ icon for AI-powered suggestions.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            Personal Details
            {isLoading && <Skeleton className="h-4 w-24 ml-4" />}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <dl className="divide-y divide-border">
            <DataRow label="Full Name" value={profile.fullName} suggestion={suggestions?.fullName} />
            <DataRow label="Email" value={profile.email} suggestion={suggestions?.email} />
            <DataRow label="Phone" value={profile.phone || undefined} suggestion={suggestions?.phone} />
            <DataRow label="LinkedIn" value={profile.linkedin || undefined} suggestion={suggestions?.linkedin} />
            <DataRow label="GitHub" value={profile.github || undefined} suggestion={suggestions?.github} />
            <DataRow label="Bio" value={profile.bio || undefined} suggestion={suggestions?.bio} />
          </dl>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            Education
            {isLoading && <Skeleton className="h-4 w-24 ml-4" />}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <dl className="divide-y divide-border">
             <DataRow label="College" value={profile.education.college || undefined} suggestion={suggestions?.education} />
             <DataRow label="12th Grade" value={profile.education.twelfthGrade || undefined} />
             <DataRow label="10th Grade" value={profile.education.tenthGrade || undefined} />
          </dl>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
                Skills
                {isLoading && <Skeleton className="h-4 w-24 ml-4" />}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <DataRow label="Skills" value={profile.skills || undefined} suggestion={suggestions?.skills} />
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
                Projects
                {isLoading && <Skeleton className="h-4 w-24 ml-4" />}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <DataList label="Projects" items={profile.projects || undefined} suggestion={suggestions?.projects} />
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            Experience
            {isLoading && <Skeleton className="h-4 w-24 ml-4" />}
          </CardTitle>
        </CardHeader>
        <CardContent>
             <DataList label="Work Experience" items={profile.experience || undefined} suggestion={suggestions?.experience} />
        </CardContent>
      </Card>
    </div>
  );
}
