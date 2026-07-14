import { _ as __nuxt_component_2 } from './Button-BMJ6Fmrr.mjs';
import { a as useI18n, e as useFetch, _ as __nuxt_component_0$1 } from './server.mjs';
import { _ as __nuxt_component_3 } from './EmptyState-Zgd62iW4.mjs';
import { _ as __nuxt_component_2$1 } from './Modal-BZU919_X.mjs';
import { _ as __nuxt_component_3$1 } from './Input-Bp6KAjVT.mjs';
import { defineComponent, withAsyncContext, ref, reactive, mergeProps, unref, withCtx, createVNode, createTextVNode, toDisplayString, isRef, withModifiers, withDirectives, vModelSelect, createBlock, createCommentVNode, openBlock, vModelCheckbox, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderComponent, ssrRenderList, ssrRenderClass, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual } from 'vue/server-renderer';
import { u as useAuth } from './useAuth-R0TTiTcO.mjs';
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
    const { t, locale } = useI18n();
    const { user: currentUser } = useAuth();
    const toast = useToast();
    const { data: users, refresh } = ([__temp, __restore] = withAsyncContext(() => useFetch("/api/users", "$gJWbKVjLK9")), __temp = await __temp, __restore(), __temp);
    const showModal = ref(false);
    const showEditModal = ref(false);
    const editingUser = ref(null);
    const isSubmitting = ref(false);
    const form = reactive({
      name: "",
      email: "",
      password: "",
      role: "member"
    });
    const editForm = reactive({
      name: "",
      email: "",
      password: "",
      role: "member",
      isActive: true
    });
    function openCreateModal() {
      form.name = "";
      form.email = "";
      form.password = "";
      form.role = "member";
      showModal.value = true;
    }
    async function createUser() {
      if (!form.name.trim() || !form.email.trim() || !form.password) {
        toast.error(t("errors.fill_required"));
        return;
      }
      if (form.password.length < 8) {
        toast.error(t("errors.password_min_length"));
        return;
      }
      isSubmitting.value = true;
      try {
        await $fetch("/api/users", {
          method: "POST",
          body: {
            name: form.name,
            email: form.email,
            password: form.password,
            role: form.role
          }
        });
        toast.success(t("users.user_created"));
        showModal.value = false;
        await refresh();
      } catch (e) {
        const err = e;
        toast.error(err.data?.message || t("errors.generic"));
      } finally {
        isSubmitting.value = false;
      }
    }
    async function updateUser() {
      if (!editingUser.value) return;
      if (!editForm.name.trim() || !editForm.email.trim()) {
        toast.error(t("errors.fill_required"));
        return;
      }
      if (editForm.password && editForm.password.length < 8) {
        toast.error(t("errors.password_min_length"));
        return;
      }
      isSubmitting.value = true;
      try {
        const body = {
          name: editForm.name,
          email: editForm.email,
          isActive: editForm.isActive
        };
        if (editingUser.value.role !== "admin") {
          body.role = editForm.role;
        }
        if (editForm.password) {
          body.password = editForm.password;
        }
        await $fetch(`/api/users/${editingUser.value.id}`, {
          method: "PUT",
          body
        });
        toast.success(t("users.user_updated"));
        showEditModal.value = false;
        editingUser.value = null;
        await refresh();
      } catch (e) {
        const err = e;
        toast.error(err.data?.message || t("errors.generic"));
      } finally {
        isSubmitting.value = false;
      }
    }
    function formatDate(date) {
      return new Intl.DateTimeFormat(locale.value, {
        year: "numeric",
        month: "short",
        day: "numeric"
      }).format(new Date(date));
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_UiButton = __nuxt_component_2;
      const _component_Icon = __nuxt_component_0$1;
      const _component_UiEmptyState = __nuxt_component_3;
      const _component_UiModal = __nuxt_component_2$1;
      const _component_UiInput = __nuxt_component_3$1;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-6" }, _attrs))}><div class="flex items-center justify-between"><div><h1 class="text-2xl font-semibold tracking-tight text-gray-900">${ssrInterpolate(unref(t)("users.title"))}</h1><p class="mt-1 text-sm text-gray-500">${ssrInterpolate(unref(t)("users.description"))}</p></div>`);
      _push(ssrRenderComponent(_component_UiButton, { onClick: openCreateModal }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_Icon, {
              name: "lucide:plus",
              class: "w-4 h-4 ltr:mr-2 rtl:ml-2"
            }, null, _parent2, _scopeId));
            _push2(` ${ssrInterpolate(unref(t)("users.add_user"))}`);
          } else {
            return [
              createVNode(_component_Icon, {
                name: "lucide:plus",
                class: "w-4 h-4 ltr:mr-2 rtl:ml-2"
              }),
              createTextVNode(" " + toDisplayString(unref(t)("users.add_user")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><div class="bg-white border border-gray-200 rounded-lg shadow-sm"><div class="overflow-x-auto"><table class="w-full"><thead><tr class="bg-gray-50 border-b border-gray-200"><th class="px-4 py-3 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">${ssrInterpolate(unref(t)("users.user_name"))}</th><th class="px-4 py-3 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">${ssrInterpolate(unref(t)("users.role"))}</th><th class="px-4 py-3 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">${ssrInterpolate(unref(t)("users.status"))}</th><th class="px-4 py-3 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">${ssrInterpolate(unref(t)("users.created"))}</th><th class="px-4 py-3 text-right"></th></tr></thead><tbody class="divide-y divide-gray-100"><!--[-->`);
      ssrRenderList(unref(users), (user) => {
        _push(`<tr class="hover:bg-gray-50/50 transition-colors"><td class="px-4 py-3"><div><p class="text-sm font-medium text-gray-900">${ssrInterpolate(user.name)} `);
        if (user.id === unref(currentUser)?.id) {
          _push(`<span class="text-xs text-gray-400 ltr:ml-1 rtl:mr-1">(${ssrInterpolate(unref(t)("users.you"))})</span>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</p><p class="text-xs text-gray-500">${ssrInterpolate(user.email)}</p></div></td><td class="px-4 py-3"><span class="${ssrRenderClass([{
          "bg-purple-100 text-purple-700": user.role === "admin",
          "bg-blue-100 text-blue-700": user.role === "member",
          "bg-amber-100 text-amber-700": user.role === "viewer"
        }, "inline-flex items-center px-2 py-0.5 rounded text-xs font-medium"])}">${ssrInterpolate(user.role === "admin" ? unref(t)("users.role_admin") : user.role === "member" ? unref(t)("users.role_member") : unref(t)("users.role_viewer"))}</span></td><td class="px-4 py-3"><span class="${ssrRenderClass([
          user.isActive ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700",
          "inline-flex items-center px-2 py-0.5 rounded text-xs font-medium"
        ])}">${ssrInterpolate(user.isActive ? unref(t)("users.active") : unref(t)("users.inactive"))}</span></td><td class="px-4 py-3 text-sm text-gray-500">${ssrInterpolate(formatDate(user.createdAt))}</td><td class="px-4 py-3 text-right"><div class="flex items-center justify-end gap-2"><button class="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-md transition-colors" title="Edit user">`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:pencil",
          class: "w-4 h-4"
        }, null, _parent));
        _push(`</button>`);
        if (user.id !== unref(currentUser)?.id && user.role !== "admin") {
          _push(`<button class="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors" title="Delete user">`);
          _push(ssrRenderComponent(_component_Icon, {
            name: "lucide:trash-2",
            class: "w-4 h-4"
          }, null, _parent));
          _push(`</button>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div></td></tr>`);
      });
      _push(`<!--]--></tbody></table></div>`);
      if (unref(users)?.length === 0) {
        _push(ssrRenderComponent(_component_UiEmptyState, {
          icon: "lucide:users",
          title: unref(t)("users.no_users"),
          description: unref(t)("users.no_users_description")
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
      _push(ssrRenderComponent(_component_UiModal, {
        open: unref(showModal),
        "onUpdate:open": ($event) => isRef(showModal) ? showModal.value = $event : null,
        title: unref(t)("users.add_user")
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<form class="space-y-4"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UiInput, {
              modelValue: unref(form).name,
              "onUpdate:modelValue": ($event) => unref(form).name = $event,
              label: unref(t)("users.full_name"),
              placeholder: "John Doe",
              disabled: unref(isSubmitting)
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_UiInput, {
              modelValue: unref(form).email,
              "onUpdate:modelValue": ($event) => unref(form).email = $event,
              type: "email",
              label: unref(t)("users.email_address"),
              placeholder: "user@company.com",
              disabled: unref(isSubmitting)
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_UiInput, {
              modelValue: unref(form).password,
              "onUpdate:modelValue": ($event) => unref(form).password = $event,
              type: "password",
              label: unref(t)("users.password"),
              placeholder: unref(t)("users.password_placeholder"),
              disabled: unref(isSubmitting)
            }, null, _parent2, _scopeId));
            _push2(`<div${_scopeId}><label class="block text-sm font-medium text-gray-700 mb-1.5"${_scopeId}>${ssrInterpolate(unref(t)("users.role"))}</label><select class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500"${ssrIncludeBooleanAttr(unref(isSubmitting)) ? " disabled" : ""}${_scopeId}><option value="member"${ssrIncludeBooleanAttr(Array.isArray(unref(form).role) ? ssrLooseContain(unref(form).role, "member") : ssrLooseEqual(unref(form).role, "member")) ? " selected" : ""}${_scopeId}>${ssrInterpolate(unref(t)("users.role_member_desc"))}</option><option value="viewer"${ssrIncludeBooleanAttr(Array.isArray(unref(form).role) ? ssrLooseContain(unref(form).role, "viewer") : ssrLooseEqual(unref(form).role, "viewer")) ? " selected" : ""}${_scopeId}>${ssrInterpolate(unref(t)("users.role_viewer_desc"))}</option></select><p class="mt-1 text-xs text-gray-500"${_scopeId}>${ssrInterpolate(unref(t)("users.role_description"))}</p></div><div class="flex justify-end gap-3 pt-4"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UiButton, {
              type: "button",
              variant: "ghost",
              onClick: ($event) => showModal.value = false,
              disabled: unref(isSubmitting)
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
              type: "submit",
              loading: unref(isSubmitting)
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(unref(t)("users.create_user"))}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(unref(t)("users.create_user")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div></form>`);
          } else {
            return [
              createVNode("form", {
                onSubmit: withModifiers(createUser, ["prevent"]),
                class: "space-y-4"
              }, [
                createVNode(_component_UiInput, {
                  modelValue: unref(form).name,
                  "onUpdate:modelValue": ($event) => unref(form).name = $event,
                  label: unref(t)("users.full_name"),
                  placeholder: "John Doe",
                  disabled: unref(isSubmitting)
                }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "disabled"]),
                createVNode(_component_UiInput, {
                  modelValue: unref(form).email,
                  "onUpdate:modelValue": ($event) => unref(form).email = $event,
                  type: "email",
                  label: unref(t)("users.email_address"),
                  placeholder: "user@company.com",
                  disabled: unref(isSubmitting)
                }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "disabled"]),
                createVNode(_component_UiInput, {
                  modelValue: unref(form).password,
                  "onUpdate:modelValue": ($event) => unref(form).password = $event,
                  type: "password",
                  label: unref(t)("users.password"),
                  placeholder: unref(t)("users.password_placeholder"),
                  disabled: unref(isSubmitting)
                }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "placeholder", "disabled"]),
                createVNode("div", null, [
                  createVNode("label", { class: "block text-sm font-medium text-gray-700 mb-1.5" }, toDisplayString(unref(t)("users.role")), 1),
                  withDirectives(createVNode("select", {
                    "onUpdate:modelValue": ($event) => unref(form).role = $event,
                    class: "w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500",
                    disabled: unref(isSubmitting)
                  }, [
                    createVNode("option", { value: "member" }, toDisplayString(unref(t)("users.role_member_desc")), 1),
                    createVNode("option", { value: "viewer" }, toDisplayString(unref(t)("users.role_viewer_desc")), 1)
                  ], 8, ["onUpdate:modelValue", "disabled"]), [
                    [vModelSelect, unref(form).role]
                  ]),
                  createVNode("p", { class: "mt-1 text-xs text-gray-500" }, toDisplayString(unref(t)("users.role_description")), 1)
                ]),
                createVNode("div", { class: "flex justify-end gap-3 pt-4" }, [
                  createVNode(_component_UiButton, {
                    type: "button",
                    variant: "ghost",
                    onClick: ($event) => showModal.value = false,
                    disabled: unref(isSubmitting)
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(unref(t)("app.cancel")), 1)
                    ]),
                    _: 1
                  }, 8, ["onClick", "disabled"]),
                  createVNode(_component_UiButton, {
                    type: "submit",
                    loading: unref(isSubmitting)
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(unref(t)("users.create_user")), 1)
                    ]),
                    _: 1
                  }, 8, ["loading"])
                ])
              ], 32)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_UiModal, {
        open: unref(showEditModal),
        "onUpdate:open": ($event) => isRef(showEditModal) ? showEditModal.value = $event : null,
        title: unref(t)("users.edit_user")
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<form class="space-y-4"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UiInput, {
              modelValue: unref(editForm).name,
              "onUpdate:modelValue": ($event) => unref(editForm).name = $event,
              label: unref(t)("users.full_name"),
              placeholder: "John Doe",
              disabled: unref(isSubmitting)
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_UiInput, {
              modelValue: unref(editForm).email,
              "onUpdate:modelValue": ($event) => unref(editForm).email = $event,
              type: "email",
              label: unref(t)("users.email_address"),
              placeholder: "user@company.com",
              disabled: unref(isSubmitting)
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_UiInput, {
              modelValue: unref(editForm).password,
              "onUpdate:modelValue": ($event) => unref(editForm).password = $event,
              type: "password",
              label: unref(t)("users.new_password"),
              placeholder: unref(t)("users.password_placeholder"),
              disabled: unref(isSubmitting)
            }, null, _parent2, _scopeId));
            if (unref(editingUser)?.id !== unref(currentUser)?.id) {
              _push2(`<div class="flex items-center gap-3"${_scopeId}><input type="checkbox"${ssrIncludeBooleanAttr(Array.isArray(unref(editForm).isActive) ? ssrLooseContain(unref(editForm).isActive, null) : unref(editForm).isActive) ? " checked" : ""} id="isActive" class="rounded border-gray-300 text-primary-600 focus:ring-primary-500"${_scopeId}><label for="isActive" class="text-sm text-gray-700"${_scopeId}>${ssrInterpolate(unref(t)("users.account_active"))}</label></div>`);
            } else {
              _push2(`<!---->`);
            }
            if (unref(editingUser)?.role !== "admin") {
              _push2(`<div${_scopeId}><label class="block text-sm font-medium text-gray-700 mb-1.5"${_scopeId}>${ssrInterpolate(unref(t)("users.role"))}</label><select class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500"${ssrIncludeBooleanAttr(unref(isSubmitting)) ? " disabled" : ""}${_scopeId}><option value="member"${ssrIncludeBooleanAttr(Array.isArray(unref(editForm).role) ? ssrLooseContain(unref(editForm).role, "member") : ssrLooseEqual(unref(editForm).role, "member")) ? " selected" : ""}${_scopeId}>${ssrInterpolate(unref(t)("users.role_member_desc"))}</option><option value="viewer"${ssrIncludeBooleanAttr(Array.isArray(unref(editForm).role) ? ssrLooseContain(unref(editForm).role, "viewer") : ssrLooseEqual(unref(editForm).role, "viewer")) ? " selected" : ""}${_scopeId}>${ssrInterpolate(unref(t)("users.role_viewer_desc"))}</option></select><p class="mt-1 text-xs text-gray-500"${_scopeId}>${ssrInterpolate(unref(t)("users.role_description"))}</p></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<div class="flex justify-end gap-3 pt-4"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UiButton, {
              type: "button",
              variant: "ghost",
              onClick: ($event) => showEditModal.value = false,
              disabled: unref(isSubmitting)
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
              type: "submit",
              loading: unref(isSubmitting)
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(unref(t)("users.save_changes"))}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(unref(t)("users.save_changes")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div></form>`);
          } else {
            return [
              createVNode("form", {
                onSubmit: withModifiers(updateUser, ["prevent"]),
                class: "space-y-4"
              }, [
                createVNode(_component_UiInput, {
                  modelValue: unref(editForm).name,
                  "onUpdate:modelValue": ($event) => unref(editForm).name = $event,
                  label: unref(t)("users.full_name"),
                  placeholder: "John Doe",
                  disabled: unref(isSubmitting)
                }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "disabled"]),
                createVNode(_component_UiInput, {
                  modelValue: unref(editForm).email,
                  "onUpdate:modelValue": ($event) => unref(editForm).email = $event,
                  type: "email",
                  label: unref(t)("users.email_address"),
                  placeholder: "user@company.com",
                  disabled: unref(isSubmitting)
                }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "disabled"]),
                createVNode(_component_UiInput, {
                  modelValue: unref(editForm).password,
                  "onUpdate:modelValue": ($event) => unref(editForm).password = $event,
                  type: "password",
                  label: unref(t)("users.new_password"),
                  placeholder: unref(t)("users.password_placeholder"),
                  disabled: unref(isSubmitting)
                }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "placeholder", "disabled"]),
                unref(editingUser)?.id !== unref(currentUser)?.id ? (openBlock(), createBlock("div", {
                  key: 0,
                  class: "flex items-center gap-3"
                }, [
                  withDirectives(createVNode("input", {
                    type: "checkbox",
                    "onUpdate:modelValue": ($event) => unref(editForm).isActive = $event,
                    id: "isActive",
                    class: "rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                  }, null, 8, ["onUpdate:modelValue"]), [
                    [vModelCheckbox, unref(editForm).isActive]
                  ]),
                  createVNode("label", {
                    for: "isActive",
                    class: "text-sm text-gray-700"
                  }, toDisplayString(unref(t)("users.account_active")), 1)
                ])) : createCommentVNode("", true),
                unref(editingUser)?.role !== "admin" ? (openBlock(), createBlock("div", { key: 1 }, [
                  createVNode("label", { class: "block text-sm font-medium text-gray-700 mb-1.5" }, toDisplayString(unref(t)("users.role")), 1),
                  withDirectives(createVNode("select", {
                    "onUpdate:modelValue": ($event) => unref(editForm).role = $event,
                    class: "w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500",
                    disabled: unref(isSubmitting)
                  }, [
                    createVNode("option", { value: "member" }, toDisplayString(unref(t)("users.role_member_desc")), 1),
                    createVNode("option", { value: "viewer" }, toDisplayString(unref(t)("users.role_viewer_desc")), 1)
                  ], 8, ["onUpdate:modelValue", "disabled"]), [
                    [vModelSelect, unref(editForm).role]
                  ]),
                  createVNode("p", { class: "mt-1 text-xs text-gray-500" }, toDisplayString(unref(t)("users.role_description")), 1)
                ])) : createCommentVNode("", true),
                createVNode("div", { class: "flex justify-end gap-3 pt-4" }, [
                  createVNode(_component_UiButton, {
                    type: "button",
                    variant: "ghost",
                    onClick: ($event) => showEditModal.value = false,
                    disabled: unref(isSubmitting)
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(unref(t)("app.cancel")), 1)
                    ]),
                    _: 1
                  }, 8, ["onClick", "disabled"]),
                  createVNode(_component_UiButton, {
                    type: "submit",
                    loading: unref(isSubmitting)
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(unref(t)("users.save_changes")), 1)
                    ]),
                    _: 1
                  }, 8, ["loading"])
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/users/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=index-DU_LOWuM.mjs.map
