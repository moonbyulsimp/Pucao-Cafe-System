import { useCallback, useState } from 'react'
import { initialCategories, initialProducts, initialZones } from '../data/seed'
import { api } from '../services/api'

/** Menu categories, products and delivery zones (+ their admin actions). */
export function useCatalog() {
  const [categories, setCategories] = useState(initialCategories)
  const [products, setProducts] = useState(initialProducts)
  const [zones, setZones] = useState(initialZones)

  const refresh = useCallback(() => {
    api.getCategories().then((data) => data?.length && setCategories(data)).catch(() => {})
    api.getProducts().then((data) => data?.length && setProducts(data)).catch(() => {})
    api.getZones().then((data) => data?.length && setZones(data)).catch(() => {})
  }, [])

  // ---- products
  const toggleAvailability = async (product) => {
    const next = !product.isAvailable
    try {
      await api.toggleProductAvailability(product.productID, next)
    } catch {
      // local fallback
    }
    setProducts((prev) => prev.map((p) => (p.productID === product.productID ? { ...p, isAvailable: next } : p)))
  }

  const saveProduct = async (product) => {
    if (product.productID) {
      try {
        const updated = await api.updateProduct(product.productID, product)
        setProducts((prev) => prev.map((p) => (p.productID === product.productID ? updated : p)))
      } catch {
        setProducts((prev) => prev.map((p) => (p.productID === product.productID ? product : p)))
      }
    } else {
      try {
        const created = await api.createProduct(product)
        setProducts((prev) => [...prev, created])
      } catch {
        setProducts((prev) => [...prev, { ...product, productID: Date.now(), isAvailable: true, imageURL: '' }])
      }
    }
  }

  const archiveProduct = async (productID) => {
    try {
      await api.archiveProduct(productID)
    } catch {
      // local fallback
    }
    setProducts((prev) => prev.filter((p) => p.productID !== productID))
  }

  // ---- categories
  const createCategory = async (name) => {
    try {
      const created = await api.createCategory({ name, isActive: true, sortOrder: categories.length + 1 })
      setCategories((prev) => [...prev, created])
    } catch {
      setCategories((prev) => [...prev, { categoryID: Date.now(), name, isActive: true }])
    }
  }

  // ---- delivery zones
  const saveZone = async (zone) => {
    if (zone.zoneID) {
      try {
        const updated = await api.updateZone(zone.zoneID, zone)
        setZones((prev) => prev.map((z) => (z.zoneID === zone.zoneID ? updated : z)))
      } catch {
        setZones((prev) => prev.map((z) => (z.zoneID === zone.zoneID ? zone : z)))
      }
    } else {
      try {
        const created = await api.createZone(zone)
        setZones((prev) => [...prev, created])
      } catch {
        setZones((prev) => [...prev, { ...zone, zoneID: Date.now(), isActive: true }])
      }
    }
  }

  const toggleZone = async (zone) => {
    await saveZone({ ...zone, isActive: zone.isActive === false })
  }

  return {
    categories,
    products,
    zones,
    refresh,
    toggleAvailability,
    saveProduct,
    archiveProduct,
    createCategory,
    saveZone,
    toggleZone,
  }
}
