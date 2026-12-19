import { useEffect, useState } from 'react';
import { ExternalLink, Globe, ShieldCheck, TrendingUp, Loader2 } from 'lucide-react';

const PRIVATE_WORKSPACE = 'https://vtab-seo-intelligence.balamuraleee.chatgpt.site/';
const NATIVE_ROOT = '/seo-intelligence/';
const NATIVE_ENABLED = import.meta.env.VITE_SEO_NATIVE_ENABLED === 'true';

type Props = { accessToken: string };
type ViewState = 'disabled' | 'opening' | 'ready' | 'unavailable';

/**
 * A native, same-origin dashboard when the SEO server has been configured.
 * The standalone private workspace remains available during migration.
 * Never send the admin access token to a third-party origin or iframe.
 */
export function SeoIntelligence({ accessToken }: Props) {
  const [state, setState] = useState<ViewState>(NATIVE_ENABLED ? 'opening' : 'disabled');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!NATIVE_ENABLED || !accessToken) return;
    const controller = new AbortController();
    let current = true;

    async function startSession() {
      try {
        const response = await fetch(NATIVE_ROOT + 'session', {
          method: 'POST',
          credentials: 'same-origin',
          headers: {
            Authorization: 'Bearer ' + accessToken,
            'X-VTAB-Request': '1',
          },
          signal: controller.signal,
        });
        // A static host may rewrite an unknown path to its React index.
        // Never mistake a generic 200 HTML response for an authorized session.
        if (!response.ok || !response.headers.get('content-type')?.includes('application/json')) {
          throw new Error('The native SEO service is unavailable or your account has not been authorized.');
        }
        const result: { authenticated?: boolean } = await response.json();
        if (result.authenticated !== true) throw new Error('SEO authentication was not confirmed.');
        if (current) { setState('ready'); setError(''); }
      } catch {
        if (current && !controller.signal.aborted) {
          setState('unavailable');
          setError('Could not establish the private native SEO session. The standalone workspace is still available.');
        }
      }
    }

    void startSession();
    // Renew the short-lived SEO cookie while the administrator is using this tab.
    const timer = window.setInterval(startSession, 4 * 60 * 1000);
    return () => {
      current = false;
      controller.abort();
      window.clearInterval(timer);
    };
  }, [accessToken]);

  const standalone = (
    <a href={PRIVATE_WORKSPACE} target="_blank" rel="noopener noreferrer"
      className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl px-5 py-3 text-sm font-semibold shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600">
      Open private SEO workspace <ExternalLink className="w-4 h-4" aria-hidden="true" />
    </a>
  );

  if (state === 'ready') {
    return (
      <section className="flex flex-col gap-4">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <p className="flex gap-2 items-center text-sm font-medium text-slate-600">
            <ShieldCheck className="w-5 h-5 text-emerald-600" aria-hidden="true" />
            Signed-in administrator · Read-only SEO data
          </p>
          <a href={NATIVE_ROOT} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-900">
            Open full screen <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
        <iframe title="VTAB SEO Intelligence" src={NATIVE_ROOT}
          referrerPolicy="same-origin" className="w-full min-h-[760px] h-[calc(100vh-12rem)] bg-white rounded-2xl border border-slate-200" />
      </section>
    );
  }

  return (
    <section aria-label="SEO Intelligence workspace" className="max-w-5xl space-y-5">
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-9">
        <div className="flex items-start gap-4 flex-wrap">
          <div className="rounded-2xl bg-blue-50 text-blue-700 p-4"><TrendingUp className="w-8 h-8" aria-hidden="true" /></div>
          <div className="flex-1 min-w-[220px]">
            <div className="flex gap-2 items-center text-sm font-semibold text-slate-500 mb-1"><Globe className="w-4 h-4" aria-hidden="true" /> www.vtabsquare.com</div>
            <h2 className="text-2xl font-bold text-slate-900">VTAB SEO Intelligence</h2>
            <p className="mt-2 text-slate-600 max-w-xl">Monitor organic search visibility, keyword performance, indexing, sitemap and technical website health in the private SEO workspace.</p>
            <p className="mt-4 flex items-center gap-2 text-sm font-medium text-slate-600"><ShieldCheck className="w-5 h-5 text-emerald-600" aria-hidden="true" /> Google data is protected and requires authorized access.</p>
            {state === 'opening' && <p className="flex items-center gap-2 mt-4 text-sm text-blue-700" role="status"><Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" /> Establishing secure SEO session…</p>}
            {error && <p className="mt-4 text-sm text-amber-800" role="alert">{error}</p>}
            {state === 'disabled' && <p className="mt-4 text-sm text-slate-500">The private workspace opens separately until the native server deployment is enabled.</p>}
            <div className="mt-6">{standalone}</div>
            <p className="mt-3 text-xs text-slate-500">The standalone workspace uses its own ChatGPT sign-in. No admin password or token is sent to it.</p>
          </div>
        </div>
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-5"><h3 className="font-semibold text-slate-900">Search performance</h3><p className="text-sm mt-2 text-slate-600">Google Search Console impressions, clicks, queries, landing pages and inspection results after property access is configured.</p></div>
        <div className="bg-white rounded-2xl border border-slate-200 p-5"><h3 className="font-semibold text-slate-900">Technical health</h3><p className="text-sm mt-2 text-slate-600">Read-only crawl checks, canonical redirects, metadata and actionable weekly audit reports.</p></div>
      </div>
    </section>
  );
}
