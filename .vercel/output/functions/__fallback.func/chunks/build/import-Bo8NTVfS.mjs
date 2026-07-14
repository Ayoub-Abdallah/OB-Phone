import { _ as __nuxt_component_2 } from './Button-BMJ6Fmrr.mjs';
import { a as useI18n, f as useRouter, u as useHead, _ as __nuxt_component_0$1 } from './server.mjs';
import { defineComponent, ref, computed, mergeProps, unref, withCtx, createVNode, createTextVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderList, ssrRenderClass, ssrRenderStyle } from 'vue/server-renderer';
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

const BATCH_SIZE = 10;
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "import",
  __ssrInlineRender: true,
  setup(__props) {
    const { t } = useI18n();
    const toast = useToast();
    const router = useRouter();
    const parsedRows = ref([]);
    const fileName = ref("");
    const parsing = ref(false);
    const importing = ref(false);
    const progress = ref(0);
    const results = ref([]);
    const localFiles = ref([]);
    const validRows = computed(() => parsedRows.value.filter((r) => r.errors.length === 0));
    const invalidRows = computed(() => parsedRows.value.filter((r) => r.errors.length > 0));
    const summary = computed(() => {
      const created = results.value.filter((r) => r.status === "created").length;
      const updated = results.value.filter((r) => r.status === "updated").length;
      const skipped = results.value.filter((r) => r.status === "skipped").length;
      const mediaUploaded = results.value.reduce((s, r) => s + r.mediaUploaded, 0);
      const mediaFailed = results.value.flatMap(
        (r) => r.mediaFailed.map((m) => ({ line: r.line, message: m }))
      );
      return { created, updated, skipped, mediaUploaded, mediaFailed };
    });
    async function downloadTemplate() {
      const XLSX = await import('xlsx');
      const headers = [
        "name",
        "sku",
        "category",
        "brand",
        "price",
        "cost_price",
        "quantity",
        "description",
        "specs",
        "image_paths",
        "technical_file_paths",
        "related_skus",
        "published"
      ];
      const example = [
        "iPhone 15 Pro",
        "IP15P-128",
        "Smartphones",
        "Apple",
        219e3,
        195e3,
        5,
        "Titanium. A17 Pro.",
        'Screen: 6.1"; Storage: 128GB',
        "https://example.com/iphone.jpg; photo-local.jpg",
        "https://example.com/datasheet.pdf",
        "AIRPODS-2; CASE-15",
        "yes"
      ];
      const ws = XLSX.utils.aoa_to_sheet([headers, example]);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, "Products");
      XLSX.writeFile(wb, "atlas-products-template.xlsx");
    }
    const localPathsReferenced = computed(() => {
      const paths = /* @__PURE__ */ new Set();
      for (const row of parsedRows.value) {
        for (const p of [...row.imagePaths, ...row.technicalFilePaths]) {
          if (!/^https?:\/\//i.test(p)) paths.add(p);
        }
      }
      return paths;
    });
    function basename(path) {
      return path.split(/[\\/]/).pop() || path;
    }
    const matchedLocalCount = computed(() => {
      const names = new Set(localFiles.value.map((f) => f.name));
      let matched = 0;
      for (const p of localPathsReferenced.value) {
        if (names.has(basename(p))) matched++;
      }
      return matched;
    });
    async function runImport() {
      if (validRows.value.length === 0) return;
      importing.value = true;
      progress.value = 0;
      results.value = [];
      const rows = validRows.value.map((r) => ({
        line: r.line,
        name: r.name,
        sku: r.sku || void 0,
        category: r.category,
        brand: r.brand || void 0,
        price: r.price,
        costPrice: r.costPrice,
        quantity: r.quantity,
        description: r.description || void 0,
        specs: r.specs.length ? r.specs : void 0,
        imagePaths: r.imagePaths.length ? r.imagePaths : void 0,
        technicalFilePaths: r.technicalFilePaths.length ? r.technicalFilePaths : void 0,
        relatedSkus: r.relatedSkus.length ? r.relatedSkus : void 0,
        published: r.published
      }));
      try {
        for (let i = 0; i < rows.length; i += BATCH_SIZE) {
          const batch = rows.slice(i, i + BATCH_SIZE);
          const res = await $fetch(
            "/api/products/import",
            { method: "POST", body: { rows: batch } }
          );
          results.value.push(...res.results);
          progress.value = Math.min(100, Math.round((i + batch.length) / rows.length * 90));
        }
        const fileByName = new Map(localFiles.value.map((f) => [f.name, f]));
        for (const result of results.value) {
          if (!result.productId || result.pendingLocalFiles.length === 0) continue;
          const matched = result.pendingLocalFiles.map((p) => fileByName.get(basename(p))).filter((f) => !!f);
          if (matched.length === 0) {
            result.mediaFailed.push(
              ...result.pendingLocalFiles.map((p) => `${p}: ${t("products.import.fileNotProvided")}`)
            );
            continue;
          }
          const form = new FormData();
          for (const f of matched) form.append("files", f);
          try {
            await $fetch(`/api/products/${result.productId}/media`, {
              method: "POST",
              body: form
            });
            result.mediaUploaded += matched.length;
          } catch (e) {
            result.mediaFailed.push(e?.data?.message || "upload_failed");
          }
        }
        progress.value = 100;
        toast.success(
          t("products.import.done", {
            created: summary.value.created,
            updated: summary.value.updated
          })
        );
      } catch (e) {
        toast.error(e?.data?.message || t("products.import.failed"));
      } finally {
        importing.value = false;
      }
    }
    function reset() {
      parsedRows.value = [];
      results.value = [];
      localFiles.value = [];
      fileName.value = "";
      progress.value = 0;
    }
    useHead({ title: t("products.import.title") });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_UiButton = __nuxt_component_2;
      const _component_Icon = __nuxt_component_0$1;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-6" }, _attrs))}><div class="flex items-center gap-4">`);
      _push(ssrRenderComponent(_component_UiButton, {
        variant: "ghost",
        size: "icon",
        onClick: ($event) => unref(router).push("/admin/products")
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_Icon, {
              name: "lucide:arrow-left",
              class: "h-5 w-5 rtl:rotate-180"
            }, null, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_Icon, {
                name: "lucide:arrow-left",
                class: "h-5 w-5 rtl:rotate-180"
              })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<div class="flex-1"><h1 class="text-2xl font-semibold tracking-tight text-gray-900">${ssrInterpolate(unref(t)("products.import.title"))}</h1><p class="mt-1 text-sm text-gray-500">${ssrInterpolate(unref(t)("products.import.subtitle"))}</p></div>`);
      _push(ssrRenderComponent(_component_UiButton, {
        variant: "outline",
        onClick: downloadTemplate
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_Icon, {
              name: "lucide:download",
              class: "h-4 w-4 ltr:mr-2 rtl:ml-2"
            }, null, _parent2, _scopeId));
            _push2(` ${ssrInterpolate(unref(t)("products.import.template"))}`);
          } else {
            return [
              createVNode(_component_Icon, {
                name: "lucide:download",
                class: "h-4 w-4 ltr:mr-2 rtl:ml-2"
              }),
              createTextVNode(" " + toDisplayString(unref(t)("products.import.template")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><div class="grid gap-4 md:grid-cols-2"><label class="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-gray-200 bg-white p-8 text-center transition-colors hover:border-primary-400 hover:bg-primary-50/30">`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:file-spreadsheet",
        class: "h-8 w-8 text-gray-300"
      }, null, _parent));
      _push(`<span class="text-sm font-medium text-gray-900">${ssrInterpolate(unref(fileName) || unref(t)("products.import.dropXlsx"))}</span><span class="text-xs text-gray-500">${ssrInterpolate(unref(t)("products.import.xlsxHint"))}</span><input type="file" accept=".xlsx,.xls" class="hidden"></label><label class="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-gray-200 bg-white p-8 text-center transition-colors hover:border-primary-400 hover:bg-primary-50/30">`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:images",
        class: "h-8 w-8 text-gray-300"
      }, null, _parent));
      _push(`<span class="text-sm font-medium text-gray-900">${ssrInterpolate(unref(localFiles).length ? unref(t)("products.import.filesSelected", { count: unref(localFiles).length }) : unref(t)("products.import.dropMedia"))}</span><span class="text-xs text-gray-500">${ssrInterpolate(unref(t)("products.import.mediaHint"))} `);
      if (unref(localPathsReferenced).size) {
        _push(`<!--[--> · ${ssrInterpolate(unref(t)("products.import.matched", { matched: unref(matchedLocalCount), total: unref(localPathsReferenced).size }))}<!--]-->`);
      } else {
        _push(`<!---->`);
      }
      _push(`</span><input type="file" accept="image/*,application/pdf" multiple class="hidden"></label></div>`);
      if (unref(parsing)) {
        _push(`<div class="flex justify-center py-8">`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:loader-2",
          class: "h-6 w-6 animate-spin text-gray-400"
        }, null, _parent));
        _push(`</div>`);
      } else if (unref(parsedRows).length && !unref(results).length) {
        _push(`<div class="space-y-4"><div class="flex flex-wrap items-center justify-between gap-3"><div class="flex items-center gap-3 text-sm"><span class="font-medium text-gray-900">${ssrInterpolate(unref(t)("products.import.previewCount", { count: unref(parsedRows).length }))}</span><span class="rounded-full bg-success-muted px-2 py-0.5 text-xs font-semibold text-success">${ssrInterpolate(unref(validRows).length)} ${ssrInterpolate(unref(t)("products.import.valid"))}</span>`);
        if (unref(invalidRows).length) {
          _push(`<span class="rounded-full bg-destructive-muted px-2 py-0.5 text-xs font-semibold text-destructive">${ssrInterpolate(unref(invalidRows).length)} ${ssrInterpolate(unref(t)("products.import.invalid"))}</span>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div><div class="flex gap-2">`);
        _push(ssrRenderComponent(_component_UiButton, {
          variant: "outline",
          onClick: reset
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(unref(t)("app.cancel"))}`);
            } else {
              return [
                createTextVNode(toDisplayString(unref(t)("app.cancel")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(ssrRenderComponent(_component_UiButton, {
          disabled: unref(validRows).length === 0,
          loading: unref(importing),
          onClick: runImport
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_component_Icon, {
                name: "lucide:upload",
                class: "h-4 w-4 ltr:mr-2 rtl:ml-2"
              }, null, _parent2, _scopeId));
              _push2(` ${ssrInterpolate(unref(t)("products.import.run", { count: unref(validRows).length }))}`);
            } else {
              return [
                createVNode(_component_Icon, {
                  name: "lucide:upload",
                  class: "h-4 w-4 ltr:mr-2 rtl:ml-2"
                }),
                createTextVNode(" " + toDisplayString(unref(t)("products.import.run", { count: unref(validRows).length })), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div></div><div class="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm"><div class="max-h-[28rem] overflow-auto"><table class="w-full text-sm"><thead class="sticky top-0 bg-gray-50"><tr class="border-b border-gray-100 text-xs uppercase text-gray-500"><th class="px-3 py-2 font-medium ltr:text-left rtl:text-right">#</th><th class="px-3 py-2 font-medium ltr:text-left rtl:text-right">${ssrInterpolate(unref(t)("products.product_name"))}</th><th class="px-3 py-2 font-medium ltr:text-left rtl:text-right">${ssrInterpolate(unref(t)("products.sku"))}</th><th class="px-3 py-2 font-medium ltr:text-left rtl:text-right">${ssrInterpolate(unref(t)("products.category"))}</th><th class="px-3 py-2 font-medium ltr:text-right rtl:text-left">${ssrInterpolate(unref(t)("products.selling_price"))}</th><th class="px-3 py-2 font-medium ltr:text-right rtl:text-left">${ssrInterpolate(unref(t)("products.stock"))}</th><th class="px-3 py-2 font-medium ltr:text-left rtl:text-right">${ssrInterpolate(unref(t)("products.import.media"))}</th><th class="px-3 py-2 font-medium ltr:text-left rtl:text-right">${ssrInterpolate(unref(t)("products.import.status"))}</th></tr></thead><tbody><!--[-->`);
        ssrRenderList(unref(parsedRows), (row) => {
          _push(`<tr class="${ssrRenderClass([row.errors.length ? "bg-destructive-muted/40" : "", "border-b border-gray-50 last:border-0"])}"><td class="px-3 py-2 font-mono text-xs text-gray-400">${ssrInterpolate(row.line)}</td><td class="max-w-48 truncate px-3 py-2 font-medium text-gray-900">${ssrInterpolate(row.name || "—")}</td><td class="px-3 py-2 font-mono text-xs text-gray-500">${ssrInterpolate(row.sku || "—")}</td><td class="px-3 py-2 text-gray-600">${ssrInterpolate(row.category || "—")}</td><td class="px-3 py-2 font-mono ltr:text-right rtl:text-left">${ssrInterpolate(row.price ?? "—")}</td><td class="px-3 py-2 font-mono ltr:text-right rtl:text-left">${ssrInterpolate(row.quantity ?? "—")}</td><td class="px-3 py-2 text-xs text-gray-500">${ssrInterpolate(row.imagePaths.length + row.technicalFilePaths.length || "—")}</td><td class="px-3 py-2">`);
          if (row.errors.length) {
            _push(`<span class="text-xs font-medium text-destructive">${ssrInterpolate(row.errors.join(", "))}</span>`);
          } else {
            _push(`<span class="text-xs font-medium text-success">${ssrInterpolate(unref(t)("products.import.ready"))}</span>`);
          }
          _push(`</td></tr>`);
        });
        _push(`<!--]--></tbody></table></div></div>`);
        if (unref(importing)) {
          _push(`<div class="h-2 overflow-hidden rounded-full bg-gray-100"><div class="h-full rounded-full bg-primary-600 transition-all duration-300" style="${ssrRenderStyle({ width: `${unref(progress)}%` })}"></div></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div>`);
      } else if (unref(results).length) {
        _push(`<div class="space-y-4"><div class="grid gap-3 sm:grid-cols-3"><div class="rounded-xl border border-gray-200 bg-white p-4 shadow-sm"><p class="text-2xl font-bold text-success">${ssrInterpolate(unref(summary).created)}</p><p class="text-sm text-gray-500">${ssrInterpolate(unref(t)("products.import.created"))}</p></div><div class="rounded-xl border border-gray-200 bg-white p-4 shadow-sm"><p class="text-2xl font-bold text-cobalt-600">${ssrInterpolate(unref(summary).updated)}</p><p class="text-sm text-gray-500">${ssrInterpolate(unref(t)("products.import.updated"))}</p></div><div class="rounded-xl border border-gray-200 bg-white p-4 shadow-sm"><p class="${ssrRenderClass([unref(summary).skipped ? "text-destructive" : "text-gray-300", "text-2xl font-bold"])}">${ssrInterpolate(unref(summary).skipped)}</p><p class="text-sm text-gray-500">${ssrInterpolate(unref(t)("products.import.skipped"))}</p></div></div><p class="text-sm text-gray-600">${ssrInterpolate(unref(t)("products.import.mediaSummary", { count: unref(summary).mediaUploaded }))}</p>`);
        if (unref(summary).mediaFailed.length) {
          _push(`<div class="rounded-xl border border-warning/30 bg-warning-muted p-4"><p class="mb-2 text-sm font-semibold text-gray-900">${ssrInterpolate(unref(t)("products.import.mediaFailures"))}</p><ul class="max-h-40 space-y-1 overflow-auto text-xs text-gray-600"><!--[-->`);
          ssrRenderList(unref(summary).mediaFailed, (f, i) => {
            _push(`<li class="font-mono"> L${ssrInterpolate(f.line)} · ${ssrInterpolate(f.message)}</li>`);
          });
          _push(`<!--]--></ul></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<div class="flex gap-2">`);
        _push(ssrRenderComponent(_component_UiButton, {
          variant: "outline",
          onClick: reset
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(unref(t)("products.import.another"))}`);
            } else {
              return [
                createTextVNode(toDisplayString(unref(t)("products.import.another")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(ssrRenderComponent(_component_UiButton, {
          onClick: ($event) => unref(router).push("/admin/products")
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(unref(t)("products.back_to_products"))}`);
            } else {
              return [
                createTextVNode(toDisplayString(unref(t)("products.back_to_products")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div></div>`);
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/products/import.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=import-Bo8NTVfS.mjs.map
