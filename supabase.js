const SUPABASE_URL = 'YOUR_SUPABASE_URL_HERE';
const SUPABASE_ANON_KEY = 'YOUR_SUPABASE_ANON_KEY_HERE';

function getSupabaseClient() {
  return new Promise((resolve) => {
    if (window.supabaseClient) { resolve(window.supabaseClient); return; }
    const hasValidConfig = typeof SUPABASE_URL === 'string' && typeof SUPABASE_ANON_KEY === 'string' && SUPABASE_URL && SUPABASE_ANON_KEY && !SUPABASE_URL.includes('YOUR_SUPABASE_URL_HERE') && !SUPABASE_ANON_KEY.includes('YOUR_SUPABASE_ANON_KEY_HERE');
    if (!hasValidConfig) { resolve(null); return; }
    if (window.supabase) {
      try { window.supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY); resolve(window.supabaseClient); return; } catch(e) {}
    }
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js';
    script.onload = () => {
      try { window.supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY); resolve(window.supabaseClient); } catch(e) { resolve(null); }
    };
    script.onerror = () => resolve(null);
    document.head.appendChild(script);
    setTimeout(() => { if (!window.supabaseClient) resolve(null); }, 10000);
  });
}

// Create a chainable proxy that waits for the supabase client before executing any query
function createSupabaseProxy() {
  return new Proxy({}, {
    get(target, prop) {
      return function (...args) {
        const result = (async () => {
          const client = await getSupabaseClient();
          if (!client) {
            console.error('Supabase not configured. Set URL and key in js/supabase.js');
            return { data: null, error: new Error('Supabase not configured') };
          }
          const call = client[prop](...args);
          // If this is a table call (like .from('users')), it returns a query builder
          // We need to proxy the query builder too
          return createQueryBuilderProxy(call);
        })();
        return result;
      };
    }
  });
}

function createQueryBuilderProxy(promise) {
  const chainableMethods = ['select', 'insert', 'update', 'delete', 'eq', 'neq', 'gt', 'gte', 'lt', 'lte', 'like', 'ilike', 'or', 'not', 'in', 'is', 'order', 'limit', 'single', 'maybeSingle'];

  return new Proxy(promise, {
    get(target, prop) {
      if (chainableMethods.includes(prop)) {
        return (...args) => {
          return createQueryBuilderProxy(
            promise.then(qb => qb[prop](...args))
          );
        };
      }
      // For then/catch (to make it thenable)
      if (prop === 'then' || prop === 'catch') {
        return (...args) => promise.then(result => result[prop] ? result[prop](...args) : result);
      }
      return target[prop];
    }
  });
}

export const supabase = createSupabaseProxy();
export { getSupabaseClient, SUPABASE_URL, SUPABASE_ANON_KEY };
