import React, { useEffect, useState } from 'react';
import Markdown from 'react-markdown';
import rehypeRaw from 'rehype-raw';
import rehypeSanitize from 'rehype-sanitize';
import rehypeSlug from 'rehype-slug';
import remarkGfm from 'remark-gfm';

const remarkPlugins = [remarkGfm];
const rehypePlugins = [rehypeRaw, rehypeSlug, rehypeSanitize];

function resolveUrl(value, base) {
  try {
    return new URL(value, base).href;
  } catch {
    return undefined;
  }
}

export function GitHubReadme({ name, raw, source }) {
  const [readme, setReadme] = useState(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const request = new AbortController();

    async function loadReadme() {
      try {
        const signal = AbortSignal.any([request.signal, AbortSignal.timeout(12000)]);
        const response = await fetch(raw, { signal, cache: 'no-cache' });
        if (!response.ok) throw new Error('README unavailable');
        const markdown = await response.text();
        if (!request.signal.aborted) setReadme({ markdown });
      } catch {
        if (!request.signal.aborted) setReadme({ error: true });
      }
    }

    loadReadme();
    return () => request.abort();
  }, [raw, attempt]);

  if (readme?.markdown === undefined) {
    return (
      <>
        <h1>{name}</h1>
        {readme?.error ? (
          <>
            <p role="alert">The README could not load from GitHub.</p>
            <button className="course-retry" type="button" onClick={() => {
              setReadme(null);
              setAttempt((previous) => previous + 1);
            }}>Retry README</button>
          </>
        ) : <p role="status">Loading README from GitHub…</p>}
      </>
    );
  }

  return (
    <article className="course-readme">
      <Markdown
        remarkPlugins={remarkPlugins}
        rehypePlugins={rehypePlugins}
        components={{
          a({ node, href, ...props }) {
            if (!href) return <a {...props} />;
            if (href.startsWith('#')) {
              // rehype-sanitize prefixes heading IDs to prevent DOM clobbering.
              return <a {...props} href={'#user-content-' + href.slice(1)} />;
            }
            return <a {...props} href={resolveUrl(href, source)} target="_blank" rel="noreferrer" />;
          },
          img({ node, src, alt, ...props }) {
            const imageUrl = src && resolveUrl(src, raw);
            return imageUrl ? <img {...props} src={imageUrl} alt={alt || ''} loading="lazy" /> : null;
          },
        }}
      >{readme.markdown}</Markdown>
    </article>
  );
}
