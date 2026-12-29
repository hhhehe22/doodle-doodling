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

    const nestedObj =
      parsed.result && typeof parsed.result === 'object' && !Array.isArray(parsed.result)
        ? (parsed.result as Record<string, unknown>)
        : parsed.data && typeof parsed.data === 'object' && !Array.isArray(parsed.data)
          ? (parsed.data as Record<string, unknown>)
          : null;

    const rawError = parsed.error ?? nestedObj?.error;
    const errObj =
      rawError && typeof rawError === 'object' && !Array.isArray(rawError)
        ? (rawError as Record<string, unknown>)
        : null;

    const statusNum =
      typeof parsed.status === 'number'
        ? parsed.status
        : typeof parsed.httpStatus === 'number'
          ? parsed.httpStatus
          : typeof errObj?.code === 'number'
            ? errObj.code
            : typeof parsed.code === 'number'
              ? parsed.code
              : response.status;

    const rawCodeStr = String(parsed.code ?? errObj?.status ?? errObj?.code ?? '').toUpperCase();
    const rawMessageStr =
      typeof parsed.message === 'string'
        ? parsed.message
        : typeof rawError === 'string'
          ? rawError
          : typeof errObj?.message === 'string'
            ? errObj.message
            : '';

    const isOverloadError =
      statusNum === 503 ||
      rawCodeStr === '503' ||
      rawCodeStr === 'UNAVAILABLE' ||
      rawCodeStr === 'SERVICE_UNAVAILABLE' ||
      rawCodeStr === 'OVERLOADED' ||
      /high demand|overloaded|temporarily unavailable|\b503\b/i.test(rawMessageStr);

    const isQuotaError =
      statusNum === 429 ||
      rawCodeStr === '429' ||
      rawCodeStr === 'RESOURCE_EXHAUSTED' ||
      rawCodeStr === 'QUOTA_EXCEEDED';

    if (
      parsed.ok === false ||
      Boolean(rawError) ||
      !response.ok ||
      statusNum >= 400 ||
      isOverloadError ||
      isQuotaError
    ) {
      const normalizedCode = isOverloadError
        ? 'SERVICE_UNAVAILABLE'
        : isQuotaError
          ? 'QUOTA_EXCEEDED'
          : typeof parsed.code === 'string' && parsed.code
            ? parsed.code
            : !response.ok
              ? 'HTTP_ERROR'
              : 'RELAY_ERROR';

      return {
        ok: false,
        code: normalizedCode,
        message: rawMessageStr || 'Relay request failed.',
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
