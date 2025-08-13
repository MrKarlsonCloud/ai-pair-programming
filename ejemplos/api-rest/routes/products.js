import express from 'express';
import { body, param, query, validationResult } from 'express-validator';
import { asyncHandler, createValidationMiddleware } from '../middleware/errorMiddleware.js';
import { logger } from '../utils/logger.js';

const router = express.Router();

// Simulación de base de datos en memoria
let products = [
  {
    id: '1',
    name: 'Laptop Gaming Pro',
    description: 'Laptop de alto rendimiento para gaming y desarrollo',
    price: 1299.99,
    category: 'electronics',
    brand: 'TechPro',
    stock: 15,
    sku: 'LGP-001',
    images: [
      'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400',
      'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=400'
    ],
    specifications: {
      processor: 'Intel i7-12700H',
      ram: '16GB DDR4',
      storage: '512GB SSD',
      graphics: 'RTX 3060',
      display: '15.6" FHD 144Hz'
    },
    rating: 4.5,
    reviews: 128,
    isActive: true,
    isFeatured: true,
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-02-01')
  },
  {
    id: '2',
    name: 'Smartphone Ultra',
    description: 'Smartphone de última generación con cámara profesional',
    price: 899.99,
    category: 'electronics',
    brand: 'MobileTech',
    stock: 32,
    sku: 'SMU-002',
    images: [
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400',
      'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400'
    ],
    specifications: {
      display: '6.7" OLED',
      camera: '108MP Triple',
      battery: '5000mAh',
      storage: '256GB',
      processor: 'Snapdragon 8 Gen 2'
    },
    rating: 4.7,
    reviews: 89,
    isActive: true,
    isFeatured: true,
    createdAt: new Date('2024-01-20'),
    updatedAt: new Date('2024-01-25')
  },
  {
    id: '3',
    name: 'Auriculares Inalámbricos',
    description: 'Auriculares con cancelación de ruido activa',
    price: 199.99,
    category: 'audio',
    brand: 'SoundWave',
    stock: 45,
    sku: 'AWI-003',
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=400'
    ],
    specifications: {
      connectivity: 'Bluetooth 5.2',
      battery: '30h con estuche',
      noiseCancellation: 'ANC Activa',
      drivers: '40mm dinámicos',
      weight: '250g'
    },
    rating: 4.3,
    reviews: 156,
    isActive: true,
    isFeatured: false,
    createdAt: new Date('2024-02-01'),
    updatedAt: new Date('2024-02-05')
  },
  {
    id: '4',
    name: 'Monitor 4K Profesional',
    description: 'Monitor 4K de 27 pulgadas para diseño y desarrollo',
    price: 549.99,
    category: 'electronics',
    brand: 'DisplayMax',
    stock: 8,
    sku: 'M4K-004',
    images: [
      'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400',
      'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=400'
    ],
    specifications: {
      size: '27 pulgadas',
      resolution: '3840x2160',
      refreshRate: '60Hz',
      colorGamut: '99% sRGB',
      connectivity: 'USB-C, HDMI, DisplayPort'
    },
    rating: 4.6,
    reviews: 73,
    isActive: true,
    isFeatured: true,
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-01-30')
  },
  {
    id: '5',
    name: 'Teclado Mecánico RGB',
    description: 'Teclado mecánico para gaming con switches Cherry MX',
    price: 129.99,
    category: 'accessories',
    brand: 'KeyMaster',
    stock: 23,
    sku: 'TMR-005',
    images: [
      'https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=400',
      'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400'
    ],
    specifications: {
      switches: 'Cherry MX Blue',
      layout: 'Full Size (104 teclas)',
      backlighting: 'RGB por tecla',
      connectivity: 'USB-C',
      material: 'Aluminio anodizado'
    },
    rating: 4.4,
    reviews: 201,
    isActive: true,
    isFeatured: false,
    createdAt: new Date('2024-01-25'),
    updatedAt: new Date('2024-02-10')
  }
];

// Middleware de autenticación simulado (opcional para productos)
const optionalAuth = (req, res, next) => {
  const authHeader = req.headers.authorization;
  
  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.substring(7);
    if (token === 'demo-token' || token.startsWith('eyJ')) {
      req.user = { id: '1', email: 'admin@demo.com', role: 'admin' };
    }
  }
  
  next();
};

// Validaciones
const validateProductId = createValidationMiddleware([
  param('id')
    .isLength({ min: 1 })
    .withMessage('ID de producto requerido')
    .matches(/^[a-zA-Z0-9-_]+$/)
    .withMessage('ID de producto inválido')
]);

const validateProductQuery = createValidationMiddleware([
  query('page')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Página debe ser un número positivo'),
  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage('Límite debe estar entre 1 y 100'),
  query('minPrice')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('Precio mínimo debe ser positivo'),
  query('maxPrice')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('Precio máximo debe ser positivo'),
  query('rating')
    .optional()
    .isFloat({ min: 0, max: 5 })
    .withMessage('Rating debe estar entre 0 y 5')
]);

const validateProductCreate = createValidationMiddleware([
  body('name')
    .isLength({ min: 2, max: 100 })
    .withMessage('El nombre debe tener entre 2 y 100 caracteres'),
  body('description')
    .isLength({ min: 10, max: 500 })
    .withMessage('La descripción debe tener entre 10 y 500 caracteres'),
  body('price')
    .isFloat({ min: 0.01 })
    .withMessage('El precio debe ser mayor a 0'),
  body('category')
    .isIn(['electronics', 'audio', 'accessories', 'gaming', 'office'])
    .withMessage('Categoría inválida'),
  body('brand')
    .isLength({ min: 2, max: 50 })
    .withMessage('La marca debe tener entre 2 y 50 caracteres'),
  body('stock')
    .isInt({ min: 0 })
    .withMessage('El stock debe ser un número entero positivo')
]);

// 📦 GET /api/products - Listar productos
router.get('/', optionalAuth, validateProductQuery, asyncHandler(async (req, res) => {
  const {
    page = 1,
    limit = 12,
    search = '',
    category = '',
    brand = '',
    minPrice = 0,
    maxPrice = Infinity,
    rating = 0,
    sortBy = 'createdAt',
    sortOrder = 'desc',
    featured = ''
  } = req.query;

  logger.info('Listando productos', {
    userId: req.user?.id || 'anonymous',
    filters: { page, limit, search, category, brand, minPrice, maxPrice, rating, sortBy, sortOrder, featured }
  });

  // Filtrar productos
  let filteredProducts = products.filter(product => {
    if (!product.isActive) return false;
    
    const matchesSearch = !search || 
      product.name.toLowerCase().includes(search.toLowerCase()) ||
      product.description.toLowerCase().includes(search.toLowerCase()) ||
      product.brand.toLowerCase().includes(search.toLowerCase());
    
    const matchesCategory = !category || product.category === category;
    const matchesBrand = !brand || product.brand.toLowerCase() === brand.toLowerCase();
    const matchesPrice = product.price >= parseFloat(minPrice) && product.price <= parseFloat(maxPrice);
    const matchesRating = product.rating >= parseFloat(rating);
    const matchesFeatured = !featured || 
      (featured === 'true' && product.isFeatured) ||
      (featured === 'false' && !product.isFeatured);
    
    return matchesSearch && matchesCategory && matchesBrand && matchesPrice && matchesRating && matchesFeatured;
  });

  // Ordenar productos
  filteredProducts.sort((a, b) => {
    let aValue = a[sortBy];
    let bValue = b[sortBy];
    
    if (sortBy === 'createdAt' || sortBy === 'updatedAt') {
      aValue = new Date(aValue);
      bValue = new Date(bValue);
    }
    
    if (sortOrder === 'desc') {
      return bValue > aValue ? 1 : -1;
    }
    return aValue > bValue ? 1 : -1;
  });

  // Paginación
  const startIndex = (parseInt(page) - 1) * parseInt(limit);
  const endIndex = startIndex + parseInt(limit);
  const paginatedProducts = filteredProducts.slice(startIndex, endIndex);

  // Agregar información adicional
  const enrichedProducts = paginatedProducts.map(product => ({
    ...product,
    priceFormatted: `$${product.price.toFixed(2)}`,
    stockStatus: getStockStatus(product.stock),
    discountPercentage: Math.floor(Math.random() * 20), // Simulado
    estimatedDelivery: getEstimatedDelivery(),
    isInWishlist: req.user ? Math.random() > 0.7 : false // Simulado
  }));

  const totalPages = Math.ceil(filteredProducts.length / parseInt(limit));
  const hasNextPage = parseInt(page) < totalPages;
  const hasPrevPage = parseInt(page) > 1;

  // Obtener categorías y marcas disponibles
  const availableCategories = [...new Set(products.filter(p => p.isActive).map(p => p.category))];
  const availableBrands = [...new Set(products.filter(p => p.isActive).map(p => p.brand))];
  const priceRange = {
    min: Math.min(...products.filter(p => p.isActive).map(p => p.price)),
    max: Math.max(...products.filter(p => p.isActive).map(p => p.price))
  };

  res.json({
    success: true,
    data: {
      products: enrichedProducts,
      pagination: {
        currentPage: parseInt(page),
        totalPages,
        totalProducts: filteredProducts.length,
        hasNextPage,
        hasPrevPage,
        limit: parseInt(limit)
      },
      filters: {
        search,
        category,
        brand,
        minPrice: parseFloat(minPrice),
        maxPrice: maxPrice === Infinity ? priceRange.max : parseFloat(maxPrice),
        rating: parseFloat(rating),
        sortBy,
        sortOrder,
        featured
      },
      metadata: {
        availableCategories,
        availableBrands,
        priceRange
      }
    },
    message: `${enrichedProducts.length} productos encontrados`
  });
}));

// 🔍 GET /api/products/:id - Obtener producto específico
router.get('/:id', optionalAuth, validateProductId, asyncHandler(async (req, res) => {
  const { id } = req.params;
  
  logger.info('Obteniendo producto específico', {
    userId: req.user?.id || 'anonymous',
    productId: id
  });

  const product = products.find(p => p.id === id && p.isActive);
  
  if (!product) {
    logger.warn('Producto no encontrado', {
      userId: req.user?.id || 'anonymous',
      productId: id
    });
    return res.status(404).json({
      success: false,
      message: 'Producto no encontrado',
      error: 'PRODUCT_NOT_FOUND'
    });
  }

  // Productos relacionados (misma categoría)
  const relatedProducts = products
    .filter(p => p.id !== id && p.category === product.category && p.isActive)
    .slice(0, 4)
    .map(p => ({
      id: p.id,
      name: p.name,
      price: p.price,
      priceFormatted: `$${p.price.toFixed(2)}`,
      images: [p.images[0]],
      rating: p.rating,
      reviews: p.reviews
    }));

  // Información enriquecida del producto
  const enrichedProduct = {
    ...product,
    priceFormatted: `$${product.price.toFixed(2)}`,
    stockStatus: getStockStatus(product.stock),
    discountPercentage: Math.floor(Math.random() * 20),
    estimatedDelivery: getEstimatedDelivery(),
    isInWishlist: req.user ? Math.random() > 0.7 : false,
    viewCount: Math.floor(Math.random() * 1000) + 100,
    tags: generateProductTags(product),
    shipping: {
      free: product.price > 50,
      cost: product.price > 50 ? 0 : 9.99,
      estimatedDays: Math.floor(Math.random() * 5) + 2
    },
    warranty: {
      duration: '2 años',
      type: 'Garantía del fabricante',
      coverage: 'Defectos de fabricación'
    }
  };
  
  res.json({
    success: true,
    data: {
      product: enrichedProduct,
      relatedProducts
    },
    message: 'Producto obtenido exitosamente'
  });
}));

// 📊 GET /api/products/categories/stats - Estadísticas por categoría
router.get('/categories/stats', optionalAuth, asyncHandler(async (req, res) => {
  logger.info('Obteniendo estadísticas de categorías', {
    userId: req.user?.id || 'anonymous'
  });

  const activeProducts = products.filter(p => p.isActive);
  
  const categoryStats = activeProducts.reduce((acc, product) => {
    if (!acc[product.category]) {
      acc[product.category] = {
        name: product.category,
        count: 0,
        totalValue: 0,
        averagePrice: 0,
        averageRating: 0,
        totalStock: 0
      };
    }
    
    acc[product.category].count++;
    acc[product.category].totalValue += product.price;
    acc[product.category].averageRating += product.rating;
    acc[product.category].totalStock += product.stock;
    
    return acc;
  }, {});

  // Calcular promedios
  Object.values(categoryStats).forEach(category => {
    category.averagePrice = category.totalValue / category.count;
    category.averageRating = category.averageRating / category.count;
    category.averagePriceFormatted = `$${category.averagePrice.toFixed(2)}`;
    category.averageRating = Math.round(category.averageRating * 10) / 10;
  });

  const totalProducts = activeProducts.length;
  const totalValue = activeProducts.reduce((sum, p) => sum + p.price, 0);
  const averagePrice = totalValue / totalProducts;
  const averageRating = activeProducts.reduce((sum, p) => sum + p.rating, 0) / totalProducts;

  res.json({
    success: true,
    data: {
      categories: Object.values(categoryStats),
      summary: {
        totalProducts,
        totalValue,
        averagePrice,
        averagePriceFormatted: `$${averagePrice.toFixed(2)}`,
        averageRating: Math.round(averageRating * 10) / 10,
        totalStock: activeProducts.reduce((sum, p) => sum + p.stock, 0)
      }
    },
    message: 'Estadísticas obtenidas exitosamente'
  });
}));

// 🔥 GET /api/products/featured - Productos destacados
router.get('/featured/list', optionalAuth, asyncHandler(async (req, res) => {
  const { limit = 8 } = req.query;
  
  logger.info('Obteniendo productos destacados', {
    userId: req.user?.id || 'anonymous',
    limit
  });

  const featuredProducts = products
    .filter(p => p.isActive && p.isFeatured)
    .sort((a, b) => b.rating - a.rating)
    .slice(0, parseInt(limit))
    .map(product => ({
      ...product,
      priceFormatted: `$${product.price.toFixed(2)}`,
      stockStatus: getStockStatus(product.stock),
      discountPercentage: Math.floor(Math.random() * 20),
      isInWishlist: req.user ? Math.random() > 0.7 : false
    }));

  res.json({
    success: true,
    data: {
      products: featuredProducts
    },
    message: `${featuredProducts.length} productos destacados encontrados`
  });
}));

// 🔍 GET /api/products/search/suggestions - Sugerencias de búsqueda
router.get('/search/suggestions', optionalAuth, asyncHandler(async (req, res) => {
  const { q = '', limit = 10 } = req.query;
  
  if (!q || q.length < 2) {
    return res.json({
      success: true,
      data: {
        suggestions: []
      },
      message: 'Consulta muy corta para sugerencias'
    });
  }

  logger.info('Generando sugerencias de búsqueda', {
    userId: req.user?.id || 'anonymous',
    query: q
  });

  const query = q.toLowerCase();
  const activeProducts = products.filter(p => p.isActive);
  
  // Sugerencias de productos
  const productSuggestions = activeProducts
    .filter(p => 
      p.name.toLowerCase().includes(query) ||
      p.description.toLowerCase().includes(query) ||
      p.brand.toLowerCase().includes(query)
    )
    .slice(0, parseInt(limit))
    .map(p => ({
      type: 'product',
      id: p.id,
      text: p.name,
      category: p.category,
      price: p.price,
      priceFormatted: `$${p.price.toFixed(2)}`,
      image: p.images[0]
    }));

  // Sugerencias de categorías
  const categorySuggestions = [...new Set(activeProducts.map(p => p.category))]
    .filter(category => category.toLowerCase().includes(query))
    .slice(0, 3)
    .map(category => ({
      type: 'category',
      text: category,
      count: activeProducts.filter(p => p.category === category).length
    }));

  // Sugerencias de marcas
  const brandSuggestions = [...new Set(activeProducts.map(p => p.brand))]
    .filter(brand => brand.toLowerCase().includes(query))
    .slice(0, 3)
    .map(brand => ({
      type: 'brand',
      text: brand,
      count: activeProducts.filter(p => p.brand === brand).length
    }));

  const allSuggestions = [
    ...productSuggestions,
    ...categorySuggestions,
    ...brandSuggestions
  ].slice(0, parseInt(limit));

  res.json({
    success: true,
    data: {
      suggestions: allSuggestions,
      query: q
    },
    message: `${allSuggestions.length} sugerencias encontradas`
  });
}));

// Funciones auxiliares
function getStockStatus(stock) {
  if (stock === 0) return { status: 'out_of_stock', label: 'Agotado', color: 'red' };
  if (stock < 5) return { status: 'low_stock', label: 'Pocas unidades', color: 'orange' };
  if (stock < 20) return { status: 'medium_stock', label: 'Stock limitado', color: 'yellow' };
  return { status: 'in_stock', label: 'En stock', color: 'green' };
}

function getEstimatedDelivery() {
  const days = Math.floor(Math.random() * 5) + 2;
  const deliveryDate = new Date();
  deliveryDate.setDate(deliveryDate.getDate() + days);
  
  return {
    days,
    date: deliveryDate.toLocaleDateString('es-ES', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    }),
    dateShort: deliveryDate.toLocaleDateString('es-ES')
  };
}

function generateProductTags(product) {
  const tags = [product.category, product.brand];
  
  if (product.price < 100) tags.push('económico');
  else if (product.price > 500) tags.push('premium');
  
  if (product.rating >= 4.5) tags.push('mejor valorado');
  if (product.isFeatured) tags.push('destacado');
  if (product.stock < 10) tags.push('últimas unidades');
  
  return tags;
}

export default router;