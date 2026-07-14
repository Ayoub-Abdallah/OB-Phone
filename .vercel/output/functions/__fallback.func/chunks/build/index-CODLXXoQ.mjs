import { a as useI18n, e as useFetch, _ as __nuxt_component_0$1 } from './server.mjs';
import { _ as __nuxt_component_2 } from './DataTable-BMq6H2RQ.mjs';
import { _ as __nuxt_component_2$1 } from './Modal-BZU919_X.mjs';
import { _ as __nuxt_component_3 } from './Input-Bp6KAjVT.mjs';
import { defineComponent, withAsyncContext, ref, reactive, computed, mergeProps, unref, withCtx, createVNode, createBlock, openBlock, toDisplayString, isRef, withModifiers, createTextVNode, withDirectives, vModelCheckbox, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderComponent, ssrIncludeBooleanAttr, ssrLooseContain } from 'vue/server-renderer';
import { u as useToast } from './useToast-isk-SqHT.mjs';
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

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const { t } = useI18n();
    const toast = useToast();
    const { data: taxes, pending, refresh } = ([__temp, __restore] = withAsyncContext(() => useFetch("/api/taxes", "$0aF2ngmPBV")), __temp = await __temp, __restore(), __temp);
    const isModalOpen = ref(false);
    const editingTax = ref(null);
    const form = reactive({
      name: "",
      rate: 20,
      isDefault: false
    });
    const columns = computed(() => [
      { key: "name", label: t("taxes.tax_name") },
      { key: "rate", label: t("taxes.tax_rate"), class: "text-right" },
      { key: "default", label: t("taxes.is_default") },
      { key: "actions", label: "", class: "w-20" }
    ]);
    function openEditModal(tax) {
      editingTax.value = tax;
      Object.assign(form, {
        name: tax.name,
        rate: tax.rate * 100,
        isDefault: tax.isDefault ?? false
      });
      isModalOpen.value = true;
    }
    async function saveTax() {
      try {
        const payload = {
          ...form,
          rate: form.rate / 100
        };
        if (editingTax.value) {
          await $fetch(`/api/taxes/${editingTax.value.id}`, {
            method: "PUT",
            body: payload
          });
          toast.success(t("taxes.tax_updated"));
        } else {
          await $fetch("/api/taxes", {
            method: "POST",
            body: payload
          });
          toast.success(t("taxes.tax_created"));
        }
        isModalOpen.value = false;
        refresh();
      } catch (error) {
        toast.error(t("errors.generic"));
        console.error("Failed to save tax:", error);
      }
    }
    async function deleteTax(id) {
      if (!confirm(t("taxes.confirm_delete"))) return;
      try {
        await $fetch(`/api/taxes/${id}`, { method: "DELETE" });
        toast.success(t("taxes.tax_deleted"));
        refresh();
      } catch (error) {
        toast.error(t("errors.generic"));
        console.error("Failed to delete tax:", error);
      }
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = __nuxt_component_0$1;
      const _component_UiDataTable = __nuxt_component_2;
      const _component_UiModal = __nuxt_component_2$1;
      const _component_UiInput = __nuxt_component_3;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-4" }, _attrs))}><div class="flex items-center justify-between"><div><h1 class="text-lg font-semibold text-gray-900">${ssrInterpolate(unref(t)("taxes.title"))}</h1><p class="text-xs text-gray-500">${ssrInterpolate(unref(t)("taxes.description"))}</p></div><button class="btn-primary">`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:plus",
        class: "h-3.5 w-3.5"
      }, null, _parent));
      _push(` ${ssrInterpolate(unref(t)("app.add"))}</button></div><div class="card overflow-hidden">`);
      _push(ssrRenderComponent(_component_UiDataTable, {
        columns: unref(columns),
        data: unref(taxes) || [],
        loading: unref(pending),
        "empty-title": unref(t)("taxes.no_taxes"),
        "empty-description": unref(t)("taxes.no_taxes_description")
      }, {
        name: withCtx(({ item }, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<p class="text-xs font-medium text-gray-900"${_scopeId}>${ssrInterpolate(item.name)}</p>`);
          } else {
            return [
              createVNode("p", { class: "text-xs font-medium text-gray-900" }, toDisplayString(item.name), 1)
            ];
          }
        }),
        rate: withCtx(({ item }, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span class="font-mono text-xs font-medium tabular-nums"${_scopeId}>${ssrInterpolate((item.rate * 100).toFixed(1))}%</span>`);
          } else {
            return [
              createVNode("span", { class: "font-mono text-xs font-medium tabular-nums" }, toDisplayString((item.rate * 100).toFixed(1)) + "%", 1)
            ];
          }
        }),
        default: withCtx(({ item }, _push2, _parent2, _scopeId) => {
          if (_push2) {
            if (item.isDefault) {
              _push2(`<span class="badge badge-success"${_scopeId}>${ssrInterpolate(unref(t)("taxes.is_default"))}</span>`);
            } else {
              _push2(`<span class="text-gray-400"${_scopeId}>—</span>`);
            }
          } else {
            return [
              item.isDefault ? (openBlock(), createBlock("span", {
                key: 0,
                class: "badge badge-success"
              }, toDisplayString(unref(t)("taxes.is_default")), 1)) : (openBlock(), createBlock("span", {
                key: 1,
                class: "text-gray-400"
              }, "—"))
            ];
          }
        }),
        actions: withCtx(({ item }, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="flex justify-end gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity"${_scopeId}><button class="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded transition-colors" aria-label="Edit"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_Icon, {
              name: "lucide:pencil",
              class: "h-3.5 w-3.5"
            }, null, _parent2, _scopeId));
            _push2(`</button><button class="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors" aria-label="Delete"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_Icon, {
              name: "lucide:trash-2",
              class: "h-3.5 w-3.5"
            }, null, _parent2, _scopeId));
            _push2(`</button></div>`);
          } else {
            return [
              createVNode("div", { class: "flex justify-end gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity" }, [
                createVNode("button", {
                  class: "p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded transition-colors",
                  onClick: ($event) => openEditModal(item),
                  "aria-label": "Edit"
                }, [
                  createVNode(_component_Icon, {
                    name: "lucide:pencil",
                    class: "h-3.5 w-3.5"
                  })
                ], 8, ["onClick"]),
                createVNode("button", {
                  class: "p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors",
                  onClick: ($event) => deleteTax(item.id),
                  "aria-label": "Delete"
                }, [
                  createVNode(_component_Icon, {
                    name: "lucide:trash-2",
                    class: "h-3.5 w-3.5"
                  })
                ], 8, ["onClick"])
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div>`);
      _push(ssrRenderComponent(_component_UiModal, {
        open: unref(isModalOpen),
        "onUpdate:open": ($event) => isRef(isModalOpen) ? isModalOpen.value = $event : null,
        title: unref(editingTax) ? unref(t)("taxes.edit_tax") : unref(t)("taxes.add_tax")
      }, {
        footer: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<button type="button" class="btn-secondary"${_scopeId}>${ssrInterpolate(unref(t)("app.cancel"))}</button><button type="submit" form="tax-form" class="btn-primary"${_scopeId}>${ssrInterpolate(unref(editingTax) ? unref(t)("app.save") : unref(t)("app.create"))}</button>`);
          } else {
            return [
              createVNode("button", {
                type: "button",
                class: "btn-secondary",
                onClick: ($event) => isModalOpen.value = false
              }, toDisplayString(unref(t)("app.cancel")), 9, ["onClick"]),
              createVNode("button", {
                type: "submit",
                form: "tax-form",
                class: "btn-primary"
              }, toDisplayString(unref(editingTax) ? unref(t)("app.save") : unref(t)("app.create")), 1)
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<form id="tax-form" class="space-y-4"${_scopeId}><div${_scopeId}><label class="label"${_scopeId}>${ssrInterpolate(unref(t)("taxes.tax_name"))} <span class="text-red-500"${_scopeId}>*</span></label>`);
            _push2(ssrRenderComponent(_component_UiInput, {
              modelValue: unref(form).name,
              "onUpdate:modelValue": ($event) => unref(form).name = $event,
              placeholder: unref(t)("taxes.tax_name"),
              autofocus: ""
            }, null, _parent2, _scopeId));
            _push2(`</div><div${_scopeId}><label class="label"${_scopeId}>${ssrInterpolate(unref(t)("taxes.tax_rate"))}</label>`);
            _push2(ssrRenderComponent(_component_UiInput, {
              modelValue: unref(form).rate,
              "onUpdate:modelValue": ($event) => unref(form).rate = $event,
              modelModifiers: { number: true },
              type: "number",
              step: "0.1",
              min: "0",
              max: "100"
            }, null, _parent2, _scopeId));
            _push2(`</div><div class="flex items-center gap-2"${_scopeId}><input id="isDefault"${ssrIncludeBooleanAttr(Array.isArray(unref(form).isDefault) ? ssrLooseContain(unref(form).isDefault, null) : unref(form).isDefault) ? " checked" : ""} type="checkbox" class="h-4 w-4 rounded border-gray-300"${_scopeId}><label for="isDefault" class="text-xs text-gray-600"${_scopeId}>${ssrInterpolate(unref(t)("taxes.is_default"))}</label></div></form>`);
          } else {
            return [
              createVNode("form", {
                id: "tax-form",
                class: "space-y-4",
                onSubmit: withModifiers(saveTax, ["prevent"])
              }, [
                createVNode("div", null, [
                  createVNode("label", { class: "label" }, [
                    createTextVNode(toDisplayString(unref(t)("taxes.tax_name")) + " ", 1),
                    createVNode("span", { class: "text-red-500" }, "*")
                  ]),
                  createVNode(_component_UiInput, {
                    modelValue: unref(form).name,
                    "onUpdate:modelValue": ($event) => unref(form).name = $event,
                    placeholder: unref(t)("taxes.tax_name"),
                    autofocus: ""
                  }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
                ]),
                createVNode("div", null, [
                  createVNode("label", { class: "label" }, toDisplayString(unref(t)("taxes.tax_rate")), 1),
                  createVNode(_component_UiInput, {
                    modelValue: unref(form).rate,
                    "onUpdate:modelValue": ($event) => unref(form).rate = $event,
                    modelModifiers: { number: true },
                    type: "number",
                    step: "0.1",
                    min: "0",
                    max: "100"
                  }, null, 8, ["modelValue", "onUpdate:modelValue"])
                ]),
                createVNode("div", { class: "flex items-center gap-2" }, [
                  withDirectives(createVNode("input", {
                    id: "isDefault",
                    "onUpdate:modelValue": ($event) => unref(form).isDefault = $event,
                    type: "checkbox",
                    class: "h-4 w-4 rounded border-gray-300"
                  }, null, 8, ["onUpdate:modelValue"]), [
                    [vModelCheckbox, unref(form).isDefault]
                  ]),
                  createVNode("label", {
                    for: "isDefault",
                    class: "text-xs text-gray-600"
                  }, toDisplayString(unref(t)("taxes.is_default")), 1)
                ])
              ], 32)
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/taxes/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=index-CODLXXoQ.mjs.map
