import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { lazy, Suspense } from "react";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { ScrollToTop } from "./components/ScrollToTop";
import HomePage from "./pages/Home";

const MissionForwardApplyPage = lazy(() => import("./pages/MissionForwardApply"));
const GrantflowWaitlistPage = lazy(() => import("./pages/GrantflowWaitlist"));
const DonatePage = lazy(() => import("./pages/Donate"));
const DonateSuccessPage = lazy(() => import("./pages/DonateSuccess"));
const NewsletterArchivePage = lazy(() => import("./pages/NewsletterArchive"));
const NewsletterDetailPage = lazy(() => import("./pages/NewsletterDetail"));
const RentalsPage = lazy(() => import("./pages/Rentals"));
const CareersPage = lazy(() => import("./pages/Careers"));
const NotFound = lazy(() => import("./pages/NotFound"));

function Router() {
  // make sure to consider if you need authentication for certain routes
  return (
    <>
      <ScrollToTop />
      <Suspense fallback={<div className="min-h-screen bg-background" aria-label="Loading page" />}>
        <Switch>
          <Route path={"/"} component={HomePage} />
          <Route path={"/mission-forward/apply"} component={MissionForwardApplyPage} />
          <Route path={"/grantflow/waitlist"} component={GrantflowWaitlistPage} />
          <Route path={"/donate"} component={DonatePage} />
          <Route path={"/donate/success"} component={DonateSuccessPage} />
          <Route path={"/newsletter"} component={NewsletterArchivePage} />
          <Route path={"/newsletter/:id"} component={NewsletterDetailPage} />
          <Route path={"/rentals"} component={RentalsPage} />
          <Route path={"/careers"} component={CareersPage} />
          <Route path={"/404"} component={NotFound} />
          {/* Final fallback route */}
          <Route component={NotFound} />
        </Switch>
      </Suspense>
    </>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
        // switchable
      >
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
