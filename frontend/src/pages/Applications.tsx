import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../theme/ThemeProvider';
import { useLanguage } from '../context/LanguageContext';
import { Header, Footer, PrimaryButton, SecondaryButton, SelectDropdown, InputField } from '../components/GovDesignSystem';
import { useApplications } from '../hooks/useApplications';
import { ScrollToTop } from '../components/ScrollToTop';
import { useServices } from '../hooks/useServices';

const Applications: React.FC = () => {
  const { theme } = useTheme();
  const { t } = useLanguage();
  const navigate = useNavigate();
  
  // Filters
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [serviceTypeFilter, setServiceTypeFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<'date' | 'status' | 'service'>('date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  // Fetch applications
  const statusParam = statusFilter !== 'all' ? statusFilter : undefined;
  const serviceTypeParam = serviceTypeFilter !== 'all' ? serviceTypeFilter : undefined;
  const { data: applicationsData, isLoading, error } = useApplications(statusParam, serviceTypeParam);
  const { data: servicesData } = useServices();

  const applications = applicationsData?.applications || [];
  const services = servicesData?.services || [];

  // Create service lookup map
  const serviceMap = useMemo(() => {
    const map: Record<string, any> = {};
    services.forEach((service: any) => {
      map[service._id || service.serviceId] = service;
    });
    return map;
  }, [services]);

  // Filter and sort applications
  const filteredAndSortedApplications = useMemo(() => {
    let filtered = [...applications];

    // Search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter((app: any) => {
        const service = serviceMap[app.serviceId];
        const serviceName = service?.name || '';
        const appId = app.applicationId || '';
        return (
          serviceName.toLowerCase().includes(query) ||
          appId.toLowerCase().includes(query) ||
          app.status.toLowerCase().includes(query)
        );
      });
    }

    // Sort
    filtered.sort((a: any, b: any) => {
      let comparison = 0;
      
      switch (sortBy) {
        case 'date':
          const dateA = new Date(a.submittedAt || a.createdAt).getTime();
          const dateB = new Date(b.submittedAt || b.createdAt).getTime();
          comparison = dateA - dateB;
          break;
        case 'status':
          const statusOrder: Record<string, number> = {
            'draft': 0,
            'submitted': 1,
            'in-review': 2,
            'approved': 3,
            'rejected': 4,
          };
          comparison = (statusOrder[a.status] || 0) - (statusOrder[b.status] || 0);
          break;
        case 'service':
          const serviceA = serviceMap[a.serviceId]?.name || '';
          const serviceB = serviceMap[b.serviceId]?.name || '';
          comparison = serviceA.localeCompare(serviceB);
          break;
      }

      return sortOrder === 'asc' ? comparison : -comparison;
    });

    return filtered;
  }, [applications, searchQuery, sortBy, sortOrder, serviceMap]);

  // Statistics
  const stats = useMemo(() => {
    const total = applications.length;
    const draft = applications.filter((app: any) => app.status === 'draft').length;
    const submitted = applications.filter((app: any) => app.status === 'submitted').length;
    const inReview = applications.filter((app: any) => app.status === 'in-review').length;
    const approved = applications.filter((app: any) => app.status === 'approved').length;
    const rejected = applications.filter((app: any) => app.status === 'rejected').length;

    return { total, draft, submitted, inReview, approved, rejected };
  }, [applications]);

  const containerStyles: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh',
  };

  const mainStyles: React.CSSProperties = {
    flex: 1,
    padding: theme.spacing.xl,
    maxWidth: '1400px',
    margin: '0 auto',
    width: '100%',
  };

  const headerSectionStyles: React.CSSProperties = {
    marginBottom: theme.spacing['2xl'],
    padding: `${theme.spacing['3xl']} ${theme.spacing.xl}`,
    background: `linear-gradient(135deg, ${theme.colors.primary.main} 0%, ${theme.colors.primary.dark} 100%)`,
    borderRadius: theme.borderRadius['2xl'],
    boxShadow: '0 12px 32px rgba(30, 64, 175, 0.25), 0 4px 12px rgba(0, 0, 0, 0.1)',
    color: theme.colors.text.inverse,
    position: 'relative',
    overflow: 'hidden',
  };

  const statsGridStyles: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
    gap: theme.spacing.lg,
    marginTop: theme.spacing.xl,
  };

  const statCardStyles: React.CSSProperties = {
    padding: theme.spacing.xl,
    backgroundColor: 'rgba(255, 255, 255, 0.18)',
    borderRadius: theme.borderRadius.xl,
    backdropFilter: 'blur(12px)',
    border: '2px solid rgba(255, 255, 255, 0.25)',
    textAlign: 'center',
    boxShadow: '0 4px 16px rgba(0, 0, 0, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.3)',
    transition: 'all 0.3s ease',
  };

  const filtersSectionStyles: React.CSSProperties = {
    padding: theme.spacing['2xl'],
    backgroundColor: theme.colors.background.default,
    borderRadius: theme.borderRadius['2xl'],
    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.08), 0 2px 8px rgba(0, 0, 0, 0.04), inset 0 1px 0 rgba(255, 255, 255, 0.8)',
    marginBottom: theme.spacing.xl,
    border: `2px solid ${theme.colors.border.light}`,
    background: 'linear-gradient(to bottom, #FFFFFF 0%, #F9FAFB 100%)',
    position: 'relative',
    overflow: 'hidden',
  };

  const filtersGridStyles: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(12, 1fr)',
    gap: theme.spacing.lg,
    alignItems: 'end',
  };

  const applicationsGridStyles: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
    gap: theme.spacing.lg,
    marginBottom: theme.spacing.xl,
  };

  const emptyStateStyles: React.CSSProperties = {
    padding: theme.spacing['4xl'],
    textAlign: 'center',
    backgroundColor: theme.colors.background.default,
    borderRadius: theme.borderRadius['2xl'],
    border: `3px dashed ${theme.colors.border.default}`,
    boxShadow: '0 4px 16px rgba(0, 0, 0, 0.04)',
    background: 'linear-gradient(to bottom, #FFFFFF 0%, #F9FAFB 100%)',
  };

  const formatDate = (dateString?: string): string => {
    if (!dateString) return 'Not submitted';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const getStatusColor = (status: string): string => {
    const colors: Record<string, string> = {
      draft: theme.colors.neutral.gray500,
      submitted: theme.colors.status.info,
      'in-review': theme.colors.status.warning,
      approved: theme.colors.status.success,
      rejected: theme.colors.status.error,
    };
    return colors[status] || theme.colors.neutral.gray500;
  };

  return (
    <div style={containerStyles}>
      <Header />
      <main style={mainStyles}>
        {/* Header Section */}
        <div style={headerSectionStyles}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: theme.spacing.lg }}>
            <div>
              <h1
                style={{
                  fontFamily: theme.typography.fontFamily.primary,
                  fontSize: theme.typography.fontSize['4xl'],
                  fontWeight: theme.typography.fontWeight.extrabold,
                  color: theme.colors.text.inverse,
                  marginBottom: theme.spacing.md,
                  textShadow: '0 4px 12px rgba(0, 0, 0, 0.2), 0 2px 4px rgba(0, 0, 0, 0.1)',
                  letterSpacing: '-0.5px',
                  lineHeight: '1.1',
                }}
              >
                My Applications
              </h1>
              <p
                style={{
                  fontFamily: theme.typography.fontFamily.primary,
                  fontSize: theme.typography.fontSize.lg,
                  color: 'rgba(255, 255, 255, 0.95)',
                  margin: 0,
                  fontWeight: theme.typography.fontWeight.medium,
                  textShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
                  lineHeight: '1.6',
                }}
              >
                Track and manage all your government service applications
              </p>
            </div>
            <PrimaryButton
              onClick={() => navigate('/services')}
              style={{
                backgroundColor: theme.colors.text.inverse,
                color: theme.colors.primary.main,
                border: 'none',
                boxShadow: '0 4px 16px rgba(0, 0, 0, 0.2)',
                fontWeight: theme.typography.fontWeight.bold,
                padding: `${theme.spacing.md} ${theme.spacing.xl}`,
                fontSize: theme.typography.fontSize.base,
              }}
            >
              + New Application
            </PrimaryButton>
          </div>

          {/* Statistics */}
          <div style={statsGridStyles}>
            <div 
              style={statCardStyles}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px) scale(1.05)';
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.25)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0) scale(1)';
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.18)';
              }}
            >
              <div style={{ fontSize: theme.typography.fontSize['4xl'], fontWeight: theme.typography.fontWeight.extrabold, marginBottom: theme.spacing.sm, textShadow: '0 2px 8px rgba(0, 0, 0, 0.2)' }}>
                {stats.total}
              </div>
              <div style={{ fontSize: theme.typography.fontSize.base, opacity: 0.95, fontWeight: theme.typography.fontWeight.semibold, letterSpacing: '0.5px' }}>Total</div>
            </div>
            <div 
              style={statCardStyles}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px) scale(1.05)';
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.25)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0) scale(1)';
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.18)';
              }}
            >
              <div style={{ fontSize: theme.typography.fontSize['4xl'], fontWeight: theme.typography.fontWeight.extrabold, marginBottom: theme.spacing.sm, textShadow: '0 2px 8px rgba(0, 0, 0, 0.2)' }}>
                {stats.draft}
              </div>
              <div style={{ fontSize: theme.typography.fontSize.base, opacity: 0.95, fontWeight: theme.typography.fontWeight.semibold, letterSpacing: '0.5px' }}>Draft</div>
            </div>
            <div 
              style={statCardStyles}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px) scale(1.05)';
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.25)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0) scale(1)';
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.18)';
              }}
            >
              <div style={{ fontSize: theme.typography.fontSize['4xl'], fontWeight: theme.typography.fontWeight.extrabold, marginBottom: theme.spacing.sm, textShadow: '0 2px 8px rgba(0, 0, 0, 0.2)' }}>
                {stats.inReview}
              </div>
              <div style={{ fontSize: theme.typography.fontSize.base, opacity: 0.95, fontWeight: theme.typography.fontWeight.semibold, letterSpacing: '0.5px' }}>In Review</div>
            </div>
            <div 
              style={statCardStyles}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px) scale(1.05)';
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.25)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0) scale(1)';
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.18)';
              }}
            >
              <div style={{ fontSize: theme.typography.fontSize['4xl'], fontWeight: theme.typography.fontWeight.extrabold, marginBottom: theme.spacing.sm, textShadow: '0 2px 8px rgba(0, 0, 0, 0.2)' }}>
                {stats.approved}
              </div>
              <div style={{ fontSize: theme.typography.fontSize.base, opacity: 0.95, fontWeight: theme.typography.fontWeight.semibold, letterSpacing: '0.5px' }}>Approved</div>
            </div>
            <div 
              style={statCardStyles}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px) scale(1.05)';
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.25)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0) scale(1)';
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.18)';
              }}
            >
              <div style={{ fontSize: theme.typography.fontSize['4xl'], fontWeight: theme.typography.fontWeight.extrabold, marginBottom: theme.spacing.sm, textShadow: '0 2px 8px rgba(0, 0, 0, 0.2)' }}>
                {stats.rejected}
              </div>
              <div style={{ fontSize: theme.typography.fontSize.base, opacity: 0.95, fontWeight: theme.typography.fontWeight.semibold, letterSpacing: '0.5px' }}>Rejected</div>
            </div>
          </div>
        </div>

        {/* Filters Section */}
        <div style={filtersSectionStyles}>
          {/* Style for placeholder text visibility */}
          <style>{`
            #filter-search-input::placeholder {
              color: ${theme.colors.text.secondary};
              opacity: 0.7;
            }
            #filter-search-input::-webkit-input-placeholder {
              color: ${theme.colors.text.secondary};
              opacity: 0.7;
            }
            #filter-search-input::-moz-placeholder {
              color: ${theme.colors.text.secondary};
              opacity: 0.7;
            }
            #filter-search-input:-ms-input-placeholder {
              color: ${theme.colors.text.secondary};
              opacity: 0.7;
            }
          `}</style>
          
          {/* Decorative top accent */}
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '4px',
            background: `linear-gradient(90deg, ${theme.colors.primary.main} 0%, ${theme.colors.accent.main} 50%, ${theme.colors.secondary.main} 100%)`,
          }} />
          
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: theme.spacing.md, 
            marginBottom: theme.spacing['2xl'],
            paddingBottom: theme.spacing.lg,
            borderBottom: `3px solid ${theme.colors.primary.main}20`,
            position: 'relative',
          }}>
            <div style={{
              width: '48px',
              height: '48px',
              borderRadius: theme.borderRadius.lg,
              background: `linear-gradient(135deg, ${theme.colors.primary.main} 0%, ${theme.colors.primary.dark} 100%)`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '24px',
              boxShadow: '0 4px 12px rgba(30, 64, 175, 0.25)',
            }}>
              🔍
            </div>
            <div>
              <h2
                style={{
                  fontFamily: theme.typography.fontFamily.primary,
                  fontSize: theme.typography.fontSize['2xl'],
                  fontWeight: theme.typography.fontWeight.bold,
                  color: theme.colors.text.primary,
                  margin: 0,
                  letterSpacing: '-0.5px',
                }}
              >
                Filter & Search
              </h2>
              <p style={{
                fontFamily: theme.typography.fontFamily.primary,
                fontSize: theme.typography.fontSize.sm,
                color: theme.colors.text.secondary,
                margin: `${theme.spacing.xs} 0 0 0`,
              }}>
                Refine your application search with advanced filters
              </p>
            </div>
          </div>
          <div style={filtersGridStyles}>
            {/* Search Box */}
            <div style={{ gridColumn: 'span 12' }}>
              <label
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: theme.spacing.sm,
                  fontFamily: theme.typography.fontFamily.primary,
                  fontSize: theme.typography.fontSize.sm,
                  fontWeight: theme.typography.fontWeight.semibold,
                  color: theme.colors.text.primary,
                  marginBottom: theme.spacing.md,
                }}
              >
                <span style={{ fontSize: '18px' }}>🔎</span>
                Search Applications
              </label>
              <div style={{ 
                position: 'relative',
                width: '100%',
              }}>
                <InputField
                  id="filter-search-input"
                  type="text"
                  placeholder="Search by application ID, service name, or status..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  style={{ 
                    width: '100%',
                    minWidth: '100%',
                    padding: `${theme.spacing.md} ${theme.spacing.xl} ${theme.spacing.md} ${theme.spacing['3xl']}`,
                    fontSize: theme.typography.fontSize.base,
                    height: '48px',
                    border: `2px solid ${theme.colors.border.default}`,
                    borderRadius: theme.borderRadius.lg,
                    backgroundColor: theme.colors.background.default,
                    color: theme.colors.text.primary,
                    transition: theme.transitions.fast,
                    boxSizing: 'border-box',
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = theme.colors.primary.main;
                    e.currentTarget.style.boxShadow = `0 0 0 3px ${theme.colors.primary.light}20`;
                    e.currentTarget.style.backgroundColor = '#FFFFFF';
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = theme.colors.border.default;
                    e.currentTarget.style.boxShadow = 'none';
                    e.currentTarget.style.backgroundColor = theme.colors.background.default;
                  }}
                />
                <span style={{
                  position: 'absolute',
                  left: theme.spacing.lg,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  fontSize: '20px',
                  opacity: 0.6,
                  pointerEvents: 'none',
                  zIndex: 1,
                }}>🔍</span>
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    style={{
                      position: 'absolute',
                      right: theme.spacing.md,
                      top: '50%',
                      transform: 'translateY(-50%)',
                      background: 'none',
                      border: 'none',
                      fontSize: '18px',
                      cursor: 'pointer',
                      padding: theme.spacing.xs,
                      color: theme.colors.text.secondary,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      borderRadius: theme.borderRadius.md,
                      transition: theme.transitions.fast,
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = theme.colors.neutral.gray100;
                      e.currentTarget.style.color = theme.colors.text.primary;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'transparent';
                      e.currentTarget.style.color = theme.colors.text.secondary;
                    }}
                    aria-label="Clear search"
                  >
                    ✕
                  </button>
                )}
              </div>
            </div>
            {/* Status Filter */}
            <div style={{ gridColumn: 'span 3', minWidth: '180px', width: '100%' }}>
              <label
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: theme.spacing.sm,
                  fontFamily: theme.typography.fontFamily.primary,
                  fontSize: theme.typography.fontSize.sm,
                  fontWeight: theme.typography.fontWeight.semibold,
                  color: theme.colors.text.primary,
                  marginBottom: theme.spacing.md,
                }}
              >
                <span style={{ fontSize: '16px' }}>📊</span>
                Status
              </label>
              <SelectDropdown
                options={[
                  { value: 'all', label: 'All Status' },
                  { value: 'draft', label: 'Draft' },
                  { value: 'submitted', label: 'Submitted' },
                  { value: 'in-review', label: 'In Review' },
                  { value: 'approved', label: 'Approved' },
                  { value: 'rejected', label: 'Rejected' },
                ]}
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                fullWidth
              />
            </div>
            
            {/* Service Type Filter */}
            <div style={{ gridColumn: 'span 3', minWidth: '180px', width: '100%' }}>
              <label
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: theme.spacing.sm,
                  fontFamily: theme.typography.fontFamily.primary,
                  fontSize: theme.typography.fontSize.sm,
                  fontWeight: theme.typography.fontWeight.semibold,
                  color: theme.colors.text.primary,
                  marginBottom: theme.spacing.md,
                }}
              >
                <span style={{ fontSize: '16px' }}>🏷️</span>
                Service Type
              </label>
              <SelectDropdown
                options={[
                  { value: 'all', label: 'All Types' },
                  { value: 'license', label: 'License' },
                  { value: 'permit', label: 'Permit' },
                  { value: 'registration', label: 'Registration' },
                ]}
                value={serviceTypeFilter}
                onChange={(e) => setServiceTypeFilter(e.target.value)}
                fullWidth
              />
            </div>
            
            {/* Sort By Filter */}
            <div style={{ gridColumn: 'span 2', minWidth: '160px', width: '100%' }}>
              <label
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: theme.spacing.sm,
                  fontFamily: theme.typography.fontFamily.primary,
                  fontSize: theme.typography.fontSize.sm,
                  fontWeight: theme.typography.fontWeight.semibold,
                  color: theme.colors.text.primary,
                  marginBottom: theme.spacing.md,
                }}
              >
                <span style={{ fontSize: '16px' }}>🔀</span>
                Sort By
              </label>
              <SelectDropdown
                options={[
                  { value: 'date', label: 'Date' },
                  { value: 'status', label: 'Status' },
                  { value: 'service', label: 'Service' },
                ]}
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'date' | 'status' | 'service')}
                fullWidth
              />
            </div>
            
            {/* Order Filter */}
            <div style={{ gridColumn: 'span 2', minWidth: '220px', width: '100%' }}>
              <label
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: theme.spacing.sm,
                  fontFamily: theme.typography.fontFamily.primary,
                  fontSize: theme.typography.fontSize.sm,
                  fontWeight: theme.typography.fontWeight.semibold,
                  color: theme.colors.text.primary,
                  marginBottom: theme.spacing.md,
                }}
              >
                <span style={{ fontSize: '16px' }}>⬇️</span>
                Order
              </label>
              <SelectDropdown
                options={[
                  { value: 'desc', label: 'Newest First' },
                  { value: 'asc', label: 'Oldest First' },
                ]}
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value as 'asc' | 'desc')}
                fullWidth
              />
            </div>
            
            {/* Reset Button */}
            <div style={{ 
              gridColumn: 'span 2',
              display: 'flex', 
              alignItems: 'flex-end',
              minWidth: '140px',
              width: '100%',
            }}>
              <SecondaryButton
                onClick={() => {
                  setStatusFilter('all');
                  setServiceTypeFilter('all');
                  setSearchQuery('');
                  setSortBy('date');
                  setSortOrder('desc');
                }}
                style={{ 
                  width: '100%',
                  minWidth: '140px',
                  padding: `${theme.spacing.md} ${theme.spacing.lg}`,
                  fontSize: theme.typography.fontSize.base,
                  fontWeight: theme.typography.fontWeight.semibold,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: theme.spacing.sm,
                  height: '48px',
                  border: `2px solid ${theme.colors.border.default}`,
                  borderRadius: theme.borderRadius.lg,
                  boxSizing: 'border-box',
                }}
              >
                <span>🔄</span>
                Reset
              </SecondaryButton>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div style={{ marginBottom: theme.spacing.lg, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: theme.spacing.md }}>
          <p
            style={{
              fontFamily: theme.typography.fontFamily.primary,
              fontSize: theme.typography.fontSize.base,
              color: theme.colors.text.secondary,
              margin: 0,
              fontWeight: theme.typography.fontWeight.medium,
            }}
          >
            Showing <strong>{filteredAndSortedApplications.length}</strong> of <strong>{applications.length}</strong> applications
          </p>
        </div>

        {/* Applications Grid */}
        {isLoading ? (
          <div style={{ textAlign: 'center', padding: theme.spacing['3xl'] }}>
            <p style={{ color: theme.colors.text.secondary, fontSize: theme.typography.fontSize.lg }}>
              Loading applications...
            </p>
          </div>
        ) : error ? (
          <div style={{ padding: theme.spacing.xl, backgroundColor: theme.colors.background.default, borderRadius: theme.borderRadius.xl, border: `2px solid ${theme.colors.status.error}40` }}>
            <p style={{ color: theme.colors.status.error, margin: 0 }}>
              Error loading applications. Please try again later.
            </p>
          </div>
        ) : filteredAndSortedApplications.length === 0 ? (
          <div style={emptyStateStyles}>
            <div style={{ fontSize: '64px', marginBottom: theme.spacing.lg, opacity: 0.5 }}>📋</div>
            <h3
              style={{
                fontFamily: theme.typography.fontFamily.primary,
                fontSize: theme.typography.fontSize.xl,
                fontWeight: theme.typography.fontWeight.bold,
                color: theme.colors.text.primary,
                marginBottom: theme.spacing.sm,
              }}
            >
              {searchQuery || statusFilter !== 'all' || serviceTypeFilter !== 'all'
                ? 'No applications found'
                : 'No applications yet'}
            </h3>
            <p
              style={{
                fontFamily: theme.typography.fontFamily.primary,
                fontSize: theme.typography.fontSize.base,
                color: theme.colors.text.secondary,
                marginBottom: theme.spacing.xl,
              }}
            >
              {searchQuery || statusFilter !== 'all' || serviceTypeFilter !== 'all'
                ? 'Try adjusting your filters or search query'
                : 'Start by applying for a government service'}
            </p>
            {(!searchQuery && statusFilter === 'all' && serviceTypeFilter === 'all') && (
              <PrimaryButton onClick={() => navigate('/services')}>
                Browse Services
              </PrimaryButton>
            )}
          </div>
        ) : (
          <div style={applicationsGridStyles}>
            {filteredAndSortedApplications.map((application: any) => {
              const service = serviceMap[application.serviceId];
              const serviceName = service?.name || 'Unknown Service';
              
              return (
                <div
                  key={application._id}
                  style={{
                    backgroundColor: theme.colors.background.default,
                    borderRadius: theme.borderRadius['2xl'],
                    border: `2px solid ${theme.colors.border.light}`,
                    padding: theme.spacing['2xl'],
                    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.08), 0 2px 8px rgba(0, 0, 0, 0.04)',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    position: 'relative',
                    overflow: 'hidden',
                    background: 'linear-gradient(to bottom, #FFFFFF 0%, #F9FAFB 100%)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-6px)';
                    e.currentTarget.style.boxShadow = '0 12px 32px rgba(30, 64, 175, 0.2), 0 4px 12px rgba(0, 0, 0, 0.1)';
                    e.currentTarget.style.borderColor = theme.colors.primary.main;
                    e.currentTarget.style.borderWidth = '3px';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.08), 0 2px 8px rgba(0, 0, 0, 0.04)';
                    e.currentTarget.style.borderColor = theme.colors.border.light;
                    e.currentTarget.style.borderWidth = '2px';
                  }}
                >
                  {/* Status indicator bar */}
                  <div
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      height: '5px',
                      backgroundColor: getStatusColor(application.status),
                      boxShadow: `0 2px 8px ${getStatusColor(application.status)}40`,
                    }}
                  />
                  
                  {/* Application Header */}
                  <div style={{ marginBottom: theme.spacing.md }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: theme.spacing.sm }}>
                      <div style={{ flex: 1 }}>
                        <h3
                          style={{
                            fontFamily: theme.typography.fontFamily.primary,
                            fontSize: theme.typography.fontSize.xl,
                            fontWeight: theme.typography.fontWeight.bold,
                            color: theme.colors.text.primary,
                            margin: `0 0 ${theme.spacing.xs} 0`,
                          }}
                        >
                          {serviceName}
                        </h3>
                        <p
                          style={{
                            fontFamily: theme.typography.fontFamily.mono,
                            fontSize: theme.typography.fontSize.sm,
                            color: theme.colors.text.secondary,
                            margin: 0,
                          }}
                        >
                          {application.applicationId}
                        </p>
                      </div>
                      <span
                        style={{
                          padding: `${theme.spacing.sm} ${theme.spacing.lg}`,
                          borderRadius: theme.borderRadius.full,
                          backgroundColor: getStatusColor(application.status) + '15',
                          color: getStatusColor(application.status),
                          fontFamily: theme.typography.fontFamily.primary,
                          fontSize: theme.typography.fontSize.xs,
                          fontWeight: theme.typography.fontWeight.semibold,
                          textTransform: 'uppercase',
                          letterSpacing: '0.5px',
                          border: `1px solid ${getStatusColor(application.status)}40`,
                          boxShadow: `0 2px 4px ${getStatusColor(application.status)}20`,
                        }}
                      >
                        {application.status.replace('-', ' ')}
                      </span>
                    </div>
                  </div>

                  {/* Application Details */}
                  <div style={{ marginBottom: theme.spacing.lg }}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: theme.spacing.md, marginBottom: theme.spacing.md }}>
                      <div>
                        <p
                          style={{
                            fontFamily: theme.typography.fontFamily.primary,
                            fontSize: theme.typography.fontSize.xs,
                            color: theme.colors.text.secondary,
                            margin: `0 0 ${theme.spacing.xs} 0`,
                            textTransform: 'uppercase',
                            letterSpacing: '0.5px',
                          }}
                        >
                          Submitted
                        </p>
                        <p
                          style={{
                            fontFamily: theme.typography.fontFamily.primary,
                            fontSize: theme.typography.fontSize.sm,
                            fontWeight: theme.typography.fontWeight.semibold,
                            color: theme.colors.text.primary,
                            margin: 0,
                          }}
                        >
                          {formatDate(application.submittedAt || application.createdAt)}
                        </p>
                      </div>
                      <div>
                        <p
                          style={{
                            fontFamily: theme.typography.fontFamily.primary,
                            fontSize: theme.typography.fontSize.xs,
                            color: theme.colors.text.secondary,
                            margin: `0 0 ${theme.spacing.xs} 0`,
                            textTransform: 'uppercase',
                            letterSpacing: '0.5px',
                          }}
                        >
                          Service Type
                        </p>
                        <p
                          style={{
                            fontFamily: theme.typography.fontFamily.primary,
                            fontSize: theme.typography.fontSize.sm,
                            fontWeight: theme.typography.fontWeight.semibold,
                            color: theme.colors.text.primary,
                            margin: 0,
                            textTransform: 'capitalize',
                          }}
                        >
                          {application.serviceType}
                        </p>
                      </div>
                    </div>

                    {application.paymentDetails && (
                      <div style={{
                        padding: theme.spacing.md,
                        backgroundColor: theme.colors.neutral.gray50,
                        borderRadius: theme.borderRadius.md,
                        marginBottom: theme.spacing.md,
                      }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span
                            style={{
                              fontFamily: theme.typography.fontFamily.primary,
                              fontSize: theme.typography.fontSize.sm,
                              color: theme.colors.text.secondary,
                            }}
                          >
                            Payment Status:
                          </span>
                          <span
                            style={{
                              padding: `${theme.spacing.xs} ${theme.spacing.md}`,
                              borderRadius: theme.borderRadius.md,
                              backgroundColor: application.paymentDetails.paymentStatus === 'completed'
                                ? theme.colors.status.success + '15'
                                : theme.colors.status.warning + '15',
                              color: application.paymentDetails.paymentStatus === 'completed'
                                ? theme.colors.status.success
                                : theme.colors.status.warning,
                              fontFamily: theme.typography.fontFamily.primary,
                              fontSize: theme.typography.fontSize.xs,
                              fontWeight: theme.typography.fontWeight.semibold,
                              textTransform: 'capitalize',
                            }}
                          >
                            {application.paymentDetails.paymentStatus}
                          </span>
                        </div>
                        <div style={{ marginTop: theme.spacing.xs }}>
                          <span
                            style={{
                              fontFamily: theme.typography.fontFamily.primary,
                              fontSize: theme.typography.fontSize.sm,
                              fontWeight: theme.typography.fontWeight.bold,
                              color: theme.colors.text.primary,
                            }}
                          >
                            ₹{application.paymentDetails.amount.toLocaleString('en-IN')}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div style={{ display: 'flex', gap: theme.spacing.sm, flexWrap: 'wrap' }}>
                    {application.status !== 'draft' && (
                      <SecondaryButton
                        size="sm"
                        onClick={() => navigate(`/applications/${application._id}/track`)}
                        style={{ flex: 1, minWidth: '120px' }}
                      >
                        Track Status
                      </SecondaryButton>
                    )}
                    <SecondaryButton
                      size="sm"
                      onClick={() => navigate(`/applications/${application._id}/track`)}
                      style={{ flex: 1, minWidth: '120px' }}
                    >
                      View Details
                    </SecondaryButton>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
};

export default Applications;

