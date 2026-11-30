import { lazy, Suspense } from 'react';
import { MotionConfig } from 'framer-motion';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import { Legal } from '@/pages/Legal';
import { Route, Switch, Router as WouterRouter } from 'wouter';

import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

const Home = lazy(() => import('@/pages/Home').then((m) => ({ default: m.Home })));
const Developers = lazy(() => import('@/pages/Developers').then((m) => ({ default: m.Developers })));
const Templates = lazy(() => import('@/pages/Templates').then((m) => ({ default: m.Templates })));
const About = lazy(() => import('@/pages/About').then((m) => ({ default: m.About })));
const Login = lazy(() => import('@/pages/Login').then((m) => ({ default: m.Login })));

const queryClient = new QueryClient();

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Navbar />
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:rounded focus:bg-primary focus:px-3 focus:py-2 focus:text-primary-foreground">Skip to content</a>
      <main id="main" className="flex-grow flex flex-col">{children}</main>
      <Footer />
    </div>
  )
}

function Router() {
  return (
    <Layout>
      <Suspense fallback={<div className="pt-24 px-4 font-mono text-muted-foreground">Loading...</div>}>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/developers" component={Developers} />
        <Route path="/templates" component={Templates} />
        <Route path="/about" component={About} />
        <Route path="/login" component={Login} />
        <Route path="/privacy">{() => <Legal kind="privacy" />}</Route>
        <Route path="/terms">{() => <Legal kind="terms" />}</Route>
        <Route component={NotFound} />
      </Switch>
      </Suspense>
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <MotionConfig reducedMotion="user"><TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider></MotionConfig>
    </QueryClientProvider>
  );
}

export default App;
