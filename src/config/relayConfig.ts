/**
 * Google Apps Script Relay configuration (public web app URL only).
 * NEVER put GEMINI_API_KEY or any private secret in this file or VITE_* env vars.
 */
export const DEFAULT_RELAY_URL: string = (
  import.meta.env.VITE_GAS_RELAY_URL || ''
).trim();

const RELAY_URL_STORAGE_KEY = 'dd_relay_url';
const INVITE_CODE_STORAGE_KEY = 'dd_invite_code';

export function isValidHttpsUrl(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function getCustomRelayUrl(): string {
  try {
    return (localStorage.getItem(RELAY_URL_STORAGE_KEY) || '').trim();
  } catch {
    return '';
  }
}

export function saveCustomRelayUrl(url: string): void {
  try {
    const trimmed = url.trim();
    if (trimmed && isValidHttpsUrl(trimmed)) {
      localStorage.setItem(RELAY_URL_STORAGE_KEY, trimmed);
    } else if (!trimmed) {
      localStorage.removeItem(RELAY_URL_STORAGE_KEY);
    }
  } catch {
    // ignore storage errors
  }
}

export function getEffectiveRelayUrl(): string {
  const custom = getCustomRelayUrl();
  if (custom && isValidHttpsUrl(custom)) return custom;
  if (DEFAULT_RELAY_URL && isValidHttpsUrl(DEFAULT_RELAY_URL)) return DEFAULT_RELAY_URL;
  return '';
}

export function getInviteCode(): string {
  try {
    return (localStorage.getItem(INVITE_CODE_STORAGE_KEY) || '').trim();
  } catch {
    return '';
  }
}

export function saveInviteCode(code: string): void {
  try {
    const trimmed = code.trim();
    if (trimmed) {
      localStorage.setItem(INVITE_CODE_STORAGE_KEY, trimmed);
    } else {
      localStorage.removeItem(INVITE_CODE_STORAGE_KEY);
    }
  } catch {
    // ignore storage errors
  }
}

export interface RelayResponse<T = Record<string, unknown>> {
  ok: boolean;
  code?: string;
  message?: string;
  data?: T;
}

/**
 * Sends a CORS-preflight-free POST request to the Google Apps Script Web App.
 * Uses strictly `Content-Type: text/plain;charset=utf-8` (never application/json).
 */
export async function postToRelay<T = Record<string, unknown>>(
  payload: Record<string, unknown>,
  overrideUrl?: string
): Promise<RelayResponse<T>> {
  const targetUrl = (overrideUrl !== undefined ? overrideUrl : getEffectiveRelayUrl()).trim();
  if (!targetUrl || !isValidHttpsUrl(targetUrl)) {
    return { ok: false, code: 'RELAY_NOT_CONFIGURED', message: 'Relay URL is not configured.' };
  }

  try {
    const response = await fetch(targetUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify(payload),
    });

    const text = await response.text();
    let parsed: Record<string, unknown> | null = null;
    try {
      const json = JSON.parse(text);
      if (json && typeof json === 'object') {
        parsed = json as Record<string, unknown>;
      }
    } catch {
      parsed = null;
    }

    if (!parsed) {
      return {
        ok: false,
        code: response.ok ? 'INVALID_RESPONSE' : 'HTTP_ERROR',
        message: 'Could not parse relay server response.',
      };
    }

    if (parsed.ok === false || (typeof parsed.error === 'string' && parsed.error)) {
      return {
        ok: false,
        code: typeof parsed.code === 'string' ? parsed.code : 'RELAY_ERROR',
        message:
          typeof parsed.message === 'string'
            ? parsed.message
            : typeof parsed.error === 'string'
              ? parsed.error
              : 'Relay request failed.',
        data: parsed as T,
      };
    }

    if (!response.ok) {
      return {
        ok: false,
        code: typeof parsed.code === 'string' ? parsed.code : 'HTTP_ERROR',
        message: typeof parsed.message === 'string' ? parsed.message : 'Relay HTTP error.',
        data: parsed as T,
      };
    }

    return {
      ok: true,
      code: typeof parsed.code === 'string' ? parsed.code : undefined,
      message: typeof parsed.message === 'string' ? parsed.message : undefined,
      data: parsed as T,
    };
  } catch {
    return {
      ok: false,
      code: 'NETWORK_ERROR',
      message: 'Failed to reach relay server.',
    };
  }
}

export interface VerifyCodeResult {
  ok?: boolean;
  remaining?: number;
  remainingCount?: number;
  limit?: number;
  enabled?: boolean;
  code?: string;
  message?: string;
}

export async function verifyInviteCode(
  inviteCode: string,
  overrideUrl?: string
): Promise<RelayResponse<VerifyCodeResult>> {
  return postToRelay<VerifyCodeResult>(
    {
      action: 'verify_code',
      inviteCode: inviteCode.trim(),
    },
    overrideUrl
  );
}
