import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { trpc } from "@/lib/trpc";
import { Search, Package, ShoppingCart, Filter, Grid, List } from "lucide-react";
import { useState, useMemo } from "react";
import { Link, useParams } from "wouter";
import { useAuth } from "@/_core/hooks/useAuth";
import { toast } from "sonner";
import { getLoginUrl } from "@/const";

export default function Catalog() {
  const params = useParams<{ slug?: string }>();
  const categorySlug = params.slug;
  
  const [search, setSearch] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  
  const { user } = useAuth();
  const utils = trpc.useUtils();

  const { data: categories } = trpc.category.list.useQuery();
  const { data: categoryData } = trpc.category.getBySlug.useQuery(
    { slug: categorySlug! },
    { enabled: !!categorySlug }
  );

  const categoryId = categoryData?.id;

  const { data: productsData, isLoading } = trpc.product.list.useQuery({
    categoryId,
    search: search || undefined,
    limit: 50,
  });

  const addToCartMutation = trpc.cart.addItem.useMutation({
    onSuccess: () => {
      toast.success("Produto adicionado ao carrinho!");
      utils.cart.get.invalidate();
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const formatCurrency = (cents: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(cents / 100);
  };

  const handleAddToCart = (productId: number, minQuantity: number) => {
    if (!user) {
      toast.error("Faça login para adicionar ao carrinho");
      window.location.href = getLoginUrl();
      return;
    }
    addToCartMutation.mutate({ productId, quantity: minQuantity });
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-black pt-32 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/metal-texture.webp')] opacity-5 bg-cover"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <span className="font-mono text-primary text-sm tracking-widest uppercase mb-4 block">
              Loja Online
            </span>
            <h1 className="font-display font-bold text-4xl md:text-6xl text-white uppercase leading-tight mb-6">
              {categoryData?.name || "Catálogo de Produtos"}
            </h1>
            <p className="text-zinc-400 text-lg max-w-2xl">
              {categoryData?.description || "Encontre os melhores materiais em ferro e aço para sua construção. Qualidade industrial com preços competitivos."}
            </p>
          </div>
        </div>
      </section>

      {/* Filters & Products */}
      <section className="py-16 bg-zinc-900">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar - Categories */}
            <aside className="lg:w-64 shrink-0">
              <div className="bg-zinc-800/50 rounded-lg p-6 sticky top-24">
                <h3 className="font-display font-bold text-white uppercase mb-4 flex items-center gap-2">
                  <Filter className="h-4 w-4 text-primary" />
                  Categorias
                </h3>
                <nav className="space-y-2">
                  <Link href="/loja">
                    <div className={`block px-3 py-2 rounded-lg transition-colors cursor-pointer ${
                      !categorySlug 
                        ? "bg-primary/10 text-primary" 
                        : "text-zinc-400 hover:text-white hover:bg-zinc-700"
                    }`}>
                      Todos os Produtos
                    </div>
                  </Link>
                  {categories?.map((cat) => (
                    <Link key={cat.id} href={`/loja/categoria/${cat.slug}`}>
                      <div className={`block px-3 py-2 rounded-lg transition-colors cursor-pointer ${
                        categorySlug === cat.slug 
                          ? "bg-primary/10 text-primary" 
                          : "text-zinc-400 hover:text-white hover:bg-zinc-700"
                      }`}>
                        {cat.name}
                      </div>
                    </Link>
                  ))}
                </nav>
              </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1">
              {/* Search & View Toggle */}
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-zinc-500" />
                  <Input
                    placeholder="Buscar produtos..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="pl-10 bg-zinc-800 border-zinc-700 text-white placeholder:text-zinc-500 h-12"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setViewMode("grid")}
                    className={viewMode === "grid" ? "text-primary" : "text-zinc-400"}
                  >
                    <Grid className="h-5 w-5" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setViewMode("list")}
                    className={viewMode === "list" ? "text-primary" : "text-zinc-400"}
                  >
                    <List className="h-5 w-5" />
                  </Button>
                </div>
              </div>

              {/* Results Count */}
              <p className="text-zinc-400 mb-6">
                {productsData?.total ?? 0} produto(s) encontrado(s)
              </p>

              {/* Products Grid/List */}
              {isLoading ? (
                <div className="text-center py-12 text-zinc-500">
                  Carregando produtos...
                </div>
              ) : productsData?.products.length === 0 ? (
                <div className="text-center py-16">
                  <Package className="h-16 w-16 mx-auto mb-4 text-zinc-600" />
                  <h3 className="text-xl font-bold text-white mb-2">Nenhum produto encontrado</h3>
                  <p className="text-zinc-400">
                    Tente ajustar os filtros ou buscar por outro termo.
                  </p>
                </div>
              ) : viewMode === "grid" ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {productsData?.products.map((product) => (
                    <Card key={product.id} className="bg-zinc-800/50 border-zinc-700 overflow-hidden group hover:border-primary/50 transition-colors">
                      <Link href={`/loja/produto/${product.slug}`}>
                        <div className="aspect-square relative overflow-hidden bg-zinc-700">
                          {product.imageUrl ? (
                            <img
                              src={product.imageUrl}
                              alt={product.name}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center">
                              <Package className="h-16 w-16 text-zinc-500" />
                            </div>
                          )}
                          {product.originalPriceInCents && product.originalPriceInCents > product.priceInCents && (
                            <Badge className="absolute top-3 left-3 bg-red-500 text-white">
                              {Math.round((1 - product.priceInCents / product.originalPriceInCents) * 100)}% OFF
                            </Badge>
                          )}
                          {product.isFeatured && (
                            <Badge className="absolute top-3 right-3 bg-primary text-black">
                              Destaque
                            </Badge>
                          )}
                        </div>
                      </Link>
                      <CardContent className="p-4">
                        <Link href={`/loja/produto/${product.slug}`}>
                          <h3 className="font-bold text-white mb-1 group-hover:text-primary transition-colors line-clamp-2">
                            {product.name}
                          </h3>
                        </Link>
                        {product.shortDescription && (
                          <p className="text-zinc-400 text-sm mb-3 line-clamp-2">
                            {product.shortDescription}
                          </p>
                        )}
                        <div className="flex items-end justify-between">
                          <div>
                            {product.originalPriceInCents && product.originalPriceInCents > product.priceInCents && (
                              <p className="text-zinc-500 text-sm line-through">
                                {formatCurrency(product.originalPriceInCents)}
                              </p>
                            )}
                            <p className="text-primary font-bold text-xl">
                              {formatCurrency(product.priceInCents)}
                            </p>
                            <p className="text-zinc-500 text-xs">
                              por {product.unit}
                            </p>
                          </div>
                          <Button
                            size="sm"
                            onClick={(e) => {
                              e.preventDefault();
                              handleAddToCart(product.id, product.minQuantity);
                            }}
                            disabled={addToCartMutation.isPending || product.stock === 0}
                            className="bg-primary text-black hover:bg-primary/90"
                          >
                            <ShoppingCart className="h-4 w-4" />
                          </Button>
                        </div>
                        {product.stock === 0 && (
                          <p className="text-red-500 text-sm mt-2">Produto indisponível</p>
                        )}
                        {product.stock > 0 && product.stock <= 10 && (
                          <p className="text-yellow-500 text-sm mt-2">Últimas {product.stock} unidades!</p>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="space-y-4">
                  {productsData?.products.map((product) => (
                    <Card key={product.id} className="bg-zinc-800/50 border-zinc-700 overflow-hidden group hover:border-primary/50 transition-colors">
                      <div className="flex flex-col sm:flex-row">
                        <Link href={`/loja/produto/${product.slug}`}>
                          <div className="w-full sm:w-48 aspect-square sm:aspect-auto sm:h-48 relative overflow-hidden bg-zinc-700 shrink-0">
                            {product.imageUrl ? (
                              <img
                                src={product.imageUrl}
                                alt={product.name}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center">
                                <Package className="h-12 w-12 text-zinc-500" />
                              </div>
                            )}
                          </div>
                        </Link>
                        <CardContent className="p-4 flex-1 flex flex-col justify-between">
                          <div>
                            <Link href={`/loja/produto/${product.slug}`}>
                              <h3 className="font-bold text-white text-lg mb-2 group-hover:text-primary transition-colors">
                                {product.name}
                              </h3>
                            </Link>
                            {product.shortDescription && (
                              <p className="text-zinc-400 text-sm mb-3">
                                {product.shortDescription}
                              </p>
                            )}
                          </div>
                          <div className="flex items-end justify-between">
                            <div>
                              {product.originalPriceInCents && product.originalPriceInCents > product.priceInCents && (
                                <p className="text-zinc-500 text-sm line-through">
                                  {formatCurrency(product.originalPriceInCents)}
                                </p>
                              )}
                              <p className="text-primary font-bold text-2xl">
                                {formatCurrency(product.priceInCents)}
                              </p>
                              <p className="text-zinc-500 text-xs">
                                por {product.unit} | Mín: {product.minQuantity}
                              </p>
                            </div>
                            <Button
                              onClick={(e) => {
                                e.preventDefault();
                                handleAddToCart(product.id, product.minQuantity);
                              }}
                              disabled={addToCartMutation.isPending || product.stock === 0}
                              className="bg-primary text-black hover:bg-primary/90"
                            >
                              <ShoppingCart className="h-4 w-4 mr-2" />
                              Adicionar
                            </Button>
                          </div>
                        </CardContent>
                      </div>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
