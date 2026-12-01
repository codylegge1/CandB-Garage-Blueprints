import { type ReactNode, useEffect } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ErrorBoundary } from '@/components/error-boundary';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import { Route, Switch, useLocation, Router as WouterRouter } from 'wouter';
import Overview from '@/pages/overview';
import Concept from '@/pages/concept';
import Brand from '@/pages/brand';
import DesignSystem from '@/pages/design-system';
import Flows from '@/pages/flows';
import Research from '@/pages/research';
import Documents from '@/pages/documents';
import Dashboards from '@/pages/dashboards';
import ViewerPage from '@/pages/viewer';
import Preview from '@/pages/preview';

const queryClient = new QueryClient();

function Router() {
  const [location] = useLocation();
  useEffect(() => {
    const section = location === '/' ? 'Project overview' : location.split('/').filter(Boolean).map(part => part.replaceAll('-', ' ')).join(' — ');
    document.title = `${section} | C&B Garage Design Blueprints`;
  }, [location]);
  return (
    <RoutedErrorBoundary>
      <Switch>
        <Route path="/" component={Overview} />
        <Route path="/automotive">{() => <Concept business="store" />}</Route>
        <Route path="/marketplace">{() => <Concept business="market" />}</Route>
        <Route path="/brand" component={Brand} />
        <Route path="/design-system" component={DesignSystem} />
        <Route path="/flows" component={Flows} />
        <Route path="/research" component={Research} />
        <Route path="/documents" component={Documents} />
        <Route path="/dashboards" component={Dashboards} />
        <Route path="/viewer" component={ViewerPage} />
        <Route path="/preview/:business/:screen" component={Preview} />
        <Route component={NotFound} />
      </Switch>
    </RoutedErrorBoundary>
  );
}

function RoutedErrorBoundary({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  return <ErrorBoundary resetKey={location}>{children}</ErrorBoundary>;
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
