import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ClipboardPaste,
  Download,
  ExternalLink,
  Loader2,
  Video,
  Image as ImageIcon,
} from 'lucide-react';

type Status = 'idle' | 'loading' | 'success' | 'error';

export default function Downloader() {
  const [url, setUrl] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [mediaUrl, setMediaUrl] = useState('');
  const [mediaType, setMediaType] = useState<'video' | 'image'>('video');

  const isValidPinterestUrl = (value: string) => {
    try {
      const u = new URL(value);
      return u.hostname.includes('pinterest.com') || u.hostname.includes('pin.it');
    } catch {
      return false;
    }
  };

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) setUrl(text);
    } catch {
      // clipboard permission denied; user can paste manually
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmed = url.trim();
    if (!trimmed || !isValidPinterestUrl(trimmed)) {
      setStatus('error');
      return;
    }

    setStatus('loading');
    try {
      const res = await fetch('https://cobalt.tools', {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: trimmed }),
      });
      const data = await res.json();
      if (data && data.url) {
        setMediaUrl(data.url);
        setMediaType(data.filename?.endsWith('.mp3') ? 'image' : 'video');
        setStatus('success');
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  const handleDownload = () => {
    const a = document.createElement('a');
    a.href = mediaUrl;
    a.download = '';
    a.rel = 'noopener';
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  return (
    <div className="animate-fade-up">
      <form
        onSubmit={handleSubmit}
        className="glass rounded-3xl p-6 sm:p-8 card-hover"
      >
        <label
          htmlFor="pin-url"
          className="mb-3 block text-sm font-semibold text-slate-700 dark:text-slate-200"
        >
          Pinterest pin link
        </label>
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <input
              id="pin-url"
              type="url"
              value={url}
              onChange={(e) => {
                setUrl(e.target.value);
                if (status === 'error') setStatus('idle');
              }}
              placeholder="https://pinterest.com/pin/..."
              className="w-full rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white/70 dark:bg-white/5 px-5 py-3.5 pr-24 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 outline-none backdrop-blur transition-all duration-300 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-500/15"
            />
            <button
              type="button"
              onClick={handlePaste}
              className="absolute right-2 top-1/2 flex -translate-y-1/2 items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold text-indigo-600 dark:text-indigo-400 transition-colors hover:bg-indigo-50 dark:hover:bg-indigo-500/10"
            >
              <ClipboardPaste className="h-4 w-4" />
              Paste
            </button>
          </div>
          <button type="submit" disabled={status === 'loading'} className="btn-primary">
            {status === 'loading' ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Fetching...
              </>
            ) : (
              <>
                <Download className="h-4 w-4" />
                Download
              </>
            )}
          </button>
        </div>

        {status === 'error' && (
          <p className="mt-4 flex items-center gap-2 rounded-2xl border border-rose-200/70 dark:border-rose-500/20 bg-rose-50 dark:bg-rose-500/10 px-4 py-3 text-sm text-rose-600 dark:text-rose-400 animate-fade-up">
            <AlertCircle className="h-4 w-4 shrink-0" />
            Could not fetch that pin. Make sure it is a valid Pinterest URL and try again.
          </p>
        )}

        {status === 'success' && (
          <div className="mt-5 rounded-2xl border border-emerald-200/70 dark:border-emerald-500/20 bg-emerald-50/80 dark:bg-emerald-500/10 p-5 animate-fade-up">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" />
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-emerald-700 dark:text-emerald-400">
                  Your media is ready
                </p>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-emerald-600/80 dark:text-emerald-400/70">
                  {mediaType === 'video' ? (
                    <>
                      <Video className="h-3.5 w-3.5" /> HD video, original quality
                    </>
                  ) : (
                    <>
                      <ImageIcon className="h-3.5 w-3.5" /> High-resolution image
                    </>
                  )}
                </p>
                <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
                  <button
                    onClick={handleDownload}
                    className="btn-primary flex-1 !py-3 text-sm"
                  >
                    <Download className="h-4 w-4" />
                    Save to device
                  </button>
                  <a
                    href={mediaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-emerald-300/60 dark:border-emerald-500/30 px-6 py-3 text-sm font-semibold text-emerald-700 dark:text-emerald-400 transition-all duration-300 hover:bg-emerald-100 dark:hover:bg-emerald-500/10"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Open in new tab
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
