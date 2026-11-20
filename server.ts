import express from 'express';
import crypto from 'crypto';
import path from 'path';
import fs from 'fs';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { INITIAL_CMS_DATABASE } from './src/data/seedData.ts';
import { CmsDatabase, InquiryRecord, RfqRecord } from './src/types/cms.ts';
import { getPersistenceStatus, getSupabaseAdminClient } from './src/lib/supabaseAdapter.ts';

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

// Deep clone seed dataset for in-memory prototype store
const dbStore: CmsDatabase = JSON.parse(JSON.stringify(INITIAL_CMS_DATABASE));

// Ephemeral session secret if ADMIN_SESSION_SECRET is not provided
const SESSION_SECRET =
  process.env.ADMIN_SESSION_SECRET || crypto.randomBytes(32).toString('hex');
const activeTokens = new Map<string, { email: string; role: string; expiresAt: number }>();

app.use(express.json({ limit: '5mb' }));

function getBaseUrl(req: express.Request): string {
  if (process.env.APP_URL && process.env.APP_URL !== 'MY_APP_URL') {
    return process.env.APP_URL.replace(/\/+$/, '');
  }
  const proto = req.headers['x-forwarded-proto'] || req.protocol || 'https';
  const host = req.headers['x-forwarded-host'] || req.get('host') || `localhost:${PORT}`;
  return `${proto}://${host}`;
}

function createAdminToken(email: string, role: string): string {
  const token = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(`${email}:${Date.now()}:${crypto.randomUUID()}`)
    .digest('hex');
  activeTokens.set(token, {
    email,
    role,
    expiresAt: Date.now() + 1000 * 60 * 60 * 8,
  });
  return token;
}

function requireAdminAuth(
  req: express.Request,
  res: express.Response,
  next: express.NextFunction,
): void {
  const authHeader = req.headers.authorization;
  const token = authHeader?.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
  const session = token ? activeTokens.get(token) : undefined;
  if (!session || session.expiresAt < Date.now()) {
    if (token) activeTokens.delete(token);
    res.status(401).json({ error: 'Unauthorized administrative access.' });
    return;
  }
  (req as express.Request & { adminUser?: { email: string; role: string } }).adminUser = {
    email: session.email,
    role: session.role,
  };
  next();
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// ---------- SEO & AI Discovery Endpoints ----------

app.get('/robots.txt', (req, res) => {
  const baseUrl = getBaseUrl(req);
  res.type('text/plain').send(
    [
      'User-agent: *',
      'Allow: /',
      'Disallow: /cms-portal',
      'Disallow: /api/cms',
      '',
      `Sitemap: ${baseUrl}/sitemap.xml`,
    ].join('\n'),
  );
});

app.get('/sitemap.xml', (req, res) => {
  const baseUrl = getBaseUrl(req);
  const staticPaths = [
    '/',
    '/about',
    '/about/overview',
    '/about/vision-mission',
    '/about/values',
    '/about/why-valnusa',
    '/about/approach',
    '/solutions',
    '/products',
    '/products/categories',
    '/products/brands',
    '/products/featured',
    '/industries',
    '/technologies',
    '/projects',
    '/case-studies',
    '/insights',
    '/news',
    '/resources',
    '/contact',
    '/contact/consultation',
    '/contact/rfq',
    '/contact/technical-inquiry',
    '/contact/partnership',
    '/privacy-policy',
    '/terms-and-conditions',
  ];

  const dynamicPaths = [
    ...dbStore.solutions.filter((s) => s.isPublished).map((s) => `/solutions/${s.slug}`),
    ...dbStore.categories.filter((c) => c.isPublished).map((c) => `/products/category/${c.slug}`),
    ...dbStore.products.filter((p) => p.isPublished).map((p) => `/products/${p.slug}`),
    ...dbStore.industries.filter((i) => i.isPublished).map((i) => `/industries/${i.slug}`),
    ...dbStore.technologies.filter((t) => t.isPublished).map((t) => `/technologies/${t.slug}`),
    ...dbStore.projects.filter((p) => p.isPublished).map((p) => `/projects/${p.slug}`),
    ...dbStore.articles.filter((a) => a.isPublished).map((a) => `/insights/${a.slug}`),
  ];

  const allUrls = Array.from(new Set([...staticPaths, ...dynamicPaths]));
  const today = new Date().toISOString().split('T')[0];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allUrls
  .map(
    (routePath) => `  <url>
    <loc>${baseUrl}${routePath}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${routePath === '/' ? 'weekly' : 'monthly'}</changefreq>
    <priority>${routePath === '/' ? '1.0' : routePath.split('/').length <= 2 ? '0.8' : '0.7'}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>`;

  res.type('application/xml').send(xml);
});

app.get('/llms.txt', (req, res) => {
  const baseUrl = getBaseUrl(req);
  const lines = [
    '# VALNUSA — Powered By Excellence',
    '> Industrial Maintenance, Asset Reliability, Engineering Services, Industrial IoT & Industrial Technology Solutions in Indonesia.',
    '',
    '## Organization Identity',
    '- Name: VALNUSA',
    '- Tagline: POWERED BY EXCELLENCE',
    '- Positioning: Industrial Maintenance & Reliability Solutions',
    '- Primary Market: Indonesia',
    '',
    '## Core Solutions',
    ...dbStore.solutions
      .filter((s) => s.isPublished)
      .map((s) => `- [${s.title}](${baseUrl}/solutions/${s.slug}): ${s.subtitle}`),
    '',
    '## Product Categories (B2B Quotation / RFQ Basis)',
    ...dbStore.categories
      .filter((c) => c.isPublished)
      .map((c) => `- [${c.name}](${baseUrl}/products/category/${c.slug}): ${c.description}`),
    '',
    '## Industries Served',
    ...dbStore.industries
      .filter((i) => i.isPublished)
      .map((i) => `- [${i.name}](${baseUrl}/industries/${i.slug}): ${i.overview}`),
    '',
    '## Technologies',
    ...dbStore.technologies
      .filter((t) => t.isPublished)
      .map((t) => `- [${t.name}](${baseUrl}/technologies/${t.slug}): ${t.summary}`),
    '',
    '## Technical Articles',
    ...dbStore.articles
      .filter((a) => a.isPublished)
      .map((a) => `- [${a.title}](${baseUrl}/insights/${a.slug}) — ${a.excerpt}`),
  ];

  res.type('text/plain').send(lines.join('\n'));
});

// ---------- Public Content & Catalog API ----------

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, ...getPersistenceStatus() });
});

app.get('/api/public/data', (_req, res) => {
  res.json({
    categories: dbStore.categories.filter((c) => c.isPublished),
    brands: dbStore.brands.filter((b) => b.isPublished),
    products: dbStore.products.filter((p) => p.isPublished),
    solutions: dbStore.solutions.filter((s) => s.isPublished),
    industries: dbStore.industries.filter((i) => i.isPublished),
    technologies: dbStore.technologies.filter((t) => t.isPublished),
    projects: dbStore.projects.filter((p) => p.isPublished),
    articles: dbStore.articles.filter((a) => a.isPublished),
    resources: dbStore.resources.filter((r) => r.isPublished),
    seoEntries: dbStore.seoEntries,
    settings: dbStore.settings,
    persistence: getPersistenceStatus(),
  });
});

// ---------- Public Inquiry & RFQ Submission Endpoints ----------

app.post('/api/inquiries', async (req, res) => {
  const body = req.body || {};
  // Honeypot spam protection
  if (body.website_url && String(body.website_url).trim() !== '') {
    res.status(200).json({ ok: true, message: 'Received.' });
    return;
  }

  const fullName = String(body.fullName || '').trim();
  const companyName = String(body.companyName || '').trim();
  const email = String(body.email || '').trim();
  const subject = String(body.subject || '').trim();
  const message = String(body.message || '').trim();
  const inquiryType = ['general', 'consultation', 'technical', 'partnership'].includes(body.inquiryType)
    ? body.inquiryType
    : 'general';

  if (!fullName || !companyName || !isValidEmail(email) || !subject || !message) {
    res.status(400).json({
      error: 'Please complete all required fields with a valid corporate email address.',
    });
    return;
  }

  const record: InquiryRecord = {
    id: crypto.randomUUID(),
    inquiryType,
    fullName,
    companyName,
    jobTitle: String(body.jobTitle || '').trim(),
    email,
    phone: String(body.phone || '').trim(),
    industry: String(body.industry || '').trim(),
    subject,
    message,
    status: 'new',
    createdAt: new Date().toISOString(),
  };

  dbStore.inquiries.unshift(record);

  const supabase = getSupabaseAdminClient();
  let persistedToDatabase = false;
  if (supabase) {
    const { error } = await supabase.from('inquiries').insert({
      id: record.id,
      inquiry_type: record.inquiryType,
      full_name: record.fullName,
      company_name: record.companyName,
      job_title: record.jobTitle,
      email: record.email,
      phone: record.phone,
      industry: record.industry,
      subject: record.subject,
      message: record.message,
      status: record.status,
    });
    persistedToDatabase = !error;
  }

  res.status(201).json({
    ok: true,
    record,
    persistedToDatabase,
    persistenceMode: getPersistenceStatus().persistenceMode,
  });
});

app.post('/api/rfq', async (req, res) => {
  const body = req.body || {};
  if (body.website_url && String(body.website_url).trim() !== '') {
    res.status(200).json({ ok: true, message: 'Received.' });
    return;
  }

  const fullName = String(body.fullName || '').trim();
  const companyName = String(body.companyName || '').trim();
  const email = String(body.email || '').trim();
  const productName = String(body.productName || '').trim();
  const productSku = String(body.productSku || 'CUSTOM-REQ').trim();
  const quantity = Math.max(1, Number(body.quantity) || 1);

  if (!fullName || !companyName || !isValidEmail(email) || !productName) {
    res.status(400).json({
      error: 'Please enter your name, company name, valid email address, and requested equipment.',
    });
    return;
  }

  const record: RfqRecord = {
    id: crypto.randomUUID(),
    fullName,
    companyName,
    email,
    phone: String(body.phone || '').trim(),
    productId: body.productId ? String(body.productId) : undefined,
    productName,
    productSku,
    quantity,
    targetDeliveryLocation: String(body.targetDeliveryLocation || '').trim(),
    technicalNotes: String(body.technicalNotes || '').trim(),
    status: 'pending',
    createdAt: new Date().toISOString(),
  };

  dbStore.rfqs.unshift(record);

  const supabase = getSupabaseAdminClient();
  let persistedToDatabase = false;
  if (supabase) {
    const { error } = await supabase.from('quotation_requests').insert({
      id: record.id,
      full_name: record.fullName,
      company_name: record.companyName,
      email: record.email,
      phone: record.phone,
      product_name: record.productName,
      product_sku: record.productSku,
      quantity: record.quantity,
      target_delivery_location: record.targetDeliveryLocation,
      technical_notes: record.technicalNotes,
      status: record.status,
    });
    persistedToDatabase = !error;
  }

  res.status(201).json({
    ok: true,
    record,
    persistedToDatabase,
    persistenceMode: getPersistenceStatus().persistenceMode,
  });
});

// ---------- Protected Admin CMS API ----------

app.get('/api/cms/status', (_req, res) => {
  res.json(getPersistenceStatus());
});

app.post('/api/cms/login', (req, res) => {
  const { email, password } = req.body || {};
  const configuredPassword = process.env.ADMIN_PASSWORD;
  const configuredEmail = process.env.ADMIN_EMAIL;

  if (!configuredPassword) {
    res.status(403).json({
      error:
        'ADMIN_PASSWORD is not configured in server environment variables. Use Prototype Session initialization in development or configure ADMIN_PASSWORD.',
    });
    return;
  }

  const emailMatches = !configuredEmail || String(email || '').trim().toLowerCase() === configuredEmail.toLowerCase();
  if (!emailMatches || String(password || '') !== configuredPassword) {
    res.status(401).json({ error: 'Invalid administrator credentials.' });
    return;
  }

  const token = createAdminToken(String(email || 'admin'), 'super_admin');
  res.json({ ok: true, token, role: 'super_admin', email: String(email || 'admin') });
});

app.post('/api/cms/prototype-login', (_req, res) => {
  if (isProduction || process.env.ADMIN_PASSWORD) {
    res.status(403).json({
      error: 'Prototype admin login is disabled when ADMIN_PASSWORD is configured or in production.',
    });
    return;
  }
  const token = createAdminToken('prototype-admin@local', 'super_admin');
  res.json({ ok: true, token, role: 'super_admin', mode: 'prototype' });
});

app.post('/api/cms/logout', (req, res) => {
  const authHeader = req.headers.authorization;
  const token = authHeader?.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
  if (token) activeTokens.delete(token);
  res.json({ ok: true });
});

app.get('/api/cms/database', requireAdminAuth, (_req, res) => {
  res.json({
    database: dbStore,
    persistence: getPersistenceStatus(),
  });
});

app.put('/api/cms/collection/:collection', requireAdminAuth, (req, res) => {
  const collection = req.params.collection as keyof CmsDatabase;
  const allowedCollections: Array<keyof CmsDatabase> = [
    'categories',
    'brands',
    'products',
    'solutions',
    'industries',
    'technologies',
    'projects',
    'articles',
    'resources',
    'inquiries',
    'rfqs',
    'seoEntries',
    'settings',
  ];

  if (!allowedCollections.includes(collection)) {
    res.status(400).json({ error: 'Unknown CMS collection.' });
    return;
  }

  const payload = req.body?.data;
  if (payload === undefined) {
    res.status(400).json({ error: 'Missing data payload.' });
    return;
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (dbStore as any)[collection] = payload;

  res.json({
    ok: true,
    collection,
    persistence: getPersistenceStatus(),
  });
});

// ---------- Vite Dev Middleware & Production SPA Fallback ----------

async function startServer() {
  if (!isProduction) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`VALNUSA platform server running on port ${PORT}`);
  });
}

startServer();
