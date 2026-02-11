import { cn } from '@/lib/utils';
import { Package } from 'lucide-react';
import type { SVGProps } from 'react';

export function AetherfolioLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <Package {...props} className={cn(props.className)} />
  );
}
