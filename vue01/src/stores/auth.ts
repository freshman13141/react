import { defineStore } from 'pinia';
import type { User } from '../types/user'; // 假设定义了用户类型

export const useAuthStore = defineStore('auth', {
    state: () => ({
        user: null as User | null,
        token: null as string | null,
    }),
    actions: {
        setUser(user: User) {
            this.user = user;
        },
        setToken(token: string) {
            this.token = token;
        },
        logout() {
            this.user = null;
            this.token = null;
        },
    },
});