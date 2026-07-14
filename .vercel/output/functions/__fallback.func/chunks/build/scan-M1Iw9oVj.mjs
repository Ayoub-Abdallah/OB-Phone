import { a as useI18n, e as useFetch, _ as __nuxt_component_0$1 } from './server.mjs';
import { _ as __nuxt_component_2 } from './Button-BMJ6Fmrr.mjs';
import { _ as __nuxt_component_2$1 } from './Modal-BZU919_X.mjs';
import { defineComponent, ref, withAsyncContext, computed, watch, mergeProps, unref, withCtx, createVNode, createTextVNode, toDisplayString, createBlock, createCommentVNode, openBlock, Fragment, renderList, withDirectives, isRef, vModelSelect, vModelText, reactive, toRefs, nextTick, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderClass, ssrRenderComponent, ssrRenderAttr, ssrRenderList, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual } from 'vue/server-renderer';
import { u as useToast } from './useToast-isk-SqHT.mjs';
import { u as useSaleDraft } from './useSaleDraft-Bwe3ag15.mjs';
import '../nitro/nitro.mjs';
import 'aws4fetch';
import 'drizzle-orm';
import '@adonisjs/hash';
import '@adonisjs/hash/drivers/scrypt';
import 'node:crypto';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'vue-router';
import 'drizzle-orm/d1';
import 'drizzle-orm/sqlite-proxy';
import 'drizzle-orm/sqlite-core';
import '@iconify/utils';
import 'consola';
import 'pinia';
import '@vue/shared';
import 'perfect-debounce';
import '@iconify/vue';
import '@iconify/utils/lib/css/icon';
import '../routes/renderer.mjs';
import 'vue-bundle-renderer/runtime';
import 'unhead/server';
import 'devalue';
import 'unhead/plugins';
import 'unhead/utils';

function useScanner(options = {}) {
  const state = reactive({
    isSupported: false,
    isScanning: false,
    hasPermission: null,
    error: null
  });
  const videoRef = ref(null);
  const canvasRef = ref(null);
  let stream = null;
  const checkSupport = () => {
    state.isSupported = false;
    return false;
  };
  const initDetector = async () => {
    if (!checkSupport()) {
      state.error = "BarcodeDetector API not supported";
      return false;
    }
  };
  const start = async (video, canvas) => {
    videoRef.value = video;
    if (canvas) canvasRef.value = canvas;
    if (!await initDetector()) {
      return false;
    }
    try {
      stream = await (void 0).mediaDevices.getUserMedia({
        video: {
          facingMode: "environment",
          width: { ideal: 1280 },
          height: { ideal: 720 }
        }
      });
      state.hasPermission = true;
      video.srcObject = stream;
      await video.play();
      state.isScanning = true;
      scanFrame();
      return true;
    } catch (e) {
      state.hasPermission = false;
      state.error = e.name === "NotAllowedError" ? "Camera permission denied" : "Failed to access camera";
      return false;
    }
  };
  const scanFrame = async () => {
    if (!state.isScanning || !videoRef.value || true) return;
  };
  const stop = () => {
    state.isScanning = false;
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      stream = null;
    }
    if (videoRef.value) {
      videoRef.value.srcObject = null;
    }
  };
  const hidBuffer = ref("");
  const hidTimeout = ref(null);
  const handleHidInput = (event) => {
    if (hidTimeout.value) {
      clearTimeout(hidTimeout.value);
    }
    if (event.key === "Enter") {
      if (hidBuffer.value.length >= 6 && /^\d+$/.test(hidBuffer.value)) {
        if (options.onCode) {
          options.onCode(hidBuffer.value);
        }
        event.preventDefault();
      }
      hidBuffer.value = "";
      return;
    }
    if (/^\d$/.test(event.key)) {
      hidBuffer.value += event.key;
    }
    hidTimeout.value = setTimeout(() => {
      hidBuffer.value = "";
    }, 100);
  };
  return {
    ...toRefs(state),
    start,
    stop,
    handleHidInput,
    checkSupport
  };
}
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "scan",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const { t, locale } = useI18n();
    const toast = useToast();
    const addToast = (options) => {
      toast.add({
        title: options.title,
        description: options.message,
        type: options.type
      });
    };
    const scanner = useScanner({
      onCode: handleBarcodeScan
    });
    const saleDraft = useSaleDraft();
    const searchQuery = ref("");
    const searchInputRef = ref(null);
    const isSearching = ref(false);
    const searchResults = ref([]);
    const selectedProduct = ref(null);
    const selectedVariant = ref(null);
    const quantity = ref(1);
    const selectedResultIndex = ref(-1);
    const showCameraScanner = ref(false);
    const showCheckoutModal = ref(false);
    const isConfirming = ref(false);
    const clientName = ref("");
    const clientInfo = ref("");
    const confirmedSale = ref(null);
    const showReceiptModal = ref(false);
    const paymentType = ref("immediate");
    const customerSearchQuery = ref("");
    const selectedCustomerId = ref(null);
    const isCustomerDropdownOpen = ref(false);
    const paidAmount = ref(0);
    const paymentMethod = ref("cash");
    const dueDate = ref("");
    const showNewCustomerForm = ref(false);
    const newCustomerName = ref("");
    const newCustomerPhone = ref("");
    const editableFinalAmount = ref(0);
    const isEditingFinalAmount = ref(false);
    const { data: customersData, refresh: refreshCustomers } = ([__temp, __restore] = withAsyncContext(() => useFetch("/api/customers", "$vn0GxMCrPJ")), __temp = await __temp, __restore(), __temp);
    const customers = computed(() => customersData.value || []);
    const filteredCustomers = computed(() => {
      if (!customerSearchQuery.value.trim()) {
        return customers.value || [];
      }
      const query = customerSearchQuery.value.toLowerCase();
      return (customers.value || []).filter(
        (c) => c.name.toLowerCase().includes(query) || c.phone && c.phone.includes(query) || c.email && c.email.toLowerCase().includes(query)
      );
    });
    const selectedCustomer = computed(
      () => customers.value.find((c) => c.id === selectedCustomerId.value)
    );
    const finalAmount = computed(() => {
      if (paymentType.value === "credit" && isEditingFinalAmount.value) {
        return editableFinalAmount.value;
      }
      return saleDraft.total.value;
    });
    const outstandingBalance = computed(() => {
      if (paymentType.value === "immediate") return 0;
      return Math.max(0, finalAmount.value - paidAmount.value);
    });
    const canConfirmSale = computed(() => {
      if (paymentType.value === "credit" && !selectedCustomerId.value) {
        return false;
      }
      return !saleDraft.isEmpty.value;
    });
    const paymentMethods = [
      { value: "cash", label: "Cash" },
      { value: "card", label: "Card" },
      { value: "bank_transfer", label: "Bank Transfer" },
      { value: "mobile", label: "Mobile Payment" },
      { value: "check", label: "Check" }
    ];
    const selectCustomer = (customer) => {
      selectedCustomerId.value = customer.id;
      customerSearchQuery.value = customer.name;
      isCustomerDropdownOpen.value = false;
    };
    const clearCustomerSelection = () => {
      selectedCustomerId.value = null;
      customerSearchQuery.value = "";
    };
    const setPaymentType = (type) => {
      paymentType.value = type;
      if (type === "immediate") {
        paidAmount.value = saleDraft.total.value;
        isEditingFinalAmount.value = false;
      } else {
        paidAmount.value = 0;
        editableFinalAmount.value = saleDraft.total.value;
      }
    };
    const enableFinalAmountEdit = () => {
      editableFinalAmount.value = saleDraft.total.value;
      isEditingFinalAmount.value = true;
    };
    const createQuickCustomer = async () => {
      if (!newCustomerName.value.trim()) {
        addToast({ title: t("sales.enter_customer_name"), type: "warning" });
        return;
      }
      try {
        const response = await $fetch("/api/customers", {
          method: "POST",
          body: {
            name: newCustomerName.value,
            phone: newCustomerPhone.value || null
          }
        });
        await refreshCustomers();
        selectedCustomerId.value = response.id;
        customerSearchQuery.value = newCustomerName.value;
        showNewCustomerForm.value = false;
        newCustomerName.value = "";
        newCustomerPhone.value = "";
        addToast({ title: t("customers.customer_created"), type: "success" });
      } catch (error) {
        console.error("Failed to create customer:", error);
        addToast({ title: t("customers.customer_create_error"), type: "error" });
      }
    };
    const showVariantModal = ref(false);
    const pendingProduct = ref(null);
    const operationMode = ref("sale");
    let searchTimeout = null;
    const performSearch = async (query) => {
      if (!query || query.length < 2) {
        searchResults.value = [];
        return;
      }
      isSearching.value = true;
      try {
        const results = await $fetch("/api/products/search", {
          query: { q: query, limit: 10 }
        });
        searchResults.value = results;
      } catch (error) {
        console.error("Search failed:", error);
        searchResults.value = [];
      } finally {
        isSearching.value = false;
      }
    };
    const debouncedSearch = (query) => {
      if (searchTimeout) clearTimeout(searchTimeout);
      searchTimeout = setTimeout(() => performSearch(query), 100);
    };
    watch(searchQuery, (value) => {
      selectedResultIndex.value = -1;
      debouncedSearch(value);
    });
    async function handleBarcodeScan(code) {
      searchQuery.value = code;
      try {
        const results = await $fetch("/api/products/search", {
          query: { barcode: code }
        });
        if (Array.isArray(results) && results.length > 0) {
          const product = results[0];
          if (operationMode.value === "sale") {
            quickAddToCart(product, product.matchedVariant);
          } else {
            selectProduct(product, product.matchedVariant);
          }
        } else {
          addToast({
            title: t("stock.no_results"),
            message: `${t("products.barcode")}: ${code}`,
            type: "warning"
          });
        }
      } catch (error) {
        console.error("Barcode search failed:", error);
      }
      searchQuery.value = "";
      focusSearchInput();
    }
    function quickAddToCart(product, variant) {
      const price = variant?.price ?? product.sellingPrice ?? 0;
      const cost = variant?.costPrice ?? product.costPrice ?? 0;
      saleDraft.addItem({
        productId: product.id,
        variantId: variant?.id,
        productName: product.name,
        variantName: variant?.name,
        sku: variant?.sku ?? product.sku,
        quantity: 1,
        unitPrice: price,
        unitCost: cost,
        taxRate: 0
        // No automatic tax - tax can be added manually if needed
      });
      addToast({
        title: t("stock.added_to_cart"),
        message: product.name + (variant ? ` - ${variant.name}` : ""),
        type: "success"
      });
    }
    function selectProduct(product, variant) {
      selectedProduct.value = product;
      selectedVariant.value = variant || null;
      quantity.value = 1;
      searchResults.value = [];
      searchQuery.value = "";
    }
    function selectVariantForSale(variant) {
      if (pendingProduct.value) {
        quickAddToCart(pendingProduct.value, variant);
        showVariantModal.value = false;
        pendingProduct.value = null;
      }
    }
    function closeVariantModal() {
      showVariantModal.value = false;
      pendingProduct.value = null;
    }
    function clearSelection() {
      selectedProduct.value = null;
      selectedVariant.value = null;
      quantity.value = 1;
      focusSearchInput();
    }
    function focusSearchInput() {
      nextTick(() => {
        searchInputRef.value?.focus();
      });
    }
    async function handleStockIn() {
      if (!selectedProduct.value || quantity.value <= 0) return;
      try {
        await $fetch("/api/movements", {
          method: "POST",
          body: {
            productId: selectedProduct.value.id,
            variantId: selectedVariant.value?.id,
            type: "in",
            quantity: quantity.value,
            reason: t("stock.stock_in")
          }
        });
        addToast({
          title: t("stock.operation_success"),
          message: `+${quantity.value} ${selectedProduct.value.name}`,
          type: "success"
        });
        clearSelection();
      } catch (error) {
        addToast({
          title: t("stock.operation_failed"),
          message: error.message || t("errors.server_error"),
          type: "error"
        });
      }
    }
    async function handleStockOut() {
      if (!selectedProduct.value || quantity.value <= 0) return;
      const currentStock = selectedVariant.value?.stockQuantity ?? selectedProduct.value.stockQuantity ?? 0;
      if (quantity.value > currentStock) {
        addToast({
          title: t("errors.insufficient_stock"),
          message: `${t("products.stock")}: ${currentStock}`,
          type: "error"
        });
        return;
      }
      try {
        await $fetch("/api/movements", {
          method: "POST",
          body: {
            productId: selectedProduct.value.id,
            variantId: selectedVariant.value?.id,
            type: "out",
            quantity: quantity.value,
            reason: t("stock.stock_out")
          }
        });
        addToast({
          title: t("stock.operation_success"),
          message: `-${quantity.value} ${selectedProduct.value.name}`,
          type: "success"
        });
        clearSelection();
      } catch (error) {
        addToast({
          title: t("stock.operation_failed"),
          message: error.message || t("errors.server_error"),
          type: "error"
        });
      }
    }
    function openCheckout() {
      if (saleDraft.isEmpty.value) return;
      paymentType.value = "immediate";
      paidAmount.value = saleDraft.total.value;
      editableFinalAmount.value = saleDraft.total.value;
      isEditingFinalAmount.value = false;
      selectedCustomerId.value = null;
      customerSearchQuery.value = "";
      showNewCustomerForm.value = false;
      showCheckoutModal.value = true;
    }
    async function confirmSale() {
      if (saleDraft.isEmpty.value) return;
      if (paymentType.value === "credit" && !selectedCustomerId.value) {
        addToast({ title: t("sales.credit_requires_customer"), type: "error" });
        return;
      }
      isConfirming.value = true;
      try {
        const actualPaidAmount = paymentType.value === "immediate" ? saleDraft.total.value : paidAmount.value;
        const actualFinalAmount = paymentType.value === "credit" && isEditingFinalAmount.value ? editableFinalAmount.value : saleDraft.total.value;
        const sale = await saleDraft.createSale();
        const confirmed = await $fetch(`/api/sales/${sale.id}/confirm`, {
          method: "POST",
          body: {
            clientName: clientName.value || selectedCustomer.value?.name || void 0,
            clientInfo: clientInfo.value || void 0,
            customerId: selectedCustomerId.value || void 0,
            paidAmount: actualPaidAmount,
            finalAmount: actualFinalAmount,
            paymentMethod: paymentMethod.value,
            paymentType: paymentType.value,
            dueDate: dueDate.value || void 0
          }
        });
        confirmedSale.value = confirmed;
        saleDraft.clearDraft();
        showCheckoutModal.value = false;
        showReceiptModal.value = true;
        clientName.value = "";
        clientInfo.value = "";
        selectedCustomerId.value = null;
        customerSearchQuery.value = "";
        paidAmount.value = 0;
        dueDate.value = "";
        addToast({
          title: paymentType.value === "immediate" ? t("sales.sale_confirmed_paid") : t("sales.sale_confirmed_credit"),
          message: t("sales.sale_success"),
          type: "success"
        });
      } catch (error) {
        console.error("Sale confirmation error:", error);
        if (error.data?.items) {
          addToast({
            title: t("errors.insufficient_stock"),
            message: error.data.items.map(
              (i) => `${i.productName}: ${i.available}/${i.requested}`
            ).join(", "),
            type: "error"
          });
        } else {
          addToast({
            title: t("errors.server_error"),
            message: error.data?.message || error.message || t("sales.sale_failed"),
            type: "error"
          });
        }
      } finally {
        isConfirming.value = false;
      }
    }
    function closeReceipt() {
      showReceiptModal.value = false;
      confirmedSale.value = null;
      focusSearchInput();
    }
    function printReceipt() {
      (void 0).print();
    }
    const formatCurrency = (value) => {
      {
        return new Intl.NumberFormat(locale.value === "ar" ? "ar-DZ" : "fr-DZ", {
          style: "decimal",
          minimumFractionDigits: 2,
          maximumFractionDigits: 2
        }).format(value) + " DA";
      }
    };
    const formatDate = (date) => {
      return new Intl.DateTimeFormat(locale.value === "ar" ? "ar-DZ" : "fr-FR", {
        day: "numeric",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      }).format(new Date(date));
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = __nuxt_component_0$1;
      const _component_UiButton = __nuxt_component_2;
      const _component_UiModal = __nuxt_component_2$1;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "h-[calc(100vh-7rem)] flex flex-col" }, _attrs))}><div class="flex items-center justify-between mb-4"><div><h1 class="text-2xl font-bold text-gray-900">${ssrInterpolate(unref(t)("stock.scan_and_sell"))}</h1><p class="mt-1 text-sm text-gray-500">${ssrInterpolate(unref(t)("stock.scan_sell_description"))}</p></div><div class="flex items-center gap-3"><div class="flex items-center gap-1 bg-gray-100 rounded-lg p-1"><button class="${ssrRenderClass([unref(operationMode) === "sale" ? "bg-white text-primary-700 shadow-sm" : "text-gray-600 hover:text-gray-900", "px-4 py-2 text-sm font-medium rounded-md transition-all"])}">`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:shopping-cart",
        class: "h-4 w-4 ltr:mr-2 rtl:ml-2 inline"
      }, null, _parent));
      _push(` ${ssrInterpolate(unref(t)("stock.mode_sale"))}</button><button class="${ssrRenderClass([unref(operationMode) === "stock_in" ? "bg-white text-green-700 shadow-sm" : "text-gray-600 hover:text-gray-900", "px-4 py-2 text-sm font-medium rounded-md transition-all"])}">`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:plus-circle",
        class: "h-4 w-4 ltr:mr-2 rtl:ml-2 inline"
      }, null, _parent));
      _push(` ${ssrInterpolate(unref(t)("stock.stock_in"))}</button><button class="${ssrRenderClass([unref(operationMode) === "stock_out" ? "bg-white text-red-700 shadow-sm" : "text-gray-600 hover:text-gray-900", "px-4 py-2 text-sm font-medium rounded-md transition-all"])}">`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:minus-circle",
        class: "h-4 w-4 ltr:mr-2 rtl:ml-2 inline"
      }, null, _parent));
      _push(` ${ssrInterpolate(unref(t)("stock.stock_out"))}</button></div>`);
      if (unref(scanner).isSupported) {
        _push(ssrRenderComponent(_component_UiButton, {
          variant: "outline",
          size: "sm",
          onClick: ($event) => showCameraScanner.value = !unref(showCameraScanner)
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_component_Icon, {
                name: "lucide:camera",
                class: "h-4 w-4 ltr:mr-2 rtl:ml-2"
              }, null, _parent2, _scopeId));
              _push2(` ${ssrInterpolate(unref(showCameraScanner) ? unref(t)("app.close") : unref(t)("stock.camera"))}`);
            } else {
              return [
                createVNode(_component_Icon, {
                  name: "lucide:camera",
                  class: "h-4 w-4 ltr:mr-2 rtl:ml-2"
                }),
                createTextVNode(" " + toDisplayString(unref(showCameraScanner) ? unref(t)("app.close") : unref(t)("stock.camera")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div><div class="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-4 min-h-0"><div class="lg:col-span-2 flex flex-col min-h-0"><div class="relative mb-4"><div class="absolute inset-y-0 ltr:left-0 rtl:right-0 ltr:pl-4 rtl:pr-4 flex items-center pointer-events-none">`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:search",
        class: "h-5 w-5 text-gray-400"
      }, null, _parent));
      _push(`</div><input${ssrRenderAttr("value", unref(searchQuery))} type="text"${ssrRenderAttr("placeholder", unref(t)("stock.search_placeholder"))} class="block w-full ltr:pl-11 rtl:pr-11 ltr:pr-4 rtl:pl-4 py-4 text-lg border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all">`);
      if (unref(isSearching)) {
        _push(`<div class="absolute inset-y-0 ltr:right-0 rtl:left-0 ltr:pr-4 rtl:pl-4 flex items-center">`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:loader-2",
          class: "h-5 w-5 text-gray-400 animate-spin"
        }, null, _parent));
        _push(`</div>`);
      } else {
        _push(`<div class="absolute inset-y-0 ltr:right-0 rtl:left-0 ltr:pr-4 rtl:pl-4 flex items-center text-gray-400 text-sm"><kbd class="px-2 py-1 bg-gray-100 rounded text-xs font-mono">/</kbd></div>`);
      }
      _push(`</div>`);
      if (unref(searchResults).length > 0) {
        _push(`<div class="bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden mb-4"><!--[-->`);
        ssrRenderList(unref(searchResults), (product, index) => {
          _push(`<div class="${ssrRenderClass([[
            index === unref(selectedResultIndex) ? "bg-primary-50" : "hover:bg-gray-50",
            index !== 0 ? "border-t border-gray-100" : ""
          ], "flex items-center gap-4 p-4 cursor-pointer transition-colors"])}"><div class="flex-1 min-w-0"><p class="font-medium text-gray-900 truncate">${ssrInterpolate(product.name)}</p><div class="flex items-center gap-2 text-sm text-gray-500">`);
          if (product.sku) {
            _push(`<span>${ssrInterpolate(product.sku)}</span>`);
          } else {
            _push(`<!---->`);
          }
          if (product.barcode) {
            _push(`<span class="text-xs bg-gray-100 px-2 py-0.5 rounded">${ssrInterpolate(product.barcode)}</span>`);
          } else {
            _push(`<!---->`);
          }
          if (product.matchedVariant) {
            _push(`<span class="text-primary-600"> • ${ssrInterpolate(product.matchedVariant.name)}</span>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div></div><div class="text-right"><p class="font-medium text-gray-900">${ssrInterpolate(formatCurrency(product.matchedVariant?.price || product.sellingPrice || 0))}</p><p class="${ssrRenderClass([[
            (product.stockQuantity || 0) <= (product.stockMin || 0) ? "text-red-600" : "text-gray-500"
          ], "text-sm"])}">${ssrInterpolate(unref(t)("products.stock"))}: ${ssrInterpolate(product.matchedVariant?.stockQuantity ?? product.stockQuantity ?? 0)}</p></div></div>`);
        });
        _push(`<!--]--></div>`);
      } else {
        _push(`<!---->`);
      }
      if (unref(selectedProduct) && unref(operationMode) !== "sale") {
        _push(`<div class="bg-white border border-gray-200 rounded-xl p-6 space-y-4 mb-4"><div class="flex items-start justify-between"><div><h3 class="font-semibold text-gray-900 text-lg">${ssrInterpolate(unref(selectedProduct).name)}</h3>`);
        if (unref(selectedVariant)) {
          _push(`<p class="text-primary-600">${ssrInterpolate(unref(selectedVariant).name)}</p>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<p class="text-sm text-gray-500 mt-1">${ssrInterpolate(unref(selectedVariant)?.sku || unref(selectedProduct).sku || "-")}</p></div><button class="text-gray-400 hover:text-gray-600">`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:x",
          class: "h-5 w-5"
        }, null, _parent));
        _push(`</button></div><div class="grid grid-cols-2 gap-4"><div><p class="text-xs text-gray-500 uppercase">${ssrInterpolate(unref(t)("products.selling_price"))}</p><p class="text-lg font-semibold text-gray-900">${ssrInterpolate(formatCurrency(unref(selectedVariant)?.price || unref(selectedProduct).sellingPrice || 0))}</p></div><div><p class="text-xs text-gray-500 uppercase">${ssrInterpolate(unref(t)("products.stock"))}</p><p class="${ssrRenderClass([[
          (unref(selectedVariant)?.stockQuantity ?? unref(selectedProduct).stockQuantity ?? 0) <= (unref(selectedProduct).stockMin || 0) ? "text-red-600" : "text-gray-900"
        ], "text-lg font-semibold"])}">${ssrInterpolate(unref(selectedVariant)?.stockQuantity ?? unref(selectedProduct).stockQuantity ?? 0)}</p></div></div>`);
        if (unref(selectedProduct).variants?.length > 0 && !unref(selectedVariant)) {
          _push(`<div><p class="text-xs text-gray-500 uppercase mb-2">${ssrInterpolate(unref(t)("products.variants"))}</p><div class="flex flex-wrap gap-2"><!--[-->`);
          ssrRenderList(unref(selectedProduct).variants, (variant) => {
            _push(`<button class="px-3 py-1.5 text-sm border border-gray-200 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-colors">${ssrInterpolate(variant.name)}</button>`);
          });
          _push(`<!--]--></div></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<div><label class="text-xs text-gray-500 uppercase">${ssrInterpolate(unref(t)("stock.quantity"))}</label><div class="flex items-center gap-2 mt-1"><button class="w-10 h-10 flex items-center justify-center border border-gray-200 rounded-lg hover:bg-gray-50">`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:minus",
          class: "h-4 w-4"
        }, null, _parent));
        _push(`</button><input${ssrRenderAttr("value", unref(quantity))} type="number" min="1" class="flex-1 text-center text-lg font-medium border border-gray-200 rounded-lg py-2"><button class="w-10 h-10 flex items-center justify-center border border-gray-200 rounded-lg hover:bg-gray-50">`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:plus",
          class: "h-4 w-4"
        }, null, _parent));
        _push(`</button></div></div><div class="grid grid-cols-2 gap-3 pt-2">`);
        if (unref(operationMode) === "stock_in") {
          _push(ssrRenderComponent(_component_UiButton, {
            variant: "primary",
            class: "!bg-green-600 hover:!bg-green-700 col-span-2",
            onClick: handleStockIn
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(ssrRenderComponent(_component_Icon, {
                  name: "lucide:plus-circle",
                  class: "h-4 w-4 ltr:mr-2 rtl:ml-2"
                }, null, _parent2, _scopeId));
                _push2(` ${ssrInterpolate(unref(t)("stock.stock_in"))} (+${ssrInterpolate(unref(quantity))}) `);
              } else {
                return [
                  createVNode(_component_Icon, {
                    name: "lucide:plus-circle",
                    class: "h-4 w-4 ltr:mr-2 rtl:ml-2"
                  }),
                  createTextVNode(" " + toDisplayString(unref(t)("stock.stock_in")) + " (+" + toDisplayString(unref(quantity)) + ") ", 1)
                ];
              }
            }),
            _: 1
          }, _parent));
        } else {
          _push(`<!---->`);
        }
        if (unref(operationMode) === "stock_out") {
          _push(ssrRenderComponent(_component_UiButton, {
            variant: "primary",
            class: "!bg-red-600 hover:!bg-red-700 col-span-2",
            onClick: handleStockOut
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(ssrRenderComponent(_component_Icon, {
                  name: "lucide:minus-circle",
                  class: "h-4 w-4 ltr:mr-2 rtl:ml-2"
                }, null, _parent2, _scopeId));
                _push2(` ${ssrInterpolate(unref(t)("stock.stock_out"))} (-${ssrInterpolate(unref(quantity))}) `);
              } else {
                return [
                  createVNode(_component_Icon, {
                    name: "lucide:minus-circle",
                    class: "h-4 w-4 ltr:mr-2 rtl:ml-2"
                  }),
                  createTextVNode(" " + toDisplayString(unref(t)("stock.stock_out")) + " (-" + toDisplayString(unref(quantity)) + ") ", 1)
                ];
              }
            }),
            _: 1
          }, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(`</div></div>`);
      } else {
        _push(`<!---->`);
      }
      if (unref(showCameraScanner)) {
        _push(`<div class="bg-gray-900 rounded-xl overflow-hidden aspect-video relative flex-shrink-0"><video class="w-full h-full object-cover" autoplay playsinline></video><div class="absolute inset-0 flex items-center justify-center"><div class="w-64 h-32 border-2 border-white/50 rounded-lg"></div></div><p class="absolute bottom-4 left-0 right-0 text-center text-white text-sm">${ssrInterpolate(unref(t)("stock.scanning"))}</p></div>`);
      } else {
        _push(`<!---->`);
      }
      if (unref(searchResults).length === 0 && !unref(selectedProduct) && !unref(showCameraScanner) && unref(operationMode) === "sale") {
        _push(`<div class="flex-1 flex items-center justify-center bg-white border border-gray-200 rounded-xl"><div class="text-center p-8">`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:scan-barcode",
          class: "h-16 w-16 text-gray-300 mx-auto mb-4"
        }, null, _parent));
        _push(`<p class="text-gray-500 text-lg">${ssrInterpolate(unref(t)("stock.scan_or_search"))}</p><p class="text-sm text-gray-400 mt-2">${ssrInterpolate(unref(t)("stock.auto_add_hint"))}</p></div></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><div class="flex flex-col min-h-0 bg-white border border-gray-200 rounded-xl overflow-hidden"><div class="flex items-center justify-between p-4 border-b border-gray-100 bg-gray-50"><div class="flex items-center gap-2">`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:shopping-cart",
        class: "h-5 w-5 text-primary-600"
      }, null, _parent));
      _push(`<h3 class="font-semibold text-gray-900">${ssrInterpolate(unref(t)("sales.cart"))}</h3>`);
      if (unref(saleDraft).itemCount.value > 0) {
        _push(`<span class="px-2 py-0.5 text-xs font-medium bg-primary-100 text-primary-700 rounded-full">${ssrInterpolate(unref(saleDraft).itemCount.value)}</span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
      if (!unref(saleDraft).isEmpty.value) {
        _push(`<button class="text-gray-400 hover:text-red-600 transition-colors"${ssrRenderAttr("title", unref(t)("sales.clear_cart"))}>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:trash-2",
          class: "h-4 w-4"
        }, null, _parent));
        _push(`</button>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><div class="flex-1 overflow-y-auto p-4 space-y-3">`);
      if (unref(saleDraft).isEmpty.value) {
        _push(`<div class="flex flex-col items-center justify-center h-full text-center py-8">`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:shopping-bag",
          class: "h-12 w-12 text-gray-200 mb-3"
        }, null, _parent));
        _push(`<p class="text-gray-400">${ssrInterpolate(unref(t)("sales.cart_empty"))}</p><p class="text-xs text-gray-300 mt-1">${ssrInterpolate(unref(t)("sales.scan_to_add"))}</p></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<!--[-->`);
      ssrRenderList(unref(saleDraft).items.value, (item) => {
        _push(`<div class="flex items-start gap-3 p-3 bg-gray-50 rounded-lg"><div class="flex-1 min-w-0"><p class="font-medium text-gray-900 text-sm truncate">${ssrInterpolate(item.productName)}</p>`);
        if (item.variantName) {
          _push(`<p class="text-xs text-gray-500">${ssrInterpolate(item.variantName)}</p>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<p class="text-sm text-primary-600 font-medium mt-1">${ssrInterpolate(formatCurrency(item.unitPrice))}</p></div><div class="flex items-center gap-1"><button class="w-7 h-7 flex items-center justify-center border border-gray-200 rounded bg-white hover:bg-gray-50 text-gray-600">`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:minus",
          class: "h-3 w-3"
        }, null, _parent));
        _push(`</button><span class="w-8 text-center text-sm font-medium">${ssrInterpolate(item.quantity)}</span><button class="w-7 h-7 flex items-center justify-center border border-gray-200 rounded bg-white hover:bg-gray-50 text-gray-600">`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:plus",
          class: "h-3 w-3"
        }, null, _parent));
        _push(`</button></div><div class="text-right"><p class="font-semibold text-gray-900 text-sm">${ssrInterpolate(formatCurrency(item.lineTotal))}</p><button class="text-xs text-red-500 hover:text-red-700 mt-1">${ssrInterpolate(unref(t)("app.delete"))}</button></div></div>`);
      });
      _push(`<!--]--></div><div class="border-t border-gray-100 p-4 space-y-3 bg-gray-50"><div class="space-y-2 text-sm"><div class="flex items-center justify-between text-gray-600"><span>${ssrInterpolate(unref(t)("sales.subtotal"))}</span><span>${ssrInterpolate(formatCurrency(unref(saleDraft).subtotal.value))}</span></div><div class="flex items-center justify-between text-gray-600"><span>${ssrInterpolate(unref(t)("sales.tax"))}</span><span>${ssrInterpolate(formatCurrency(unref(saleDraft).taxTotal.value))}</span></div><div class="flex items-center justify-between font-bold text-lg text-gray-900 pt-2 border-t border-gray-200"><span>${ssrInterpolate(unref(t)("sales.total"))}</span><span class="text-primary-600">${ssrInterpolate(formatCurrency(unref(saleDraft).total.value))}</span></div></div>`);
      _push(ssrRenderComponent(_component_UiButton, {
        variant: "primary",
        block: "",
        size: "lg",
        disabled: unref(saleDraft).isEmpty.value,
        onClick: openCheckout
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_Icon, {
              name: "lucide:check-circle",
              class: "h-5 w-5 ltr:mr-2 rtl:ml-2"
            }, null, _parent2, _scopeId));
            _push2(` ${ssrInterpolate(unref(t)("sales.confirm_sale"))} <span class="text-xs opacity-75 ltr:ml-2 rtl:mr-2"${_scopeId}>(F2)</span>`);
          } else {
            return [
              createVNode(_component_Icon, {
                name: "lucide:check-circle",
                class: "h-5 w-5 ltr:mr-2 rtl:ml-2"
              }),
              createTextVNode(" " + toDisplayString(unref(t)("sales.confirm_sale")) + " ", 1),
              createVNode("span", { class: "text-xs opacity-75 ltr:ml-2 rtl:mr-2" }, "(F2)")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div></div>`);
      _push(ssrRenderComponent(_component_UiModal, {
        show: unref(showCheckoutModal),
        title: unref(t)("sales.checkout"),
        size: "lg",
        onClose: ($event) => showCheckoutModal.value = false
      }, {
        footer: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="flex items-center justify-end gap-3"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UiButton, {
              variant: "outline",
              onClick: ($event) => showCheckoutModal.value = false
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(unref(t)("app.cancel"))}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(unref(t)("app.cancel")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_UiButton, {
              variant: unref(paymentType) === "immediate" ? "primary" : "warning",
              loading: unref(isConfirming),
              disabled: !unref(canConfirmSale),
              onClick: confirmSale
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_Icon, {
                    name: unref(paymentType) === "immediate" ? "lucide:check" : "lucide:clock",
                    class: "h-4 w-4 ltr:mr-2 rtl:ml-2"
                  }, null, _parent3, _scopeId2));
                  _push3(` ${ssrInterpolate(unref(paymentType) === "immediate" ? unref(t)("sales.confirm_paid") : unref(t)("sales.confirm_credit"))}`);
                } else {
                  return [
                    createVNode(_component_Icon, {
                      name: unref(paymentType) === "immediate" ? "lucide:check" : "lucide:clock",
                      class: "h-4 w-4 ltr:mr-2 rtl:ml-2"
                    }, null, 8, ["name"]),
                    createTextVNode(" " + toDisplayString(unref(paymentType) === "immediate" ? unref(t)("sales.confirm_paid") : unref(t)("sales.confirm_credit")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div>`);
          } else {
            return [
              createVNode("div", { class: "flex items-center justify-end gap-3" }, [
                createVNode(_component_UiButton, {
                  variant: "outline",
                  onClick: ($event) => showCheckoutModal.value = false
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(unref(t)("app.cancel")), 1)
                  ]),
                  _: 1
                }, 8, ["onClick"]),
                createVNode(_component_UiButton, {
                  variant: unref(paymentType) === "immediate" ? "primary" : "warning",
                  loading: unref(isConfirming),
                  disabled: !unref(canConfirmSale),
                  onClick: confirmSale
                }, {
                  default: withCtx(() => [
                    createVNode(_component_Icon, {
                      name: unref(paymentType) === "immediate" ? "lucide:check" : "lucide:clock",
                      class: "h-4 w-4 ltr:mr-2 rtl:ml-2"
                    }, null, 8, ["name"]),
                    createTextVNode(" " + toDisplayString(unref(paymentType) === "immediate" ? unref(t)("sales.confirm_paid") : unref(t)("sales.confirm_credit")), 1)
                  ]),
                  _: 1
                }, 8, ["variant", "loading", "disabled"])
              ])
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="space-y-5"${_scopeId}><div class="bg-gray-50 rounded-lg p-4"${_scopeId}><h4 class="font-medium text-gray-900 mb-3"${_scopeId}>${ssrInterpolate(unref(t)("sales.order_summary"))}</h4><div class="space-y-2 max-h-48 overflow-y-auto"${_scopeId}><!--[-->`);
            ssrRenderList(unref(saleDraft).items.value, (item) => {
              _push2(`<div class="flex items-center justify-between text-sm py-1"${_scopeId}><span class="text-gray-700 flex-1"${_scopeId}>${ssrInterpolate(item.quantity)}x ${ssrInterpolate(item.productName)} `);
              if (item.variantName) {
                _push2(`<span class="text-gray-500"${_scopeId}>(${ssrInterpolate(item.variantName)})</span>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</span><div class="flex items-center gap-2"${_scopeId}><input type="number"${ssrRenderAttr("value", item.unitPrice)} min="0" step="0.01" class="w-24 text-right text-sm border border-gray-200 rounded px-2 py-1"${_scopeId}><span class="font-medium w-28 text-right"${_scopeId}>${ssrInterpolate(formatCurrency(item.lineTotal))}</span></div></div>`);
            });
            _push2(`<!--]--></div><div class="border-t border-gray-200 mt-3 pt-3 flex items-center justify-between font-bold"${_scopeId}><span${_scopeId}>${ssrInterpolate(unref(t)("sales.total"))}</span><span class="text-lg text-primary-600"${_scopeId}>${ssrInterpolate(formatCurrency(unref(saleDraft).total.value))}</span></div></div><div class="border rounded-lg overflow-hidden"${_scopeId}><div class="grid grid-cols-2"${_scopeId}><button type="button" class="${ssrRenderClass([
              "py-4 px-4 text-center transition-colors font-medium",
              unref(paymentType) === "immediate" ? "bg-green-500 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            ])}"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_Icon, {
              name: "lucide:banknote",
              class: "h-5 w-5 mx-auto mb-1"
            }, null, _parent2, _scopeId));
            _push2(`<div class="text-sm"${_scopeId}>${ssrInterpolate(unref(t)("sales.immediate_payment"))}</div><div class="text-xs opacity-75"${_scopeId}>${ssrInterpolate(unref(t)("sales.immediate_payment_desc"))}</div></button><button type="button" class="${ssrRenderClass([
              "py-4 px-4 text-center transition-colors font-medium border-l",
              unref(paymentType) === "credit" ? "bg-orange-500 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            ])}"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_Icon, {
              name: "lucide:clock",
              class: "h-5 w-5 mx-auto mb-1"
            }, null, _parent2, _scopeId));
            _push2(`<div class="text-sm"${_scopeId}>${ssrInterpolate(unref(t)("sales.credit_sale"))}</div><div class="text-xs opacity-75"${_scopeId}>${ssrInterpolate(unref(t)("sales.credit_sale_desc"))}</div></button></div></div>`);
            if (unref(paymentType) === "immediate") {
              _push2(`<div class="bg-green-50 border border-green-200 rounded-lg p-4"${_scopeId}><div class="flex items-center gap-2 text-green-700 mb-2"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_Icon, {
                name: "lucide:check-circle",
                class: "h-5 w-5"
              }, null, _parent2, _scopeId));
              _push2(`<span class="font-medium"${_scopeId}>${ssrInterpolate(unref(t)("sales.full_payment_received"))}</span></div><p class="text-sm text-green-600"${_scopeId}>${ssrInterpolate(unref(t)("sales.amount"))}: <strong${_scopeId}>${ssrInterpolate(formatCurrency(unref(saleDraft).total.value))}</strong></p><div class="mt-3"${_scopeId}><label class="block text-sm text-green-700 mb-1"${_scopeId}>${ssrInterpolate(unref(t)("sales.payment_method"))}</label><select class="w-full border border-green-300 rounded-lg px-3 py-2 text-sm bg-white"${_scopeId}><!--[-->`);
              ssrRenderList(paymentMethods, (method) => {
                _push2(`<option${ssrRenderAttr("value", method.value)}${ssrIncludeBooleanAttr(Array.isArray(unref(paymentMethod)) ? ssrLooseContain(unref(paymentMethod), method.value) : ssrLooseEqual(unref(paymentMethod), method.value)) ? " selected" : ""}${_scopeId}>${ssrInterpolate(method.label)}</option>`);
              });
              _push2(`<!--]--></select></div></div>`);
            } else {
              _push2(`<!---->`);
            }
            if (unref(paymentType) === "credit") {
              _push2(`<div class="space-y-4"${_scopeId}><div class="bg-orange-50 border border-orange-200 rounded-lg p-4"${_scopeId}><div class="flex items-center gap-2 text-orange-700 mb-3"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_Icon, {
                name: "lucide:user",
                class: "h-5 w-5"
              }, null, _parent2, _scopeId));
              _push2(`<span class="font-medium"${_scopeId}>${ssrInterpolate(unref(t)("sales.select_customer_required"))}</span></div><div class="relative"${_scopeId}><div class="flex gap-2"${_scopeId}><div class="flex-1 relative"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_Icon, {
                name: "lucide:search",
                class: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400"
              }, null, _parent2, _scopeId));
              _push2(`<input${ssrRenderAttr("value", unref(customerSearchQuery))} type="text"${ssrRenderAttr("placeholder", unref(t)("sales.search_customer_name_phone"))} class="w-full border border-orange-300 rounded-lg pl-9 pr-3 py-2 text-sm bg-white"${_scopeId}></div><button type="button" class="px-3 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_Icon, {
                name: "lucide:user-plus",
                class: "h-4 w-4"
              }, null, _parent2, _scopeId));
              _push2(`</button></div>`);
              if (unref(isCustomerDropdownOpen) && unref(filteredCustomers).length > 0 && !unref(selectedCustomerId)) {
                _push2(`<div class="fixed inset-0 z-[5]"${_scopeId}></div>`);
              } else {
                _push2(`<!---->`);
              }
              if (unref(isCustomerDropdownOpen) && unref(filteredCustomers).length > 0 && !unref(selectedCustomerId)) {
                _push2(`<div class="absolute z-10 w-full mt-1 bg-white border rounded-lg shadow-lg max-h-48 overflow-y-auto"${_scopeId}><!--[-->`);
                ssrRenderList(unref(filteredCustomers), (customer) => {
                  _push2(`<button type="button" class="w-full px-3 py-2 text-left text-sm hover:bg-orange-50 flex justify-between items-center border-b last:border-b-0"${_scopeId}><div${_scopeId}><div class="font-medium"${_scopeId}>${ssrInterpolate(customer.name)}</div><div class="text-xs text-gray-500"${_scopeId}>${ssrInterpolate(customer.phone || customer.email || "")}</div></div>`);
                  if (customer.currentBalance > 0) {
                    _push2(`<div class="text-xs text-orange-600"${_scopeId}>${ssrInterpolate(unref(t)("credit.balance"))}: ${ssrInterpolate(formatCurrency(customer.currentBalance))}</div>`);
                  } else {
                    _push2(`<!---->`);
                  }
                  _push2(`</button>`);
                });
                _push2(`<!--]--></div>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div>`);
              if (unref(selectedCustomer)) {
                _push2(`<div class="mt-3 bg-white rounded-lg p-3 border border-orange-200"${_scopeId}><div class="flex items-center justify-between"${_scopeId}><div class="flex items-center gap-2"${_scopeId}>`);
                _push2(ssrRenderComponent(_component_Icon, {
                  name: "lucide:user-check",
                  class: "h-5 w-5 text-green-500"
                }, null, _parent2, _scopeId));
                _push2(`<div${_scopeId}><div class="font-medium text-gray-900"${_scopeId}>${ssrInterpolate(unref(selectedCustomer).name)}</div><div class="text-xs text-gray-500"${_scopeId}>${ssrInterpolate(unref(selectedCustomer).phone || "")}</div></div></div><button type="button" class="text-gray-400 hover:text-red-500"${_scopeId}>`);
                _push2(ssrRenderComponent(_component_Icon, {
                  name: "lucide:x",
                  class: "h-5 w-5"
                }, null, _parent2, _scopeId));
                _push2(`</button></div>`);
                if (unref(selectedCustomer).currentBalance > 0) {
                  _push2(`<div class="mt-2 text-xs text-orange-600 bg-orange-50 px-2 py-1 rounded"${_scopeId}>`);
                  _push2(ssrRenderComponent(_component_Icon, {
                    name: "lucide:alert-circle",
                    class: "inline h-3 w-3 mr-1"
                  }, null, _parent2, _scopeId));
                  _push2(` ${ssrInterpolate(unref(t)("sales.existing_balance"))}: ${ssrInterpolate(formatCurrency(unref(selectedCustomer).currentBalance))}</div>`);
                } else {
                  _push2(`<!---->`);
                }
                _push2(`</div>`);
              } else {
                _push2(`<!---->`);
              }
              if (unref(showNewCustomerForm)) {
                _push2(`<div class="mt-3 bg-white rounded-lg p-3 border border-orange-200 space-y-2"${_scopeId}><div class="text-sm font-medium text-gray-700 mb-2"${_scopeId}>${ssrInterpolate(unref(t)("sales.add_new_customer"))}</div><input${ssrRenderAttr("value", unref(newCustomerName))} type="text"${ssrRenderAttr("placeholder", unref(t)("credit.customer_name") + " *")} class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"${_scopeId}><div class="flex gap-2"${_scopeId}><input${ssrRenderAttr("value", unref(newCustomerPhone))} type="text"${ssrRenderAttr("placeholder", unref(t)("credit.phone"))} class="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm"${_scopeId}><button type="button" class="px-4 py-2 text-sm bg-orange-500 text-white rounded-lg hover:bg-orange-600"${_scopeId}>${ssrInterpolate(unref(t)("common.add"))}</button></div></div>`);
              } else {
                _push2(`<!---->`);
              }
              if (!unref(selectedCustomerId)) {
                _push2(`<div class="mt-2 text-xs text-red-500"${_scopeId}>`);
                _push2(ssrRenderComponent(_component_Icon, {
                  name: "lucide:alert-triangle",
                  class: "inline h-3 w-3 mr-1"
                }, null, _parent2, _scopeId));
                _push2(` ${ssrInterpolate(unref(t)("sales.credit_requires_customer"))}</div>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div><div class="bg-white border rounded-lg p-4"${_scopeId}><div class="flex items-center justify-between mb-3"${_scopeId}><span class="font-medium text-gray-700"${_scopeId}>${ssrInterpolate(unref(t)("sales.final_amount"))}</span>`);
              if (!unref(isEditingFinalAmount)) {
                _push2(`<button type="button" class="text-sm text-blue-600 hover:text-blue-700"${_scopeId}>`);
                _push2(ssrRenderComponent(_component_Icon, {
                  name: "lucide:edit-2",
                  class: "inline h-3 w-3 mr-1"
                }, null, _parent2, _scopeId));
                _push2(` ${ssrInterpolate(unref(t)("sales.edit_for_discount"))}</button>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div>`);
              if (unref(isEditingFinalAmount)) {
                _push2(`<div class="space-y-2"${_scopeId}><input${ssrRenderAttr("value", unref(editableFinalAmount))} type="number" step="0.01" min="0"${ssrRenderAttr("max", unref(saleDraft).total.value)} class="w-full border border-gray-300 rounded-lg px-3 py-2 text-lg font-bold text-center"${_scopeId}>`);
                if (unref(editableFinalAmount) < unref(saleDraft).total.value) {
                  _push2(`<div class="text-xs text-green-600 text-center"${_scopeId}>${ssrInterpolate(unref(t)("sales.discount_applied"))}: ${ssrInterpolate(formatCurrency(unref(saleDraft).total.value - unref(editableFinalAmount)))}</div>`);
                } else {
                  _push2(`<!---->`);
                }
                _push2(`</div>`);
              } else {
                _push2(`<div class="text-2xl font-bold text-center text-gray-900"${_scopeId}>${ssrInterpolate(formatCurrency(unref(saleDraft).total.value))}</div>`);
              }
              _push2(`</div><div class="bg-white border rounded-lg p-4"${_scopeId}><div class="flex items-center justify-between mb-3"${_scopeId}><span class="font-medium text-gray-700"${_scopeId}>${ssrInterpolate(unref(t)("sales.advance_payment"))}</span><span class="text-xs text-gray-500"${_scopeId}>${ssrInterpolate(unref(t)("sales.optional"))}</span></div><div class="flex gap-2"${_scopeId}><input${ssrRenderAttr("value", unref(paidAmount))} type="number" step="0.01" min="0"${ssrRenderAttr("max", unref(finalAmount))}${ssrRenderAttr("placeholder", unref(t)("sales.enter_amount"))} class="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm"${_scopeId}><select class="border border-gray-300 rounded-lg px-3 py-2 text-sm"${_scopeId}><!--[-->`);
              ssrRenderList(paymentMethods, (method) => {
                _push2(`<option${ssrRenderAttr("value", method.value)}${ssrIncludeBooleanAttr(Array.isArray(unref(paymentMethod)) ? ssrLooseContain(unref(paymentMethod), method.value) : ssrLooseEqual(unref(paymentMethod), method.value)) ? " selected" : ""}${_scopeId}>${ssrInterpolate(method.label)}</option>`);
              });
              _push2(`<!--]--></select></div></div><div class="bg-red-50 border border-red-200 rounded-lg p-4"${_scopeId}><div class="flex items-center justify-between"${_scopeId}><div${_scopeId}><span class="text-sm text-red-700 font-medium"${_scopeId}>${ssrInterpolate(unref(t)("sales.outstanding_balance"))}</span><p class="text-xs text-red-600"${_scopeId}>${ssrInterpolate(unref(t)("sales.to_be_paid_later"))}</p></div><span class="text-xl font-bold text-red-600"${_scopeId}>${ssrInterpolate(formatCurrency(unref(outstandingBalance)))}</span></div></div><div${_scopeId}><label class="block text-sm font-medium text-gray-700 mb-1"${_scopeId}>${ssrInterpolate(unref(t)("sales.due_date"))} (${ssrInterpolate(unref(t)("sales.optional"))}) </label><input${ssrRenderAttr("value", unref(dueDate))} type="date" class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"${_scopeId}></div></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div>`);
          } else {
            return [
              createVNode("div", { class: "space-y-5" }, [
                createVNode("div", { class: "bg-gray-50 rounded-lg p-4" }, [
                  createVNode("h4", { class: "font-medium text-gray-900 mb-3" }, toDisplayString(unref(t)("sales.order_summary")), 1),
                  createVNode("div", { class: "space-y-2 max-h-48 overflow-y-auto" }, [
                    (openBlock(true), createBlock(Fragment, null, renderList(unref(saleDraft).items.value, (item) => {
                      return openBlock(), createBlock("div", {
                        key: item.id,
                        class: "flex items-center justify-between text-sm py-1"
                      }, [
                        createVNode("span", { class: "text-gray-700 flex-1" }, [
                          createTextVNode(toDisplayString(item.quantity) + "x " + toDisplayString(item.productName) + " ", 1),
                          item.variantName ? (openBlock(), createBlock("span", {
                            key: 0,
                            class: "text-gray-500"
                          }, "(" + toDisplayString(item.variantName) + ")", 1)) : createCommentVNode("", true)
                        ]),
                        createVNode("div", { class: "flex items-center gap-2" }, [
                          createVNode("input", {
                            type: "number",
                            value: item.unitPrice,
                            min: "0",
                            step: "0.01",
                            class: "w-24 text-right text-sm border border-gray-200 rounded px-2 py-1",
                            onChange: ($event) => unref(saleDraft).updateItemPrice(item.productId, item.variantId || null, Number($event.target.value))
                          }, null, 40, ["value", "onChange"]),
                          createVNode("span", { class: "font-medium w-28 text-right" }, toDisplayString(formatCurrency(item.lineTotal)), 1)
                        ])
                      ]);
                    }), 128))
                  ]),
                  createVNode("div", { class: "border-t border-gray-200 mt-3 pt-3 flex items-center justify-between font-bold" }, [
                    createVNode("span", null, toDisplayString(unref(t)("sales.total")), 1),
                    createVNode("span", { class: "text-lg text-primary-600" }, toDisplayString(formatCurrency(unref(saleDraft).total.value)), 1)
                  ])
                ]),
                createVNode("div", { class: "border rounded-lg overflow-hidden" }, [
                  createVNode("div", { class: "grid grid-cols-2" }, [
                    createVNode("button", {
                      type: "button",
                      class: [
                        "py-4 px-4 text-center transition-colors font-medium",
                        unref(paymentType) === "immediate" ? "bg-green-500 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                      ],
                      onClick: ($event) => setPaymentType("immediate")
                    }, [
                      createVNode(_component_Icon, {
                        name: "lucide:banknote",
                        class: "h-5 w-5 mx-auto mb-1"
                      }),
                      createVNode("div", { class: "text-sm" }, toDisplayString(unref(t)("sales.immediate_payment")), 1),
                      createVNode("div", { class: "text-xs opacity-75" }, toDisplayString(unref(t)("sales.immediate_payment_desc")), 1)
                    ], 10, ["onClick"]),
                    createVNode("button", {
                      type: "button",
                      class: [
                        "py-4 px-4 text-center transition-colors font-medium border-l",
                        unref(paymentType) === "credit" ? "bg-orange-500 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                      ],
                      onClick: ($event) => setPaymentType("credit")
                    }, [
                      createVNode(_component_Icon, {
                        name: "lucide:clock",
                        class: "h-5 w-5 mx-auto mb-1"
                      }),
                      createVNode("div", { class: "text-sm" }, toDisplayString(unref(t)("sales.credit_sale")), 1),
                      createVNode("div", { class: "text-xs opacity-75" }, toDisplayString(unref(t)("sales.credit_sale_desc")), 1)
                    ], 10, ["onClick"])
                  ])
                ]),
                unref(paymentType) === "immediate" ? (openBlock(), createBlock("div", {
                  key: 0,
                  class: "bg-green-50 border border-green-200 rounded-lg p-4"
                }, [
                  createVNode("div", { class: "flex items-center gap-2 text-green-700 mb-2" }, [
                    createVNode(_component_Icon, {
                      name: "lucide:check-circle",
                      class: "h-5 w-5"
                    }),
                    createVNode("span", { class: "font-medium" }, toDisplayString(unref(t)("sales.full_payment_received")), 1)
                  ]),
                  createVNode("p", { class: "text-sm text-green-600" }, [
                    createTextVNode(toDisplayString(unref(t)("sales.amount")) + ": ", 1),
                    createVNode("strong", null, toDisplayString(formatCurrency(unref(saleDraft).total.value)), 1)
                  ]),
                  createVNode("div", { class: "mt-3" }, [
                    createVNode("label", { class: "block text-sm text-green-700 mb-1" }, toDisplayString(unref(t)("sales.payment_method")), 1),
                    withDirectives(createVNode("select", {
                      "onUpdate:modelValue": ($event) => isRef(paymentMethod) ? paymentMethod.value = $event : null,
                      class: "w-full border border-green-300 rounded-lg px-3 py-2 text-sm bg-white"
                    }, [
                      (openBlock(), createBlock(Fragment, null, renderList(paymentMethods, (method) => {
                        return createVNode("option", {
                          key: method.value,
                          value: method.value
                        }, toDisplayString(method.label), 9, ["value"]);
                      }), 64))
                    ], 8, ["onUpdate:modelValue"]), [
                      [vModelSelect, unref(paymentMethod)]
                    ])
                  ])
                ])) : createCommentVNode("", true),
                unref(paymentType) === "credit" ? (openBlock(), createBlock("div", {
                  key: 1,
                  class: "space-y-4"
                }, [
                  createVNode("div", { class: "bg-orange-50 border border-orange-200 rounded-lg p-4" }, [
                    createVNode("div", { class: "flex items-center gap-2 text-orange-700 mb-3" }, [
                      createVNode(_component_Icon, {
                        name: "lucide:user",
                        class: "h-5 w-5"
                      }),
                      createVNode("span", { class: "font-medium" }, toDisplayString(unref(t)("sales.select_customer_required")), 1)
                    ]),
                    createVNode("div", { class: "relative" }, [
                      createVNode("div", { class: "flex gap-2" }, [
                        createVNode("div", { class: "flex-1 relative" }, [
                          createVNode(_component_Icon, {
                            name: "lucide:search",
                            class: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400"
                          }),
                          withDirectives(createVNode("input", {
                            "onUpdate:modelValue": ($event) => isRef(customerSearchQuery) ? customerSearchQuery.value = $event : null,
                            type: "text",
                            placeholder: unref(t)("sales.search_customer_name_phone"),
                            class: "w-full border border-orange-300 rounded-lg pl-9 pr-3 py-2 text-sm bg-white",
                            onFocus: ($event) => isCustomerDropdownOpen.value = true,
                            onInput: ($event) => isCustomerDropdownOpen.value = true
                          }, null, 40, ["onUpdate:modelValue", "placeholder", "onFocus", "onInput"]), [
                            [vModelText, unref(customerSearchQuery)]
                          ])
                        ]),
                        createVNode("button", {
                          type: "button",
                          class: "px-3 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600",
                          onClick: ($event) => showNewCustomerForm.value = !unref(showNewCustomerForm)
                        }, [
                          createVNode(_component_Icon, {
                            name: "lucide:user-plus",
                            class: "h-4 w-4"
                          })
                        ], 8, ["onClick"])
                      ]),
                      unref(isCustomerDropdownOpen) && unref(filteredCustomers).length > 0 && !unref(selectedCustomerId) ? (openBlock(), createBlock("div", {
                        key: 0,
                        class: "fixed inset-0 z-[5]",
                        onClick: ($event) => isCustomerDropdownOpen.value = false
                      }, null, 8, ["onClick"])) : createCommentVNode("", true),
                      unref(isCustomerDropdownOpen) && unref(filteredCustomers).length > 0 && !unref(selectedCustomerId) ? (openBlock(), createBlock("div", {
                        key: 1,
                        class: "absolute z-10 w-full mt-1 bg-white border rounded-lg shadow-lg max-h-48 overflow-y-auto"
                      }, [
                        (openBlock(true), createBlock(Fragment, null, renderList(unref(filteredCustomers), (customer) => {
                          return openBlock(), createBlock("button", {
                            key: customer.id,
                            type: "button",
                            class: "w-full px-3 py-2 text-left text-sm hover:bg-orange-50 flex justify-between items-center border-b last:border-b-0",
                            onClick: ($event) => selectCustomer(customer)
                          }, [
                            createVNode("div", null, [
                              createVNode("div", { class: "font-medium" }, toDisplayString(customer.name), 1),
                              createVNode("div", { class: "text-xs text-gray-500" }, toDisplayString(customer.phone || customer.email || ""), 1)
                            ]),
                            customer.currentBalance > 0 ? (openBlock(), createBlock("div", {
                              key: 0,
                              class: "text-xs text-orange-600"
                            }, toDisplayString(unref(t)("credit.balance")) + ": " + toDisplayString(formatCurrency(customer.currentBalance)), 1)) : createCommentVNode("", true)
                          ], 8, ["onClick"]);
                        }), 128))
                      ])) : createCommentVNode("", true)
                    ]),
                    unref(selectedCustomer) ? (openBlock(), createBlock("div", {
                      key: 0,
                      class: "mt-3 bg-white rounded-lg p-3 border border-orange-200"
                    }, [
                      createVNode("div", { class: "flex items-center justify-between" }, [
                        createVNode("div", { class: "flex items-center gap-2" }, [
                          createVNode(_component_Icon, {
                            name: "lucide:user-check",
                            class: "h-5 w-5 text-green-500"
                          }),
                          createVNode("div", null, [
                            createVNode("div", { class: "font-medium text-gray-900" }, toDisplayString(unref(selectedCustomer).name), 1),
                            createVNode("div", { class: "text-xs text-gray-500" }, toDisplayString(unref(selectedCustomer).phone || ""), 1)
                          ])
                        ]),
                        createVNode("button", {
                          type: "button",
                          class: "text-gray-400 hover:text-red-500",
                          onClick: clearCustomerSelection
                        }, [
                          createVNode(_component_Icon, {
                            name: "lucide:x",
                            class: "h-5 w-5"
                          })
                        ])
                      ]),
                      unref(selectedCustomer).currentBalance > 0 ? (openBlock(), createBlock("div", {
                        key: 0,
                        class: "mt-2 text-xs text-orange-600 bg-orange-50 px-2 py-1 rounded"
                      }, [
                        createVNode(_component_Icon, {
                          name: "lucide:alert-circle",
                          class: "inline h-3 w-3 mr-1"
                        }),
                        createTextVNode(" " + toDisplayString(unref(t)("sales.existing_balance")) + ": " + toDisplayString(formatCurrency(unref(selectedCustomer).currentBalance)), 1)
                      ])) : createCommentVNode("", true)
                    ])) : createCommentVNode("", true),
                    unref(showNewCustomerForm) ? (openBlock(), createBlock("div", {
                      key: 1,
                      class: "mt-3 bg-white rounded-lg p-3 border border-orange-200 space-y-2"
                    }, [
                      createVNode("div", { class: "text-sm font-medium text-gray-700 mb-2" }, toDisplayString(unref(t)("sales.add_new_customer")), 1),
                      withDirectives(createVNode("input", {
                        "onUpdate:modelValue": ($event) => isRef(newCustomerName) ? newCustomerName.value = $event : null,
                        type: "text",
                        placeholder: unref(t)("credit.customer_name") + " *",
                        class: "w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                      }, null, 8, ["onUpdate:modelValue", "placeholder"]), [
                        [vModelText, unref(newCustomerName)]
                      ]),
                      createVNode("div", { class: "flex gap-2" }, [
                        withDirectives(createVNode("input", {
                          "onUpdate:modelValue": ($event) => isRef(newCustomerPhone) ? newCustomerPhone.value = $event : null,
                          type: "text",
                          placeholder: unref(t)("credit.phone"),
                          class: "flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm"
                        }, null, 8, ["onUpdate:modelValue", "placeholder"]), [
                          [vModelText, unref(newCustomerPhone)]
                        ]),
                        createVNode("button", {
                          type: "button",
                          class: "px-4 py-2 text-sm bg-orange-500 text-white rounded-lg hover:bg-orange-600",
                          onClick: createQuickCustomer
                        }, toDisplayString(unref(t)("common.add")), 1)
                      ])
                    ])) : createCommentVNode("", true),
                    !unref(selectedCustomerId) ? (openBlock(), createBlock("div", {
                      key: 2,
                      class: "mt-2 text-xs text-red-500"
                    }, [
                      createVNode(_component_Icon, {
                        name: "lucide:alert-triangle",
                        class: "inline h-3 w-3 mr-1"
                      }),
                      createTextVNode(" " + toDisplayString(unref(t)("sales.credit_requires_customer")), 1)
                    ])) : createCommentVNode("", true)
                  ]),
                  createVNode("div", { class: "bg-white border rounded-lg p-4" }, [
                    createVNode("div", { class: "flex items-center justify-between mb-3" }, [
                      createVNode("span", { class: "font-medium text-gray-700" }, toDisplayString(unref(t)("sales.final_amount")), 1),
                      !unref(isEditingFinalAmount) ? (openBlock(), createBlock("button", {
                        key: 0,
                        type: "button",
                        class: "text-sm text-blue-600 hover:text-blue-700",
                        onClick: enableFinalAmountEdit
                      }, [
                        createVNode(_component_Icon, {
                          name: "lucide:edit-2",
                          class: "inline h-3 w-3 mr-1"
                        }),
                        createTextVNode(" " + toDisplayString(unref(t)("sales.edit_for_discount")), 1)
                      ])) : createCommentVNode("", true)
                    ]),
                    unref(isEditingFinalAmount) ? (openBlock(), createBlock("div", {
                      key: 0,
                      class: "space-y-2"
                    }, [
                      withDirectives(createVNode("input", {
                        "onUpdate:modelValue": ($event) => isRef(editableFinalAmount) ? editableFinalAmount.value = $event : null,
                        type: "number",
                        step: "0.01",
                        min: "0",
                        max: unref(saleDraft).total.value,
                        class: "w-full border border-gray-300 rounded-lg px-3 py-2 text-lg font-bold text-center"
                      }, null, 8, ["onUpdate:modelValue", "max"]), [
                        [
                          vModelText,
                          unref(editableFinalAmount),
                          void 0,
                          { number: true }
                        ]
                      ]),
                      unref(editableFinalAmount) < unref(saleDraft).total.value ? (openBlock(), createBlock("div", {
                        key: 0,
                        class: "text-xs text-green-600 text-center"
                      }, toDisplayString(unref(t)("sales.discount_applied")) + ": " + toDisplayString(formatCurrency(unref(saleDraft).total.value - unref(editableFinalAmount))), 1)) : createCommentVNode("", true)
                    ])) : (openBlock(), createBlock("div", {
                      key: 1,
                      class: "text-2xl font-bold text-center text-gray-900"
                    }, toDisplayString(formatCurrency(unref(saleDraft).total.value)), 1))
                  ]),
                  createVNode("div", { class: "bg-white border rounded-lg p-4" }, [
                    createVNode("div", { class: "flex items-center justify-between mb-3" }, [
                      createVNode("span", { class: "font-medium text-gray-700" }, toDisplayString(unref(t)("sales.advance_payment")), 1),
                      createVNode("span", { class: "text-xs text-gray-500" }, toDisplayString(unref(t)("sales.optional")), 1)
                    ]),
                    createVNode("div", { class: "flex gap-2" }, [
                      withDirectives(createVNode("input", {
                        "onUpdate:modelValue": ($event) => isRef(paidAmount) ? paidAmount.value = $event : null,
                        type: "number",
                        step: "0.01",
                        min: "0",
                        max: unref(finalAmount),
                        placeholder: unref(t)("sales.enter_amount"),
                        class: "flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm"
                      }, null, 8, ["onUpdate:modelValue", "max", "placeholder"]), [
                        [
                          vModelText,
                          unref(paidAmount),
                          void 0,
                          { number: true }
                        ]
                      ]),
                      withDirectives(createVNode("select", {
                        "onUpdate:modelValue": ($event) => isRef(paymentMethod) ? paymentMethod.value = $event : null,
                        class: "border border-gray-300 rounded-lg px-3 py-2 text-sm"
                      }, [
                        (openBlock(), createBlock(Fragment, null, renderList(paymentMethods, (method) => {
                          return createVNode("option", {
                            key: method.value,
                            value: method.value
                          }, toDisplayString(method.label), 9, ["value"]);
                        }), 64))
                      ], 8, ["onUpdate:modelValue"]), [
                        [vModelSelect, unref(paymentMethod)]
                      ])
                    ])
                  ]),
                  createVNode("div", { class: "bg-red-50 border border-red-200 rounded-lg p-4" }, [
                    createVNode("div", { class: "flex items-center justify-between" }, [
                      createVNode("div", null, [
                        createVNode("span", { class: "text-sm text-red-700 font-medium" }, toDisplayString(unref(t)("sales.outstanding_balance")), 1),
                        createVNode("p", { class: "text-xs text-red-600" }, toDisplayString(unref(t)("sales.to_be_paid_later")), 1)
                      ]),
                      createVNode("span", { class: "text-xl font-bold text-red-600" }, toDisplayString(formatCurrency(unref(outstandingBalance))), 1)
                    ])
                  ]),
                  createVNode("div", null, [
                    createVNode("label", { class: "block text-sm font-medium text-gray-700 mb-1" }, toDisplayString(unref(t)("sales.due_date")) + " (" + toDisplayString(unref(t)("sales.optional")) + ") ", 1),
                    withDirectives(createVNode("input", {
                      "onUpdate:modelValue": ($event) => isRef(dueDate) ? dueDate.value = $event : null,
                      type: "date",
                      class: "w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                    }, null, 8, ["onUpdate:modelValue"]), [
                      [vModelText, unref(dueDate)]
                    ])
                  ])
                ])) : createCommentVNode("", true)
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_UiModal, {
        show: unref(showReceiptModal),
        title: unref(t)("sales.receipt"),
        size: "lg",
        onClose: closeReceipt
      }, {
        footer: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="flex items-center justify-between"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UiButton, {
              variant: "outline",
              onClick: closeReceipt
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(unref(t)("sales.new_sale"))}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(unref(t)("sales.new_sale")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_UiButton, {
              variant: "primary",
              onClick: printReceipt
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_Icon, {
                    name: "lucide:printer",
                    class: "h-4 w-4 ltr:mr-2 rtl:ml-2"
                  }, null, _parent3, _scopeId2));
                  _push3(` ${ssrInterpolate(unref(t)("app.print"))}`);
                } else {
                  return [
                    createVNode(_component_Icon, {
                      name: "lucide:printer",
                      class: "h-4 w-4 ltr:mr-2 rtl:ml-2"
                    }),
                    createTextVNode(" " + toDisplayString(unref(t)("app.print")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div>`);
          } else {
            return [
              createVNode("div", { class: "flex items-center justify-between" }, [
                createVNode(_component_UiButton, {
                  variant: "outline",
                  onClick: closeReceipt
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(unref(t)("sales.new_sale")), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_UiButton, {
                  variant: "primary",
                  onClick: printReceipt
                }, {
                  default: withCtx(() => [
                    createVNode(_component_Icon, {
                      name: "lucide:printer",
                      class: "h-4 w-4 ltr:mr-2 rtl:ml-2"
                    }),
                    createTextVNode(" " + toDisplayString(unref(t)("app.print")), 1)
                  ]),
                  _: 1
                })
              ])
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            if (unref(confirmedSale)) {
              _push2(`<div class="space-y-6"${_scopeId}><div class="text-center border-b border-gray-200 pb-4"${_scopeId}><h2 class="text-xl font-bold text-gray-900"${_scopeId}>Atlas Inventory</h2><p class="text-sm text-gray-500 mt-1"${_scopeId}>${ssrInterpolate(unref(t)("sales.receipt"))}</p><p class="text-lg font-mono font-bold text-primary-600 mt-2"${_scopeId}> #${ssrInterpolate(unref(confirmedSale).id?.slice(-8).toUpperCase())}</p><p class="text-sm text-gray-500 mt-1"${_scopeId}>${ssrInterpolate(formatDate(unref(confirmedSale).confirmedAt || unref(confirmedSale).createdAt))}</p></div>`);
              if (unref(confirmedSale).clientName) {
                _push2(`<div class="bg-gray-50 rounded-lg p-4"${_scopeId}><p class="text-sm text-gray-500"${_scopeId}>${ssrInterpolate(unref(t)("sales.client"))}</p><p class="font-medium text-gray-900"${_scopeId}>${ssrInterpolate(unref(confirmedSale).clientName)}</p>`);
                if (unref(confirmedSale).clientInfo) {
                  _push2(`<p class="text-sm text-gray-600 mt-1"${_scopeId}>${ssrInterpolate(unref(confirmedSale).clientInfo)}</p>`);
                } else {
                  _push2(`<!---->`);
                }
                _push2(`</div>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`<div class="space-y-2"${_scopeId}><!--[-->`);
              ssrRenderList(unref(confirmedSale).items, (item) => {
                _push2(`<div class="flex items-center justify-between py-2 border-b border-gray-100"${_scopeId}><div class="flex-1"${_scopeId}><p class="font-medium text-gray-900"${_scopeId}>${ssrInterpolate(item.product?.name)} `);
                if (item.variant) {
                  _push2(`<span class="text-gray-500"${_scopeId}> - ${ssrInterpolate(item.variant.name)}</span>`);
                } else {
                  _push2(`<!---->`);
                }
                _push2(`</p><p class="text-sm text-gray-500"${_scopeId}>${ssrInterpolate(item.quantity)} × ${ssrInterpolate(formatCurrency(item.unitPrice))}</p></div><p class="font-semibold text-gray-900"${_scopeId}>${ssrInterpolate(formatCurrency(item.lineTotal))}</p></div>`);
              });
              _push2(`<!--]--></div><div class="border-t border-gray-200 pt-4 space-y-2"${_scopeId}><div class="flex items-center justify-between text-gray-600"${_scopeId}><span${_scopeId}>${ssrInterpolate(unref(t)("sales.subtotal"))}</span><span${_scopeId}>${ssrInterpolate(formatCurrency(unref(confirmedSale).totalAmount - unref(confirmedSale).taxAmount))}</span></div><div class="flex items-center justify-between text-gray-600"${_scopeId}><span${_scopeId}>${ssrInterpolate(unref(t)("sales.tax"))}</span><span${_scopeId}>${ssrInterpolate(formatCurrency(unref(confirmedSale).taxAmount))}</span></div><div class="flex items-center justify-between font-bold text-xl pt-2 border-t border-gray-200"${_scopeId}><span${_scopeId}>${ssrInterpolate(unref(t)("sales.total"))}</span><span class="text-primary-600"${_scopeId}>${ssrInterpolate(formatCurrency(unref(confirmedSale).totalAmount))}</span></div></div><div class="text-center text-gray-500 text-sm pt-4 border-t border-dashed border-gray-200"${_scopeId}>${ssrInterpolate(unref(t)("sales.thank_you"))}</div></div>`);
            } else {
              _push2(`<!---->`);
            }
          } else {
            return [
              unref(confirmedSale) ? (openBlock(), createBlock("div", {
                key: 0,
                class: "space-y-6"
              }, [
                createVNode("div", { class: "text-center border-b border-gray-200 pb-4" }, [
                  createVNode("h2", { class: "text-xl font-bold text-gray-900" }, "Atlas Inventory"),
                  createVNode("p", { class: "text-sm text-gray-500 mt-1" }, toDisplayString(unref(t)("sales.receipt")), 1),
                  createVNode("p", { class: "text-lg font-mono font-bold text-primary-600 mt-2" }, " #" + toDisplayString(unref(confirmedSale).id?.slice(-8).toUpperCase()), 1),
                  createVNode("p", { class: "text-sm text-gray-500 mt-1" }, toDisplayString(formatDate(unref(confirmedSale).confirmedAt || unref(confirmedSale).createdAt)), 1)
                ]),
                unref(confirmedSale).clientName ? (openBlock(), createBlock("div", {
                  key: 0,
                  class: "bg-gray-50 rounded-lg p-4"
                }, [
                  createVNode("p", { class: "text-sm text-gray-500" }, toDisplayString(unref(t)("sales.client")), 1),
                  createVNode("p", { class: "font-medium text-gray-900" }, toDisplayString(unref(confirmedSale).clientName), 1),
                  unref(confirmedSale).clientInfo ? (openBlock(), createBlock("p", {
                    key: 0,
                    class: "text-sm text-gray-600 mt-1"
                  }, toDisplayString(unref(confirmedSale).clientInfo), 1)) : createCommentVNode("", true)
                ])) : createCommentVNode("", true),
                createVNode("div", { class: "space-y-2" }, [
                  (openBlock(true), createBlock(Fragment, null, renderList(unref(confirmedSale).items, (item) => {
                    return openBlock(), createBlock("div", {
                      key: item.id,
                      class: "flex items-center justify-between py-2 border-b border-gray-100"
                    }, [
                      createVNode("div", { class: "flex-1" }, [
                        createVNode("p", { class: "font-medium text-gray-900" }, [
                          createTextVNode(toDisplayString(item.product?.name) + " ", 1),
                          item.variant ? (openBlock(), createBlock("span", {
                            key: 0,
                            class: "text-gray-500"
                          }, " - " + toDisplayString(item.variant.name), 1)) : createCommentVNode("", true)
                        ]),
                        createVNode("p", { class: "text-sm text-gray-500" }, toDisplayString(item.quantity) + " × " + toDisplayString(formatCurrency(item.unitPrice)), 1)
                      ]),
                      createVNode("p", { class: "font-semibold text-gray-900" }, toDisplayString(formatCurrency(item.lineTotal)), 1)
                    ]);
                  }), 128))
                ]),
                createVNode("div", { class: "border-t border-gray-200 pt-4 space-y-2" }, [
                  createVNode("div", { class: "flex items-center justify-between text-gray-600" }, [
                    createVNode("span", null, toDisplayString(unref(t)("sales.subtotal")), 1),
                    createVNode("span", null, toDisplayString(formatCurrency(unref(confirmedSale).totalAmount - unref(confirmedSale).taxAmount)), 1)
                  ]),
                  createVNode("div", { class: "flex items-center justify-between text-gray-600" }, [
                    createVNode("span", null, toDisplayString(unref(t)("sales.tax")), 1),
                    createVNode("span", null, toDisplayString(formatCurrency(unref(confirmedSale).taxAmount)), 1)
                  ]),
                  createVNode("div", { class: "flex items-center justify-between font-bold text-xl pt-2 border-t border-gray-200" }, [
                    createVNode("span", null, toDisplayString(unref(t)("sales.total")), 1),
                    createVNode("span", { class: "text-primary-600" }, toDisplayString(formatCurrency(unref(confirmedSale).totalAmount)), 1)
                  ])
                ]),
                createVNode("div", { class: "text-center text-gray-500 text-sm pt-4 border-t border-dashed border-gray-200" }, toDisplayString(unref(t)("sales.thank_you")), 1)
              ])) : createCommentVNode("", true)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_UiModal, {
        open: unref(showVariantModal),
        "onUpdate:open": ($event) => isRef(showVariantModal) ? showVariantModal.value = $event : null,
        title: unref(t)("products.select_variant"),
        size: "md"
      }, {
        footer: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_UiButton, {
              variant: "outline",
              onClick: closeVariantModal
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(unref(t)("app.cancel"))}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(unref(t)("app.cancel")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_UiButton, {
                variant: "outline",
                onClick: closeVariantModal
              }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(unref(t)("app.cancel")), 1)
                ]),
                _: 1
              })
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            if (unref(pendingProduct)) {
              _push2(`<div class="space-y-4"${_scopeId}><div class="text-center pb-4 border-b border-gray-100"${_scopeId}><h3 class="font-semibold text-lg text-gray-900"${_scopeId}>${ssrInterpolate(unref(pendingProduct).name)}</h3><p class="text-sm text-gray-500"${_scopeId}>${ssrInterpolate(unref(t)("sales.select_variant_to_add"))}</p></div><div class="grid gap-2"${_scopeId}><!--[-->`);
              ssrRenderList(unref(pendingProduct).variants, (variant) => {
                _push2(`<button class="${ssrRenderClass([{ "opacity-50 cursor-not-allowed": (variant.stockQuantity || 0) <= 0 }, "flex items-center justify-between p-4 border border-gray-200 rounded-xl hover:border-primary-500 hover:bg-primary-50 transition-all"])}"${ssrIncludeBooleanAttr((variant.stockQuantity || 0) <= 0) ? " disabled" : ""}${_scopeId}><div class="text-left"${_scopeId}><p class="font-medium text-gray-900"${_scopeId}>${ssrInterpolate(variant.name)}</p><p class="text-sm text-gray-500"${_scopeId}>${ssrInterpolate(variant.sku || "-")}</p></div><div class="text-right"${_scopeId}><p class="font-semibold text-gray-900"${_scopeId}>${ssrInterpolate(formatCurrency(variant.price || 0))}</p><p class="${ssrRenderClass([(variant.stockQuantity || 0) <= 0 ? "text-red-600" : "text-gray-500", "text-sm"])}"${_scopeId}>${ssrInterpolate(unref(t)("products.stock"))}: ${ssrInterpolate(variant.stockQuantity || 0)}</p></div></button>`);
              });
              _push2(`<!--]--></div></div>`);
            } else {
              _push2(`<!---->`);
            }
          } else {
            return [
              unref(pendingProduct) ? (openBlock(), createBlock("div", {
                key: 0,
                class: "space-y-4"
              }, [
                createVNode("div", { class: "text-center pb-4 border-b border-gray-100" }, [
                  createVNode("h3", { class: "font-semibold text-lg text-gray-900" }, toDisplayString(unref(pendingProduct).name), 1),
                  createVNode("p", { class: "text-sm text-gray-500" }, toDisplayString(unref(t)("sales.select_variant_to_add")), 1)
                ]),
                createVNode("div", { class: "grid gap-2" }, [
                  (openBlock(true), createBlock(Fragment, null, renderList(unref(pendingProduct).variants, (variant) => {
                    return openBlock(), createBlock("button", {
                      key: variant.id,
                      onClick: ($event) => selectVariantForSale(variant),
                      class: ["flex items-center justify-between p-4 border border-gray-200 rounded-xl hover:border-primary-500 hover:bg-primary-50 transition-all", { "opacity-50 cursor-not-allowed": (variant.stockQuantity || 0) <= 0 }],
                      disabled: (variant.stockQuantity || 0) <= 0
                    }, [
                      createVNode("div", { class: "text-left" }, [
                        createVNode("p", { class: "font-medium text-gray-900" }, toDisplayString(variant.name), 1),
                        createVNode("p", { class: "text-sm text-gray-500" }, toDisplayString(variant.sku || "-"), 1)
                      ]),
                      createVNode("div", { class: "text-right" }, [
                        createVNode("p", { class: "font-semibold text-gray-900" }, toDisplayString(formatCurrency(variant.price || 0)), 1),
                        createVNode("p", {
                          class: ["text-sm", (variant.stockQuantity || 0) <= 0 ? "text-red-600" : "text-gray-500"]
                        }, toDisplayString(unref(t)("products.stock")) + ": " + toDisplayString(variant.stockQuantity || 0), 3)
                      ])
                    ], 10, ["onClick", "disabled"]);
                  }), 128))
                ])
              ])) : createCommentVNode("", true)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/stock/scan.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=scan-M1Iw9oVj.mjs.map
