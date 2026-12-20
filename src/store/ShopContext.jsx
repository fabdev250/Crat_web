import React, { useCallback, useEffect, useMemo, useState } from "react";
import { readJSON, writeJSON } from "./storage";
import { PRODUCTS } from "../data/products";
import { ShopContext } from "./shop-context";
import { apiRequest } from "../lib/api";
const CART_KEY = "crat_cart_v1";

export function ShopProvider({ children }) {
  const [cart, setCart] = useState(() => readJSON(CART_KEY, []));
  const [products, setProducts] = useState(PRODUCTS);
  const [cartOpen, setCartOpen] = useState(false);
  const [productsError, setProductsError] = useState("");

  useEffect(() => {
    writeJSON(CART_KEY, cart);
  }, [cart]);

  useEffect(() => {
    let active = true;
    apiRequest("/api/products")
      .then((catalog) => {
        if (!active) return;
        setProducts(catalog);
        setProductsError("");
      })
      .catch((error) => {
        if (!active) return;
        setProductsError(error.message);
        console.error("Could not load shop products:", error);
      });
    return () => {
      active = false;
    };
  }, []);

  const addToCart = useCallback((product, qty = 1) => {
    setCart((prev) => {
      const found = prev.find((i) => i.id === product.id);
      if (found) {
        return prev.map((i) =>
          i.id === product.id ? { ...i, qty: Math.min(i.qty + qty, 99) } : i
        );
      }
      return [...prev, { id: product.id, name: product.name, price: product.price, image: product.image, qty }];
    });
    setCartOpen(true);
  }, []);

  const updateQty = useCallback((id, qty) => {
    setCart((prev) =>
      qty <= 0
        ? prev.filter((i) => i.id !== id)
        : prev.map((i) => (i.id === id ? { ...i, qty: Math.min(qty, 99) } : i))
    );
  }, []);

  const removeItem = useCallback((id) => {
    setCart((prev) => prev.filter((i) => i.id !== id));
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const saveProduct = useCallback(async (product, token) => {
    const saved = await apiRequest(
      product.id
        ? `/api/admin/products/${encodeURIComponent(product.id)}`
        : "/api/admin/products",
      {
        method: product.id ? "PUT" : "POST",
        token,
        body: product,
      }
    );
    setProducts((current) =>
      product.id
        ? current.map((item) => (item.id === saved.id ? saved : item))
        : [saved, ...current]
    );
    setProductsError("");
    return saved;
  }, []);

  const removeProduct = useCallback(async (id, token) => {
    await apiRequest(`/api/admin/products/${encodeURIComponent(id)}`, {
      method: "DELETE",
      token,
    });
    setProducts((current) => current.filter((product) => product.id !== id));
  }, []);

  const { count, total } = useMemo(() => {
    return {
      count: cart.reduce((s, i) => s + i.qty, 0),
      total: cart.reduce((s, i) => s + i.qty * i.price, 0),
    };
  }, [cart]);

  const value = useMemo(
    () => ({
      cart,
      products,
      productsError,
      saveProduct,
      removeProduct,
      count,
      total,
      cartOpen,
      setCartOpen,
      addToCart,
      updateQty,
      removeItem,
      clearCart,
    }),
    [cart, products, productsError, saveProduct, removeProduct, count, total, cartOpen, addToCart, updateQty, removeItem, clearCart]
  );

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}
