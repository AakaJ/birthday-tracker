import {
    createContext,
    useContext,
    useEffect,
    useState,
    type ReactNode,
} from "react";
import * as SecureStore from "expo-secure-store";

const API_URL = process.env.EXPO_PUBLIC_API_URL;

type User = {
    id: string;
    name: string;
    email: string;
    avatar?: string;
};

type AuthContextType = {
    user: User | null;
    token: string | null;
    loading: boolean;
    isAuthenticated: boolean;
    loginWithGoogle: (googleToken: string) => Promise<void>;
    logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(
    undefined
)

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [token, setToken] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadSession();
    }, []);

    async function loadSession() {
        try {
            const storedToken = await SecureStore.getItemAsync("auth_token");

            if (!storedToken) {
                return;
            }

            const response = await fetch(`${API_URL}/auth/google/profile`, {
                headers: {
                    Authorization: `Bearer ${storedToken}`,
                },
            });

            if (!response.ok) {
                await SecureStore.deleteItemAsync("auth_token");
                return;
            }

            const user = await response.json();

            setToken(storedToken);
            setUser(user);
        } catch (error) {
            console.error("Failed to restore session:", error);
        } finally {
            setLoading(false);
        }
    }

    async function loginWithGoogle(googleToken: string) {
        const response = await fetch(`${API_URL}/auth/google/mobile`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                idToken: googleToken,
            }),
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Google login failed");
        }

        await SecureStore.setItemAsync(
            "auth_token",
            data.token
        );

        setToken(data.token);
        setUser(data.user);
    }

    async function logout() {
        await SecureStore.deleteItemAsync("auth_token");

        setToken(null);
        setUser(null);
    }

    return (
        <AuthContext.Provider
            value={{
                user,
                token,
                loading,
                isAuthenticated: user !== null,
                loginWithGoogle,
                logout
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error(
            "useSauth must be used inside AuthProvider"
        );
    }

    return context;
}