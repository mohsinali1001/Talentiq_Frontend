
import axios from "axios";
import { supabase } from "../supabase/client";
import { normalizeResponse } from "./response";
import { attachNormalizedError } from "./errors";

const baseURL = import.meta.env.VITE_API_BASE_URL;

if (!baseURL) {
  throw new Error("Missing VITE_API_BASE_URL in environment configuration.");
}

export const api = axios.create({
  baseURL,
  timeout: 30000,
  headers: {
    Accept: "application/json",
    // Lets API calls pass ngrok's free-plan browser warning page. Ignored by any other host.
    "ngrok-skip-browser-warning": "true",
  },
});

api.interceptors.request.use(async (config) => {
  const {
    data: { session },
    error,
  } = await supabase.auth.getSession();

  if (error) {
    throw error;
  }

  const token = session?.access_token;

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  } else {
    delete config.headers.Authorization;
  }

  return config;
});

api.interceptors.response.use(
  normalizeResponse,
  attachNormalizedError,
);
