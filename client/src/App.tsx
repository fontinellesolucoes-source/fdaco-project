import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch, useLocation } from "wouter";
import { useEffect } from "react";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";

// Public pages
import Home from "./pages/Home";
import About from "./pages/About";
import Products from "./pages/Products";
import Differentials from "./pages/Differentials";
import Applications from "./pages/Applications";
import Contact from "./pages/Contact";

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}

function pushToDataLayer(event: string, data: Record<string, unknown> = {}) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...data });
}

function AnalyticsTracker() {
  const [pathname] = useLocation();

  useEffect(() => {
    pushToDataLayer("virtual_page_view", {
      page_path: pathname,
      page_location: window.location.href,
      page_title: document.title,
    });
  }, [pathname]);

  useEffect(() => {
    const trackLinkClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const link = target?.closest<HTMLAnchorElement>("a[href]");
      if (!link) return;

      const href = link.href;
      let eventName: string | null = null;

      if (/whatsapp\.com|wa\.me/i.test(href)) eventName = "whatsapp_click";
      else if (href.startsWith("tel:")) eventName = "phone_click";
      else if (href.startsWith("mailto:")) eventName = "email_click";
      else if (/instagram\.com|facebook\.com|linkedin\.com/i.test(href)) {
        eventName = "social_click";
      }

      if (!eventName) return;

      pushToDataLayer(eventName, {
        link_url: href,
        link_text: link.innerText.trim() || link.getAttribute("aria-label") || "",
        page_path: window.location.pathname,
      });
    };

    document.addEventListener("click", trackLinkClick);
    return () => document.removeEventListener("click", trackLinkClick);
  }, []);

  return null;
}

function ScrollToTop() {
  const [pathname] = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function Router() {
  return (
    <>
      <ScrollToTop />
      <AnalyticsTracker />
      <Switch>
        <Route path={"/"} component={Home} />
        <Route path={"/quem-somos"} component={About} />
        <Route path={"/produtos"} component={Products} />
        <Route path={"/diferenciais"} component={Differentials} />
        <Route path={"/aplicacoes"} component={Applications} />
        <Route path={"/contato"} component={Contact} />
        <Route path={"/404"} component={NotFound} />
        <Route component={NotFound} />
      </Switch>
    </>
  );
}

function App() {
  useEffect(() => {
    const setTitle = () => {
      if (document.title !== "FD AÇO") {
        document.title = "FD AÇO";
      }
    };
    setTitle();
    const observer = new MutationObserver(setTitle);
    const titleElement = document.querySelector('title');
    if (titleElement) {
      observer.observe(titleElement, { childList: true, subtree: true });
    }
    return () => observer.disconnect();
  }, []);

  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
