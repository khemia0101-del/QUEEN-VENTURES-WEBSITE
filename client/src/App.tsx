import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch, Redirect } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { ScrollToTop } from "./components/ScrollToTop";
import HomePage from "./pages/Home";
import AboutPage from "./pages/About";
import ProgramsPage from "./pages/Programs";
import TransitionalHousingPage from "./pages/TransitionalHousing";
import AIWorkforceTrainingPage from "./pages/AIWorkforceTraining";
import WhoWeServePage from "./pages/WhoWeServe";
import VolunteerPage from "./pages/Volunteer";
import ImpactPage from "./pages/Impact";
import ContactPage from "./pages/Contact";
import TransparencyPage from "./pages/Transparency";
import PrivacyPolicyPage from "./pages/PrivacyPolicy";
import MissionForwardApplyPage from "./pages/MissionForwardApply";
import DonatePage from "./pages/Donate";
import DonateSuccessPage from "./pages/DonateSuccess";
import NewsletterArchivePage from "./pages/NewsletterArchive";
import NewsletterDetailPage from "./pages/NewsletterDetail";

function Router() {
  return (
    <>
      <ScrollToTop />
      <Switch>
        <Route path="/" component={HomePage} />
        <Route path="/about" component={AboutPage} />
        <Route path="/programs" component={ProgramsPage} />
        <Route path="/transitional-housing" component={TransitionalHousingPage} />
        <Route path="/ai-workforce-training" component={AIWorkforceTrainingPage} />
        <Route path="/who-we-serve" component={WhoWeServePage} />
        <Route path="/impact" component={ImpactPage} />
        <Route path="/volunteer" component={VolunteerPage} />
        <Route path="/contact" component={ContactPage} />
        <Route path="/transparency" component={TransparencyPage} />
        <Route path="/privacy" component={PrivacyPolicyPage} />
        <Route path="/apply" component={MissionForwardApplyPage} />
        <Route path="/mission-forward/apply" component={MissionForwardApplyPage} />
        <Route path="/donate" component={DonatePage} />
        <Route path="/donate/success" component={DonateSuccessPage} />
        <Route path="/newsletter" component={NewsletterArchivePage} />
        <Route path="/newsletter/:id" component={NewsletterDetailPage} />

        {/* Redirects from retired routes */}
        <Route path="/rentals">
          <Redirect to="/transitional-housing" />
        </Route>
        <Route path="/careers">
          <Redirect to="/programs" />
        </Route>

        <Route path="/404" component={NotFound} />
        {/* Final fallback route */}
        <Route component={NotFound} />
      </Switch>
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
