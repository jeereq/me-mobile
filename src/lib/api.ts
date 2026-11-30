import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

import type { EtatAbonnement } from './abonnement';
import { debutChargement } from './chargement';

/**
 * Adresse de me-api, ou null quand l'app tourne en mode local (aucune variable configurée).
 * En mode local, tout reste sur le téléphone et l'unique utilisateur est admin.
 */
export const API_URL = process.env.EXPO_PUBLIC_API_URL?.trim().replace(/\/+$/, '') || null;

/** `motDePasse` et `google` : modes de connexion du compte ; `abonnement` : offre en cours (absents avec un ancien serveur). */
export type ApiUser = {
  emailVerifie?: boolean; id: string; /** Photo de profil, obligatoire pour les options de Finances. */ photo?: string | null; /** Absent pour un compte créé avec son seul numéro. */ email: string | null; telephone?: string | null; nom: string; /** Nom donné à l'app (vide = « Me »). */ nomApp?: string; role: 'ADMIN' | 'COMMERCIAL' | 'UTILISATEUR'; /** Modules ouverts : tous pour un admin, ceux cochés pour un commercial. */ modules?: string[]; motDePasse?: boolean; google?: boolean; abonnement?: EtatAbonnement };
export type Session = { token: string; user: ApiUser };

const KEY_TOKEN = 'me.token';

// Le token va dans le trousseau du téléphone ; le web n'en a pas, il garde le stockage du navigateur.
export const tokenStore = {
  get: () => (Platform.OS === 'web' ? AsyncStorage.getItem(KEY_TOKEN) : SecureStore.getItemAsync(KEY_TOKEN)),
  set: (t: string) => (Platform.OS === 'web' ? AsyncStorage.setItem(KEY_TOKEN, t) : SecureStore.setItemAsync(KEY_TOKEN, t)),
  clear: () => (Platform.OS === 'web' ? AsyncStorage.removeItem(KEY_TOKEN) : SecureStore.deleteItemAsync(KEY_TOKEN)),
};

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
    /** Code lisible par l'app (ex. EMAIL_NON_VERIFIE). */
    public code?: string,
    /** Corps de la réponse (ex. la version du serveur jointe à un conflit de synchro). */
    public data?: unknown,
  ) {
    super(message);
  }
}

export type OptionsApi = { method?: string; body?: unknown; token?: string | null; /** Sans barre de chargement (synchro en arrière-plan). */ discret?: boolean; /** Pour couper une demande longue (canal temps réel). */ signal?: AbortSignal };

/** Appelle me-api et renvoie le JSON, ou lève une ApiError avec un message lisible. */
export async function api<T>(path: string, opts: OptionsApi = {}): Promise<T> {
  if (!API_URL) throw new ApiError(0, "Aucun serveur configuré (EXPO_PUBLIC_API_URL, voir le README).");
  const fin = opts.discret ? () => {} : debutChargement();
  try {
    return await appeler<T>(path, opts);
  } finally {
    fin();
  }
}

async function appeler<T>(path: string, opts: OptionsApi): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`${API_URL}/api${path}`, {
      method: opts.method ?? 'GET',
      headers: {
        ...(opts.body !== undefined ? { 'Content-Type': 'application/json' } : {}),
        ...(opts.token ? { Authorization: `Bearer ${opts.token}` } : {}),
      },
      body: opts.body !== undefined ? JSON.stringify(opts.body) : undefined,
      signal: opts.signal,
    });
  } catch {
    throw new ApiError(0, 'Serveur injoignable. Vérifie ta connexion.');
  }
  if (res.status === 204) return undefined as T;
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new ApiError(res.status, data?.error || data?.message || `Erreur ${res.status}`, data?.code, data);
  return data as T;
}

/**
 * Envoie un formulaire multipart (un fichier) à me-api et renvoie le JSON. Le navigateur ou React Native pose
 * lui-même l'en-tête Content-Type avec sa frontière : on ne le fixe pas.
 */
export async function apiFormulaire<T>(path: string, form: FormData, token: string | null): Promise<T> {
  if (!API_URL) throw new ApiError(0, "Aucun serveur configuré (EXPO_PUBLIC_API_URL, voir le README).");
  const fin = debutChargement();
  try {
    let res: Response;
    try {
      res = await fetch(`${API_URL}/api${path}`, { method: 'POST', headers: token ? { Authorization: `Bearer ${token}` } : {}, body: form });
    } catch {
      throw new ApiError(0, 'Serveur injoignable. Vérifie ta connexion.');
    }
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new ApiError(res.status, data?.error || data?.message || `Erreur ${res.status}`, data?.code, data);
    return data as T;
  } finally {
    fin();
  }
}
