import { i as useState } from './server.mjs';
import { ref, computed, readonly } from 'vue';

function useSaleDraft() {
  const draft = useState("saleDraft", () => ({
    items: []
  }));
  const isLoaded = ref(false);
  const addItem = (item) => {
    const existingIndex = draft.value.items.findIndex(
      (i) => i.productId === item.productId && i.variantId === item.variantId
    );
    if (existingIndex >= 0) {
      const existingItem = draft.value.items[existingIndex];
      if (existingItem) {
        existingItem.quantity += item.quantity;
        existingItem.lineTotal = existingItem.quantity * existingItem.unitPrice;
      }
    } else {
      const newItem = {
        ...item,
        id: `item_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        lineTotal: item.quantity * item.unitPrice
      };
      draft.value.items.push(newItem);
    }
  };
  const updateItemQuantity = (itemId, quantity) => {
    const index = draft.value.items.findIndex((i) => i.id === itemId);
    if (index >= 0) {
      if (quantity <= 0) {
        draft.value.items.splice(index, 1);
      } else {
        const item = draft.value.items[index];
        if (item) {
          item.quantity = quantity;
          item.lineTotal = quantity * item.unitPrice;
        }
      }
    }
  };
  const removeItem = (itemId) => {
    const index = draft.value.items.findIndex((i) => i.id === itemId);
    if (index >= 0) {
      draft.value.items.splice(index, 1);
    }
  };
  const setSupplier = (supplierId, supplierName) => {
    draft.value.supplierId = supplierId;
    draft.value.supplierName = supplierName;
  };
  const clearSupplier = () => {
    draft.value.supplierId = void 0;
    draft.value.supplierName = void 0;
  };
  const setNotes = (notes2) => {
    draft.value.notes = notes2;
  };
  const clearDraft = () => {
    draft.value = { items: [] };
  };
  const items = computed(() => draft.value.items);
  const selectedSupplierId = computed({
    get: () => draft.value.supplierId || null,
    set: (value) => {
      draft.value.supplierId = value || void 0;
    }
  });
  const notes = computed({
    get: () => draft.value.notes || "",
    set: (value) => {
      draft.value.notes = value;
    }
  });
  const subtotal = computed(
    () => draft.value.items.reduce((sum, item) => sum + item.lineTotal, 0)
  );
  const taxTotal = computed(
    () => draft.value.items.reduce((sum, item) => sum + item.lineTotal * (item.taxRate / 100), 0)
  );
  const taxAmount = taxTotal;
  const total = computed(() => subtotal.value);
  const totalCost = computed(
    () => draft.value.items.reduce((sum, item) => sum + item.unitCost * item.quantity, 0)
  );
  const itemCount = computed(
    () => draft.value.items.reduce((sum, item) => sum + item.quantity, 0)
  );
  const isEmpty = computed(() => draft.value.items.length === 0);
  const createSale = async () => {
    if (isEmpty.value) {
      throw new Error("Cannot create sale with no items");
    }
    const saleData = {
      supplierId: draft.value.supplierId,
      notes: draft.value.notes,
      items: draft.value.items.map((item) => ({
        productId: item.productId,
        variantId: item.variantId,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
        unitCost: item.unitCost,
        taxRate: item.taxRate
      }))
    };
    const sale = await $fetch("/api/sales", {
      method: "POST",
      body: saleData
    });
    return sale;
  };
  const removeItemByProduct = (productId, variantId) => {
    const index = draft.value.items.findIndex(
      (i) => i.productId === productId && (i.variantId || null) === variantId
    );
    if (index >= 0) {
      draft.value.items.splice(index, 1);
    }
  };
  const updateQuantity = (productId, variantId, quantity) => {
    const index = draft.value.items.findIndex(
      (i) => i.productId === productId && (i.variantId || null) === variantId
    );
    if (index >= 0) {
      if (quantity <= 0) {
        draft.value.items.splice(index, 1);
      } else {
        const item = draft.value.items[index];
        if (item) {
          item.quantity = quantity;
          item.lineTotal = quantity * item.unitPrice;
        }
      }
    }
  };
  const updateItemPrice = (productId, variantId, newPrice) => {
    const index = draft.value.items.findIndex(
      (i) => i.productId === productId && (i.variantId || null) === variantId
    );
    if (index >= 0) {
      const item = draft.value.items[index];
      if (item && newPrice > 0) {
        item.unitPrice = newPrice;
        item.lineTotal = item.quantity * newPrice;
      }
    }
  };
  const updateItemPriceById = (itemId, newPrice) => {
    const index = draft.value.items.findIndex((i) => i.id === itemId);
    if (index >= 0) {
      const item = draft.value.items[index];
      if (item && newPrice > 0) {
        item.unitPrice = newPrice;
        item.lineTotal = item.quantity * newPrice;
      }
    }
  };
  return {
    draft: readonly(draft),
    isLoaded,
    // Direct computed refs for template binding
    items,
    selectedSupplierId,
    notes,
    // Item operations
    addItem,
    updateItemQuantity,
    updateQuantity,
    updateItemPrice,
    updateItemPriceById,
    removeItem,
    removeItemByProduct,
    // Supplier operations
    setSupplier,
    clearSupplier,
    setNotes,
    clearDraft,
    createSale,
    // Computed totals
    subtotal,
    taxAmount,
    taxTotal,
    total,
    totalCost,
    itemCount,
    isEmpty
  };
}

export { useSaleDraft as u };
//# sourceMappingURL=useSaleDraft-Bwe3ag15.mjs.map
