/**
 * Script para poblar Strapi con datos de ejemplo
 * Ejecutar: npx ts-node scripts/seed.ts
 */

const STRAPI_URL = 'http://localhost:1337';

// Datos de categorías
const categories = [
  { name: 'Vasos', slug: 'vasos' },
  { name: 'Platos', slug: 'platos' },
  { name: 'Cubiertos', slug: 'cubiertos' },
  { name: 'Bolsas', slug: 'bolsas' },
  { name: 'Empaques', slug: 'empaques' },
];

// Datos de productos
const products = [
  {
    name: 'Vaso Biodegradable 12oz',
    slug: 'vaso-biodegradable-12oz',
    description: 'Vaso transparente y resistente, ideal para bebidas frías. Fabricado con PLA de origen vegetal, 100% compostable.',
    price: 15.50,
    stock: 100,
    sku: 'VB-12-PLA',
    material: 'PLA (Ácido Poliláctico)',
    isCertified: true,
    categorySlug: 'vasos',
  },
  {
    name: 'Vaso Biodegradable 16oz',
    slug: 'vaso-biodegradable-16oz',
    description: 'Vaso grande para bebidas frías, smoothies y jugos. Material PLA compostable.',
    price: 18.90,
    stock: 80,
    sku: 'VB-16-PLA',
    material: 'PLA (Ácido Poliláctico)',
    isCertified: true,
    categorySlug: 'vasos',
  },
  {
    name: 'Vaso para Café 8oz',
    slug: 'vaso-cafe-8oz',
    description: 'Vaso para bebidas calientes con recubrimiento PLA. Ideal para café y té.',
    price: 12.00,
    stock: 150,
    sku: 'VC-08-PLA',
    material: 'Cartón + PLA',
    isCertified: true,
    categorySlug: 'vasos',
  },
  {
    name: 'Plato Hondo Ecológico',
    slug: 'plato-hondo-ecologico',
    description: 'Plato hondo resistente a líquidos y grasas. Perfecto para sopas, guisos y postres.',
    price: 22.00,
    stock: 50,
    sku: 'PH-ECO-BC',
    material: 'Bagazo de Caña',
    isCertified: true,
    categorySlug: 'platos',
  },
  {
    name: 'Plato Plano 23cm',
    slug: 'plato-plano-23cm',
    description: 'Plato plano de 23cm ideal para platos principales. Resistente y biodegradable.',
    price: 25.00,
    stock: 60,
    sku: 'PP-23-BC',
    material: 'Bagazo de Caña',
    isCertified: true,
    categorySlug: 'platos',
  },
  {
    name: 'Plato Cuadrado 20cm',
    slug: 'plato-cuadrado-20cm',
    description: 'Plato cuadrado elegante para presentaciones especiales. 100% compostable.',
    price: 28.00,
    stock: 40,
    sku: 'PC-20-BC',
    material: 'Bagazo de Caña',
    isCertified: true,
    categorySlug: 'platos',
  },
  {
    name: 'Set de Cubiertos PLA',
    slug: 'set-cubiertos-pla',
    description: 'Set completo de cubiertos compostables: cuchillo, tenedor y cuchara. Resistentes y elegantes.',
    price: 18.90,
    stock: 200,
    sku: 'SC-PLA-STD',
    material: 'PLA Reforzado',
    isCertified: true,
    categorySlug: 'cubiertos',
  },
  {
    name: 'Tenedor Biodegradable',
    slug: 'tenedor-biodegradable',
    description: 'Tenedor individual de PLA. Pack de 50 unidades.',
    price: 8.50,
    stock: 300,
    sku: 'TN-PLA-50',
    material: 'PLA',
    isCertified: true,
    categorySlug: 'cubiertos',
  },
  {
    name: 'Cuchillo Biodegradable',
    slug: 'cuchillo-biodegradable',
    description: 'Cuchillo individual de PLA resistente. Pack de 50 unidades.',
    price: 8.50,
    stock: 300,
    sku: 'CU-PLA-50',
    material: 'PLA',
    isCertified: true,
    categorySlug: 'cubiertos',
  },
  {
    name: 'Cuchara Biodegradable',
    slug: 'cuchara-biodegradable',
    description: 'Cuchara individual de PLA. Ideal para postres y sopas. Pack de 50 unidades.',
    price: 8.50,
    stock: 300,
    sku: 'CS-PLA-50',
    material: 'PLA',
    isCertified: true,
    categorySlug: 'cubiertos',
  },
  {
    name: 'Cuchara Sopera Grande',
    slug: 'cuchara-sopera-grande',
    description: 'Cuchara sopera de mayor tamaño para caldos y guisos. Pack de 25 unidades.',
    price: 10.00,
    stock: 150,
    sku: 'CSG-PLA-25',
    material: 'PLA Reforzado',
    isCertified: true,
    categorySlug: 'cubiertos',
  },
  {
    name: 'Bolsas Compostables Rollo',
    slug: 'bolsas-compostables-rollo',
    description: 'Bolsa tipo camiseta compostable y biodegradable. Ideal para supermercados y tiendas.',
    price: 35.00,
    stock: 75,
    sku: 'BC-TC-3040',
    material: 'Almidón de Maíz',
    isCertified: true,
    categorySlug: 'bolsas',
  },
  {
    name: 'Bolsa Kraft con Asa',
    slug: 'bolsa-kraft-asa',
    description: 'Bolsa de papel kraft con asa trenzada. Elegante y resistente.',
    price: 45.00,
    stock: 100,
    sku: 'BK-ASA-M',
    material: 'Papel Kraft Reciclado',
    isCertified: true,
    categorySlug: 'bolsas',
  },
  {
    name: 'Bolsa Biodegradable Grande',
    slug: 'bolsa-biodegradable-grande',
    description: 'Bolsa grande 40x50cm para compras grandes. 100% compostable.',
    price: 42.00,
    stock: 60,
    sku: 'BG-4050',
    material: 'Almidón de Maíz',
    isCertified: true,
    categorySlug: 'bolsas',
  },
  {
    name: 'Empaque para Alimentos 500ml',
    slug: 'empaque-alimentos-500ml',
    description: 'Empaque transparente para alimentos fríos. Ideal para ensaladas, frutas y postres.',
    price: 28.50,
    stock: 120,
    sku: 'EA-PLA-500',
    material: 'PLA Transparente',
    isCertified: true,
    categorySlug: 'empaques',
  },
  {
    name: 'Empaque para Alimentos 750ml',
    slug: 'empaque-alimentos-750ml',
    description: 'Contenedor mediano con tapa hermética. Perfecto para delivery.',
    price: 32.00,
    stock: 100,
    sku: 'EA-PLA-750',
    material: 'PLA Transparente',
    isCertified: true,
    categorySlug: 'empaques',
  },
  {
    name: 'Contenedor Hamburguesa',
    slug: 'contenedor-hamburguesa',
    description: 'Clamshell para hamburguesas y sándwiches. Cierre seguro.',
    price: 38.00,
    stock: 80,
    sku: 'CH-BC-HB',
    material: 'Bagazo de Caña',
    isCertified: true,
    categorySlug: 'empaques',
  },
  {
    name: 'Contenedor 3 Divisiones',
    slug: 'contenedor-3-divisiones',
    description: 'Contenedor con 3 compartimentos para menú completo. Ideal para restaurantes.',
    price: 42.00,
    stock: 70,
    sku: 'C3D-BC',
    material: 'Bagazo de Caña',
    isCertified: true,
    categorySlug: 'empaques',
  },
];

async function createCategory(data: { name: string; slug: string }) {
  const response = await fetch(`${STRAPI_URL}/api/categories`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ data }),
  });
  
  if (!response.ok) {
    const error = await response.json();
    console.error(`Error creando categoría ${data.name}:`, error);
    return null;
  }
  
  const result = await response.json() as { data: { documentId: string } };
  console.log(`✅ Categoría creada: ${data.name}`);
  return result.data;
}

async function createProduct(data: any, categoryId: string) {
  const productData = {
    name: data.name,
    slug: data.slug,
    description: data.description,
    price: data.price,
    stock: data.stock,
    sku: data.sku,
    material: data.material,
    isCertified: data.isCertified,
    category: categoryId,
  };

  const response = await fetch(`${STRAPI_URL}/api/products`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ data: productData }),
  });
  
  if (!response.ok) {
    const error = await response.json();
    console.error(`Error creando producto ${data.name}:`, error);
    return null;
  }
  
  const result = await response.json() as { data: { documentId: string } };
  console.log(`✅ Producto creado: ${data.name}`);
  return result.data;
}

async function seed() {
  console.log('🌱 Iniciando seed de datos...\n');
  
  // Crear categorías
  console.log('📁 Creando categorías...');
  const categoryMap: Record<string, string> = {};
  
  for (const cat of categories) {
    const created = await createCategory(cat);
    if (created) {
      categoryMap[cat.slug] = created.documentId;
    }
  }
  
  console.log('\n📦 Creando productos...');
  
  // Crear productos
  for (const product of products) {
    const categoryId = categoryMap[product.categorySlug];
    if (categoryId) {
      await createProduct(product, categoryId);
    } else {
      console.error(`❌ Categoría no encontrada: ${product.categorySlug}`);
    }
  }
  
  console.log('\n✨ Seed completado!');
  console.log(`   - ${categories.length} categorías creadas`);
  console.log(`   - ${products.length} productos creados`);
}

seed().catch(console.error);

