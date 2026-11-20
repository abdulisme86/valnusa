-- VALNUSA Corporate Website & Industrial Solutions Platform
-- PostgreSQL / Supabase Database Schema
-- Prepared for persistent CMS, Product Catalog, RFQ, Inquiries, and future IoT/Customer Portal integration.

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. Users & RBAC
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  full_name TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('super_admin', 'content_editor', 'sales_rfq_manager', 'viewer')) DEFAULT 'content_editor',
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Product Categories (Supports parent category + subcategories)
CREATE TABLE IF NOT EXISTS product_categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  parent_id UUID REFERENCES product_categories(id) ON DELETE SET NULL,
  description TEXT NOT NULL DEFAULT '',
  image_url TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Product Brands / Manufacturers
CREATE TABLE IF NOT EXISTS product_brands (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  country TEXT DEFAULT '',
  description TEXT NOT NULL DEFAULT '',
  website_url TEXT DEFAULT '',
  logo_url TEXT DEFAULT '',
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. Products
CREATE TABLE IF NOT EXISTS products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  sku TEXT UNIQUE NOT NULL,
  model_number TEXT NOT NULL,
  product_type TEXT NOT NULL DEFAULT 'Equipment',
  category_id UUID REFERENCES product_categories(id) ON DELETE SET NULL,
  subcategory_slug TEXT DEFAULT '',
  brand_id UUID REFERENCES product_brands(id) ON DELETE SET NULL,
  short_description TEXT NOT NULL,
  technical_description TEXT NOT NULL,
  main_features JSONB NOT NULL DEFAULT '[]'::jsonb,
  industrial_applications JSONB NOT NULL DEFAULT '[]'::jsonb,
  industry_tags JSONB NOT NULL DEFAULT '[]'::jsonb,
  datasheet_url TEXT DEFAULT '',
  related_product_ids JSONB NOT NULL DEFAULT '[]'::jsonb,
  is_featured BOOLEAN NOT NULL DEFAULT FALSE,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  is_sample BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. Product Images
CREATE TABLE IF NOT EXISTS product_images (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  image_url TEXT NOT NULL,
  alt_text TEXT NOT NULL,
  is_primary BOOLEAN NOT NULL DEFAULT FALSE,
  sort_order INTEGER NOT NULL DEFAULT 0
);

-- 6. Product Technical Specifications
CREATE TABLE IF NOT EXISTS product_specifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  spec_group TEXT NOT NULL DEFAULT 'General',
  spec_name TEXT NOT NULL,
  spec_value TEXT NOT NULL,
  unit TEXT DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 0
);

-- 7. Solutions
CREATE TABLE IF NOT EXISTS solutions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  subtitle TEXT NOT NULL,
  overview TEXT NOT NULL,
  hero_image_url TEXT NOT NULL,
  industrial_challenges JSONB NOT NULL DEFAULT '[]'::jsonb,
  capabilities JSONB NOT NULL DEFAULT '[]'::jsonb,
  service_scope JSONB NOT NULL DEFAULT '[]'::jsonb,
  technologies_involved JSONB NOT NULL DEFAULT '[]'::jsonb,
  applications JSONB NOT NULL DEFAULT '[]'::jsonb,
  related_industry_slugs JSONB NOT NULL DEFAULT '[]'::jsonb,
  related_product_ids JSONB NOT NULL DEFAULT '[]'::jsonb,
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 8. Industries
CREATE TABLE IF NOT EXISTS industries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  overview TEXT NOT NULL,
  hero_image_url TEXT NOT NULL,
  operational_challenges JSONB NOT NULL DEFAULT '[]'::jsonb,
  critical_equipment JSONB NOT NULL DEFAULT '[]'::jsonb,
  maintenance_challenges JSONB NOT NULL DEFAULT '[]'::jsonb,
  reliability_requirements JSONB NOT NULL DEFAULT '[]'::jsonb,
  applicable_solution_slugs JSONB NOT NULL DEFAULT '[]'::jsonb,
  relevant_product_ids JSONB NOT NULL DEFAULT '[]'::jsonb,
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 9. Technologies
CREATE TABLE IF NOT EXISTS technologies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  summary TEXT NOT NULL,
  architecture_overview TEXT NOT NULL,
  hero_image_url TEXT NOT NULL,
  functionalities JSONB NOT NULL DEFAULT '[]'::jsonb,
  industrial_applications JSONB NOT NULL DEFAULT '[]'::jsonb,
  operational_benefits JSONB NOT NULL DEFAULT '[]'::jsonb,
  is_field_kit BOOLEAN NOT NULL DEFAULT FALSE,
  existing_features JSONB NOT NULL DEFAULT '[]'::jsonb,
  prototype_features JSONB NOT NULL DEFAULT '[]'::jsonb,
  planned_features JSONB NOT NULL DEFAULT '[]'::jsonb,
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 10. Projects & Case Studies
CREATE TABLE IF NOT EXISTS projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  sector TEXT NOT NULL,
  industry_slug TEXT DEFAULT '',
  solution_slug TEXT DEFAULT '',
  summary TEXT NOT NULL,
  challenge TEXT NOT NULL,
  engineering_approach TEXT NOT NULL,
  outcome TEXT NOT NULL,
  image_url TEXT NOT NULL,
  is_case_study BOOLEAN NOT NULL DEFAULT TRUE,
  is_sample BOOLEAN NOT NULL DEFAULT TRUE,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  published_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 11. Technical Articles, Insights & News
CREATE TABLE IF NOT EXISTS articles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('Technical Article', 'Industry Insight', 'News & Updates')),
  excerpt TEXT NOT NULL,
  introduction TEXT NOT NULL,
  sections JSONB NOT NULL DEFAULT '[]'::jsonb,
  practical_takeaways JSONB NOT NULL DEFAULT '[]'::jsonb,
  references_list JSONB NOT NULL DEFAULT '[]'::jsonb,
  related_solution_slugs JSONB NOT NULL DEFAULT '[]'::jsonb,
  related_product_ids JSONB NOT NULL DEFAULT '[]'::jsonb,
  author_name TEXT NOT NULL,
  author_role TEXT NOT NULL,
  read_time_minutes INTEGER NOT NULL DEFAULT 5,
  image_url TEXT NOT NULL,
  is_sample BOOLEAN NOT NULL DEFAULT TRUE,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  published_at DATE NOT NULL DEFAULT CURRENT_DATE,
  updated_at DATE NOT NULL DEFAULT CURRENT_DATE
);

-- 12. Resources & Downloads
CREATE TABLE IF NOT EXISTS resources (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  resource_type TEXT NOT NULL CHECK (resource_type IN ('Company Profile PDF', 'Product Datasheet', 'Technical Guide', 'Whitepaper', 'Technical Presentation', 'Industrial Maintenance Guide')),
  description TEXT NOT NULL,
  file_url TEXT NOT NULL,
  file_format TEXT NOT NULL DEFAULT 'PDF',
  file_size_label TEXT NOT NULL DEFAULT 'Reference Document',
  is_sample BOOLEAN NOT NULL DEFAULT TRUE,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 13. Customer Inquiries
CREATE TABLE IF NOT EXISTS inquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  inquiry_type TEXT NOT NULL CHECK (inquiry_type IN ('general', 'consultation', 'technical', 'partnership')),
  full_name TEXT NOT NULL,
  company_name TEXT NOT NULL,
  job_title TEXT DEFAULT '',
  email TEXT NOT NULL,
  phone TEXT DEFAULT '',
  industry TEXT DEFAULT '',
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('new', 'in_review', 'responded', 'closed')) DEFAULT 'new',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 14. Quotation Requests (RFQ)
CREATE TABLE IF NOT EXISTS quotation_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL,
  company_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT DEFAULT '',
  product_id UUID REFERENCES products(id) ON DELETE SET NULL,
  product_name TEXT NOT NULL,
  product_sku TEXT NOT NULL,
  quantity INTEGER NOT NULL DEFAULT 1,
  target_delivery_location TEXT DEFAULT '',
  technical_notes TEXT DEFAULT '',
  status TEXT NOT NULL CHECK (status IN ('pending', 'quoted', 'archived')) DEFAULT 'pending',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 15. Contact Submissions (Audit mirror for general contact events)
CREATE TABLE IF NOT EXISTS contact_submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  source_path TEXT NOT NULL,
  payload JSONB NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 16. SEO Metadata & Redirects
CREATE TABLE IF NOT EXISTS seo_metadata (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  route_path TEXT UNIQUE NOT NULL,
  seo_title TEXT NOT NULL,
  meta_description TEXT NOT NULL,
  focus_keyword TEXT DEFAULT '',
  secondary_keywords JSONB NOT NULL DEFAULT '[]'::jsonb,
  canonical_url TEXT DEFAULT '',
  og_title TEXT DEFAULT '',
  og_description TEXT DEFAULT '',
  og_image TEXT DEFAULT '',
  image_alt_text TEXT DEFAULT '',
  robots_index BOOLEAN NOT NULL DEFAULT TRUE,
  redirect_to TEXT DEFAULT '',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 17. Website Settings (Editable placeholders for corporate contacts & settings)
CREATE TABLE IF NOT EXISTS site_settings (
  id TEXT PRIMARY KEY DEFAULT 'default',
  company_name TEXT NOT NULL DEFAULT 'VALNUSA',
  tagline TEXT NOT NULL DEFAULT 'POWERED BY EXCELLENCE',
  positioning TEXT NOT NULL DEFAULT 'Industrial Maintenance & Reliability Solutions',
  address_placeholder TEXT NOT NULL,
  phone_placeholder TEXT NOT NULL,
  email_placeholder TEXT NOT NULL,
  whatsapp_placeholder TEXT NOT NULL,
  business_hours_placeholder TEXT NOT NULL,
  linkedin_url TEXT DEFAULT '',
  youtube_url TEXT DEFAULT '',
  default_language TEXT NOT NULL DEFAULT 'en',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
