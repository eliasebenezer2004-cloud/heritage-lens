import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch, useLocation } from "wouter";
import { AnimatePresence, motion } from "framer-motion";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { CursorTrail } from "./components/CursorTrail";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Gallery from "./pages/Gallery";
import Blog from "./pages/Blog";
import Contact from "./pages/Contact";
import Navigation from "./components/Navigation";
import Footer from "./components/Footer";

const pageVariants = {
  initial: { opacity: 0, y: 8 },
  in: { opacity: 1, y: 0 },
  out: { opacity: 0, y: -8 },
};

const pageTransition = {
  type: "tween" as const,
  ease: [0.23, 1, 0.32, 1] as [number, number, number, number],
  duration: 0.4,
};

function AnimatedPage({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      transition={pageTransition}
    >
      {children}
    </motion.div>
  );
}

function Router() {
  const [location] = useLocation();

  return (
    <>
      <Navigation />
      <CursorTrail />
      <AnimatePresence mode="wait">
        <Switch key={location}>
          <Route path="/" component={() => <AnimatedPage><Home /></AnimatedPage>} />
          <Route path="/about" component={() => <AnimatedPage><About /></AnimatedPage>} />
          <Route path="/services" component={() => <AnimatedPage><Services /></AnimatedPage>} />
          <Route path="/gallery" component={() => <AnimatedPage><Gallery /></AnimatedPage>} />
          <Route path="/blog" component={() => <AnimatedPage><Blog /></AnimatedPage>} />
          <Route path="/contact" component={() => <AnimatedPage><Contact /></AnimatedPage>} />
          <Route path="/404" component={() => <AnimatedPage><NotFound /></AnimatedPage>} />
          <Route component={() => <AnimatedPage><NotFound /></AnimatedPage>} />
        </Switch>
      </AnimatePresence>
      <Footer />
    </>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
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
