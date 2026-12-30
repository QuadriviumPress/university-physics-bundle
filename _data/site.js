// site.js — site metadata for Nunjucks templates (title, description, repository URL).
import { book } from '@quadriviumpress/eleventy-tools/book.js';

export default {
  title: 'University Physics',
  tagline: 'An Open Textbook (OpenStax)',
  description:
    'University Physics is a three-volume, calculus-based physics textbook by OpenStax, ' +
    'covering mechanics, waves, thermodynamics, electricity and magnetism, optics, and ' +
    'modern physics.',
  keywords:
    'Physics, University, Calculus-based, OpenStax',
  themeColor: '#3367D6',
  // Named in the attribution on every page.
  sourceTitle: 'University Physics, Volumes 1–3',
  author: 'OpenStax',
  url: book.origin,
  // Absolute URL of the canonical deployment (origin + path prefix, no trailing
  // slash). Used for <link rel="canonical"> so every deployment (GitHub Pages,
  // Vercel) points search engines at the same copy.
  baseUrl: book.baseUrl,
  // GitHub repository URL for footer links and metadata.
  repositoryUrl: book.repositoryUrl,
};
