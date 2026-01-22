import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useTheme } from '../theme/ThemeProvider';
import { useLanguage } from '../context/LanguageContext';
import { Header, Footer, ServiceCard, InputField, SelectDropdown } from '../components/GovDesignSystem';
import { useServices } from '../hooks/useServices';
import { ScrollToTop } from '../components/ScrollToTop';
import type { Service } from '../services/serviceService';

const ServicesCatalog: React.FC = () => {
  const { theme } = useTheme();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { data: servicesData, isLoading: loading } = useServices();
  const [filteredServices, setFilteredServices] = useState<Service[]>([]);
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [selectedDepartment, setSelectedDepartment] = useState<string>('all');
  const [selectedType, setSelectedType] = useState<string>('all');

  const services = servicesData?.services || [];

  useEffect(() => {
    filterServices();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [services, searchQuery, selectedDepartment, selectedType]);

  const filterServices = () => {
    let filtered = [...services];

    // Search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (service) =>
          service.name.toLowerCase().includes(query) ||
          service.description?.toLowerCase().includes(query) ||
          service.department.toLowerCase().includes(query)
      );
    }

    // Department filter
    if (selectedDepartment !== 'all') {
      filtered = filtered.filter((service) => service.department === selectedDepartment);
    }

    // Type filter
    if (selectedType !== 'all') {
      filtered = filtered.filter((service) => service.serviceType === selectedType);
    }

    setFilteredServices(filtered);
  };

  const departments = Array.from(new Set(services.map((s: any) => s.department))).sort() as string[];
  const mostPopular = services
    .filter((s: any) => s.isActive)
    .sort((a: any, b: any) => (b.fees?.amount || 0) - (a.fees?.amount || 0))
    .slice(0, 6);

  const containerStyles: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh',
  };

  const mainStyles: React.CSSProperties = {
    flex: 1,
    padding: theme.spacing.xl,
    maxWidth: '1280px',
    margin: '0 auto',
    width: '100%',
  };

  const headerStyles: React.CSSProperties = {
    marginBottom: theme.spacing.xl,
  };

  const titleStyles: React.CSSProperties = {
    fontFamily: theme.typography.fontFamily.primary,
    fontSize: theme.typography.fontSize['3xl'],
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.md,
  };

  const filtersStyles: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: theme.spacing.md,
    marginBottom: theme.spacing.xl,
    padding: theme.spacing.lg,
    backgroundColor: theme.colors.background.paper,
    borderRadius: theme.borderRadius.lg,
    boxShadow: theme.shadows.sm,
  };

  const sectionStyles: React.CSSProperties = {
    marginBottom: theme.spacing['3xl'],
  };

  const sectionTitleStyles: React.CSSProperties = {
    fontFamily: theme.typography.fontFamily.primary,
    fontSize: theme.typography.fontSize['2xl'],
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.lg,
  };

  const gridStyles: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: theme.spacing.lg,
  };

  const resultsInfoStyles: React.CSSProperties = {
    fontFamily: theme.typography.fontFamily.primary,
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.text.secondary,
    marginBottom: theme.spacing.lg,
  };

  return (
    <div style={containerStyles}>
      <Header />
      <main style={mainStyles}>
        <div style={headerStyles}>
          <h1 style={titleStyles}>{t('services.title')}</h1>
          <p
            style={{
              fontFamily: theme.typography.fontFamily.primary,
              fontSize: theme.typography.fontSize.base,
              color: theme.colors.text.secondary,
            }}
          >
            {t('services.subtitle')}
          </p>
        </div>

        {/* Filters */}
        <div style={filtersStyles}>
          <InputField
            placeholder={t('services.searchPlaceholder')}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            fullWidth
          />
          <SelectDropdown
            options={[
              { value: 'all', label: t('services.allDepartments') },
              ...departments.map((dept) => ({ value: dept, label: dept })),
            ]}
            value={selectedDepartment}
            onChange={(e) => setSelectedDepartment(e.target.value)}
            fullWidth
          />
          <SelectDropdown
            options={[
              { value: 'all', label: t('services.allTypes') },
              { value: 'license', label: t('services.license') },
              { value: 'permit', label: t('services.permit') },
              { value: 'registration', label: t('services.registration') },
            ]}
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            fullWidth
          />
        </div>

        {/* Most Popular Section */}
        {mostPopular.length > 0 && (
          <div style={sectionStyles}>
            <h2 style={sectionTitleStyles}>{t('services.mostPopular')}</h2>
            <div style={gridStyles}>
              {mostPopular.map((service: any) => (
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
          </div>
        )}

        {/* All Services */}
        <div style={sectionStyles}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: theme.spacing.lg }}>
            <h2 style={sectionTitleStyles}>{t('services.allServices')}</h2>
            <p style={resultsInfoStyles}>
              {t('services.showing').replace('{count}', filteredServices.length.toString()).replace('{total}', services.length.toString())}
            </p>
          </div>

          {loading ? (
            <div style={{ textAlign: 'center', padding: theme.spacing['3xl'] }}>
              <p style={{ color: theme.colors.text.secondary }}>{t('services.loading')}</p>
            </div>
          ) : filteredServices.length === 0 ? (
            <div
              style={{
                textAlign: 'center',
                padding: theme.spacing['3xl'],
                backgroundColor: theme.colors.background.paper,
                borderRadius: theme.borderRadius.lg,
              }}
            >
              <p style={{ color: theme.colors.text.secondary, fontSize: theme.typography.fontSize.lg }}>
                {t('services.noResults')}
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedDepartment('all');
                  setSelectedType('all');
                }}
                style={{
                  marginTop: theme.spacing.md,
                  padding: `${theme.spacing.md} ${theme.spacing.lg}`,
                  backgroundColor: theme.colors.primary.main,
                  color: theme.colors.text.inverse,
                  border: 'none',
                  borderRadius: theme.borderRadius.md,
                  cursor: 'pointer',
                  fontFamily: theme.typography.fontFamily.primary,
                  fontSize: theme.typography.fontSize.base,
                  fontWeight: theme.typography.fontWeight.semibold,
                }}
              >
                {t('services.clearFilters')}
              </button>
            </div>
          ) : (
            <div style={gridStyles}>
              {filteredServices.map((service) => (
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
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
};

export default ServicesCatalog;

