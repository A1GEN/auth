const BASE_URL = "https://api.escuelajs.co/api/v1";
const endpoints = {
    login: `${BASE_URL}/auth/login`,
    get_profile: `${BASE_URL}/auth/profile`,
};



const authService = {
    login: async (email, password) => {
        const response = await fetch(endpoints.login, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ email, password })
        });
        return response.json();
    },
    getProfile: async (token) => {
        const response = await fetch(endpoints.get_profile, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`
            }
        });
        return response.json();
    }
};


export const { login, getProfile } = authService;