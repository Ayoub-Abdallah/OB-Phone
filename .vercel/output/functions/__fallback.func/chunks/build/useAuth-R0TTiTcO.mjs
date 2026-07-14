import { l as useUserSession } from './server.mjs';
import { computed } from 'vue';

function useAuth() {
  const {
    fetch: refreshSession,
    user,
    loggedIn,
    clear: clearSession
  } = useUserSession();
  const typedUser = computed(() => user.value);
  const isAuthenticated = computed(() => loggedIn.value);
  const isAdmin = computed(() => typedUser.value?.role === "admin");
  const canEdit = computed(() => typedUser.value?.role !== "viewer");
  async function login(email, password) {
    const result = await $fetch("/api/auth/login", {
      method: "POST",
      body: { email, password }
    });
    await refreshSession();
    return result;
  }
  async function setup(email, password, name) {
    const result = await $fetch("/api/auth/setup", {
      method: "POST",
      body: { email, password, name }
    });
    await refreshSession();
    return result;
  }
  async function logout() {
    await $fetch("/api/auth/logout", { method: "POST" });
    await clearSession();
  }
  return {
    // State - directly from useUserSession
    user: typedUser,
    isAuthenticated,
    isAdmin,
    canEdit,
    // Actions
    login,
    setup,
    logout,
    refreshSession
  };
}

export { useAuth as u };
//# sourceMappingURL=useAuth-R0TTiTcO.mjs.map
