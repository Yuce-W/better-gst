import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import Registration from "./pages/Registration";
import ClarificationForm from "./pages/ClarificationForm";
import GSKSelectionForm from "./pages/GSKSelectionForm";
import TrackStatusForm from "./pages/TrackStatusForm";
import CreateChallanForm from "./pages/CreateChallanForm";
import TrackPaymentForm from "./pages/TrackPaymentForm";
import SearchIRNForm from "./pages/SearchIRNForm";
import LawViewer from "./pages/LawViewer";
import DownloadViewer from "./pages/DownloadViewer";
import HelpViewer from "./pages/HelpViewer";
import NewsViewer from "./pages/NewsViewer";
import NewRegistrationForm from "./pages/NewRegistrationForm";
import Payments from "./pages/Payments";
import PortalHub from "./pages/PortalHub";


function Router() {
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/services/quicklinks/registration"} component={Registration} />
      <Route path={"/services/arnstatus"} component={TrackStatusForm} />
      <Route path={"/services/clarification"} component={ClarificationForm} />
      <Route path={"/services/gsk-selection"} component={GSKSelectionForm} />
      <Route path={"/services/quicklinks/payments/create"} component={CreateChallanForm} />
      <Route path={"/services/quicklinks/payments/track"} component={TrackPaymentForm} />
      <Route path={"/services/searchIRN"} component={SearchIRNForm} />
      <Route path={"/services/gstlaw/:type"} component={LawViewer} />
      <Route path={"/services/downloads/:type"} component={DownloadViewer} />
      <Route path={"/services/help/:type"} component={HelpViewer} />
      <Route path={"/services/news/:type"} component={NewsViewer} />
      <Route path={"/services/quicklinks/registration/new"} component={NewRegistrationForm} />
      <Route path={"/services/quicklinks/payments"} component={Payments} />
      <Route path={"/services/quicklinks/services"} component={PortalHub} />
      <Route path={"/services/quicklinks/userservices"} component={PortalHub} />
      <Route path={"/services/trackstatus"} component={PortalHub} />
      <Route path={"/services/searchIRN"} component={PortalHub} />
      <Route path={"/services/gstlaw/gstlawlist"} component={PortalHub} />
      <Route path={"/services/downloads"} component={PortalHub} />
      <Route path={"/services/HelpandTaxpayer/HelpandTaxpayerfacilities"} component={PortalHub} />
      <Route path={"/services/advisory/advisoryandreleases"} component={PortalHub} />
      <Route path={"/policies/website"} component={PortalHub} />
      <Route path={"/policies/termsandconditions"} component={PortalHub} />
      <Route path={"/policies/hyperlink"} component={PortalHub} />
      <Route path={"/policies/disclaimer"} component={PortalHub} />
      <Route path={"/contact"} component={PortalHub} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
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
        switchable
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
