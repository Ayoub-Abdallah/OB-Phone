import { a as useI18n, e as useFetch, _ as __nuxt_component_0$1 } from './server.mjs';
import { _ as __nuxt_component_2 } from './DataTable-BMq6H2RQ.mjs';
import { _ as __nuxt_component_2$1 } from './Modal-BZU919_X.mjs';
import { _ as __nuxt_component_3 } from './Input-Bp6KAjVT.mjs';
import { defineComponent, withAsyncContext, ref, reactive, computed, mergeProps, unref, withCtx, createVNode, toDisplayString, createBlock, openBlock, createCommentVNode, createTextVNode, isRef, withModifiers, withDirectives, vModelText, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderComponent, ssrRenderClass, ssrRenderAttr, ssrIncludeBooleanAttr } from 'vue/server-renderer';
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
    const { data: suppliers, pending, refresh } = ([__temp, __restore] = withAsyncContext(() => useFetch("/api/suppliers", "$2grW5977fB")), __temp = await __temp, __restore(), __temp);
    const isModalOpen = ref(false);
    const editingSupplier = ref(null);
    const isSubmitting = ref(false);
    const form = reactive({
      name: "",
      email: "",
      phone: "",
      address: "",
      city: "",
      postalCode: "",
      country: "France",
      notes: ""
    });
    const columns = computed(() => [
      { key: "name", label: t("suppliers.supplier_name") },
      { key: "contact", label: t("suppliers.email") },
      { key: "location", label: t("suppliers.city") },
      { key: "status", label: t("app.status") },
      { key: "actions", label: "", class: "w-24" }
    ]);
    function openEditModal(supplier) {
      editingSupplier.value = supplier;
      Object.assign(form, {
        name: supplier.name,
        email: supplier.email || "",
        phone: supplier.phone || "",
        address: supplier.address || "",
        city: supplier.city || "",
        postalCode: supplier.postalCode || "",
        country: supplier.country || "France",
        notes: supplier.notes || ""
      });
      isModalOpen.value = true;
    }
    async function saveSupplier() {
      if (!form.name.trim()) {
        toast.warning("Please enter a supplier name");
        return;
      }
      isSubmitting.value = true;
      try {
        if (editingSupplier.value) {
          await $fetch(`/api/suppliers/${editingSupplier.value.id}`, {
            method: "PUT",
            body: form
          });
          toast.success("Supplier updated successfully");
        } else {
          await $fetch("/api/suppliers", {
            method: "POST",
            body: form
          });
          toast.success("Supplier added successfully");
        }
        isModalOpen.value = false;
        refresh();
      } catch (error) {
        console.error("Failed to save supplier:", error);
        toast.error("Failed to save supplier");
      } finally {
        isSubmitting.value = false;
      }
    }
    async function deleteSupplier(id, name) {
      if (!confirm(`Are you sure you want to delete "${name}"?`)) return;
      try {
        await $fetch(`/api/suppliers/${id}`, { method: "DELETE" });
        toast.success("Supplier deleted successfully");
        refresh();
      } catch (error) {
        console.error("Failed to delete supplier:", error);
        toast.error("Failed to delete supplier");
      }
    }
    const totalSuppliers = computed(() => suppliers.value?.length ?? 0);
    const activeSuppliers = computed(
      () => suppliers.value?.filter((s) => s.isActive).length ?? 0
    );
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = __nuxt_component_0$1;
      const _component_UiDataTable = __nuxt_component_2;
      const _component_UiModal = __nuxt_component_2$1;
      const _component_UiInput = __nuxt_component_3;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-4" }, _attrs))}><div class="flex items-center justify-between"><div><h1 class="text-lg font-semibold text-gray-900">${ssrInterpolate(unref(t)("suppliers.title"))}</h1><p class="text-xs text-gray-500">${ssrInterpolate(unref(t)("suppliers.description"))}</p></div><button class="btn-primary">`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:plus",
        class: "h-3.5 w-3.5"
      }, null, _parent));
      _push(` ${ssrInterpolate(unref(t)("app.add"))}</button></div><div class="flex gap-3"><div class="flex items-center gap-2 rounded border border-gray-200 bg-white px-3 py-1.5">`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:truck",
        class: "h-3.5 w-3.5 text-gray-400"
      }, null, _parent));
      _push(`<span class="text-xs"><span class="font-medium font-mono">${ssrInterpolate(unref(totalSuppliers))}</span><span class="text-gray-500"> total</span></span></div><div class="flex items-center gap-2 rounded border border-green-200 bg-green-50 px-3 py-1.5">`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:check-circle",
        class: "h-3.5 w-3.5 text-green-600"
      }, null, _parent));
      _push(`<span class="text-xs"><span class="font-medium font-mono text-green-700">${ssrInterpolate(unref(activeSuppliers))}</span><span class="text-green-600"> active</span></span></div></div><div class="card overflow-hidden">`);
      _push(ssrRenderComponent(_component_UiDataTable, {
        columns: unref(columns),
        data: unref(suppliers) || [],
        loading: unref(pending),
        "empty-title": unref(t)("suppliers.no_suppliers"),
        "empty-description": unref(t)("suppliers.no_suppliers_description"),
        "empty-icon": "lucide:truck",
        hoverable: ""
      }, {
        name: withCtx(({ item }, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="flex items-center gap-2.5"${_scopeId}><div class="flex h-7 w-7 items-center justify-center rounded bg-gray-100"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_Icon, {
              name: "lucide:building-2",
              class: "h-3.5 w-3.5 text-gray-500"
            }, null, _parent2, _scopeId));
            _push2(`</div><div${_scopeId}><p class="text-xs font-medium text-gray-900"${_scopeId}>${ssrInterpolate(item.name)}</p>`);
            if (item.notes) {
              _push2(`<p class="max-w-[180px] truncate text-xs text-gray-500"${_scopeId}>${ssrInterpolate(item.notes)}</p>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div></div>`);
          } else {
            return [
              createVNode("div", { class: "flex items-center gap-2.5" }, [
                createVNode("div", { class: "flex h-7 w-7 items-center justify-center rounded bg-gray-100" }, [
                  createVNode(_component_Icon, {
                    name: "lucide:building-2",
                    class: "h-3.5 w-3.5 text-gray-500"
                  })
                ]),
                createVNode("div", null, [
                  createVNode("p", { class: "text-xs font-medium text-gray-900" }, toDisplayString(item.name), 1),
                  item.notes ? (openBlock(), createBlock("p", {
                    key: 0,
                    class: "max-w-[180px] truncate text-xs text-gray-500"
                  }, toDisplayString(item.notes), 1)) : createCommentVNode("", true)
                ])
              ])
            ];
          }
        }),
        contact: withCtx(({ item }, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="space-y-0.5"${_scopeId}>`);
            if (item.email) {
              _push2(`<p class="flex items-center gap-1.5 text-xs text-gray-500"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_Icon, {
                name: "lucide:mail",
                class: "h-3 w-3"
              }, null, _parent2, _scopeId));
              _push2(` ${ssrInterpolate(item.email)}</p>`);
            } else {
              _push2(`<!---->`);
            }
            if (item.phone) {
              _push2(`<p class="flex items-center gap-1.5 text-xs text-gray-500"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_Icon, {
                name: "lucide:phone",
                class: "h-3 w-3"
              }, null, _parent2, _scopeId));
              _push2(` ${ssrInterpolate(item.phone)}</p>`);
            } else {
              _push2(`<!---->`);
            }
            if (!item.email && !item.phone) {
              _push2(`<span class="text-gray-400"${_scopeId}>—</span>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div>`);
          } else {
            return [
              createVNode("div", { class: "space-y-0.5" }, [
                item.email ? (openBlock(), createBlock("p", {
                  key: 0,
                  class: "flex items-center gap-1.5 text-xs text-gray-500"
                }, [
                  createVNode(_component_Icon, {
                    name: "lucide:mail",
                    class: "h-3 w-3"
                  }),
                  createTextVNode(" " + toDisplayString(item.email), 1)
                ])) : createCommentVNode("", true),
                item.phone ? (openBlock(), createBlock("p", {
                  key: 1,
                  class: "flex items-center gap-1.5 text-xs text-gray-500"
                }, [
                  createVNode(_component_Icon, {
                    name: "lucide:phone",
                    class: "h-3 w-3"
                  }),
                  createTextVNode(" " + toDisplayString(item.phone), 1)
                ])) : createCommentVNode("", true),
                !item.email && !item.phone ? (openBlock(), createBlock("span", {
                  key: 2,
                  class: "text-gray-400"
                }, "—")) : createCommentVNode("", true)
              ])
            ];
          }
        }),
        location: withCtx(({ item }, _push2, _parent2, _scopeId) => {
          if (_push2) {
            if (item.city || item.country) {
              _push2(`<div class="flex items-center gap-1.5"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_Icon, {
                name: "lucide:map-pin",
                class: "h-3 w-3 text-gray-400"
              }, null, _parent2, _scopeId));
              _push2(`<div${_scopeId}><p class="text-xs text-gray-600"${_scopeId}>${ssrInterpolate([item.city, item.country].filter(Boolean).join(", "))}</p>`);
              if (item.postalCode) {
                _push2(`<p class="text-xs text-gray-400"${_scopeId}>${ssrInterpolate(item.postalCode)}</p>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div></div>`);
            } else {
              _push2(`<span class="text-gray-400"${_scopeId}>—</span>`);
            }
          } else {
            return [
              item.city || item.country ? (openBlock(), createBlock("div", {
                key: 0,
                class: "flex items-center gap-1.5"
              }, [
                createVNode(_component_Icon, {
                  name: "lucide:map-pin",
                  class: "h-3 w-3 text-gray-400"
                }),
                createVNode("div", null, [
                  createVNode("p", { class: "text-xs text-gray-600" }, toDisplayString([item.city, item.country].filter(Boolean).join(", ")), 1),
                  item.postalCode ? (openBlock(), createBlock("p", {
                    key: 0,
                    class: "text-xs text-gray-400"
                  }, toDisplayString(item.postalCode), 1)) : createCommentVNode("", true)
                ])
              ])) : (openBlock(), createBlock("span", {
                key: 1,
                class: "text-gray-400"
              }, "—"))
            ];
          }
        }),
        status: withCtx(({ item }, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span class="${ssrRenderClass(["badge", item.isActive ? "badge-success" : "badge"])}"${_scopeId}>${ssrInterpolate(item.isActive ? "Active" : "Inactive")}</span>`);
          } else {
            return [
              createVNode("span", {
                class: ["badge", item.isActive ? "badge-success" : "badge"]
              }, toDisplayString(item.isActive ? "Active" : "Inactive"), 3)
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
                  onClick: ($event) => deleteSupplier(item.id, item.name),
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
        title: unref(editingSupplier) ? unref(t)("suppliers.edit_supplier_title") : unref(t)("suppliers.new_supplier"),
        size: "lg"
      }, {
        footer: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<button type="button" class="btn-secondary"${ssrIncludeBooleanAttr(unref(isSubmitting)) ? " disabled" : ""}${_scopeId}>${ssrInterpolate(unref(t)("common.cancel"))}</button><button type="submit" form="supplier-form" class="btn-primary"${ssrIncludeBooleanAttr(unref(isSubmitting)) ? " disabled" : ""}${_scopeId}>`);
            if (unref(isSubmitting)) {
              _push2(ssrRenderComponent(_component_Icon, {
                name: "lucide:loader-2",
                class: "h-3.5 w-3.5 animate-spin"
              }, null, _parent2, _scopeId));
            } else {
              _push2(`<!---->`);
            }
            _push2(` ${ssrInterpolate(unref(editingSupplier) ? unref(t)("common.update") : unref(t)("common.add"))}</button>`);
          } else {
            return [
              createVNode("button", {
                type: "button",
                class: "btn-secondary",
                disabled: unref(isSubmitting),
                onClick: ($event) => isModalOpen.value = false
              }, toDisplayString(unref(t)("common.cancel")), 9, ["disabled", "onClick"]),
              createVNode("button", {
                type: "submit",
                form: "supplier-form",
                class: "btn-primary",
                disabled: unref(isSubmitting)
              }, [
                unref(isSubmitting) ? (openBlock(), createBlock(_component_Icon, {
                  key: 0,
                  name: "lucide:loader-2",
                  class: "h-3.5 w-3.5 animate-spin"
                })) : createCommentVNode("", true),
                createTextVNode(" " + toDisplayString(unref(editingSupplier) ? unref(t)("common.update") : unref(t)("common.add")), 1)
              ], 8, ["disabled"])
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<form id="supplier-form" class="space-y-4"${_scopeId}><div class="rounded border border-gray-200 bg-gray-50 p-3"${_scopeId}><h3 class="mb-3 flex items-center gap-1.5 text-xs font-medium text-gray-700 uppercase tracking-wide"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_Icon, {
              name: "lucide:building-2",
              class: "h-3.5 w-3.5"
            }, null, _parent2, _scopeId));
            _push2(` ${ssrInterpolate(unref(t)("suppliers.basic_info"))}</h3><div${_scopeId}><label class="label"${_scopeId}>${ssrInterpolate(unref(t)("common.name"))} <span class="text-red-500"${_scopeId}>*</span></label>`);
            _push2(ssrRenderComponent(_component_UiInput, {
              modelValue: unref(form).name,
              "onUpdate:modelValue": ($event) => unref(form).name = $event,
              placeholder: unref(t)("suppliers.supplier_name"),
              autofocus: ""
            }, null, _parent2, _scopeId));
            _push2(`</div></div><div class="rounded border border-gray-200 bg-gray-50 p-3"${_scopeId}><h3 class="mb-3 flex items-center gap-1.5 text-xs font-medium text-gray-700 uppercase tracking-wide"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_Icon, {
              name: "lucide:contact",
              class: "h-3.5 w-3.5"
            }, null, _parent2, _scopeId));
            _push2(` ${ssrInterpolate(unref(t)("suppliers.contact_info"))}</h3><div class="grid gap-3 sm:grid-cols-2"${_scopeId}><div${_scopeId}><label class="label"${_scopeId}>${ssrInterpolate(unref(t)("suppliers.email"))}</label>`);
            _push2(ssrRenderComponent(_component_UiInput, {
              modelValue: unref(form).email,
              "onUpdate:modelValue": ($event) => unref(form).email = $event,
              type: "email",
              placeholder: "email@supplier.com"
            }, null, _parent2, _scopeId));
            _push2(`</div><div${_scopeId}><label class="label"${_scopeId}>${ssrInterpolate(unref(t)("suppliers.phone"))}</label>`);
            _push2(ssrRenderComponent(_component_UiInput, {
              modelValue: unref(form).phone,
              "onUpdate:modelValue": ($event) => unref(form).phone = $event,
              placeholder: "+33 1 23 45 67 89"
            }, null, _parent2, _scopeId));
            _push2(`</div></div></div><div class="rounded border border-gray-200 bg-gray-50 p-3"${_scopeId}><h3 class="mb-3 flex items-center gap-1.5 text-xs font-medium text-gray-700 uppercase tracking-wide"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_Icon, {
              name: "lucide:map-pin",
              class: "h-3.5 w-3.5"
            }, null, _parent2, _scopeId));
            _push2(` ${ssrInterpolate(unref(t)("suppliers.address_info"))}</h3><div class="space-y-3"${_scopeId}><div${_scopeId}><label class="label"${_scopeId}>${ssrInterpolate(unref(t)("suppliers.street"))}</label>`);
            _push2(ssrRenderComponent(_component_UiInput, {
              modelValue: unref(form).address,
              "onUpdate:modelValue": ($event) => unref(form).address = $event,
              placeholder: unref(t)("suppliers.street_placeholder")
            }, null, _parent2, _scopeId));
            _push2(`</div><div class="grid gap-3 sm:grid-cols-3"${_scopeId}><div${_scopeId}><label class="label"${_scopeId}>${ssrInterpolate(unref(t)("suppliers.city"))}</label>`);
            _push2(ssrRenderComponent(_component_UiInput, {
              modelValue: unref(form).city,
              "onUpdate:modelValue": ($event) => unref(form).city = $event,
              placeholder: unref(t)("suppliers.city")
            }, null, _parent2, _scopeId));
            _push2(`</div><div${_scopeId}><label class="label"${_scopeId}>${ssrInterpolate(unref(t)("suppliers.postal_code"))}</label>`);
            _push2(ssrRenderComponent(_component_UiInput, {
              modelValue: unref(form).postalCode,
              "onUpdate:modelValue": ($event) => unref(form).postalCode = $event,
              placeholder: unref(t)("suppliers.postal_code")
            }, null, _parent2, _scopeId));
            _push2(`</div><div${_scopeId}><label class="label"${_scopeId}>${ssrInterpolate(unref(t)("suppliers.country"))}</label>`);
            _push2(ssrRenderComponent(_component_UiInput, {
              modelValue: unref(form).country,
              "onUpdate:modelValue": ($event) => unref(form).country = $event,
              placeholder: unref(t)("suppliers.country")
            }, null, _parent2, _scopeId));
            _push2(`</div></div></div></div><div${_scopeId}><label class="label"${_scopeId}>${ssrInterpolate(unref(t)("suppliers.notes"))}</label><textarea class="input min-h-[60px] resize-none"${ssrRenderAttr("placeholder", unref(t)("suppliers.notes_placeholder"))}${_scopeId}>${ssrInterpolate(unref(form).notes)}</textarea></div></form>`);
          } else {
            return [
              createVNode("form", {
                id: "supplier-form",
                class: "space-y-4",
                onSubmit: withModifiers(saveSupplier, ["prevent"])
              }, [
                createVNode("div", { class: "rounded border border-gray-200 bg-gray-50 p-3" }, [
                  createVNode("h3", { class: "mb-3 flex items-center gap-1.5 text-xs font-medium text-gray-700 uppercase tracking-wide" }, [
                    createVNode(_component_Icon, {
                      name: "lucide:building-2",
                      class: "h-3.5 w-3.5"
                    }),
                    createTextVNode(" " + toDisplayString(unref(t)("suppliers.basic_info")), 1)
                  ]),
                  createVNode("div", null, [
                    createVNode("label", { class: "label" }, [
                      createTextVNode(toDisplayString(unref(t)("common.name")) + " ", 1),
                      createVNode("span", { class: "text-red-500" }, "*")
                    ]),
                    createVNode(_component_UiInput, {
                      modelValue: unref(form).name,
                      "onUpdate:modelValue": ($event) => unref(form).name = $event,
                      placeholder: unref(t)("suppliers.supplier_name"),
                      autofocus: ""
                    }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
                  ])
                ]),
                createVNode("div", { class: "rounded border border-gray-200 bg-gray-50 p-3" }, [
                  createVNode("h3", { class: "mb-3 flex items-center gap-1.5 text-xs font-medium text-gray-700 uppercase tracking-wide" }, [
                    createVNode(_component_Icon, {
                      name: "lucide:contact",
                      class: "h-3.5 w-3.5"
                    }),
                    createTextVNode(" " + toDisplayString(unref(t)("suppliers.contact_info")), 1)
                  ]),
                  createVNode("div", { class: "grid gap-3 sm:grid-cols-2" }, [
                    createVNode("div", null, [
                      createVNode("label", { class: "label" }, toDisplayString(unref(t)("suppliers.email")), 1),
                      createVNode(_component_UiInput, {
                        modelValue: unref(form).email,
                        "onUpdate:modelValue": ($event) => unref(form).email = $event,
                        type: "email",
                        placeholder: "email@supplier.com"
                      }, null, 8, ["modelValue", "onUpdate:modelValue"])
                    ]),
                    createVNode("div", null, [
                      createVNode("label", { class: "label" }, toDisplayString(unref(t)("suppliers.phone")), 1),
                      createVNode(_component_UiInput, {
                        modelValue: unref(form).phone,
                        "onUpdate:modelValue": ($event) => unref(form).phone = $event,
                        placeholder: "+33 1 23 45 67 89"
                      }, null, 8, ["modelValue", "onUpdate:modelValue"])
                    ])
                  ])
                ]),
                createVNode("div", { class: "rounded border border-gray-200 bg-gray-50 p-3" }, [
                  createVNode("h3", { class: "mb-3 flex items-center gap-1.5 text-xs font-medium text-gray-700 uppercase tracking-wide" }, [
                    createVNode(_component_Icon, {
                      name: "lucide:map-pin",
                      class: "h-3.5 w-3.5"
                    }),
                    createTextVNode(" " + toDisplayString(unref(t)("suppliers.address_info")), 1)
                  ]),
                  createVNode("div", { class: "space-y-3" }, [
                    createVNode("div", null, [
                      createVNode("label", { class: "label" }, toDisplayString(unref(t)("suppliers.street")), 1),
                      createVNode(_component_UiInput, {
                        modelValue: unref(form).address,
                        "onUpdate:modelValue": ($event) => unref(form).address = $event,
                        placeholder: unref(t)("suppliers.street_placeholder")
                      }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
                    ]),
                    createVNode("div", { class: "grid gap-3 sm:grid-cols-3" }, [
                      createVNode("div", null, [
                        createVNode("label", { class: "label" }, toDisplayString(unref(t)("suppliers.city")), 1),
                        createVNode(_component_UiInput, {
                          modelValue: unref(form).city,
                          "onUpdate:modelValue": ($event) => unref(form).city = $event,
                          placeholder: unref(t)("suppliers.city")
                        }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
                      ]),
                      createVNode("div", null, [
                        createVNode("label", { class: "label" }, toDisplayString(unref(t)("suppliers.postal_code")), 1),
                        createVNode(_component_UiInput, {
                          modelValue: unref(form).postalCode,
                          "onUpdate:modelValue": ($event) => unref(form).postalCode = $event,
                          placeholder: unref(t)("suppliers.postal_code")
                        }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
                      ]),
                      createVNode("div", null, [
                        createVNode("label", { class: "label" }, toDisplayString(unref(t)("suppliers.country")), 1),
                        createVNode(_component_UiInput, {
                          modelValue: unref(form).country,
                          "onUpdate:modelValue": ($event) => unref(form).country = $event,
                          placeholder: unref(t)("suppliers.country")
                        }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
                      ])
                    ])
                  ])
                ]),
                createVNode("div", null, [
                  createVNode("label", { class: "label" }, toDisplayString(unref(t)("suppliers.notes")), 1),
                  withDirectives(createVNode("textarea", {
                    "onUpdate:modelValue": ($event) => unref(form).notes = $event,
                    class: "input min-h-[60px] resize-none",
                    placeholder: unref(t)("suppliers.notes_placeholder")
                  }, null, 8, ["onUpdate:modelValue", "placeholder"]), [
                    [vModelText, unref(form).notes]
                  ])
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/suppliers/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=index-OJvdZbwX.mjs.map
