import React, { useEffect } from 'react';

const SITE_URL = 'https://agrisheild.com';

const SEO = ({
  title = 'Agrishield India | Organic Crop Protection & Wild Animal Repellents',
  description = "Shop 100% organic crop protection & wildlife repellents in India: wild boar repellent, snake repellent powder, monkey repellent nuts, car rat spray & BONDON-B.",
  keywords = 'Agrishield, organic crop protection India, wild boar repellent, organic snake repellent powder, monkey repellent for farms, rat repellent spray for cars, snail repellent, lizard repellent spray, BONDON-B animal repellent',
  canonical = SITE_URL,
  image = `${SITE_URL}/Desktop%20header1.webp`,
  type = 'website',
  robots = 'index, follow',
  schema = null,
}) => {
  useEffect(() => {
    // 1. Document Title
    if (title) {
      document.title = title;
    }

    // Helper to update/create meta tag
    const setMetaTag = (selector, attribute, value, contentValue) => {
      let tag = document.querySelector(selector);
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute(attribute, value);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', contentValue);
    };

    // 2. Meta Description & Robots
    setMetaTag('meta[name="description"]', 'name', 'description', description);
    setMetaTag('meta[name="robots"]', 'name', 'robots', robots);

    // 3. Meta Keywords
    const keywordsStr = Array.isArray(keywords) ? keywords.join(', ') : keywords;
    setMetaTag('meta[name="keywords"]', 'name', 'keywords', keywordsStr);

    // 4. Canonical URL
    let canonicalTag = document.querySelector('link[rel="canonical"]');
    if (!canonicalTag) {
      canonicalTag = document.createElement('link');
      canonicalTag.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalTag);
    }
    canonicalTag.setAttribute('href', canonical);

    // Format image URL to absolute URL if relative
    const fullImageUrl = image
      ? image.startsWith('http')
        ? image
        : `${SITE_URL}${encodeURI(image)}`
      : `${SITE_URL}/Desktop%20header1.webp`;

    // 5. Open Graph (og:*) Tags
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', title);
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', description);
    setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonical);
    setMetaTag('meta[property="og:image"]', 'property', 'og:image', fullImageUrl);
    setMetaTag('meta[property="og:type"]', 'property', 'og:type', type);

    // 6. Twitter Card Tags
    setMetaTag('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    setMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', fullImageUrl);

    // 7. JSON-LD Schema (supports single object or array of schemas)
    const existingScript = document.querySelector('script[id="dynamic-seo-schema"]');
    if (schema) {
      const scriptTag = existingScript || document.createElement('script');
      if (!existingScript) {
        scriptTag.setAttribute('type', 'application/ld+json');
        scriptTag.setAttribute('id', 'dynamic-seo-schema');
        document.head.appendChild(scriptTag);
      }
      const payload = Array.isArray(schema)
        ? { "@context": "https://schema.org", "@graph": schema.map(({ "@context": _ctx, ...rest }) => rest) }
        : schema;
      scriptTag.textContent = JSON.stringify(payload);
    } else if (existingScript) {
      existingScript.remove();
    }
  }, [title, description, keywords, canonical, image, type, robots, schema]);

  return null;
};

export default SEO;
