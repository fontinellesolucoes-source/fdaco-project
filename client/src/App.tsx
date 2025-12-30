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

// E-commerce pages
import Catalog from "./pages/Catalog";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import OrderConfirmation from "./pages/OrderConfirmation";
import MyOrders from "./pages/MyOrders";

// Admin pages
import AdminDashboard from "./pages/admin/Dashboard";
import AdminProducts from "./pages/admin/Products";
import AdminProductForm from "./pages/admin/ProductForm";
import AdminCategories from "./pages/admin/Categories";
import AdminOrders from "./pages/admin/Orders";
import AdminOrderDetail from "./pages/admin/OrderDetail";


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
      <Switch>
        {/* Public pages */}
        <Route path={"/"} component={Home} />
        <Route path={"/quem-somos"} component={About} />
        <Route path={"/produtos"} component={Products} />
        <Route path={"/diferenciais"} component={Differentials} />
        <Route path={"/aplicacoes"} component={Applications} />
        <Route path={"/contato"} component={Contact} />

        {/* E-commerce pages */}
        <Route path={"/loja"} component={Catalog} />
        <Route path={"/loja/categoria/:slug"} component={Catalog} />
        <Route path={"/loja/produto/:slug"} component={ProductDetail} />
        <Route path={"/carrinho"} component={Cart} />
        <Route path={"/checkout"} component={Checkout} />
        <Route path={"/pedido/:orderNumber"} component={OrderConfirmation} />
        <Route path={"/meus-pedidos"} component={MyOrders} />

        {/* Admin pages */}
        <Route path={"/admin"} component={AdminDashboard} />
        <Route path={"/admin/produtos"} component={AdminProducts} />
        <Route path={"/admin/produtos/novo"} component={AdminProductForm} />
        <Route path={"/admin/produtos/:id"} component={AdminProductForm} />
        <Route path={"/admin/categorias"} component={AdminCategories} />
        <Route path={"/admin/pedidos"} component={AdminOrders} />
        <Route path={"/admin/pedidos/:id"} component={AdminOrderDetail} />

        <Route path={"/404"} component={NotFound} />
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
  useEffect(() => {
    // Force title override to handle protected env vars
    const setTitle = () => {
      if (document.title !== "FD AÇO") {
        document.title = "FD AÇO";
      }
    };

    // Set immediately
    setTitle();

    // Watch for changes
    const observer = new MutationObserver(setTitle);
    const titleElement = document.querySelector('title');
    if (titleElement) {
      observer.observe(titleElement, { childList: true, subtree: true });
    }

    return () => observer.disconnect();
  }, []);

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
