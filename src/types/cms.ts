export type Language = 'en' | 'id';

export interface ProductSpecification {
  id: string;
  specGroup: string;
  specName: string;
  specValue: string;
  unit?: string;
}

export interface ProductImage {
  id: string;
  url: string;
  altText: string;
  isPrimary: boolean;
}

export interface ProductCategory {
  id: string;
  slug: string;
  name: string;
  description: string;
  imageUrl: string;
  subcategories: {
    slug: string;
    name: string;
    description: string;
  }[];
  isPublished: boolean;
}

export interface ProductBrand {
  id: string;
  slug: string;
  name: string;
  country: string;
  description: string;
  isSample?: boolean;
  isPublished: boolean;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  sku: string;
  modelNumber: string;
  productType: 'Equipment' | 'Instrumentation' | 'Sensor' | 'Automation' | 'IoT Device' | 'Filtration' | 'Spare Part';
  categorySlug: string;
  subcategorySlug: string;
  brandSlug: string;
  shortDescription: string;
  technicalDescription: string;
  mainFeatures: string[];
  industrialApplications: string[];
  industrySlugs: string[];
  images: ProductImage[];
  specifications: ProductSpecification[];
  datasheetTitle: string;
  relatedProductIds: string[];
  isFeatured: boolean;
  isPublished: boolean;
  isSample?: boolean;
}

export interface Solution {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  overview: string;
  heroImageUrl: string;
  industrialChallenges: string[];
  capabilities: string[];
  serviceScope: {
    name: string;
    description: string;
  }[];
  technologiesInvolved: string[];
  applications: string[];
  relatedIndustrySlugs: string[];
  relatedProductIds: string[];
  isPublished: boolean;
}

export interface Industry {
  id: string;
  slug: string;
  name: string;
  overview: string;
  heroImageUrl: string;
  operationalChallenges: string[];
  criticalEquipment: string[];
  maintenanceChallenges: string[];
  reliabilityRequirements: string[];
  applicableSolutionSlugs: string[];
  relevantProductIds: string[];
  isPublished: boolean;
}

export interface Technology {
  id: string;
  slug: string;
  name: string;
  summary: string;
  architectureOverview: string;
  heroImageUrl: string;
  functionalities: string[];
  industrialApplications: string[];
  operationalBenefits: string[];
  isFieldKit?: boolean;
  existingFeatures?: string[];
  prototypeFeatures?: string[];
  plannedFeatures?: string[];
  isPublished: boolean;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  sector: string;
  industrySlug: string;
  solutionSlug: string;
  summary: string;
  challenge: string;
  engineeringApproach: string;
  outcome: string;
  imageUrl: string;
  isCaseStudy: boolean;
  isSample: boolean;
  isPublished: boolean;
  publishedAt: string;
}

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  subsections?: {
    heading: string;
    content: string;
  }[];
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  category: 'Technical Article' | 'Industry Insight' | 'News & Updates';
  excerpt: string;
  introduction: string;
  sections: ArticleSection[];
  practicalTakeaways: string[];
  references: string[];
  relatedSolutionSlugs: string[];
  relatedProductIds: string[];
  authorName: string;
  authorRole: string;
  readTimeMinutes: number;
  imageUrl: string;
  isSample: boolean;
  isPublished: boolean;
  publishedAt: string;
  updatedAt: string;
}

export interface ResourceDocument {
  id: string;
  title: string;
  resourceType:
    | 'Company Profile PDF'
    | 'Product Datasheet'
    | 'Technical Guide'
    | 'Whitepaper'
    | 'Technical Presentation'
    | 'Industrial Maintenance Guide';
  description: string;
  fileFormat: string;
  fileSizeLabel: string;
  isSample: boolean;
  isPublished: boolean;
  updatedAt: string;
}

export interface InquiryRecord {
  id: string;
  inquiryType: 'general' | 'consultation' | 'technical' | 'partnership';
  fullName: string;
  companyName: string;
  jobTitle?: string;
  email: string;
  phone?: string;
  industry?: string;
  subject: string;
  message: string;
  status: 'new' | 'in_review' | 'responded' | 'closed';
  createdAt: string;
}

export interface RfqRecord {
  id: string;
  fullName: string;
  companyName: string;
  email: string;
  phone?: string;
  productId?: string;
  productName: string;
  productSku: string;
  quantity: number;
  targetDeliveryLocation?: string;
  technicalNotes?: string;
  status: 'pending' | 'quoted' | 'archived';
  createdAt: string;
}

export interface SeoMetadataEntry {
  routePath: string;
  seoTitle: string;
  metaDescription: string;
  focusKeyword: string;
  secondaryKeywords: string[];
  canonicalUrl: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  imageAltText: string;
  robotsIndex: boolean;
  redirectTo?: string;
}

export interface SiteSettings {
  companyName: string;
  tagline: string;
  positioning: string;
  addressPlaceholder: string;
  phonePlaceholder: string;
  emailPlaceholder: string;
  whatsappPlaceholder: string;
  businessHoursPlaceholder: string;
  linkedinUrl: string;
  youtubeUrl: string;
  defaultLanguage: Language;
}

export interface CmsDatabase {
  categories: ProductCategory[];
  brands: ProductBrand[];
  products: Product[];
  solutions: Solution[];
  industries: Industry[];
  technologies: Technology[];
  projects: Project[];
  articles: Article[];
  resources: ResourceDocument[];
  inquiries: InquiryRecord[];
  rfqs: RfqRecord[];
  seoEntries: SeoMetadataEntry[];
  settings: SiteSettings;
}
