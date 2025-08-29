import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import axios, { AxiosError } from 'axios'
import { Product, Category, ProductsResponse, UseProductsOptions as UseProductsOptionsType } from '../types/product'

const API_URL = import.meta.env.VITE_API_URL

interface FetchProductsParams {
  page?: number
  search?: string
  category?: string
  limit?: number
  sortBy?: string
  order?: 'asc' | 'desc'
}

interface ApiError {
  message: string
  [key: string]: any
}

const fetchProducts = async ({
  page = 0,
  search = '',
  category = '',
  limit = 10,
  sortBy,
  order,
}: FetchProductsParams = {}): Promise<ProductsResponse> => {
  try {
    // page is the page index here; DummyJSON expects skip = page * limit
    const params = new URLSearchParams({
      limit: String(limit),
      skip: String(page * limit),
      delay: '1000',
    })
    if (sortBy) params.append('sortBy', sortBy)
    if (order) params.append('order', order)

    let url = `${API_URL}?${params.toString()}`
    if (search) {
      url = `${API_URL}/search?q=${encodeURIComponent(search)}&${params.toString()}`
    } else if (category) {
      url = `${API_URL}/category/${encodeURIComponent(category)}?${params.toString()}`
    }

    const { data } = await axios.get<ProductsResponse>(url)
    return data
  } catch (error) {
    const axiosError = error as AxiosError<ApiError>
    const errorMessage = axiosError.response?.data?.message || 'Failed to fetch products. Please try again later.'
    throw new Error(errorMessage)
  }
}

const fetchProduct = async (id: number): Promise<Product> => {
  try {
    const { data } = await axios.get<Product>(`${API_URL}/${id}?delay=1000`)
    return data
  } catch (error) {
    const axiosError = error as AxiosError<ApiError>
    const errorMessage = axiosError.response?.data?.message || `Failed to fetch product ${id}`
    throw new Error(errorMessage)
  }
}

const fetchCategories = async (): Promise<Category[]> => {
  try {
    // Use metadata-rich endpoint
    const { data } = await axios.get<Array<{ slug: string; name?: string; url: string }>>(`${API_URL}/categories`)
    return data.map((cat) => ({
      slug: cat.slug,
      name: cat.name || cat.slug.charAt(0).toUpperCase() + cat.slug.slice(1),
      url: cat.url,
      image: '',
      description: '',
      _id: cat.slug,
      __v: 0,
    }))
  } catch (error) {
    const axiosError = error as AxiosError<ApiError>
    throw new Error(axiosError.response?.data?.message || 'Failed to fetch categories')
  }
}

const addProduct = async (productData: Omit<Product, 'id'>): Promise<Product> => {
  try {
    const { data } = await axios.post<Product>(`${API_URL}/add`, productData, {
      headers: { 'Content-Type': 'application/json' },
      params: { delay: 1000 },
    })
    return data
  } catch (error) {
    const axiosError = error as AxiosError<ApiError>
    throw new Error(axiosError.response?.data?.message || 'Failed to add product')
  }
}

const updateProduct = async ({ id, ...productData }: { id: number } & Partial<Product>): Promise<Product> => {
  try {
    const { data } = await axios.put<Product>(`${API_URL}/${id}`, productData, {
      headers: { 'Content-Type': 'application/json' },
      params: { delay: 1000 },
    })
    return data
  } catch (error) {
    const axiosError = error as AxiosError<ApiError>
    throw new Error(axiosError.response?.data?.message || `Failed to update product ${id}`)
  }
}

const deleteProduct = async (id: number): Promise<{ id: number; isDeleted: boolean; deletedOn: string }> => {
  try {
    const { data } = await axios.delete<{ id: number; isDeleted: boolean; deletedOn: string }>(`${API_URL}/${id}`, {
      params: { delay: 1000 },
    })
    return data
  } catch (error) {
    const axiosError = error as AxiosError<ApiError>
    throw new Error(axiosError.response?.data?.message || `Failed to delete product ${id}`)
  }
}

export default function useProducts({
  page = 0,
  search = '',
  category = '',
  limit = 10,
  sortBy,
  order = 'desc',
  enabled = true,
}: UseProductsOptionsType = {}) {
  const queryClient = useQueryClient()
  const queryKey = ['products', { page, search, category, limit, sortBy, order }]

  const {
    data,
    isLoading,
    isFetching,
    isError,
    error,
  } = useQuery<ProductsResponse, AxiosError>({
    queryKey,
    queryFn: () =>
      fetchProducts({
        page,
        search,
        category,
        limit,
        sortBy: sortBy as keyof Product | undefined,
        order,
      }),
    enabled,
    staleTime: 5 * 60 * 1000,
    placeholderData: (previousData) => previousData,
  })

  const { data: categories = [], isLoading: isLoadingCategories } = useQuery({
    queryKey: ['categories'],
    queryFn: fetchCategories,
    staleTime: 60 * 60 * 1000,
  })

  const addMutation = useMutation({
    mutationFn: addProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] })
    },
  })

  const updateMutation = useMutation({
    mutationFn: updateProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] })
    },
  })

  const deleteMutation = useMutation({
    mutationFn: deleteProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] })
    },
  })

  return {
    products: data?.products || [],
    total: data?.total ?? 0,
    isLoading,
    isFetching,
    isError,
    error,
    categories,
    isLoadingCategories,
    addProduct: addMutation.mutateAsync,
    updateProduct: updateMutation.mutateAsync,
    deleteProduct: deleteMutation.mutateAsync,
    isAdding: addMutation.isPending,
    isUpdating: updateMutation.isPending,
    isDeleting: deleteMutation.isPending,
    getProduct: (id: number) => fetchProduct(id),
    refetch: () => queryClient.invalidateQueries({ queryKey: ['products'] }),
  }
}
