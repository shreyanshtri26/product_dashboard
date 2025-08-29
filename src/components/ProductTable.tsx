import { useState, useCallback, useEffect } from 'react'
import { Button } from "./ui/button"
import { Input } from "./ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table"
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card"
import { useToast } from "./ui/use-toast"
import { Plus, Pencil, Trash2, Loader2 } from 'lucide-react'
import LoadingSkeleton from './LoadingSkeleton'
import ErrorMessage from './ErrorMessage'
import useProducts from '../hooks/useProducts'
import { Product } from '../types/product'
import ProductFormDialog from './ProductFormDialog'

const ITEMS_PER_PAGE = 10

const ProductTable = () => {
  const [page, setPage] = useState(0)
  const [search, setSearch] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [category, setCategory] = useState('all')
  const [isAddOpen, setIsAddOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const { toast } = useToast()

  const {
    products = [],
    total = 0,
    isLoading,
    isFetching,
    isError,
    error,
    categories = [],
    isLoadingCategories,
    addProduct,
    updateProduct,
    deleteProduct,
    isAdding,
    isUpdating,
    isDeleting,
  } = useProducts({
    page,
    search,
    limit: ITEMS_PER_PAGE,
    category: category === 'all' ? undefined : category
  })

  const totalPages = Math.ceil((total || 0) / ITEMS_PER_PAGE)
  const currentPage = page + 1

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearch(searchTerm)
      setPage(0) // Reset to first page on search
    }, 300)
    
    return () => clearTimeout(timer)
  }, [searchTerm, setPage])

  const handleAddProduct = useCallback(async (data: Partial<Product>) => {
    try {
      const newProduct = await addProduct(data as Omit<Product, 'id'>)
      toast({
        title: 'Success',
        description: 'Product added successfully (simulated)',
        variant: 'default',
      })
      alert(`Product added successfully!\n\nTitle: ${newProduct.title}\nPrice: $${newProduct.price}\nCategory: ${newProduct.category}`)
      setIsAddOpen(false)
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error?.message || 'Failed to add product',
        variant: 'destructive',
      })
    }
  }, [addProduct, toast])

  const handleUpdateProduct = useCallback(async (data: Partial<Product>) => {
    if (!editingProduct?.id) return
    try {
      await updateProduct({ id: editingProduct.id, ...data })
      toast({
        title: 'Success',
        description: 'Product updated successfully (simulated)',
        variant: 'default',
      })
      setEditingProduct(null)
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error?.message || 'Failed to update product',
        variant: 'destructive',
      })
    }
  }, [editingProduct, updateProduct, toast])

  const handleDeleteProduct = useCallback(async (id: number) => {
    if (!confirm('Are you sure you want to delete this product? This is a simulation and the data will not be permanently deleted.')) return
    try {
      const result = await deleteProduct(id)
      toast({
        title: 'Success',
        description: `Product marked as deleted (simulated)${result.deletedOn ? ` at ${new Date(result.deletedOn).toLocaleString()}` : ''}`,
        variant: 'default',
      })
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error?.message || 'Failed to delete product',
        variant: 'destructive',
      })
    }
  }, [deleteProduct, toast])

  if (isLoading && products.length === 0) {
    return <LoadingSkeleton />
  }
  if (isError) {
    return <ErrorMessage message={error?.message || 'Failed to load products'} />
  }

  return (
    <>
      <Card>
        <CardHeader className="flex flex-col space-y-4 sm:flex-row sm:items-center sm:justify-between sm:space-y-0">
          <CardTitle className="text-xl">Products</CardTitle>
          <Button onClick={() => setIsAddOpen(true)} disabled={isAdding} className="w-full sm:w-auto">
            {isAdding ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Adding...
              </>
            ) : (
              <>
                <Plus className="mr-2 h-4 w-4" /> Add Product
              </>
            )}
          </Button>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center">
              <Input
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full sm:max-w-xs"
                disabled={isFetching}
              />
              <Select
                value={category}
                onValueChange={(val) => {
                  setPage(0)
                  setCategory(val)
                }}
              >
                <SelectTrigger className="w-full sm:w-[220px]">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {isLoadingCategories ? (
                    <SelectItem value="loading" disabled>Loading categories...</SelectItem>
                  ) : categories.map((cat) => (
                    <SelectItem key={cat.slug} value={cat.slug}>{cat.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {products.length === 0 ? (
            <div className="rounded-lg border p-8 text-center">
              <p className="text-muted-foreground">No products found. Try adjusting your search or filters.</p>
            </div>
          ) : (
            <div className="relative">
              {isFetching && (
                <div className="absolute inset-0 z-10 flex items-center justify-center rounded-lg bg-background/50">
                  <Loader2 className="h-8 w-8 animate-spin" />
                </div>
              )}
              <div className="overflow-x-auto rounded-lg border">
                <Table>
                  <TableHeader className="bg-muted/50">
                    <TableRow>
                      <TableHead className="min-w-[180px]">Title</TableHead>
                      <TableHead className="whitespace-nowrap">Price</TableHead>
                      <TableHead className="hidden sm:table-cell">Category</TableHead>
                      <TableHead className="whitespace-nowrap">Stock</TableHead>
                      <TableHead className="whitespace-nowrap">Rating</TableHead>
                      <TableHead className="w-[140px]">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {products.map((product: Product) => (
                      <TableRow key={product.id} className="group hover:bg-muted/50">
                        <TableCell className="font-medium">
                          <div className="flex flex-col">
                            <span className="font-medium">{product.title}</span>
                            <span className="text-sm text-muted-foreground sm:hidden">{product.category}</span>
                          </div>
                        </TableCell>
                        <TableCell>₹{product.price.toFixed(2)}</TableCell>
                        <TableCell className="hidden sm:table-cell">{product.category}</TableCell>
                        <TableCell>{product.stock}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <span className="text-amber-500">★</span>
                            <span>{Number(product.rating ?? 0).toFixed(1)}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-1">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => setEditingProduct(product)}
                              disabled={isUpdating || isDeleting}
                              className="h-8 w-8 p-0"
                            >
                              <Pencil className="h-4 w-4" />
                              <span className="sr-only">Edit</span>
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleDeleteProduct(product.id)}
                              disabled={isDeleting}
                              className="h-8 w-8 p-0 text-destructive hover:text-destructive"
                            >
                              {isDeleting ? (
                                <Loader2 className="h-4 w-4 animate-spin" />
                              ) : (
                                <Trash2 className="h-4 w-4" />
                              )}
                              <span className="sr-only">Delete</span>
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              <div className="mt-4 flex flex-col items-center justify-between gap-4 sm:flex-row">
                <p className="text-sm text-muted-foreground">
                  Showing <span className="font-medium">{products.length}</span> of{' '}
                  <span className="font-medium">{total}</span> products
                </p>
                <div className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setPage((p) => Math.max(0, p - 1))}
                    disabled={page === 0 || isFetching}
                  >
                    Previous
                  </Button>
                  <span className="w-12 text-center text-sm font-medium">
                    {currentPage}
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setPage((p) => p + 1)}
                    disabled={currentPage >= (totalPages || 1) || isFetching}
                  >
                    Next
                  </Button>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <ProductFormDialog
        isOpen={isAddOpen}
        onClose={() => setIsAddOpen(false)}
        onSubmit={handleAddProduct}
        title="Add Product"
        isLoading={isAdding}
      />

      {editingProduct && (
        <ProductFormDialog
          isOpen={!!editingProduct}
          onClose={() => setEditingProduct(null)}
          onSubmit={handleUpdateProduct}
          initialData={editingProduct}
          title="Edit Product"
          isLoading={isUpdating}
        />
      )}
    </>
  )
}

export default ProductTable
