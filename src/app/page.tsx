import { ModeSelection } from '@/components/onboarding/ModeSelection';
import { AetherfolioLogo } from '@/components/onboarding/AetherfolioLogo';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 bg-grid-slate-100/[0.05] dark:bg-grid-slate-900/[0.2]">
      <div className="relative flex flex-col items-center justify-center w-full max-w-4xl">
        <div className="absolute top-0 -z-10 h-full w-full bg-background [mask-image:radial-gradient(ellipse_80%_80%_at_50%_10%,black,transparent)]"></div>
        <div className="flex items-center gap-4 mb-8">
          <AetherfolioLogo className="h-12 w-12 text-primary" />
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl font-headline">
            Aetherfolio
          </h1>
        </div>
        <p className="max-w-xl text-center text-lg text-muted-foreground mb-12">
          Welcome! Build your professional student portfolio in minutes. Choose your path below to get started.
        </p>

        <ModeSelection />
      </div>
    </main>
  );
}
