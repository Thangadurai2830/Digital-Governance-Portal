import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../theme/ThemeProvider';
import { useLanguage } from '../context/LanguageContext';
import { Header, Footer, ServiceCard, InputField } from '../components/GovDesignSystem';
import { useServices } from '../hooks/useServices';
import { ScrollToTop } from '../components/ScrollToTop';

const LicensesPage: React.FC = () => {
  const { theme } = useTheme();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const { data: servicesData, isLoading: loading } = useServices();
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredServices, setFilteredServices] = useState<any[]>([]);

  const licenseServices = servicesData?.services?.filter((s: any) => 
    s.isActive && (s.serviceType === 'license' || s.name.toLowerCase().includes('license'))
  ) || [];

  useEffect(() => {
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      setFilteredServices(
        licenseServices.filter((service: any) =>
          service.name.toLowerCase().includes(query) ||
          service.description?.toLowerCase().includes(query) ||
          service.department.toLowerCase().includes(query)
        )
      );
    } else {
      setFilteredServices(licenseServices);
    }
  }, [searchQuery, licenseServices]);

  const pageStyles: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh',
  };

  const heroStyles: React.CSSProperties = {
    background: `linear-gradient(135deg, ${theme.colors.primary.dark} 0%, ${theme.colors.primary.main} 100%)`,
    color: theme.colors.text.inverse,
    padding: `${theme.spacing['2xl']} ${theme.spacing.lg}`,
    textAlign: 'center',
  };

  const contentStyles: React.CSSProperties = {
    flex: 1,
    padding: `${theme.spacing.xl} ${theme.spacing.lg}`,
    maxWidth: '1280px',
    margin: '0 auto',
    width: '100%',
  };

  const gridStyles: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
    gap: theme.spacing.xl,
    marginTop: theme.spacing.xl,
  };

  const categories = [
    { icon: '🚗', title: 'Driving License', count: 3, description: 'Apply for new or renew existing driving license' },
    { icon: '🏢', title: 'Business License', count: 5, description: 'Register and license your business' },
    { icon: '🏗️', title: 'Construction License', count: 4, description: 'Building and construction permits' },
    { icon: '🍴', title: 'Food License', count: 2, description: 'Food safety and hygiene licenses' },
  ];

  return (
    <div style={pageStyles}>
      <Header />
      
      {/* Hero Section */}
      <section style={heroStyles}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{
            display: 'inline-block',
            padding: `${theme.spacing.sm} ${theme.spacing.lg}`,
            backgroundColor: 'rgba(255, 255, 255, 0.2)',
            borderRadius: theme.borderRadius.full,
            marginBottom: theme.spacing.md,
            fontSize: theme.typography.fontSize.sm,
            fontWeight: theme.typography.fontWeight.semibold,
          }}>
            📋 LICENSE SERVICES
          </div>
          <h1 style={{
            fontFamily: theme.typography.fontFamily.primary,
            fontSize: 'clamp(2rem, 5vw, 3rem)',
            fontWeight: theme.typography.fontWeight.bold,
            marginBottom: theme.spacing.md,
            lineHeight: theme.typography.lineHeight.tight,
          }}>
            Government Licenses
          </h1>
          <p style={{
            fontFamily: theme.typography.fontFamily.primary,
            fontSize: theme.typography.fontSize.lg,
            marginBottom: theme.spacing.xl,
            opacity: 0.95,
            maxWidth: '800px',
            marginLeft: 'auto',
            marginRight: 'auto',
          }}>
            Apply for various government licenses online. Fast processing, secure, and completely digital.
          </p>
          
          {/* Search Bar */}
          <div style={{ 
            maxWidth: '600px', 
            margin: '0 auto',
            padding: theme.spacing.md,
            backgroundColor: theme.colors.background.default,
            borderRadius: theme.borderRadius.xl,
          }}>
            <InputField
              placeholder="Search for licenses..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              fullWidth
            />
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section style={contentStyles}>
        <h2 style={{
          fontFamily: theme.typography.fontFamily.primary,
          fontSize: theme.typography.fontSize['2xl'],
          fontWeight: theme.typography.fontWeight.bold,
          color: theme.colors.text.primary,
          marginBottom: theme.spacing.lg,
          textAlign: 'center',
        }}>
          License Categories
        </h2>
        
        <div style={gridStyles}>
          {categories.map((category, index) => (
            <div
              key={index}
              style={{
                padding: theme.spacing.xl,
                backgroundColor: theme.colors.background.paper,
                borderRadius: theme.borderRadius.xl,
                boxShadow: theme.shadows.md,
                border: `2px solid ${theme.colors.border.light}`,
                textAlign: 'center',
                cursor: 'pointer',
                transition: theme.transitions.normal,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px)';
                e.currentTarget.style.boxShadow = theme.shadows.xl;
                e.currentTarget.style.borderColor = theme.colors.primary.main;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = theme.shadows.md;
                e.currentTarget.style.borderColor = theme.colors.border.light;
              }}
            >
              <div style={{ fontSize: '48px', marginBottom: theme.spacing.md }}>{category.icon}</div>
              <h3 style={{
                fontFamily: theme.typography.fontFamily.primary,
                fontSize: theme.typography.fontSize.xl,
                fontWeight: theme.typography.fontWeight.bold,
                color: theme.colors.text.primary,
                marginBottom: theme.spacing.sm,
              }}>
                {category.title}
              </h3>
              <p style={{
                fontFamily: theme.typography.fontFamily.primary,
                fontSize: theme.typography.fontSize.sm,
                color: theme.colors.text.secondary,
                marginBottom: theme.spacing.md,
              }}>
                {category.description}
              </p>
              <span style={{
                display: 'inline-block',
                padding: `${theme.spacing.xs} ${theme.spacing.md}`,
                backgroundColor: theme.colors.primary.main + '20',
                color: theme.colors.primary.main,
                borderRadius: theme.borderRadius.full,
                fontSize: theme.typography.fontSize.sm,
                fontWeight: theme.typography.fontWeight.semibold,
              }}>
                {category.count} Services
              </span>
            </div>
          ))}
        </div>

        {/* Available Services */}
        <div style={{ marginTop: theme.spacing['3xl'] }}>
          <h2 style={{
            fontFamily: theme.typography.fontFamily.primary,
            fontSize: theme.typography.fontSize['2xl'],
            fontWeight: theme.typography.fontWeight.bold,
            color: theme.colors.text.primary,
            marginBottom: theme.spacing.lg,
          }}>
            Available License Services
            <span style={{
              marginLeft: theme.spacing.md,
              fontSize: theme.typography.fontSize.base,
              fontWeight: theme.typography.fontWeight.normal,
              color: theme.colors.text.secondary,
            }}>
              ({filteredServices.length} services)
            </span>
          </h2>

          {loading ? (
            <div style={{ textAlign: 'center', padding: theme.spacing['3xl'], color: theme.colors.text.secondary }}>
              Loading services...
            </div>
          ) : filteredServices.length === 0 ? (
            <div style={{
              textAlign: 'center',
              padding: theme.spacing['3xl'],
              backgroundColor: theme.colors.background.paper,
              borderRadius: theme.borderRadius.lg,
              color: theme.colors.text.secondary,
            }}>
              No license services found matching your criteria.
            </div>
          ) : (
            <div style={gridStyles}>
              {filteredServices.map((service: any) => (
                <ServiceCard
                  key={service._id}
                  serviceId={service.serviceId}
                  name={service.name}
                  department={service.department}
                  description={service.description}
                  fees={service.fees || { amount: 0, currency: 'INR' }}
                  timeline={service.timeline || { estimatedDays: 10, maxDays: 20 }}
                  isActive={service.isActive}
                  onApply={(serviceId) => navigate(`/apply/${serviceId}`)}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
      <ScrollToTop />
    </div>
  );
};

export default LicensesPage;

