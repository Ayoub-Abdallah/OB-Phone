import { inject } from 'vue';

function useToast() {
  const injected = inject("toast", null);
  let base;
  if (injected) {
    base = injected;
  } else {
    console.warn(
      "Toast system not initialized. Make sure UiToastContainer is in your app."
    );
    base = {
      add: () => "",
      success: () => "",
      error: () => "",
      warning: () => "",
      info: () => "",
      remove: () => {
      },
      clear: () => {
      }
    };
  }
  function showToast(message, type) {
    switch (type) {
      case "error":
        return base.error(message);
      case "warning":
        return base.warning(message);
      case "info":
        return base.info(message);
      case "success":
      default:
        return base.success(message);
    }
  }
  return { ...base, showToast };
}

export { useToast as u };
//# sourceMappingURL=useToast-isk-SqHT.mjs.map
