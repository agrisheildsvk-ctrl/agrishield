import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  FiArrowLeft,
  FiCalendar,
  FiClock,
  FiShare2,
  FiBookmark,
  FiCheckCircle,
  FiAlertTriangle,
  FiHelpCircle,
  FiChevronDown,
  FiChevronUp,
  FiShoppingBag,
  FiCheck,
} from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';
import { getBlogBySlug, getRelatedBlogs } from '../data/blogsData';
import BlogCard from '../components/blog/BlogCard';
import SEO from '../components/SEO';

// Helper to render markdown links [Text](url) as clickable blue underlined links
const renderFormattedText = (text) => {
  if (typeof text !== 'string' || !text) return text;
  const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
  const parts = [];
  let lastIndex = 0;
  let match;

  while ((match = linkRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.substring(lastIndex, match.index));
    }
    parts.push(
      <Link
        key={`${match.index}-${match[1]}`}
        to={match[2]}
        className="text-blue-600 hover:text-blue-800 underline font-semibold transition-colors"
      >
        {match[1]}
      </Link>
    );
    lastIndex = linkRegex.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(text.substring(lastIndex));
  }

  return parts.length > 0 ? parts : text;
};

const BlogDetails = () => {
  const { slug } = useParams();
  const [blog, setBlog] = useState(null);
  const [relatedBlogs, setRelatedBlogs] = useState([]);
  const [copied, setCopied] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  useEffect(() => {
    const foundBlog = getBlogBySlug(slug);
    if (foundBlog) {
      setBlog(foundBlog);
      setRelatedBlogs(getRelatedBlogs(foundBlog.slug, foundBlog.category, 3));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setBlog(null);
    }
  }, [slug]);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  if (!blog) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center bg-gray-50 px-4 text-center">
        <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center text-primary mb-4">
          <FiHelpCircle className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Article Not Found
        </h2>
        <p className="text-gray-500 max-w-md mb-6">
          The blog post you are looking for does not exist or has been moved.
        </p>
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-bold px-6 py-3 rounded-full transition-colors shadow-md"
        >
          <FiArrowLeft className="w-4 h-4" />
          <span>Back to Blogs</span>
        </Link>
      </div>
    );
  }

  const { content } = blog;

  return (
    <article className="bg-gray-50 min-h-screen pb-20">
      {blog && (() => {
        const blogUrl = blog.canonicalUrl || `https://agrisheild.com/blog/${blog.slug}`;
        const fullBlogImage = blog.image
          ? (blog.image.startsWith('http') ? blog.image : `https://agrisheild.com${encodeURI(blog.image)}`)
          : 'https://agrisheild.com/Desktop%20header1.webp';
        const parsedDate = Date.parse(blog.date);
        const isoDate = !Number.isNaN(parsedDate) ? new Date(parsedDate).toISOString().split('T')[0] : '2026-08-28';

        return (
          <SEO
            title={blog.metaTitle || `${blog.title} | Agrishield Blog`}
            description={blog.metaDescription || blog.shortDescription}
            keywords={blog.metaKeywords || [blog.title, blog.category, 'Agrishield blog', 'farming guide']}
            canonical={blogUrl}
            image={fullBlogImage}
            type="article"
            schema={[
              {
                "@type": "Article",
                "headline": blog.title,
                "description": blog.metaDescription || blog.shortDescription,
                "image": fullBlogImage,
                "mainEntityOfPage": { "@type": "WebPage", "@id": blogUrl },
                "author": {
                  "@type": "Person",
                  "name": blog.author,
                  "jobTitle": blog.authorRole
                },
                "publisher": {
                  "@type": "Organization",
                  "name": "Agrishield India",
                  "logo": {
                    "@type": "ImageObject",
                    "url": "https://agrisheild.com/agri%20logo.webp"
                  }
                },
                "datePublished": isoDate,
                "dateModified": isoDate
              },
              {
                "@type": "BreadcrumbList",
                "itemListElement": [
                  { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://agrisheild.com/" },
                  { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://agrisheild.com/blog" },
                  { "@type": "ListItem", "position": 3, "name": blog.title, "item": blogUrl }
                ]
              }
            ]}
          />
        );
      })()}
      {/* Top Bar Navigation */}
      <div className="bg-white border-b border-gray-200 sticky top-16 z-30 shadow-xs">
        <div className="max-w-4xl mx-auto px-4 py-3.5 flex items-center justify-between">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-gray-600 hover:text-primary font-bold text-sm sm:text-base transition-colors"
          >
            <FiArrowLeft className="w-4 h-4" />
            <span>Back to Blogs</span>
          </Link>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-green-100 text-primary">
              <FiBookmark className="w-3.5 h-3.5" />
              {blog.category}
            </span>

            <button
              onClick={handleCopyLink}
              className="inline-flex items-center gap-1.5 bg-gray-100 hover:bg-green-100 text-gray-700 hover:text-primary px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer"
              title="Share article"
            >
              {copied ? (
                <>
                  <FiCheck className="w-3.5 h-3.5 text-green-600" />
                  <span className="text-green-700 font-bold">Link Copied!</span>
                </>
              ) : (
                <>
                  <FiShare2 className="w-3.5 h-3.5" />
                  <span>Share</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Article Header Container */}
      <div className="max-w-4xl mx-auto px-4 pt-10 sm:pt-14 pb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Category Pill for Mobile */}
          <div className="sm:hidden mb-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-green-100 text-primary">
              <FiBookmark className="w-3.5 h-3.5" />
              {blog.category}
            </span>
          </div>

          {/* Title */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight tracking-tight mb-6">
            {blog.title}
          </h1>

          {/* Author & Meta Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 py-6 border-y border-gray-200/80">
            <div className="flex items-center gap-3">
              <img
                src={blog.authorAvatar}
                alt={blog.author}
                className="w-12 h-12 rounded-full object-cover border-2 border-primary/30 shadow-sm"
              />
              <div>
                <h3 className="font-bold text-gray-900 text-base leading-snug">
                  {blog.author}
                </h3>
                <p className="text-xs text-primary font-medium">
                  {blog.authorRole}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-5 text-xs sm:text-sm text-gray-500 font-medium">
              <span className="flex items-center gap-1.5">
                <FiCalendar className="text-primary w-4 h-4" />
                {blog.date}
              </span>
              <span className="flex items-center gap-1.5">
                <FiClock className="text-primary w-4 h-4" />
                {blog.readTime}
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Large Banner Image */}
      <div className="max-w-5xl mx-auto px-4 mb-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl overflow-hidden shadow-2xl bg-gray-900 relative flex items-center justify-center"
        >
          <img
            src={blog.image}
            alt={blog.imageAlt || blog.title}
            title={blog.imageName || `${blog.slug}.jpg`}
            className="w-full h-auto object-contain block mx-auto"
          />
          <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/70 to-transparent p-4 sm:p-6 text-right">
            <span className="text-xs text-white/80 font-medium">
              Agrishield Knowledge Base • {blog.category}
            </span>
          </div>
        </motion.div>
      </div>

      {/* Article Body Content */}
      <div className="max-w-3xl mx-auto px-4">
        {/* Intro */}
        {content?.intro && (
          <div className="text-lg sm:text-xl text-gray-700 leading-relaxed font-normal mb-10 border-l-4 border-primary pl-5 py-2 bg-green-50/50 rounded-r-2xl space-y-4">
            {content.intro.split('\n\n').map((paragraph, pIdx) => (
              <p key={pIdx}>{renderFormattedText(paragraph)}</p>
            ))}
          </div>
        )}

        {/* Sections */}
        {content?.sections?.map((section, index) => (
          <section key={index} className="mb-12">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-4 tracking-tight">
              {section.heading}
            </h2>

            {section.body && (
              <div className="text-gray-700 text-base sm:text-lg leading-relaxed mb-6 font-normal space-y-4">
                {section.body.split('\n\n').map((para, pIdx) => (
                  <p key={pIdx}>{renderFormattedText(para)}</p>
                ))}
              </div>
            )}

            {/* Optional list */}
            {section.listTitle && (
              <h4 className="text-lg sm:text-xl font-bold text-gray-900 mt-6 mb-3">
                {section.listTitle}
              </h4>
            )}
            {section.list && section.list.length > 0 && (
              <ul className="space-y-3 my-5 bg-white p-6 rounded-2xl border border-gray-200/80 shadow-xs">
                {section.list.map((item, lIdx) => (
                  <li key={lIdx} className="flex items-start gap-3 text-gray-700 text-base sm:text-lg font-medium">
                    <span className="w-2.5 h-2.5 rounded-full bg-primary mt-2 shrink-0" />
                    <span>{renderFormattedText(item)}</span>
                  </li>
                ))}
              </ul>
            )}

            {/* Optional afterListBody */}
            {section.afterListBody && (
              <div className="text-gray-700 text-base sm:text-lg leading-relaxed my-6 font-normal space-y-4">
                {section.afterListBody.split('\n\n').map((para, pIdx) => (
                  <p key={pIdx}>{renderFormattedText(para)}</p>
                ))}
              </div>
            )}

            {/* Optional subsections */}
            {section.subsections && (
              <div className="space-y-5 my-6">
                {section.subsections.map((sub, sIdx) => (
                  <div key={sIdx} className="bg-white p-6 rounded-2xl border border-gray-200/80 shadow-xs hover:shadow-md transition-shadow">
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
                      {sub.title}
                    </h3>
                    {sub.body && (
                      <p className="text-gray-700 text-base sm:text-lg leading-relaxed mb-3">
                        {renderFormattedText(sub.body)}
                      </p>
                    )}
                    {sub.list && (
                      <ul className="space-y-2.5 mt-3">
                        {sub.list.map((item, lIdx) => (
                          <li key={lIdx} className="flex items-start gap-2.5 text-gray-700 text-base font-medium">
                            <span className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0" />
                            <span>{renderFormattedText(item)}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Optional Table */}
            {section.table && (
              <div className="my-8 overflow-x-auto rounded-2xl border border-gray-200 shadow-sm bg-white">
                <table className="w-full text-left border-collapse min-w-[600px]">
                  <thead>
                    <tr className="bg-gradient-to-r from-primary/15 to-green-50 border-b border-gray-200">
                      {section.table.headers.map((header, hIdx) => (
                        <th key={hIdx} className="p-4 sm:p-5 text-sm sm:text-base font-extrabold text-gray-900 tracking-wide">
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {section.table.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="hover:bg-green-50/40 transition-colors">
                        {row.map((cell, cIdx) => (
                          <td key={cIdx} className="p-4 sm:p-5 text-sm sm:text-base text-gray-700 font-medium">
                            {cIdx === 0 ? (
                              <span className="font-bold text-gray-900">{renderFormattedText(cell)}</span>
                            ) : (
                              renderFormattedText(cell)
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Optional Product Highlight card */}
            {section.productHighlight && (
              <div className="my-10 bg-gradient-to-br from-green-50 via-white to-emerald-50 rounded-3xl p-6 sm:p-8 border border-green-200 shadow-lg flex flex-col sm:flex-row items-center gap-6">
                <img
                  src={section.productHighlight.image}
                  alt={section.productHighlight.name}
                  className="w-32 h-32 sm:w-40 sm:h-40 object-contain p-2 bg-white rounded-2xl border border-gray-100 shadow-sm shrink-0"
                />
                <div className="flex-1 text-center sm:text-left">
                  <span className="inline-block px-3 py-1 bg-green-100 text-primary rounded-full text-xs font-bold mb-2">
                    Recommended Agrishield Solution
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
                    {section.productHighlight.name}
                  </h3>
                  <p className="text-gray-600 text-sm sm:text-base mb-4">
                    {section.productHighlight.description}
                  </p>
                  <div className="flex items-center justify-center sm:justify-start gap-4">
                    <Link
                      to={section.productHighlight.link}
                      className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-bold px-6 py-3 rounded-full text-sm sm:text-base shadow-md transition-transform hover:scale-105"
                    >
                      <FiShoppingBag className="w-4 h-4" />
                      <span>View Product • {section.productHighlight.price}</span>
                    </Link>
                    {section.productHighlight.originalPrice && (
                      <span className="text-gray-400 line-through text-sm font-medium">
                        {section.productHighlight.originalPrice}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Optional image between sections */}
            {section.image && (
              <figure className="my-8 rounded-2xl overflow-hidden shadow-lg border border-gray-200/80 bg-white">
                <img
                  src={section.image}
                  alt={section.imageAlt || section.heading}
                  title={section.imageName || `${blog.slug}-section.jpg`}
                  className="w-full h-auto max-h-[420px] object-cover"
                />
                {section.imageCaption && (
                  <figcaption className="p-3 bg-gray-50 text-center text-xs sm:text-sm text-gray-500 italic border-t border-gray-100">
                    {section.imageCaption}
                  </figcaption>
                )}
              </figure>
            )}
          </section>
        ))}

        {/* Tips Box */}
        {content?.tipsBox && (
          <div className="my-12 bg-gradient-to-br from-green-50 via-emerald-50 to-white rounded-3xl p-6 sm:p-8 border border-green-200 shadow-md relative overflow-hidden">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center shrink-0 shadow-sm">
                <FiCheckCircle className="w-5 h-5" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900">
                {content.tipsBox.title}
              </h3>
            </div>
            <ul className="space-y-3.5">
              {content.tipsBox.items.map((tip, idx) => (
                <li key={idx} className="flex items-start gap-3 text-gray-700 text-base">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2.5 shrink-0" />
                  <span>{renderFormattedText(tip)}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Warning Box */}
        {content?.warningBox && (
          <div className="my-12 bg-gradient-to-br from-amber-50 via-orange-50 to-red-50/40 rounded-3xl p-6 sm:p-8 border border-amber-300 shadow-md">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-amber-600 text-white flex items-center justify-center shrink-0 shadow-sm">
                <FiAlertTriangle className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-amber-900">
                {content.warningBox.title}
              </h3>
            </div>
            <p className="text-amber-950 text-base leading-relaxed font-medium">
              {renderFormattedText(content.warningBox.content)}
            </p>
          </div>
        )}

        {/* FAQ Section */}
        {content?.faqs && content.faqs.length > 0 && (
          <section className="my-14 pt-6 border-t border-gray-200">
            <div className="flex items-center gap-2 mb-6">
              <FiHelpCircle className="w-6 h-6 text-primary" />
              <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
                Frequently Asked Questions
              </h3>
            </div>

            <div className="space-y-3">
              {content.faqs.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={idx}
                    className="bg-white rounded-2xl border border-gray-200/80 overflow-hidden shadow-xs transition-all"
                  >
                    <button
                      onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                      className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-bold text-gray-900 hover:text-primary transition-colors cursor-pointer"
                    >
                      <span className="text-base sm:text-lg">{faq.question}</span>
                      {isOpen ? (
                        <FiChevronUp className="w-5 h-5 text-primary shrink-0" />
                      ) : (
                        <FiChevronDown className="w-5 h-5 text-gray-400 shrink-0" />
                      )}
                    </button>

                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 pb-5 text-gray-600 text-sm sm:text-base leading-relaxed border-t border-gray-100 pt-3">
                            {renderFormattedText(faq.answer)}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Bottom CTA Card */}
        <div className="my-14 bg-gradient-to-r from-primary-dark via-primary to-green-700 rounded-3xl p-8 sm:p-10 text-white shadow-xl text-center">
          <h3 className="text-2xl sm:text-3xl font-extrabold mb-3">
            Need Expert Protection for Your Farm?
          </h3>
          <p className="text-green-100 max-w-xl mx-auto text-sm sm:text-base mb-6">
            Explore our certified organic crop protection products, wild animal repellents, and snake control formulas.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 bg-white text-primary hover:bg-green-50 font-bold px-7 py-3.5 rounded-full shadow-lg transition-transform hover:scale-105 active:scale-95 text-sm sm:text-base"
            >
              <FiShoppingBag className="w-4 h-4" />
              <span>Shop All Products</span>
            </Link>
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 bg-white/15 hover:bg-white/25 text-white font-bold px-7 py-3.5 rounded-full border border-white/30 backdrop-blur-sm transition-transform hover:scale-105 text-sm sm:text-base"
            >
              <FiArrowLeft className="w-4 h-4" />
              <span>Back to All Blogs</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Related Blogs Section */}
      {relatedBlogs && relatedBlogs.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 mt-16 pt-12 border-t border-gray-200">
          <div className="flex items-center justify-between mb-8">
            <div>
              <span className="text-xs uppercase font-bold tracking-widest text-primary">
                Keep Reading
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-1">
                Related Articles
              </h3>
            </div>
            <Link
              to="/blog"
              className="hidden sm:inline-flex items-center gap-1.5 text-primary hover:text-primary-dark font-bold text-sm"
            >
              <span>View All Blogs</span>
              <FiArrowLeft className="w-4 h-4 rotate-180" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {relatedBlogs.map((relBlog, idx) => (
              <BlogCard key={relBlog.id} blog={relBlog} index={idx} />
            ))}
          </div>

          <div className="sm:hidden text-center mt-8">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 bg-primary text-white font-bold px-6 py-3 rounded-full text-sm"
            >
              <span>View All Blogs</span>
            </Link>
          </div>
        </section>
      )}
    </article>
  );
};

export default BlogDetails;
