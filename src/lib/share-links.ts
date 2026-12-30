/** Links that open each platform's share page with a page's address (and a line of text where the platform takes one). */
export function shareLinks({ url, title, text }: { url: string; title: string; text: string }) {
  const q = encodeURIComponent;
  const message = q(`${text}\n${url}`);
  return {
    whatsapp: `https://wa.me/?text=${message}`,
    telegram: `https://t.me/share/url?url=${q(url)}&text=${q(text)}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${q(url)}`,
    x: `https://x.com/intent/post?text=${q(text)}&url=${q(url)}`,
    threads: `https://www.threads.com/intent/post?text=${q(text)}&url=${q(url)}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${q(url)}`,
    email: `mailto:?subject=${q(title)}&body=${message}`,
  };
}
