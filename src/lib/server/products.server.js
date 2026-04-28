import { error } from '@sveltejs/kit';
import { env } from '$env/dynamic/private';

/**
 * Produtos de exemplo (fallback).
 * Quando a URL do CSV for configurada via SHEET_CSV_URL, o fetch remoto terá prioridade.
 */
const FALLBACK_PRODUCTS = [
  {
    id: '01',
    name: 'Aspirador Robô Smart Pro',
    image: '/produto-01.webp',
    affiliateUrl: 'https://exemplo.com/produto/aspirador-smart'
  },
  {
    id: '02',
    name: 'Lâmpada Inteligente WiFi RGB',
    image: '/produto-02.webp',
    affiliateUrl: 'https://exemplo.com/produto/lampada-wifi'
  },
  {
    id: '03',
    name: 'Tomada Inteligente com Medidor',
    image: '/produto-03.webp',
    affiliateUrl: 'https://exemplo.com/produto/tomada-smart'
  }
];

/**
 * Faz parse de uma linha CSV respeitando campos entre aspas.
 * @param {string} line
 * @returns {string[]}
 */
function parseCSVLine(line) {
  const fields = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];

    if (char === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++; // pula aspas escapada
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === ',' && !inQuotes) {
      fields.push(current.trim());
      current = '';
    } else {
      current += char;
    }
  }

  fields.push(current.trim());
  return fields;
}

/**
 * Gera um slug a partir de um texto.
 * @param {string} text
 * @returns {string}
 */
function slugify(text) {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // remove acentos
    .replace(/\s+/g, '-')
    .replace(/[^\w-]+/g, '')
    .replace(/--+/g, '-');
}

/**
 * Busca produtos do Google Sheets (CSV) ou usa fallback local.
 */
export async function getProducts() {
  const sheetUrl = env.SHEET_CSV_URL;

  if (!sheetUrl) {
    return FALLBACK_PRODUCTS;
  }

  try {
    const response = await fetch(sheetUrl, { signal: AbortSignal.timeout(5000) });
    if (!response.ok) return FALLBACK_PRODUCTS;

    const csvData = await response.text();
    // Pula o cabeçalho e filtra linhas vazias
    const rows = csvData.split('\n').slice(1).filter(row => row.trim().length > 0);

    const products = rows.map((row) => {
      const fields = parseCSVLine(row);
      // Mapeamento baseado no CSV real: 
      // [0] Link Original, [1] Nome, [2] Link Afiliado, [3] Legenda, [4] Status
      const [originalUrl, name, affiliateUrl, description, _status] = fields;
      
      const productName = name || 'Produto sem Nome';
      
      return {
        id: slugify(productName),
        affiliateUrl: affiliateUrl || originalUrl || '',
        name: productName,
        description: description || '',
        image: '' // O CSV atual não possui coluna de imagem
      };
    });

    // Filtra linhas inválidas
    return products.filter((p) => p.name && p.affiliateUrl);
  } catch (err) {
    console.warn('[pre-lander] Falha ao buscar CSV, usando produtos locais.', err?.message);
    return FALLBACK_PRODUCTS;
  }
}

/**
 * Busca um produto pelo ID. Retorna 404 se não encontrado.
 *
 * @param {string} productId
 * @returns {Promise<{id: string, name: string, image: string, affiliateUrl: string}>}
 */
export async function getProductById(productId) {
  const products = await getProducts();
  const product = products.find((p) => p.id === productId);

  if (!product) {
    throw error(404, 'Produto não encontrado');
  }

  return product;
}
