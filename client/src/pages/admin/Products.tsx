import AdminLayout from "@/components/AdminLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { trpc } from "@/lib/trpc";
import { Plus, Search, MoreHorizontal, Pencil, Trash2, Eye, EyeOff, Star, Package } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";
import { toast } from "sonner";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

export default function AdminProducts() {
  const [search, setSearch] = useState("");
  const [deleteId, setDeleteId] = useState<number | null>(null);
  
  const utils = trpc.useUtils();
  const { data, isLoading } = trpc.product.listAll.useQuery({ search: search || undefined });
  const { data: categories } = trpc.category.listAll.useQuery();
  
  const deleteMutation = trpc.product.delete.useMutation({
    onSuccess: () => {
      toast.success("Produto excluído com sucesso");
      utils.product.listAll.invalidate();
      setDeleteId(null);
    },
    onError: (error) => {
      toast.error("Erro ao excluir produto: " + error.message);
    },
  });

  const updateMutation = trpc.product.update.useMutation({
    onSuccess: () => {
      utils.product.listAll.invalidate();
    },
  });

  const formatCurrency = (cents: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(cents / 100);
  };

  const getCategoryName = (categoryId: number) => {
    return categories?.find(c => c.id === categoryId)?.name ?? '-';
  };

  const toggleActive = (id: number, currentValue: boolean) => {
    updateMutation.mutate({ id, isActive: !currentValue }, {
      onSuccess: () => {
        toast.success(currentValue ? "Produto desativado" : "Produto ativado");
      },
    });
  };

  const toggleFeatured = (id: number, currentValue: boolean) => {
    updateMutation.mutate({ id, isFeatured: !currentValue }, {
      onSuccess: () => {
        toast.success(currentValue ? "Produto removido dos destaques" : "Produto adicionado aos destaques");
      },
    });
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-white">Produtos</h1>
            <p className="text-zinc-400 mt-1">Gerencie o catálogo de produtos</p>
          </div>
          <Link href="/admin/produtos/novo">
            <Button className="bg-primary text-black hover:bg-primary/90 font-bold">
              <Plus className="h-4 w-4 mr-2" />
              Novo Produto
            </Button>
          </Link>
        </div>

        {/* Search */}
        <Card className="bg-zinc-800/50 border-zinc-700">
          <CardContent className="pt-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
              <Input
                placeholder="Buscar produtos..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10 bg-zinc-900 border-zinc-700 text-white placeholder:text-zinc-500"
              />
            </div>
          </CardContent>
        </Card>

        {/* Products Table */}
        <Card className="bg-zinc-800/50 border-zinc-700">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Package className="h-5 w-5 text-primary" />
              Lista de Produtos
              {data && (
                <Badge variant="secondary" className="ml-2 bg-zinc-700 text-zinc-300">
                  {data.total} produtos
                </Badge>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="text-center py-12 text-zinc-500">
                Carregando produtos...
              </div>
            ) : data?.products.length === 0 ? (
              <div className="text-center py-12">
                <Package className="h-12 w-12 mx-auto mb-3 text-zinc-600" />
                <p className="text-zinc-500">Nenhum produto encontrado</p>
                <Link href="/admin/produtos/novo">
                  <Button className="mt-4 bg-primary text-black hover:bg-primary/90">
                    <Plus className="h-4 w-4 mr-2" />
                    Adicionar Produto
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="border-zinc-700 hover:bg-transparent">
                      <TableHead className="text-zinc-400">Produto</TableHead>
                      <TableHead className="text-zinc-400">Categoria</TableHead>
                      <TableHead className="text-zinc-400">Preço</TableHead>
                      <TableHead className="text-zinc-400">Estoque</TableHead>
                      <TableHead className="text-zinc-400">Status</TableHead>
                      <TableHead className="text-zinc-400 text-right">Ações</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {data?.products.map((product) => (
                      <TableRow key={product.id} className="border-zinc-700 hover:bg-zinc-800/50">
                        <TableCell>
                          <div className="flex items-center gap-3">
                            {product.imageUrl ? (
                              <img
                                src={product.imageUrl}
                                alt={product.name}
                                className="w-12 h-12 rounded-lg object-cover bg-zinc-700"
                              />
                            ) : (
                              <div className="w-12 h-12 rounded-lg bg-zinc-700 flex items-center justify-center">
                                <Package className="h-6 w-6 text-zinc-500" />
                              </div>
                            )}
                            <div>
                              <p className="font-medium text-white">{product.name}</p>
                              <p className="text-xs text-zinc-500">{product.sku || '-'}</p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="text-zinc-300">
                          {getCategoryName(product.categoryId)}
                        </TableCell>
                        <TableCell>
                          <div>
                            <p className="text-white font-medium">
                              {formatCurrency(product.priceInCents)}
                            </p>
                            {product.originalPriceInCents && product.originalPriceInCents > product.priceInCents && (
                              <p className="text-xs text-zinc-500 line-through">
                                {formatCurrency(product.originalPriceInCents)}
                              </p>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <span className={`font-medium ${product.stock > 10 ? 'text-green-500' : product.stock > 0 ? 'text-yellow-500' : 'text-red-500'}`}>
                            {product.stock} {product.unit}
                          </span>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            {product.isActive ? (
                              <Badge className="bg-green-500/20 text-green-500 hover:bg-green-500/30">
                                Ativo
                              </Badge>
                            ) : (
                              <Badge className="bg-zinc-600/50 text-zinc-400 hover:bg-zinc-600">
                                Inativo
                              </Badge>
                            )}
                            {product.isFeatured && (
                              <Star className="h-4 w-4 text-primary fill-primary" />
                            )}
                          </div>
                        </TableCell>
                        <TableCell className="text-right">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" className="h-8 w-8 text-zinc-400 hover:text-white hover:bg-zinc-700">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="bg-zinc-800 border-zinc-700">
                              <Link href={`/admin/produtos/${product.id}`}>
                                <DropdownMenuItem className="text-zinc-300 focus:text-white focus:bg-zinc-700 cursor-pointer">
                                  <Pencil className="h-4 w-4 mr-2" />
                                  Editar
                                </DropdownMenuItem>
                              </Link>
                              <DropdownMenuItem 
                                onClick={() => toggleActive(product.id, product.isActive)}
                                className="text-zinc-300 focus:text-white focus:bg-zinc-700 cursor-pointer"
                              >
                                {product.isActive ? (
                                  <>
                                    <EyeOff className="h-4 w-4 mr-2" />
                                    Desativar
                                  </>
                                ) : (
                                  <>
                                    <Eye className="h-4 w-4 mr-2" />
                                    Ativar
                                  </>
                                )}
                              </DropdownMenuItem>
                              <DropdownMenuItem 
                                onClick={() => toggleFeatured(product.id, product.isFeatured)}
                                className="text-zinc-300 focus:text-white focus:bg-zinc-700 cursor-pointer"
                              >
                                <Star className={`h-4 w-4 mr-2 ${product.isFeatured ? 'fill-primary text-primary' : ''}`} />
                                {product.isFeatured ? 'Remover Destaque' : 'Destacar'}
                              </DropdownMenuItem>
                              <DropdownMenuItem 
                                onClick={() => setDeleteId(product.id)}
                                className="text-red-400 focus:text-red-400 focus:bg-red-500/10 cursor-pointer"
                              >
                                <Trash2 className="h-4 w-4 mr-2" />
                                Excluir
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteId !== null} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent className="bg-zinc-900 border-zinc-700">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-white">Excluir Produto</AlertDialogTitle>
            <AlertDialogDescription className="text-zinc-400">
              Tem certeza que deseja excluir este produto? Esta ação não pode ser desfeita.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="bg-zinc-800 border-zinc-700 text-white hover:bg-zinc-700">
              Cancelar
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={() => deleteId && deleteMutation.mutate({ id: deleteId })}
              className="bg-red-600 text-white hover:bg-red-700"
            >
              Excluir
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </AdminLayout>
  );
}
