import { a as useI18n, _ as __nuxt_component_0$1, n as navigateTo } from './server.mjs';
import { defineComponent, computed, ref, watch, mergeProps, unref, withCtx, createTextVNode, toDisplayString, createVNode, createBlock, createCommentVNode, openBlock, withDirectives, vModelText, Fragment, renderList, vModelSelect, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderComponent, ssrRenderList, ssrRenderAttr, ssrIncludeBooleanAttr, ssrLooseContain, ssrRenderClass, ssrLooseEqual } from 'vue/server-renderer';
import { _ as __nuxt_component_2$1 } from './Button-BMJ6Fmrr.mjs';
import { _ as __nuxt_component_3 } from './Input-Bp6KAjVT.mjs';
import { _ as __nuxt_component_2$2 } from './Modal-BZU919_X.mjs';
import { u as useToast } from './useToast-isk-SqHT.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "ReparationForm",
  __ssrInlineRender: true,
  props: {
    reparation: {},
    isEdit: { type: Boolean }
  },
  setup(__props, { expose: __expose }) {
    const props = __props;
    const { showToast } = useToast();
    const { t } = useI18n();
    const isDraft = computed(() => props.isEdit && props.reparation?.status === "draft");
    const customersData = ref([]);
    const productsData = ref([]);
    const form = ref({
      customerId: null,
      customerSearchQuery: "",
      reportedIssue: "",
      diagnosis: "",
      repairNotes: "",
      depositAmount: 0,
      laborCost: 0,
      price: 0,
      isWarranty: false,
      items: []
    });
    const processing = ref(false);
    const showCustomerDropdown = ref(false);
    const showProductDropdown = ref({});
    const priceManuallySet = ref(false);
    function onPriceInput() {
      priceManuallySet.value = true;
    }
    function resetPriceToAuto() {
      priceManuallySet.value = false;
      form.value.price = totalCost.value;
    }
    const filteredCustomers = computed(() => {
      if (!form.value.customerSearchQuery.trim()) return customersData.value;
      const q = form.value.customerSearchQuery.toLowerCase();
      return customersData.value.filter(
        (c) => (c.name || "").toLowerCase().includes(q) || (c.phone || "").toLowerCase().includes(q)
      );
    });
    function getFilteredProducts(searchTerm) {
      if (!searchTerm) return [];
      const q = searchTerm.toLowerCase();
      return productsData.value.filter(
        (p) => p.name.toLowerCase().includes(q) || (p.sku || "").toLowerCase().includes(q)
      );
    }
    const partsCost = computed(() => {
      return form.value.items.reduce((sum, item) => {
        return sum + (item.unitCost || 0) * (item.quantity || 0);
      }, 0);
    });
    const totalCost = computed(() => {
      return partsCost.value + (form.value.laborCost || 0);
    });
    watch(totalCost, (newVal) => {
      if (!priceManuallySet.value) {
        form.value.price = newVal;
      }
    });
    const showPaymentModal = ref(false);
    const paymentType = ref("immediate");
    const paidAmount = ref(0);
    const paymentMethod = ref("cash");
    const paymentMethods = [
      { value: "cash", label: "Cash" },
      { value: "card", label: "Card" },
      { value: "bank_transfer", label: "Bank Transfer" },
      { value: "mobile", label: "Mobile Money" },
      { value: "check", label: "Check" },
      { value: "other", label: "Other" }
    ];
    async function submit() {
      if (processing.value) return;
      if (!form.value.reportedIssue.trim()) {
        showToast(t("reparations.messages.issue_required"), "error");
        return;
      }
      if (props.isEdit && !isDraft.value) {
        await saveEdit();
      } else {
        if (!form.value.price || form.value.price <= 0) {
          form.value.price = totalCost.value;
        }
        paidAmount.value = form.value.price;
        showPaymentModal.value = true;
      }
    }
    async function saveDraft() {
      if (processing.value) return;
      processing.value = true;
      try {
        const body = {
          customerId: form.value.customerId || null,
          reportedIssue: form.value.reportedIssue || "Draft",
          diagnosis: form.value.diagnosis || null,
          repairNotes: form.value.repairNotes || null,
          laborCost: form.value.laborCost || 0,
          price: form.value.price || 0,
          isWarranty: form.value.isWarranty,
          status: "draft",
          items: form.value.items.filter((item) => item.name.trim()).map((item) => ({
            productId: item.productId || null,
            variantId: null,
            quantity: item.quantity || 1,
            unitCost: item.unitCost || 0
          }))
        };
        if (props.isEdit && props.reparation) {
          await $fetch(`/api/reparations/${props.reparation.id}`, { method: "PATCH", body });
          showToast(t("reparations.messages.draft_saved"), "success");
          navigateTo(`/admin/reparations/${props.reparation.id}`);
        } else {
          const res = await $fetch("/api/reparations", { method: "POST", body });
          showToast(t("reparations.messages.draft_saved"), "success");
          await navigateTo(`/admin/reparations/${res.id}`);
        }
      } catch (e) {
        showToast(e?.data?.message || e?.message || "Error saving draft", "error");
      } finally {
        processing.value = false;
      }
    }
    async function saveEdit() {
      if (processing.value) return;
      processing.value = true;
      try {
        const body = {
          customerId: form.value.customerId || null,
          reportedIssue: form.value.reportedIssue,
          diagnosis: form.value.diagnosis || null,
          repairNotes: form.value.repairNotes || null,
          laborCost: form.value.laborCost || 0,
          price: form.value.price || 0,
          isWarranty: form.value.isWarranty,
          items: form.value.items.filter((item) => item.name.trim()).map((item) => ({
            productId: item.productId || null,
            variantId: null,
            quantity: item.quantity || 1,
            unitCost: item.unitCost || 0
          }))
        };
        await $fetch(`/api/reparations/${props.reparation.id}`, { method: "PATCH", body });
        showToast(t("reparations.messages.updated"), "success");
        navigateTo(`/admin/reparations/${props.reparation.id}`);
      } catch (e) {
        showToast(e?.data?.message || e?.message || t("errors.server_error"), "error");
      } finally {
        processing.value = false;
      }
    }
    async function confirmReparation() {
      if (processing.value) return;
      processing.value = true;
      try {
        const actualDepositAmount = paymentType.value === "immediate" ? form.value.price || 0 : paidAmount.value || 0;
        const commonBody = {
          customerId: form.value.customerId || null,
          reportedIssue: form.value.reportedIssue,
          diagnosis: form.value.diagnosis || null,
          repairNotes: form.value.repairNotes || null,
          depositAmount: actualDepositAmount,
          laborCost: form.value.laborCost || 0,
          price: form.value.price || 0,
          isWarranty: form.value.isWarranty,
          paymentMethod: paymentMethod.value,
          paymentStatus: paymentType.value === "immediate" ? "paid" : paidAmount.value >= (form.value.price || 0) ? "paid" : paidAmount.value > 0 ? "partial" : "unpaid",
          items: form.value.items.filter((item) => item.name.trim()).map((item) => ({
            productId: item.productId || null,
            variantId: null,
            quantity: item.quantity || 1,
            unitCost: item.unitCost || 0
          }))
        };
        let targetId;
        if (isDraft.value && props.reparation) {
          commonBody.confirmDraft = true;
          await $fetch(`/api/reparations/${props.reparation.id}`, { method: "PATCH", body: commonBody });
          targetId = props.reparation.id;
        } else {
          console.log("Submitting reparation:", JSON.stringify(commonBody));
          const res = await $fetch("/api/reparations", { method: "POST", body: commonBody });
          console.log("Reparation created:", res);
          targetId = res.id;
        }
        showToast(
          paymentType.value === "immediate" ? t("reparations.messages.created_and_paid") : t("reparations.messages.created"),
          "success"
        );
        showPaymentModal.value = false;
        await navigateTo(`/admin/reparations/${targetId}`);
      } catch (e) {
        console.error("Reparation creation error:", e);
        const msg = e?.data?.message || e?.message || "Error creating reparation";
        showToast(msg, "error");
      } finally {
        processing.value = false;
      }
    }
    __expose({ submit, saveDraft });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = __nuxt_component_0$1;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-6" }, _attrs))}><div><label class="text-sm font-medium text-gray-700">${ssrInterpolate(_ctx.$t("reparations.fields.customer"))}</label><div class="relative mt-1">`);
      _push(ssrRenderComponent(__nuxt_component_3, {
        modelValue: form.value.customerSearchQuery,
        "onUpdate:modelValue": ($event) => form.value.customerSearchQuery = $event,
        placeholder: _ctx.$t("reparations.fields.select_customer"),
        onFocus: ($event) => showCustomerDropdown.value = true,
        onInput: ($event) => showCustomerDropdown.value = true
      }, null, _parent));
      if (showCustomerDropdown.value && filteredCustomers.value.length > 0) {
        _push(`<div class="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-48 overflow-auto"><!--[-->`);
        ssrRenderList(filteredCustomers.value, (customer) => {
          _push(`<div class="p-2 hover:bg-gray-50 cursor-pointer"><div class="font-medium text-sm">${ssrInterpolate(customer.name)}</div><div class="text-xs text-gray-500">${ssrInterpolate(customer.phone || customer.email || "")}</div></div>`);
        });
        _push(`<!--]--></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
      if (form.value.customerId) {
        _push(`<div class="mt-2 text-sm text-green-700"> Selected: ${ssrInterpolate(form.value.customerSearchQuery)} <button class="text-red-500 ml-2">Clear</button></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><div><label class="text-sm font-medium text-gray-700">${ssrInterpolate(_ctx.$t("reparations.fields.reported_issue"))} <span class="text-red-500">*</span></label><textarea${ssrRenderAttr("placeholder", _ctx.$t("reparations.fields.reported_issue_placeholder"))} class="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none" rows="3">${ssrInterpolate(form.value.reportedIssue)}</textarea></div><div><label class="text-sm font-medium text-gray-700">${ssrInterpolate(_ctx.$t("reparations.fields.diagnosis"))}</label><textarea${ssrRenderAttr("placeholder", _ctx.$t("reparations.fields.diagnosis_placeholder"))} class="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none" rows="3">${ssrInterpolate(form.value.diagnosis)}</textarea></div><div><label class="text-sm font-medium text-gray-700">${ssrInterpolate(_ctx.$t("reparations.fields.repair_notes"))}</label><textarea${ssrRenderAttr("placeholder", _ctx.$t("reparations.fields.repair_notes_placeholder"))} class="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none" rows="3">${ssrInterpolate(form.value.repairNotes)}</textarea></div><div><div class="flex items-center justify-between mb-2"><label class="text-sm font-medium text-gray-700">${ssrInterpolate(_ctx.$t("reparations.fields.parts"))}</label><button type="button" class="text-sm text-indigo-600 hover:text-indigo-700">${ssrInterpolate(_ctx.$t("reparations.fields.add_part"))}</button></div><div class="space-y-2"><!--[-->`);
      ssrRenderList(form.value.items, (item) => {
        _push(`<div class="grid grid-cols-12 gap-2 items-center p-2 border border-gray-200 rounded-lg"><div class="col-span-5 relative">`);
        _push(ssrRenderComponent(__nuxt_component_3, {
          modelValue: item.name,
          "onUpdate:modelValue": ($event) => item.name = $event,
          placeholder: _ctx.$t("reparations.fields.search_product"),
          onFocus: ($event) => showProductDropdown.value[item.id] = true,
          onInput: ($event) => showProductDropdown.value[item.id] = true
        }, null, _parent));
        if (showProductDropdown.value[item.id] && item.name && getFilteredProducts(item.name).length > 0) {
          _push(`<div class="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-40 overflow-auto"><!--[-->`);
          ssrRenderList(getFilteredProducts(item.name), (product) => {
            _push(`<div class="p-2 hover:bg-gray-50 cursor-pointer"><div class="font-medium text-sm">${ssrInterpolate(product.name)}</div><div class="text-xs text-gray-500">${ssrInterpolate(product.sku)}</div></div>`);
          });
          _push(`<!--]--></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div><div class="col-span-2">`);
        _push(ssrRenderComponent(__nuxt_component_3, {
          type: "number",
          modelValue: item.quantity,
          "onUpdate:modelValue": ($event) => item.quantity = $event,
          modelModifiers: { number: true },
          min: "1",
          placeholder: "Qty"
        }, null, _parent));
        _push(`</div><div class="col-span-2">`);
        _push(ssrRenderComponent(__nuxt_component_3, {
          type: "number",
          step: "0.01",
          modelValue: item.unitCost,
          "onUpdate:modelValue": ($event) => item.unitCost = $event,
          modelModifiers: { number: true },
          placeholder: "Cost"
        }, null, _parent));
        _push(`</div><div class="col-span-2 text-right font-medium text-sm">${ssrInterpolate(((item.unitCost || 0) * (item.quantity || 0)).toFixed(2))}</div><div class="col-span-1 text-center"><button type="button" class="text-red-500 hover:text-red-700">`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:x",
          class: "h-4 w-4"
        }, null, _parent));
        _push(`</button></div></div>`);
      });
      _push(`<!--]--></div></div><div class="grid grid-cols-3 gap-4 p-4 bg-gray-50 rounded-lg border border-gray-200"><div><label class="text-xs text-gray-600">${ssrInterpolate(_ctx.$t("reparations.fields.parts_cost"))}</label><div class="text-lg font-semibold text-gray-900">${ssrInterpolate(partsCost.value.toFixed(2))}</div></div><div><label class="text-xs text-gray-600">${ssrInterpolate(_ctx.$t("reparations.fields.labor_cost"))}</label>`);
      _push(ssrRenderComponent(__nuxt_component_3, {
        type: "number",
        step: "0.01",
        modelValue: form.value.laborCost,
        "onUpdate:modelValue": ($event) => form.value.laborCost = $event,
        modelModifiers: { number: true }
      }, null, _parent));
      _push(`</div><div><label class="text-xs text-gray-600">${ssrInterpolate(_ctx.$t("reparations.fields.total_cost"))}</label><div class="text-lg font-semibold text-gray-900">${ssrInterpolate(totalCost.value.toFixed(2))}</div></div></div><div><label class="text-sm font-medium text-gray-700">${ssrInterpolate(_ctx.$t("reparations.fields.price"))}</label><div class="mt-1 relative flex items-center gap-2"><div class="flex-1">`);
      _push(ssrRenderComponent(__nuxt_component_3, {
        type: "number",
        step: "0.01",
        min: "0",
        modelValue: form.value.price,
        "onUpdate:modelValue": ($event) => form.value.price = $event,
        modelModifiers: { number: true },
        placeholder: totalCost.value.toFixed(2),
        onInput: onPriceInput
      }, null, _parent));
      _push(`</div>`);
      if (priceManuallySet.value) {
        _push(`<button type="button" class="text-xs text-indigo-600 hover:text-indigo-800 whitespace-nowrap"${ssrRenderAttr("title", _ctx.$t("reparations.fields.reset_price"))}> ↻ Auto </button>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><p class="text-xs text-gray-500 mt-1">${ssrInterpolate(priceManuallySet.value ? _ctx.$t("reparations.fields.price_manual") : _ctx.$t("reparations.fields.price_hint"))}</p></div><div class="flex items-center gap-2"><input type="checkbox" id="isWarranty"${ssrIncludeBooleanAttr(Array.isArray(form.value.isWarranty) ? ssrLooseContain(form.value.isWarranty, null) : form.value.isWarranty) ? " checked" : ""} class="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"><label for="isWarranty" class="text-sm text-gray-700">${ssrInterpolate(_ctx.$t("reparations.fields.is_warranty"))}</label></div><div class="flex justify-end gap-3 pt-4 border-t">`);
      _push(ssrRenderComponent(__nuxt_component_2$1, {
        variant: "outline",
        onClick: ($event) => ("navigateTo" in _ctx ? _ctx.navigateTo : unref(navigateTo))(__props.isEdit ? `/admin/reparations/${__props.reparation.id}` : "/admin/reparations")
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(_ctx.$t("app.cancel"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(_ctx.$t("app.cancel")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      if (!__props.isEdit || isDraft.value) {
        _push(ssrRenderComponent(__nuxt_component_2$1, {
          variant: "outline",
          disabled: processing.value,
          onClick: saveDraft
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_component_Icon, {
                name: "lucide:save",
                class: "h-4 w-4 mr-2"
              }, null, _parent2, _scopeId));
              _push2(` ${ssrInterpolate(_ctx.$t("reparations.actions.save_draft"))}`);
            } else {
              return [
                createVNode(_component_Icon, {
                  name: "lucide:save",
                  class: "h-4 w-4 mr-2"
                }),
                createTextVNode(" " + toDisplayString(_ctx.$t("reparations.actions.save_draft")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(ssrRenderComponent(__nuxt_component_2$1, {
        disabled: processing.value,
        onClick: submit
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(processing.value ? _ctx.$t("app.loading") : isDraft.value ? _ctx.$t("reparations.actions.confirm_repair") : __props.isEdit ? _ctx.$t("app.save") : _ctx.$t("reparations.create"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(processing.value ? _ctx.$t("app.loading") : isDraft.value ? _ctx.$t("reparations.actions.confirm_repair") : __props.isEdit ? _ctx.$t("app.save") : _ctx.$t("reparations.create")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div>`);
      if (!__props.isEdit || isDraft.value) {
        _push(ssrRenderComponent(__nuxt_component_2$2, {
          open: showPaymentModal.value,
          "onUpdate:open": ($event) => showPaymentModal.value = $event,
          title: "Payment & Confirmation",
          size: "lg"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<div class="space-y-5"${_scopeId}><div class="bg-gray-50 rounded-lg p-4"${_scopeId}><div class="flex justify-between"${_scopeId}><span class="text-sm text-gray-500"${_scopeId}>Total Cost (parts + labor)</span><span class="text-sm font-semibold"${_scopeId}>${ssrInterpolate(totalCost.value.toFixed(2))}</span></div></div><div${_scopeId}><label class="block text-sm font-medium text-gray-700 mb-1"${_scopeId}>${ssrInterpolate(_ctx.$t("reparations.fields.price"))}</label><div class="flex items-center gap-2"${_scopeId}><input${ssrRenderAttr("value", form.value.price)} type="number" step="0.01" min="0" class="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-lg font-semibold"${ssrRenderAttr("placeholder", totalCost.value.toFixed(2))}${_scopeId}>`);
              if (priceManuallySet.value) {
                _push2(`<button type="button" class="text-xs text-indigo-600 hover:text-indigo-800 whitespace-nowrap"${_scopeId}> ↻ Auto </button>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div><p class="text-xs text-gray-500 mt-1"${_scopeId}>${ssrInterpolate(priceManuallySet.value ? _ctx.$t("reparations.fields.price_manual") : _ctx.$t("reparations.fields.price_hint"))}</p></div><div class="border rounded-lg overflow-hidden"${_scopeId}><div class="grid grid-cols-2"${_scopeId}><button type="button" class="${ssrRenderClass([
                "py-4 px-4 text-center transition-colors font-medium",
                paymentType.value === "immediate" ? "bg-green-500 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              ])}"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_Icon, {
                name: "lucide:banknote",
                class: "h-5 w-5 mx-auto mb-1"
              }, null, _parent2, _scopeId));
              _push2(`<div class="text-sm"${_scopeId}>Pay Now</div><div class="text-xs opacity-75"${_scopeId}>Full payment received</div></button><button type="button" class="${ssrRenderClass([
                "py-4 px-4 text-center transition-colors font-medium border-l",
                paymentType.value === "credit" ? "bg-orange-500 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              ])}"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_Icon, {
                name: "lucide:clock",
                class: "h-5 w-5 mx-auto mb-1"
              }, null, _parent2, _scopeId));
              _push2(`<div class="text-sm"${_scopeId}>Pay Later</div><div class="text-xs opacity-75"${_scopeId}>Partial or unpaid</div></button></div></div>`);
              if (paymentType.value === "immediate") {
                _push2(`<div class="bg-green-50 border border-green-200 rounded-lg p-4"${_scopeId}><div class="flex items-center gap-2 text-green-700 mb-2"${_scopeId}>`);
                _push2(ssrRenderComponent(_component_Icon, {
                  name: "lucide:check-circle",
                  class: "h-5 w-5"
                }, null, _parent2, _scopeId));
                _push2(`<span class="font-medium"${_scopeId}>Full Payment Received</span></div><p class="text-sm text-green-600"${_scopeId}> Amount: <strong${_scopeId}>${ssrInterpolate((form.value.price || 0).toFixed(2))}</strong></p><div class="mt-3"${_scopeId}><label class="block text-sm text-green-700 mb-1"${_scopeId}>Payment Method</label><select class="w-full border border-green-300 rounded-lg px-3 py-2 text-sm bg-white"${_scopeId}><!--[-->`);
                ssrRenderList(paymentMethods, (method) => {
                  _push2(`<option${ssrRenderAttr("value", method.value)}${ssrIncludeBooleanAttr(Array.isArray(paymentMethod.value) ? ssrLooseContain(paymentMethod.value, method.value) : ssrLooseEqual(paymentMethod.value, method.value)) ? " selected" : ""}${_scopeId}>${ssrInterpolate(method.label)}</option>`);
                });
                _push2(`<!--]--></select></div></div>`);
              } else {
                _push2(`<div class="bg-orange-50 border border-orange-200 rounded-lg p-4"${_scopeId}><div class="flex items-center gap-2 text-orange-700 mb-3"${_scopeId}>`);
                _push2(ssrRenderComponent(_component_Icon, {
                  name: "lucide:alert-circle",
                  class: "h-5 w-5"
                }, null, _parent2, _scopeId));
                _push2(`<span class="font-medium"${_scopeId}>Partial or Unpaid</span></div><div class="mb-3"${_scopeId}><label class="block text-sm text-orange-700 mb-1"${_scopeId}>Deposit Amount (optional)</label><input${ssrRenderAttr("value", paidAmount.value)} type="number" step="0.01" min="0"${ssrRenderAttr("max", form.value.price || 0)} class="w-full border border-orange-300 rounded-lg px-3 py-2 text-sm" placeholder="0.00"${_scopeId}></div>`);
                if (paidAmount.value > 0) {
                  _push2(`<div class="mb-3"${_scopeId}><label class="block text-sm text-orange-700 mb-1"${_scopeId}>Payment Method</label><select class="w-full border border-orange-300 rounded-lg px-3 py-2 text-sm bg-white"${_scopeId}><!--[-->`);
                  ssrRenderList(paymentMethods, (method) => {
                    _push2(`<option${ssrRenderAttr("value", method.value)}${ssrIncludeBooleanAttr(Array.isArray(paymentMethod.value) ? ssrLooseContain(paymentMethod.value, method.value) : ssrLooseEqual(paymentMethod.value, method.value)) ? " selected" : ""}${_scopeId}>${ssrInterpolate(method.label)}</option>`);
                  });
                  _push2(`<!--]--></select></div>`);
                } else {
                  _push2(`<!---->`);
                }
                _push2(`<div class="text-sm text-orange-600"${_scopeId}> Outstanding: <strong${_scopeId}>${ssrInterpolate(Math.max(0, (form.value.price || 0) - paidAmount.value).toFixed(2))}</strong></div></div>`);
              }
              _push2(`<div class="flex justify-end gap-3 pt-4"${_scopeId}>`);
              _push2(ssrRenderComponent(__nuxt_component_2$1, {
                variant: "outline",
                onClick: ($event) => showPaymentModal.value = false,
                disabled: processing.value
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(` Cancel `);
                  } else {
                    return [
                      createTextVNode(" Cancel ")
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(ssrRenderComponent(__nuxt_component_2$1, {
                onClick: confirmReparation,
                disabled: processing.value || !form.value.price || form.value.price <= 0
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    if (processing.value) {
                      _push3(ssrRenderComponent(_component_Icon, {
                        name: "lucide:loader-2",
                        class: "h-4 w-4 mr-2 animate-spin"
                      }, null, _parent3, _scopeId2));
                    } else {
                      _push3(`<!---->`);
                    }
                    _push3(` ${ssrInterpolate(paymentType.value === "immediate" ? "Confirm & Pay" : "Confirm")}`);
                  } else {
                    return [
                      processing.value ? (openBlock(), createBlock(_component_Icon, {
                        key: 0,
                        name: "lucide:loader-2",
                        class: "h-4 w-4 mr-2 animate-spin"
                      })) : createCommentVNode("", true),
                      createTextVNode(" " + toDisplayString(paymentType.value === "immediate" ? "Confirm & Pay" : "Confirm"), 1)
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(`</div></div>`);
            } else {
              return [
                createVNode("div", { class: "space-y-5" }, [
                  createVNode("div", { class: "bg-gray-50 rounded-lg p-4" }, [
                    createVNode("div", { class: "flex justify-between" }, [
                      createVNode("span", { class: "text-sm text-gray-500" }, "Total Cost (parts + labor)"),
                      createVNode("span", { class: "text-sm font-semibold" }, toDisplayString(totalCost.value.toFixed(2)), 1)
                    ])
                  ]),
                  createVNode("div", null, [
                    createVNode("label", { class: "block text-sm font-medium text-gray-700 mb-1" }, toDisplayString(_ctx.$t("reparations.fields.price")), 1),
                    createVNode("div", { class: "flex items-center gap-2" }, [
                      withDirectives(createVNode("input", {
                        "onUpdate:modelValue": ($event) => form.value.price = $event,
                        type: "number",
                        step: "0.01",
                        min: "0",
                        class: "flex-1 border border-gray-300 rounded-lg px-3 py-2 text-lg font-semibold",
                        placeholder: totalCost.value.toFixed(2),
                        onInput: onPriceInput
                      }, null, 40, ["onUpdate:modelValue", "placeholder"]), [
                        [
                          vModelText,
                          form.value.price,
                          void 0,
                          { number: true }
                        ]
                      ]),
                      priceManuallySet.value ? (openBlock(), createBlock("button", {
                        key: 0,
                        type: "button",
                        onClick: resetPriceToAuto,
                        class: "text-xs text-indigo-600 hover:text-indigo-800 whitespace-nowrap"
                      }, " ↻ Auto ")) : createCommentVNode("", true)
                    ]),
                    createVNode("p", { class: "text-xs text-gray-500 mt-1" }, toDisplayString(priceManuallySet.value ? _ctx.$t("reparations.fields.price_manual") : _ctx.$t("reparations.fields.price_hint")), 1)
                  ]),
                  createVNode("div", { class: "border rounded-lg overflow-hidden" }, [
                    createVNode("div", { class: "grid grid-cols-2" }, [
                      createVNode("button", {
                        type: "button",
                        class: [
                          "py-4 px-4 text-center transition-colors font-medium",
                          paymentType.value === "immediate" ? "bg-green-500 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                        ],
                        onClick: ($event) => paymentType.value = "immediate"
                      }, [
                        createVNode(_component_Icon, {
                          name: "lucide:banknote",
                          class: "h-5 w-5 mx-auto mb-1"
                        }),
                        createVNode("div", { class: "text-sm" }, "Pay Now"),
                        createVNode("div", { class: "text-xs opacity-75" }, "Full payment received")
                      ], 10, ["onClick"]),
                      createVNode("button", {
                        type: "button",
                        class: [
                          "py-4 px-4 text-center transition-colors font-medium border-l",
                          paymentType.value === "credit" ? "bg-orange-500 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                        ],
                        onClick: ($event) => paymentType.value = "credit"
                      }, [
                        createVNode(_component_Icon, {
                          name: "lucide:clock",
                          class: "h-5 w-5 mx-auto mb-1"
                        }),
                        createVNode("div", { class: "text-sm" }, "Pay Later"),
                        createVNode("div", { class: "text-xs opacity-75" }, "Partial or unpaid")
                      ], 10, ["onClick"])
                    ])
                  ]),
                  paymentType.value === "immediate" ? (openBlock(), createBlock("div", {
                    key: 0,
                    class: "bg-green-50 border border-green-200 rounded-lg p-4"
                  }, [
                    createVNode("div", { class: "flex items-center gap-2 text-green-700 mb-2" }, [
                      createVNode(_component_Icon, {
                        name: "lucide:check-circle",
                        class: "h-5 w-5"
                      }),
                      createVNode("span", { class: "font-medium" }, "Full Payment Received")
                    ]),
                    createVNode("p", { class: "text-sm text-green-600" }, [
                      createTextVNode(" Amount: "),
                      createVNode("strong", null, toDisplayString((form.value.price || 0).toFixed(2)), 1)
                    ]),
                    createVNode("div", { class: "mt-3" }, [
                      createVNode("label", { class: "block text-sm text-green-700 mb-1" }, "Payment Method"),
                      withDirectives(createVNode("select", {
                        "onUpdate:modelValue": ($event) => paymentMethod.value = $event,
                        class: "w-full border border-green-300 rounded-lg px-3 py-2 text-sm bg-white"
                      }, [
                        (openBlock(), createBlock(Fragment, null, renderList(paymentMethods, (method) => {
                          return createVNode("option", {
                            key: method.value,
                            value: method.value
                          }, toDisplayString(method.label), 9, ["value"]);
                        }), 64))
                      ], 8, ["onUpdate:modelValue"]), [
                        [vModelSelect, paymentMethod.value]
                      ])
                    ])
                  ])) : (openBlock(), createBlock("div", {
                    key: 1,
                    class: "bg-orange-50 border border-orange-200 rounded-lg p-4"
                  }, [
                    createVNode("div", { class: "flex items-center gap-2 text-orange-700 mb-3" }, [
                      createVNode(_component_Icon, {
                        name: "lucide:alert-circle",
                        class: "h-5 w-5"
                      }),
                      createVNode("span", { class: "font-medium" }, "Partial or Unpaid")
                    ]),
                    createVNode("div", { class: "mb-3" }, [
                      createVNode("label", { class: "block text-sm text-orange-700 mb-1" }, "Deposit Amount (optional)"),
                      withDirectives(createVNode("input", {
                        "onUpdate:modelValue": ($event) => paidAmount.value = $event,
                        type: "number",
                        step: "0.01",
                        min: "0",
                        max: form.value.price || 0,
                        class: "w-full border border-orange-300 rounded-lg px-3 py-2 text-sm",
                        placeholder: "0.00"
                      }, null, 8, ["onUpdate:modelValue", "max"]), [
                        [
                          vModelText,
                          paidAmount.value,
                          void 0,
                          { number: true }
                        ]
                      ])
                    ]),
                    paidAmount.value > 0 ? (openBlock(), createBlock("div", {
                      key: 0,
                      class: "mb-3"
                    }, [
                      createVNode("label", { class: "block text-sm text-orange-700 mb-1" }, "Payment Method"),
                      withDirectives(createVNode("select", {
                        "onUpdate:modelValue": ($event) => paymentMethod.value = $event,
                        class: "w-full border border-orange-300 rounded-lg px-3 py-2 text-sm bg-white"
                      }, [
                        (openBlock(), createBlock(Fragment, null, renderList(paymentMethods, (method) => {
                          return createVNode("option", {
                            key: method.value,
                            value: method.value
                          }, toDisplayString(method.label), 9, ["value"]);
                        }), 64))
                      ], 8, ["onUpdate:modelValue"]), [
                        [vModelSelect, paymentMethod.value]
                      ])
                    ])) : createCommentVNode("", true),
                    createVNode("div", { class: "text-sm text-orange-600" }, [
                      createTextVNode(" Outstanding: "),
                      createVNode("strong", null, toDisplayString(Math.max(0, (form.value.price || 0) - paidAmount.value).toFixed(2)), 1)
                    ])
                  ])),
                  createVNode("div", { class: "flex justify-end gap-3 pt-4" }, [
                    createVNode(__nuxt_component_2$1, {
                      variant: "outline",
                      onClick: ($event) => showPaymentModal.value = false,
                      disabled: processing.value
                    }, {
                      default: withCtx(() => [
                        createTextVNode(" Cancel ")
                      ]),
                      _: 1
                    }, 8, ["onClick", "disabled"]),
                    createVNode(__nuxt_component_2$1, {
                      onClick: confirmReparation,
                      disabled: processing.value || !form.value.price || form.value.price <= 0
                    }, {
                      default: withCtx(() => [
                        processing.value ? (openBlock(), createBlock(_component_Icon, {
                          key: 0,
                          name: "lucide:loader-2",
                          class: "h-4 w-4 mr-2 animate-spin"
                        })) : createCommentVNode("", true),
                        createTextVNode(" " + toDisplayString(paymentType.value === "immediate" ? "Confirm & Pay" : "Confirm"), 1)
                      ]),
                      _: 1
                    }, 8, ["disabled"])
                  ])
                ])
              ];
            }
          }),
          _: 1
        }, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/reparations/ReparationForm.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const __nuxt_component_2 = Object.assign(_sfc_main, { __name: "ReparationsReparationForm" });

export { __nuxt_component_2 as _ };
//# sourceMappingURL=ReparationForm-s0DLesLL.mjs.map
