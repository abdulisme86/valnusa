import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { INITIAL_CMS_DATABASE } from '../data/seedData';
import {
  Article,
  Industry,
  Language,
  Product,
  ProductBrand,
  ProductCategory,
  Project,
  ResourceDocument,
  SeoMetadataEntry,
  SiteSettings,
  Solution,
  Technology,
} from '../types/cms';
import { UI_COPY } from '../data/i18n';

interface RfqDraft {
  productId?: string;
  productName: string;
  productSku: string;
}

interface PlatformContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  copy: (typeof UI_COPY)['en'];
  categories: ProductCategory[];
  brands: ProductBrand[];
  products: Product[];
  solutions: Solution[];
  industries: Industry[];
  technologies: Technology[];
  projects: Project[];
  articles: Article[];
  resources: ResourceDocument[];
  seoEntries: SeoMetadataEntry[];
  settings: SiteSettings;
  persistenceMode: 'supabase-postgresql' | 'in-memory-prototype';
  isLoading: boolean;
  refreshPublicData: () => Promise<void>;
  rfqModalDraft: RfqDraft | null;
  openRfqModal: (draft: RfqDraft) => void;
  closeRfqModal: () => void;
}

const PlatformContext = createContext<PlatformContextValue | undefined>(undefined);

export function PlatformProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');
  const [categories, setCategories] = useState<ProductCategory[]>(INITIAL_CMS_DATABASE.categories);
  const [brands, setBrands] = useState<ProductBrand[]>(INITIAL_CMS_DATABASE.brands);
  const [products, setProducts] = useState<Product[]>(INITIAL_CMS_DATABASE.products);
  const [solutions, setSolutions] = useState<Solution[]>(INITIAL_CMS_DATABASE.solutions);
  const [industries, setIndustries] = useState<Industry[]>(INITIAL_CMS_DATABASE.industries);
  const [technologies, setTechnologies] = useState<Technology[]>(INITIAL_CMS_DATABASE.technologies);
  const [projects, setProjects] = useState<Project[]>(INITIAL_CMS_DATABASE.projects);
  const [articles, setArticles] = useState<Article[]>(INITIAL_CMS_DATABASE.articles);
  const [resources, setResources] = useState<ResourceDocument[]>(INITIAL_CMS_DATABASE.resources);
  const [seoEntries, setSeoEntries] = useState<SeoMetadataEntry[]>(INITIAL_CMS_DATABASE.seoEntries);
  const [settings, setSettings] = useState<SiteSettings>(INITIAL_CMS_DATABASE.settings);
  const [persistenceMode, setPersistenceMode] = useState<'supabase-postgresql' | 'in-memory-prototype'>(
    'in-memory-prototype',
  );
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [rfqModalDraft, setRfqModalDraft] = useState<RfqDraft | null>(null);

  const refreshPublicData = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/public/data');
      if (res.ok) {
        const data = await res.json();
        if (data.categories) setCategories(data.categories);
        if (data.brands) setBrands(data.brands);
        if (data.products) setProducts(data.products);
        if (data.solutions) setSolutions(data.solutions);
        if (data.industries) setIndustries(data.industries);
        if (data.technologies) setTechnologies(data.technologies);
        if (data.projects) setProjects(data.projects);
        if (data.articles) setArticles(data.articles);
        if (data.resources) setResources(data.resources);
        if (data.seoEntries) setSeoEntries(data.seoEntries);
        if (data.settings) setSettings(data.settings);
        if (data.persistence?.persistenceMode) {
          setPersistenceMode(data.persistence.persistenceMode);
        }
      }
    } catch {
      // Fallback safely to initial seed data if network unavailable
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshPublicData();
  }, [refreshPublicData]);

  const openRfqModal = useCallback((draft: RfqDraft) => {
    setRfqModalDraft(draft);
  }, []);

  const closeRfqModal = useCallback(() => {
    setRfqModalDraft(null);
  }, []);

  return (
    <PlatformContext.Provider
      value={{
        language,
        setLanguage,
        copy: UI_COPY[language],
        categories,
        brands,
        products,
        solutions,
        industries,
        technologies,
        projects,
        articles,
        resources,
        seoEntries,
        settings,
        persistenceMode,
        isLoading,
        refreshPublicData,
        rfqModalDraft,
        openRfqModal,
        closeRfqModal,
      }}
    >
      {children}
    </PlatformContext.Provider>
  );
}

export function usePlatform() {
  const ctx = useContext(PlatformContext);
  if (!ctx) {
    throw new Error('usePlatform must be used within PlatformProvider');
  }
  return ctx;
}
