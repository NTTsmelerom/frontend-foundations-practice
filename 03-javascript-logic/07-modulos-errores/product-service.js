import { DomainError } from './domain-error.js';

export function findProductBySku(products, sku) {
  var product = products.find(item => item.sku === sku)

  if (!product) {
    throw new DomainError('PRODUCT_NOT_FOUND', 'No existe ningún producto con el SKU ' + sku)
  }

  return product
}

export function reserveProduct(products, sku, quantity) {
  var product = findProductBySku(products, sku)

  if (product.stock < quantity) {
    throw new DomainError('INSUFFICIENT_STOCK', 'Stock insuficiente para el producto ' + sku)
  }

  return products.map(item => {
    if (item.sku === sku) {
      return {...item, stock: item.stock - quantity}
    }
    return item
  })
}
