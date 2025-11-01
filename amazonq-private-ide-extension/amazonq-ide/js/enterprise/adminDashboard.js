class AdminDashboard {
    constructor() {
        this.users = new Map();
        this.analytics = { activeUsers: 0, totalProjects: 0, apiCalls: 0 };
    }

    createUser(email, role = 'user') {
        const userId = Date.now().toString();
        const user = {
            id: userId,
            email,
            role,
            status: 'active',
            createdAt: new Date().toISOString(),
            quota: { storage: 10737418240, projects: 50 }
        };
        this.users.set(userId, user);
        return user;
    }

    getUsers(filters = {}) {
        let users = Array.from(this.users.values());
        if (filters.role) users = users.filter(u => u.role === filters.role);
        return users;
    }

    getAnalytics() {
        return { ...this.analytics, totalUsers: this.users.size };
    }
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = AdminDashboard;
}
