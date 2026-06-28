export const STATUSES = [
  [100, 'Continue', 'The server received the request headers and the client should continue sending the body.', 'informational'],
  [101, 'Switching Protocols', 'The server is switching protocols as requested by the client.', 'informational'],
  [200, 'OK', 'The request succeeded.', 'success'],
  [201, 'Created', 'The request succeeded and a new resource was created.', 'success'],
  [202, 'Accepted', 'The request was accepted for processing but is not complete yet.', 'success'],
  [204, 'No Content', 'The request succeeded and there is no response body.', 'success'],
  [301, 'Moved Permanently', 'The resource has permanently moved to a new URL.', 'redirect'],
  [302, 'Found', 'The resource is temporarily available at another URL.', 'redirect'],
  [304, 'Not Modified', 'The cached response can be reused.', 'redirect'],
  [307, 'Temporary Redirect', 'Repeat the request at another URL with the same method.', 'redirect'],
  [308, 'Permanent Redirect', 'Repeat the request at another URL permanently with the same method.', 'redirect'],
  [400, 'Bad Request', 'The server could not understand or validate the request.', 'client-error'],
  [401, 'Unauthorized', 'Authentication is required or failed.', 'client-error'],
  [403, 'Forbidden', 'The server understood the request but refuses to authorize it.', 'client-error'],
  [404, 'Not Found', 'The requested resource does not exist or is hidden.', 'client-error'],
  [405, 'Method Not Allowed', 'The HTTP method is not supported for this resource.', 'client-error'],
  [409, 'Conflict', 'The request conflicts with current resource state.', 'client-error'],
  [410, 'Gone', 'The resource used to exist but is no longer available.', 'client-error'],
  [415, 'Unsupported Media Type', 'The request content type is not supported.', 'client-error'],
  [422, 'Unprocessable Content', 'The request syntax is valid but semantic validation failed.', 'client-error'],
  [429, 'Too Many Requests', 'The client sent too many requests in a given time window.', 'client-error'],
  [500, 'Internal Server Error', 'The server hit an unexpected error.', 'server-error'],
  [501, 'Not Implemented', 'The server does not support the requested functionality.', 'server-error'],
  [502, 'Bad Gateway', 'A gateway received an invalid response from an upstream server.', 'server-error'],
  [503, 'Service Unavailable', 'The server is temporarily unable to handle the request.', 'server-error'],
  [504, 'Gateway Timeout', 'A gateway did not receive a timely upstream response.', 'server-error']
].map(([code, phrase, meaning, group]) => ({ code, phrase, meaning, group, hint: hintFor(code) }));

function hintFor(code) {
  const hints = {
    200: 'Use for successful reads or generic successful operations.',
    201: 'Use after creating a resource; include Location when useful.',
    204: 'Use for successful deletes/updates when no body is needed.',
    301: 'Permanent redirect; clients may cache it.',
    302: 'Temporary redirect; method changes are client-dependent.',
    307: 'Temporary redirect that preserves method and body.',
    308: 'Permanent redirect that preserves method and body.',
    400: 'Use for malformed JSON, invalid query syntax, or bad request shape.',
    401: 'Use when login/token is missing or invalid; include WWW-Authenticate when appropriate.',
    403: 'Use when identity is known but permission is denied.',
    404: 'Use when a resource is missing; can also hide forbidden resources.',
    409: 'Use for duplicate resources, version conflicts, or state conflicts.',
    422: 'Use for validation errors when request syntax is otherwise valid.',
    429: 'Include Retry-After when possible.',
    500: 'Generic server bug; avoid leaking internals.',
    502: 'Usually gateway/proxy/upstream issue.',
    503: 'Use during maintenance or overload; include Retry-After when possible.',
    504: 'Usually upstream timeout through a gateway/proxy.'
  };
  return hints[code] || 'Use when it precisely matches the HTTP semantics.';
}

export function searchStatuses(query = '') {
  const q = String(query || '').trim().toLowerCase();
  if (!q) return STATUSES;
  if (/^\d+$/.test(q)) return STATUSES.filter(s => String(s.code).startsWith(q));
  return STATUSES.filter(s => `${s.code} ${s.phrase} ${s.meaning} ${s.group} ${s.hint}`.toLowerCase().includes(q));
}

export function compareStatuses(codes) {
  return codes.map(code => STATUSES.find(s => s.code === Number(code))).filter(Boolean);
}

export function formatStatuses(statuses, format = 'text') {
  if (format === 'json') return `${JSON.stringify({ statuses, count: statuses.length }, null, 2)}\n`;
  if (format === 'markdown') {
    const lines = ['| Code | Phrase | Group | When to use |', '|---:|---|---|---|'];
    for (const s of statuses) lines.push(`| ${s.code} | ${s.phrase} | ${s.group} | ${s.hint} |`);
    return `${lines.join('\n')}\n`;
  }
  if (!statuses.length) return 'No matching HTTP status codes.\n';
  return statuses.map(s => `${s.code} ${s.phrase}\n  ${s.meaning}\n  group: ${s.group}\n  tip: ${s.hint}`).join('\n\n') + '\n';
}
