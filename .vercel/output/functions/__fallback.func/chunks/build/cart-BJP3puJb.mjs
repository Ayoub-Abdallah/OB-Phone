import { defineStore } from 'pinia';

const useCartStore = defineStore("cart", {
  state: () => ({
    items: [],
    loaded: false
  }),
  getters: {
    count: (state) => state.items.reduce((sum, i) => sum + i.quantity, 0),
    total: (state) => Math.round(
      state.items.reduce((sum, i) => sum + i.price * i.quantity, 0) * 100
    ) / 100,
    isEmpty: (state) => state.items.length === 0
  },
  actions: {
    load() {
      if (this.loaded || true) return;
    },
    persist() {
      return;
    },
    add(item, quantity = 1) {
      this.load();
      const existing = this.items.find(
        (i) => i.productId === item.productId && i.variantId === item.variantId
      );
      if (existing) {
        existing.quantity = Math.min(
          existing.quantity + quantity,
          existing.maxQuantity || 99,
          99
        );
      } else {
        this.items.push({
          ...item,
          quantity: Math.min(quantity, item.maxQuantity || 99, 99)
        });
      }
      this.persist();
    },
    setQuantity(productId, variantId, quantity) {
      const item = this.items.find(
        (i) => i.productId === productId && i.variantId === variantId
      );
      if (!item) return;
      if (quantity <= 0) {
        this.remove(productId, variantId);
        return;
      }
      item.quantity = Math.min(quantity, item.maxQuantity || 99, 99);
      this.persist();
    },
    remove(productId, variantId) {
      this.items = this.items.filter(
        (i) => !(i.productId === productId && i.variantId === variantId)
      );
      this.persist();
    },
    clear() {
      this.items = [];
      this.persist();
    }
  }
});

export { useCartStore as u };
//# sourceMappingURL=cart-BJP3puJb.mjs.map
