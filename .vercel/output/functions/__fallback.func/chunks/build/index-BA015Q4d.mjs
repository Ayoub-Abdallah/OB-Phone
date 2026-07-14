import { a as useI18n, e as useFetch, _ as __nuxt_component_0$1 } from './server.mjs';
import { _ as __nuxt_component_2 } from './DataTable-BMq6H2RQ.mjs';
import { _ as __nuxt_component_2$1 } from './Modal-BZU919_X.mjs';
import { _ as __nuxt_component_3 } from './Input-Bp6KAjVT.mjs';
import { defineComponent, withAsyncContext, ref, reactive, computed, mergeProps, unref, withCtx, createVNode, toDisplayString, createBlock, openBlock, createTextVNode, createCommentVNode, isRef, withModifiers, withDirectives, vModelText, Fragment, renderList, vModelSelect, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderComponent, ssrRenderStyle, ssrRenderAttr, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual, ssrRenderList, ssrRenderClass } from 'vue/server-renderer';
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
    const {
      data: categories,
      pending,
      refresh
    } = ([__temp, __restore] = withAsyncContext(() => useFetch("/api/categories", "$5rjkIHZZ3-")), __temp = await __temp, __restore(), __temp);
    const isModalOpen = ref(false);
    const editingCategory = ref(null);
    const isSubmitting = ref(false);
    const form = reactive({
      name: "",
      description: "",
      parentId: "",
      color: "#6B7280"
    });
    const presetColors = [
      { value: "#6B7280", label: "Gray" },
      { value: "#EF4444", label: "Red" },
      { value: "#F97316", label: "Orange" },
      { value: "#EAB308", label: "Yellow" },
      { value: "#22C55E", label: "Green" },
      { value: "#14B8A6", label: "Teal" },
      { value: "#3B82F6", label: "Blue" },
      { value: "#8B5CF6", label: "Purple" },
      { value: "#EC4899", label: "Pink" },
      { value: "#F43F5E", label: "Rose" }
    ];
    const columns = computed(() => [
      { key: "name", label: t("categories.category_name") },
      { key: "parent", label: t("categories.parent_category") },
      {
        key: "products",
        label: t("products.title"),
        class: "text-right",
        headerClass: "text-right"
      },
      { key: "actions", label: "", class: "w-24" }
    ]);
    function openEditModal(category) {
      editingCategory.value = category;
      Object.assign(form, {
        name: category.name,
        description: category.description || "",
        parentId: category.parentId || "",
        color: category.color || "#6B7280"
      });
      isModalOpen.value = true;
    }
    async function saveCategory() {
      if (!form.name.trim()) {
        toast.warning("Please enter a category name");
        return;
      }
      isSubmitting.value = true;
      try {
        if (editingCategory.value) {
          await $fetch(`/api/categories/${editingCategory.value.id}`, {
            method: "PUT",
            body: form
          });
          toast.success("Category updated successfully");
        } else {
          await $fetch("/api/categories", {
            method: "POST",
            body: form
          });
          toast.success("Category created successfully");
        }
        isModalOpen.value = false;
        refresh();
      } catch (error) {
        console.error("Failed to save category:", error);
        toast.error("Failed to save category");
      } finally {
        isSubmitting.value = false;
      }
    }
    async function deleteCategory(id, name) {
      if (!confirm(`Are you sure you want to delete "${name}"?`)) return;
      try {
        await $fetch(`/api/categories/${id}`, { method: "DELETE" });
        toast.success("Category deleted successfully");
        refresh();
      } catch (error) {
        console.error("Failed to delete category:", error);
        toast.error("Failed to delete category");
      }
    }
    const parentOptions = computed(() => {
      if (!categories.value) return [];
      if (!editingCategory.value) return categories.value;
      return categories.value.filter((c) => c.id !== editingCategory.value?.id);
    });
    const totalCategories = computed(() => categories.value?.length ?? 0);
    const topLevelCategories = computed(
      () => categories.value?.filter((c) => !c.parentId).length ?? 0
    );
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = __nuxt_component_0$1;
      const _component_UiDataTable = __nuxt_component_2;
      const _component_UiModal = __nuxt_component_2$1;
      const _component_UiInput = __nuxt_component_3;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-4" }, _attrs))}><div class="flex items-center justify-between"><div><h1 class="text-lg font-semibold text-gray-900">${ssrInterpolate(unref(t)("categories.title"))}</h1><p class="text-xs text-gray-500">${ssrInterpolate(unref(t)("categories.description"))}</p></div><button class="btn-primary">`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:plus",
        class: "h-3.5 w-3.5"
      }, null, _parent));
      _push(` ${ssrInterpolate(unref(t)("app.add"))}</button></div><div class="flex gap-3"><div class="flex items-center gap-2 rounded border border-gray-200 bg-white px-3 py-1.5">`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:folder",
        class: "h-3.5 w-3.5 text-gray-400"
      }, null, _parent));
      _push(`<span class="text-xs"><span class="font-medium font-mono">${ssrInterpolate(unref(totalCategories))}</span><span class="text-gray-500">${ssrInterpolate(unref(t)("categories.total"))}</span></span></div><div class="flex items-center gap-2 rounded border border-gray-200 bg-white px-3 py-1.5">`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:folder-tree",
        class: "h-3.5 w-3.5 text-gray-400"
      }, null, _parent));
      _push(`<span class="text-xs"><span class="font-medium font-mono">${ssrInterpolate(unref(topLevelCategories))}</span><span class="text-gray-500">${ssrInterpolate(unref(t)("categories.top_level"))}</span></span></div></div><div class="card overflow-hidden">`);
      _push(ssrRenderComponent(_component_UiDataTable, {
        columns: unref(columns),
        data: unref(categories) || [],
        loading: unref(pending),
        "empty-title": unref(t)("categories.no_categories"),
        "empty-description": unref(t)("categories.no_categories_description"),
        "empty-icon": "lucide:folder-plus",
        hoverable: ""
      }, {
        name: withCtx(({ item }, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="flex items-center gap-2.5"${_scopeId}><div class="flex h-7 w-7 items-center justify-center rounded" style="${ssrRenderStyle({ backgroundColor: (item.color || "#6B7280") + "15" })}"${_scopeId}><div class="h-2.5 w-2.5 rounded-full" style="${ssrRenderStyle({ backgroundColor: item.color || "#6B7280" })}"${_scopeId}></div></div><div${_scopeId}><p class="text-xs font-medium text-gray-900"${_scopeId}>${ssrInterpolate(item.name)}</p>`);
            if (item.description) {
              _push2(`<p class="max-w-[200px] truncate text-xs text-gray-500"${_scopeId}>${ssrInterpolate(item.description)}</p>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div></div>`);
          } else {
            return [
              createVNode("div", { class: "flex items-center gap-2.5" }, [
                createVNode("div", {
                  class: "flex h-7 w-7 items-center justify-center rounded",
                  style: { backgroundColor: (item.color || "#6B7280") + "15" }
                }, [
                  createVNode("div", {
                    class: "h-2.5 w-2.5 rounded-full",
                    style: { backgroundColor: item.color || "#6B7280" }
                  }, null, 4)
                ], 4),
                createVNode("div", null, [
                  createVNode("p", { class: "text-xs font-medium text-gray-900" }, toDisplayString(item.name), 1),
                  item.description ? (openBlock(), createBlock("p", {
                    key: 0,
                    class: "max-w-[200px] truncate text-xs text-gray-500"
                  }, toDisplayString(item.description), 1)) : createCommentVNode("", true)
                ])
              ])
            ];
          }
        }),
        parent: withCtx(({ item }, _push2, _parent2, _scopeId) => {
          if (_push2) {
            if (item.parent) {
              _push2(`<span class="badge"${_scopeId}><div class="mr-1 h-1.5 w-1.5 rounded-full" style="${ssrRenderStyle({ backgroundColor: item.parent.color || "#6B7280" })}"${_scopeId}></div> ${ssrInterpolate(item.parent.name)}</span>`);
            } else {
              _push2(`<span class="text-gray-400"${_scopeId}>—</span>`);
            }
          } else {
            return [
              item.parent ? (openBlock(), createBlock("span", {
                key: 0,
                class: "badge"
              }, [
                createVNode("div", {
                  class: "mr-1 h-1.5 w-1.5 rounded-full",
                  style: { backgroundColor: item.parent.color || "#6B7280" }
                }, null, 4),
                createTextVNode(" " + toDisplayString(item.parent.name), 1)
              ])) : (openBlock(), createBlock("span", {
                key: 1,
                class: "text-gray-400"
              }, "—"))
            ];
          }
        }),
        products: withCtx(({ item }, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span class="font-mono text-xs tabular-nums text-gray-600"${_scopeId}>${ssrInterpolate(item._count?.products ?? 0)}</span>`);
          } else {
            return [
              createVNode("span", { class: "font-mono text-xs tabular-nums text-gray-600" }, toDisplayString(item._count?.products ?? 0), 1)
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
                  onClick: ($event) => deleteCategory(item.id, item.name),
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
        title: unref(editingCategory) ? unref(t)("categories.edit_category_title") : unref(t)("categories.new_category"),
        size: "md"
      }, {
        footer: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<button type="button" class="btn-secondary"${ssrIncludeBooleanAttr(unref(isSubmitting)) ? " disabled" : ""}${_scopeId}>${ssrInterpolate(unref(t)("common.cancel"))}</button><button type="submit" form="category-form" class="btn-primary"${ssrIncludeBooleanAttr(unref(isSubmitting)) ? " disabled" : ""}${_scopeId}>`);
            if (unref(isSubmitting)) {
              _push2(ssrRenderComponent(_component_Icon, {
                name: "lucide:loader-2",
                class: "h-3.5 w-3.5 animate-spin"
              }, null, _parent2, _scopeId));
            } else {
              _push2(`<!---->`);
            }
            _push2(` ${ssrInterpolate(unref(editingCategory) ? unref(t)("common.update") : unref(t)("common.create"))}</button>`);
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
                form: "category-form",
                class: "btn-primary",
                disabled: unref(isSubmitting)
              }, [
                unref(isSubmitting) ? (openBlock(), createBlock(_component_Icon, {
                  key: 0,
                  name: "lucide:loader-2",
                  class: "h-3.5 w-3.5 animate-spin"
                })) : createCommentVNode("", true),
                createTextVNode(" " + toDisplayString(unref(editingCategory) ? unref(t)("common.update") : unref(t)("common.create")), 1)
              ], 8, ["disabled"])
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<form id="category-form" class="space-y-4"${_scopeId}><div${_scopeId}><label class="label"${_scopeId}>${ssrInterpolate(unref(t)("common.name"))} <span class="text-red-500"${_scopeId}>*</span></label>`);
            _push2(ssrRenderComponent(_component_UiInput, {
              modelValue: unref(form).name,
              "onUpdate:modelValue": ($event) => unref(form).name = $event,
              placeholder: unref(t)("categories.name_placeholder"),
              autofocus: ""
            }, null, _parent2, _scopeId));
            _push2(`</div><div${_scopeId}><label class="label"${_scopeId}>${ssrInterpolate(unref(t)("common.description"))}</label><textarea class="input min-h-[80px] resize-none"${ssrRenderAttr("placeholder", unref(t)("categories.description_placeholder"))}${_scopeId}>${ssrInterpolate(unref(form).description)}</textarea></div><div${_scopeId}><label class="label"${_scopeId}>${ssrInterpolate(unref(t)("categories.parent_category"))}</label><select class="input"${_scopeId}><option value=""${ssrIncludeBooleanAttr(Array.isArray(unref(form).parentId) ? ssrLooseContain(unref(form).parentId, "") : ssrLooseEqual(unref(form).parentId, "")) ? " selected" : ""}${_scopeId}>${ssrInterpolate(unref(t)("categories.none_top_level"))}</option><!--[-->`);
            ssrRenderList(unref(parentOptions), (cat) => {
              _push2(`<option${ssrRenderAttr("value", cat.id)}${ssrIncludeBooleanAttr(Array.isArray(unref(form).parentId) ? ssrLooseContain(unref(form).parentId, cat.id) : ssrLooseEqual(unref(form).parentId, cat.id)) ? " selected" : ""}${_scopeId}>${ssrInterpolate(cat.name)}</option>`);
            });
            _push2(`<!--]--></select></div><div${_scopeId}><label class="label"${_scopeId}>${ssrInterpolate(unref(t)("categories.color"))}</label><div class="flex flex-wrap gap-1.5"${_scopeId}><!--[-->`);
            ssrRenderList(presetColors, (color) => {
              _push2(`<button type="button" class="${ssrRenderClass([
                unref(form).color === color.value ? "border-gray-900" : "border-transparent",
                "relative h-7 w-7 rounded border-2 transition-all hover:scale-105"
              ])}" style="${ssrRenderStyle({ backgroundColor: color.value })}"${ssrRenderAttr("title", color.label)}${_scopeId}>`);
              if (unref(form).color === color.value) {
                _push2(ssrRenderComponent(_component_Icon, {
                  name: "lucide:check",
                  class: "absolute inset-0 m-auto h-3.5 w-3.5 text-white drop-shadow"
                }, null, _parent2, _scopeId));
              } else {
                _push2(`<!---->`);
              }
              _push2(`</button>`);
            });
            _push2(`<!--]--></div></div></form>`);
          } else {
            return [
              createVNode("form", {
                id: "category-form",
                class: "space-y-4",
                onSubmit: withModifiers(saveCategory, ["prevent"])
              }, [
                createVNode("div", null, [
                  createVNode("label", { class: "label" }, [
                    createTextVNode(toDisplayString(unref(t)("common.name")) + " ", 1),
                    createVNode("span", { class: "text-red-500" }, "*")
                  ]),
                  createVNode(_component_UiInput, {
                    modelValue: unref(form).name,
                    "onUpdate:modelValue": ($event) => unref(form).name = $event,
                    placeholder: unref(t)("categories.name_placeholder"),
                    autofocus: ""
                  }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
                ]),
                createVNode("div", null, [
                  createVNode("label", { class: "label" }, toDisplayString(unref(t)("common.description")), 1),
                  withDirectives(createVNode("textarea", {
                    "onUpdate:modelValue": ($event) => unref(form).description = $event,
                    class: "input min-h-[80px] resize-none",
                    placeholder: unref(t)("categories.description_placeholder")
                  }, null, 8, ["onUpdate:modelValue", "placeholder"]), [
                    [vModelText, unref(form).description]
                  ])
                ]),
                createVNode("div", null, [
                  createVNode("label", { class: "label" }, toDisplayString(unref(t)("categories.parent_category")), 1),
                  withDirectives(createVNode("select", {
                    "onUpdate:modelValue": ($event) => unref(form).parentId = $event,
                    class: "input"
                  }, [
                    createVNode("option", { value: "" }, toDisplayString(unref(t)("categories.none_top_level")), 1),
                    (openBlock(true), createBlock(Fragment, null, renderList(unref(parentOptions), (cat) => {
                      return openBlock(), createBlock("option", {
                        key: cat.id,
                        value: cat.id
                      }, toDisplayString(cat.name), 9, ["value"]);
                    }), 128))
                  ], 8, ["onUpdate:modelValue"]), [
                    [vModelSelect, unref(form).parentId]
                  ])
                ]),
                createVNode("div", null, [
                  createVNode("label", { class: "label" }, toDisplayString(unref(t)("categories.color")), 1),
                  createVNode("div", { class: "flex flex-wrap gap-1.5" }, [
                    (openBlock(), createBlock(Fragment, null, renderList(presetColors, (color) => {
                      return createVNode("button", {
                        key: color.value,
                        type: "button",
                        class: [
                          "relative h-7 w-7 rounded border-2 transition-all hover:scale-105",
                          unref(form).color === color.value ? "border-gray-900" : "border-transparent"
                        ],
                        style: { backgroundColor: color.value },
                        title: color.label,
                        onClick: ($event) => unref(form).color = color.value
                      }, [
                        unref(form).color === color.value ? (openBlock(), createBlock(_component_Icon, {
                          key: 0,
                          name: "lucide:check",
                          class: "absolute inset-0 m-auto h-3.5 w-3.5 text-white drop-shadow"
                        })) : createCommentVNode("", true)
                      ], 14, ["title", "onClick"]);
                    }), 64))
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/categories/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=index-BA015Q4d.mjs.map
