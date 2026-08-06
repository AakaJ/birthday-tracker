import { useEffect } from "react";
import * as WebBrowser from "expo-web-browser";
import * as AuthSession from "expo-auth-session";
import { Pressable, Text } from "react-native";
import { useAuth } from "@/contexts/AuthContext";

WebBrowser.maybeCompleteAuthSession();

const discovery = {
    authorizationEndpoint:
        "https://accounts.google.com/o/oauth2/v2/auth",
    tokenEndpoint:
        "https://oauth2.googleapis.com/token",
};
const { loginWithGoogle } = useAuth();

export default function GoogleLogin() {
    const redirectUri = AuthSession.makeRedirectUri({
        scheme: "mobile",
        path: "oauth",
    });

    const [request, response, promptAsync] = 
        AuthSession.useAuthRequest(
            {
                clientId: process.env.EXPO_PUBLIC_GOOGLE_CLIENT_ID!,
                scopes: ["openid", "profile", "email"],
                redirectUri,
                responseType: AuthSession.ResponseType.Code,
                usePKCE: true,
            },
            discovery
        );

    useEffect(() => {
        if (response?.type !== "success") {
            return;
        }

        async function authenticate() {
            try {
                await loginWithGoogle(response?.params.id_token);
            } catch (error) {
                console.error("Login failed:", error);
            }
        }

        authenticate();
    }, [response]);

    return (
        <Pressable
            disabled={!request}
            onPress={() => promptAsync()}
            className="bg-white border border-gray-300 p-3 rounded-xl"
        >
            <Text className="text-center">
                Continue with Google
            </Text>
        </Pressable>
    )
}