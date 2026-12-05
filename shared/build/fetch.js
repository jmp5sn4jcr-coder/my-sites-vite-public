// Загрузка JSON-данных во время сборки на базе встроенного fetch (Node 20+)

let cachedProxyUrl = null;
let cachedDispatcher = null;

async function getProxyDispatcher(proxyUrl) {
  if (!proxyUrl) return undefined;
  if (cachedProxyUrl === proxyUrl && cachedDispatcher) {
    return cachedDispatcher;
  }
  try {
    const { ProxyAgent } = await import('undici');
    cachedProxyUrl = proxyUrl;
    cachedDispatcher = new ProxyAgent(proxyUrl);
    return cachedDispatcher;
  } catch (err) {
    throw new Error(
      `Задан PROXY_URL (${proxyUrl}), но пакет "undici" недоступен для создания ProxyAgent: ${err.message}`
    );
  }
}

/**
 * Загружает JSON по URL с поддержкой опционального прокси через переменную окружения PROXY_URL.
 * @param {string} url
 * @param {RequestInit} [options]
 * @returns {Promise<any>}
 */
export async function fetchJson(url, options = {}) {
  const proxyUrl = process.env.PROXY_URL;
  const dispatcher = await getProxyDispatcher(proxyUrl);

  const fetchOptions = {
    method: 'GET',
    ...options,
    headers: {
      'Content-Type': 'application/json;charset=utf-8',
      ...options.headers,
    },
    ...(dispatcher ? { dispatcher } : {}),
  };

  const response = await fetch(url, fetchOptions);
  if (!response.ok) {
    throw new Error(`Ошибка загрузки ${url}: ${response.status} ${response.statusText}`);
  }
  return response.json();
}
