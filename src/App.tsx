import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { PlatformProvider } from './context/PlatformContext';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { SolutionsPage } from './pages/SolutionsPage';
import { ProductsPage } from './pages/ProductsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ProductCategoriesPage, ProductBrandsPage } from './pages/ProductDirectoriesPage';
import { IndustriesPage } from './pages/IndustriesPage';
import { TechnologiesPage } from './pages/TechnologiesPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { InsightsPage } from './pages/InsightsPage';
import { ResourcesPage } from './pages/ResourcesPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPolicyPage, TermsPage, NotFoundPage } from './pages/LegalPages';
import { AdminCmsPage } from './pages/AdminCmsPage';

export default function App() {
  return (
    <PlatformProvider>
      <BrowserRouter>
        <Routes>
          {/* Protected Admin CMS (Isolated from public Layout & Navigation) */}
          <Route path="/cms-portal" element={<AdminCmsPage />} />

          {/* Public Corporate & Industrial Platform Routes */}
          <Route
            path="*"
            element={
              <Layout>
                <Routes>
                  <Route path="/" element={<HomePage />} />

                  {/* About Us */}
                  <Route path="/about" element={<AboutPage />} />
                  <Route path="/about/overview" element={<AboutPage />} />
                  <Route path="/about/vision-mission" element={<AboutPage />} />
                  <Route path="/about/values" element={<AboutPage />} />
                  <Route path="/about/why-valnusa" element={<AboutPage />} />
                  <Route path="/about/approach" element={<AboutPage />} />

                  {/* Solutions */}
                  <Route path="/solutions" element={<SolutionsPage />} />
                  <Route path="/solutions/:slug" element={<SolutionsPage />} />

                  {/* Products */}
                  <Route path="/products" element={<ProductsPage />} />
                  <Route path="/products/categories" element={<ProductCategoriesPage />} />
                  <Route path="/products/category/:categorySlug" element={<ProductsPage />} />
                  <Route path="/products/brands" element={<ProductBrandsPage />} />
                  <Route path="/products/featured" element={<ProductsPage featuredOnly />} />
                  <Route path="/products/:slug" element={<ProductDetailPage />} />

                  {/* Industries */}
                  <Route path="/industries" element={<IndustriesPage />} />
                  <Route path="/industries/:slug" element={<IndustriesPage />} />

                  {/* Technologies */}
                  <Route path="/technologies" element={<TechnologiesPage />} />
                  <Route path="/technologies/:slug" element={<TechnologiesPage />} />

                  {/* Projects, Insights & Resources */}
                  <Route path="/projects" element={<ProjectsPage />} />
                  <Route path="/projects/:slug" element={<ProjectsPage />} />
                  <Route path="/case-studies" element={<ProjectsPage caseStudiesOnly />} />
                  <Route path="/insights" element={<InsightsPage />} />
                  <Route path="/insights/:slug" element={<InsightsPage />} />
                  <Route path="/news" element={<InsightsPage defaultCategory="News & Updates" />} />
                  <Route path="/resources" element={<ResourcesPage />} />

                  {/* Contact */}
                  <Route path="/contact" element={<ContactPage />} />
                  <Route path="/contact/consultation" element={<ContactPage />} />
                  <Route path="/contact/rfq" element={<ContactPage />} />
                  <Route path="/contact/technical-inquiry" element={<ContactPage />} />
                  <Route path="/contact/partnership" element={<ContactPage />} />

                  {/* Legal & 404 */}
                  <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
                  <Route path="/terms-and-conditions" element={<TermsPage />} />
                  <Route path="*" element={<NotFoundPage />} />
                </Routes>
              </Layout>
            }
          />
        </Routes>
      </BrowserRouter>
    </PlatformProvider>
  );
}
