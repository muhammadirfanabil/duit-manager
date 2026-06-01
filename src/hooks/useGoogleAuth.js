import { useApp } from "../contexts/AppContext";

export function useGoogleAuth() {
  const { setAccessToken, setUserInfo } = useApp();

  const login = () => {
    const initClient = () => {
      const client = window.google.accounts.oauth2.initTokenClient({
        client_id: import.meta.env.VITE_GOOGLE_CLIENT_ID,
        scope: [
          "https://www.googleapis.com/auth/spreadsheets",
          "https://www.googleapis.com/auth/drive.file",
          "https://www.googleapis.com/auth/userinfo.email",
          "https://www.googleapis.com/auth/userinfo.profile",
        ].join(" "),
        callback: async (res) => {
          if (res.access_token) {
            setAccessToken(res.access_token);
            const profile = await fetch(
              "https://www.googleapis.com/oauth2/v3/userinfo",
              {
                headers: { Authorization: `Bearer ${res.access_token}` },
              },
            ).then((r) => r.json());
            setUserInfo(profile);
          }
        },
      });
      client.requestAccessToken();
    };

    if (window.google) {
      initClient();
    } else {
      window.addEventListener("load", initClient, { once: true });
    }
  };

  return { login };
}
