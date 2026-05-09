import { useEffect, useState } from 'react';
import { getSiteContent, upsertSiteContent } from '@/api/site-content.api';
import { ADMIN_TEXT } from '@/constants/admin.text';

export function useSiteContentEditor(slug) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState({});
  const [error, setError] = useState(null);
  const [info, setInfo] = useState(null);
  const [loading, setLoading] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoading(true); setError(null); setInfo(null);
    getSiteContent(slug)
      .then((d) => { if (!cancelled) { setTitle(d?.title || ''); setContent(d?.content || {}); } })
      .catch((e) => {
        if (cancelled) return;
        if (e.status === 404) { setTitle(''); setContent({}); }
        else setError(e.message);
      })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [slug]);

  const save = async () => {
    setBusy(true); setError(null); setInfo(null);
    try {
      await upsertSiteContent(slug, { title: title || undefined, content });
      setInfo(ADMIN_TEXT.siteContent.saved);
    } catch (e) { setError(e.message); }
    finally { setBusy(false); }
  };

  return { title, setTitle, content, setContent, error, setError, info, setInfo, loading, busy, save };
}
