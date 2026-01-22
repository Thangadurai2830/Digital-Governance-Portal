import React, { useState, useMemo } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useTheme } from '../theme/ThemeProvider';
import { useLanguage } from '../context/LanguageContext';
import { Header, Footer, PrimaryButton, ServiceCard } from '../components/GovDesignSystem';
import { useServices } from '../hooks/useServices';
import { ScrollToTop } from '../components/ScrollToTop';

const Landing: React.FC = () => {
  const { theme } = useTheme();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const { data: servicesData, isLoading: servicesLoading } = useServices();

  // Get featured services from API (first 4 active services)
  const featuredServices = useMemo(() => {
    if (!servicesData?.services) return [];
    return servicesData.services
      .filter((service: any) => service.isActive)
      .slice(0, 4);
  }, [servicesData]);

  // Stats will be fetched from API when available
  // For now, calculate from actual data
  const stats = useMemo(() => {
    const activeServicesCount = servicesData?.services?.filter((s: any) => s.isActive).length || 0;
    return [
      { label: 'Active Services', value: `${activeServicesCount}+`, icon: '🔧', description: 'Available online' },
      { label: 'Departments', value: '5+', icon: '🏛️', description: 'Government departments' },
      { label: 'Online Applications', value: '100%', icon: '💻', description: 'Fully digital process' },
      { label: 'Time Saved', value: '70%', icon: '⏱️', description: 'Faster processing' },
    ];
  }, [servicesData]);

  const howItWorks = useMemo(() => [
    {
      step: 1,
      title: t('landing.howItWorks.step1.title'),
      description: t('landing.howItWorks.step1.desc'),
      icon: '🔐',
    },
    {
      step: 2,
      title: t('landing.howItWorks.step2.title'),
      description: t('landing.howItWorks.step2.desc'),
      icon: '📋',
    },
    {
      step: 3,
      title: t('landing.howItWorks.step3.title'),
      description: t('landing.howItWorks.step3.desc'),
      icon: '✍️',
    },
    {
      step: 4,
      title: t('landing.howItWorks.step4.title'),
      description: t('landing.howItWorks.step4.desc'),
      icon: '✅',
    },
  ], [t]);

  const benefits = useMemo(() => [
    {
      title: t('landing.about.benefit1.title'),
      description: t('landing.about.benefit1.desc'),
      icon: '💻',
    },
    {
      title: t('landing.about.benefit2.title'),
      description: t('landing.about.benefit2.desc'),
      icon: '🔒',
    },
    {
      title: t('landing.about.benefit3.title'),
      description: t('landing.about.benefit3.desc'),
      icon: '📊',
    },
    {
      title: t('landing.about.benefit4.title'),
      description: t('landing.about.benefit4.desc'),
      icon: '🕐',
    },
  ], [t]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/services?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  // Standard container width for all sections
  const containerMaxWidth = '1200px';

  const heroStyles: React.CSSProperties = {
    background: `linear-gradient(135deg, ${theme.colors.primary.dark} 0%, ${theme.colors.primary.main} 50%, ${theme.colors.primary.light} 100%)`,
    color: theme.colors.text.inverse,
    padding: `${theme.spacing['4xl']} ${theme.spacing.lg} ${theme.spacing['3xl']}`,
    textAlign: 'center',
    position: 'relative',
    overflow: 'hidden',
    minHeight: '600px',
    display: 'flex',
    alignItems: 'center',
    boxShadow: '0 20px 60px rgba(30, 64, 175, 0.25), 0 8px 24px rgba(0, 0, 0, 0.15)',
  };

  const heroOverlay: React.CSSProperties = {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'rgba(0, 0, 0, 0.15)',
    zIndex: 1,
  };

  const heroContent: React.CSSProperties = {
    position: 'relative',
    zIndex: 2,
    maxWidth: containerMaxWidth,
    margin: '0 auto',
    width: '100%',
  };

  const heroTitleStyles: React.CSSProperties = {
    fontFamily: theme.typography.fontFamily.primary,
    fontSize: 'clamp(2.5rem, 5vw, 4rem)',
    fontWeight: theme.typography.fontWeight.extrabold,
    marginBottom: theme.spacing.lg,
    color: theme.colors.text.inverse,
    lineHeight: theme.typography.lineHeight.tight,
    textShadow: '0 4px 8px rgba(0,0,0,0.3)',
  };

  const heroSubtitleStyles: React.CSSProperties = {
    fontFamily: theme.typography.fontFamily.primary,
    fontSize: 'clamp(1.125rem, 2vw, 1.375rem)',
    marginBottom: theme.spacing['2xl'],
    color: theme.colors.text.inverse,
    opacity: 0.95,
    lineHeight: theme.typography.lineHeight.relaxed,
    maxWidth: '800px',
    marginLeft: 'auto',
    marginRight: 'auto',
  };

  const searchContainerStyles: React.CSSProperties = {
    maxWidth: '800px',
    margin: `${theme.spacing['2xl']} auto 0`,
    display: 'flex',
    gap: theme.spacing.md,
    backgroundColor: theme.colors.background.default,
    padding: `${theme.spacing.lg} ${theme.spacing.xl}`,
    borderRadius: theme.borderRadius['2xl'],
    boxShadow: '0 10px 40px rgba(0, 0, 0, 0.15)',
    border: `1px solid ${theme.colors.border.light}`,
    alignItems: 'center',
  };

  const sectionStyles: React.CSSProperties = {
    padding: `${theme.spacing['3xl']} ${theme.spacing.lg}`,
    maxWidth: containerMaxWidth,
    margin: '0 auto',
    width: '100%',
  };

  const sectionTitleStyles: React.CSSProperties = {
    fontFamily: theme.typography.fontFamily.primary,
    fontSize: 'clamp(2rem, 4vw, 2.75rem)',
    fontWeight: theme.typography.fontWeight.bold,
    textAlign: 'center',
    marginBottom: theme.spacing.md,
    color: theme.colors.text.primary,
    lineHeight: theme.typography.lineHeight.tight,
  };

  const sectionSubtitleStyles: React.CSSProperties = {
    fontFamily: theme.typography.fontFamily.primary,
    fontSize: 'clamp(1rem, 1.5vw, 1.125rem)',
    textAlign: 'center',
    marginBottom: theme.spacing['2xl'],
    color: theme.colors.text.secondary,
    maxWidth: '800px',
    marginLeft: 'auto',
    marginRight: 'auto',
    lineHeight: theme.typography.lineHeight.relaxed,
  };

  // Standardized grid for 4 items (2x2 on desktop, 1 column on mobile)
  const grid4ColStyles: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: theme.spacing.xl,
    marginTop: theme.spacing.xl,
    maxWidth: '100%',
  };

  // Grid for stats section
  const statsGridStyles: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
    gap: theme.spacing.xl,
    marginTop: theme.spacing.xl,
    maxWidth: '100%',
  };

  const statCardStyles: React.CSSProperties = {
    textAlign: 'center',
    padding: `${theme.spacing['2xl']} ${theme.spacing.xl}`,
    backgroundColor: theme.colors.background.default,
    borderRadius: theme.borderRadius.xl,
    boxShadow: theme.shadows.lg,
    borderWidth: '2px',
    borderStyle: 'solid',
    borderColor: theme.colors.border.light,
    transition: theme.transitions.normal,
    minHeight: '220px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
  };

  const statValueStyles: React.CSSProperties = {
    fontFamily: theme.typography.fontFamily.primary,
    fontSize: 'clamp(2rem, 4vw, 2.75rem)',
    fontWeight: theme.typography.fontWeight.extrabold,
    color: theme.colors.primary.main,
    margin: `${theme.spacing.md} 0 ${theme.spacing.sm}`,
  };

  const statLabelStyles: React.CSSProperties = {
    fontFamily: theme.typography.fontFamily.primary,
    fontSize: theme.typography.fontSize.lg,
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.xs,
  };

  const statDescStyles: React.CSSProperties = {
    fontFamily: theme.typography.fontFamily.primary,
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.text.secondary,
    marginTop: theme.spacing.xs,
  };

  const stepCardStyles: React.CSSProperties = {
    padding: theme.spacing['2xl'],
    backgroundColor: theme.colors.background.default,
    borderRadius: theme.borderRadius.xl,
    boxShadow: theme.shadows.md,
    borderWidth: '2px',
    borderStyle: 'solid',
    borderColor: theme.colors.border.default,
    textAlign: 'center',
    position: 'relative',
    minHeight: '320px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-start',
    transition: theme.transitions.normal,
  };

  const stepNumberStyles: React.CSSProperties = {
    position: 'absolute',
    top: theme.spacing.lg,
    right: theme.spacing.lg,
    width: '48px',
    height: '48px',
    borderRadius: '50%',
    background: `linear-gradient(135deg, ${theme.colors.primary.main} 0%, ${theme.colors.primary.dark} 100%)`,
    color: theme.colors.text.inverse,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: theme.typography.fontFamily.primary,
    fontSize: theme.typography.fontSize['2xl'],
    fontWeight: theme.typography.fontWeight.bold,
    boxShadow: theme.shadows.md,
  };

  const benefitCardStyles: React.CSSProperties = {
    padding: theme.spacing['2xl'],
    backgroundColor: theme.colors.background.default,
    borderRadius: theme.borderRadius.xl,
    boxShadow: theme.shadows.lg,
    borderWidth: '2px',
    borderStyle: 'solid',
    borderColor: theme.colors.border.light,
    textAlign: 'center',
    transition: theme.transitions.normal,
    position: 'relative',
    overflow: 'hidden',
    minHeight: '280px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-start',
  };

  const benefitIconContainer: React.CSSProperties = {
    width: '100px',
    height: '100px',
    margin: `0 auto ${theme.spacing.lg}`,
    borderRadius: theme.borderRadius.full,
    background: `linear-gradient(135deg, ${theme.colors.primary.light}20 0%, ${theme.colors.primary.main}20 100%)`,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '56px',
    border: `3px solid ${theme.colors.primary.light}40`,
  };

  const serviceCardContainer: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: theme.spacing.xl,
    marginTop: theme.spacing.xl,
    maxWidth: '100%',
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Header />
      
      {/* Hero Section */}
      <section style={heroStyles}>
        <div style={heroOverlay}></div>
        <div style={heroContent}>
          <div style={{ marginBottom: theme.spacing.lg }}>
            <div
              style={{
                display: 'inline-block',
                padding: `${theme.spacing.md} ${theme.spacing.xl}`,
                backgroundColor: 'rgba(255, 255, 255, 0.25)',
                borderRadius: theme.borderRadius.full,
                marginBottom: theme.spacing.lg,
                fontSize: theme.typography.fontSize.base,
                fontWeight: theme.typography.fontWeight.semibold,
                color: theme.colors.text.inverse,
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.3)',
              }}
            >
              🇮🇳 {t('landing.hero.badge')}
            </div>
          </div>
          <h1 style={heroTitleStyles}>
            {t('landing.hero.title')}
          </h1>
          <p style={heroSubtitleStyles}>
            {t('landing.hero.subtitle')}
          </p>
          <form onSubmit={handleSearch} style={searchContainerStyles}>
            <div style={{ flex: 1, minWidth: 0 }}>
              <input
                type="text"
                placeholder={t('landing.hero.searchPlaceholder')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  width: '100%',
                  padding: `${theme.spacing.md} ${theme.spacing.lg}`,
                  fontFamily: theme.typography.fontFamily.primary,
                  fontSize: theme.typography.fontSize.base,
                  lineHeight: theme.typography.lineHeight.normal,
                  color: theme.colors.text.primary,
                  backgroundColor: theme.colors.background.default,
                  borderWidth: '1px',
                  borderStyle: 'solid',
                  borderColor: theme.colors.border.default,
                  borderRadius: theme.borderRadius.lg,
                  outline: 'none',
                  transition: theme.transitions.fast,
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = theme.colors.primary.main;
                  e.currentTarget.style.boxShadow = `0 0 0 3px ${theme.colors.primary.light}20`;
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = theme.colors.border.default;
                  e.currentTarget.style.boxShadow = 'none';
                }}
                aria-label="Search for government services"
              />
            </div>
            <PrimaryButton 
              type="submit" 
              size="lg"
              style={{
                minWidth: '140px',
                padding: `${theme.spacing.md} ${theme.spacing.xl}`,
                fontSize: theme.typography.fontSize.base,
                fontWeight: theme.typography.fontWeight.semibold,
                whiteSpace: 'nowrap',
                flexShrink: 0,
              }}
            >
              {t('landing.hero.searchButton')}
            </PrimaryButton>
          </form>
        </div>
      </section>

      {/* About Section */}
      <section style={{ ...sectionStyles, backgroundColor: theme.colors.background.paper, position: 'relative' }}>
        {/* Decorative top border */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '5px',
            background: `linear-gradient(90deg, ${theme.colors.primary.main} 0%, ${theme.colors.secondary.main} 100%)`,
          }}
        />
        
        <div style={{ textAlign: 'center', marginBottom: theme.spacing['2xl'] }}>
          <div
            style={{
              display: 'inline-block',
              padding: `${theme.spacing.sm} ${theme.spacing.xl}`,
              backgroundColor: theme.colors.primary.main + '15',
              borderRadius: theme.borderRadius.full,
              marginBottom: theme.spacing.lg,
              fontSize: theme.typography.fontSize.sm,
              fontWeight: theme.typography.fontWeight.bold,
              color: theme.colors.primary.main,
              border: `2px solid ${theme.colors.primary.main}30`,
              letterSpacing: '1px',
            }}
          >
            {t('landing.about.badge')}
          </div>
          <h2 style={sectionTitleStyles}>{t('landing.about.title')}</h2>
          <p style={sectionSubtitleStyles}>
            {t('landing.about.description')}
          </p>
        </div>
        
        <div style={grid4ColStyles}>
          {benefits.map((benefit, index) => (
            <div
              key={index}
              style={benefitCardStyles}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-10px)';
                e.currentTarget.style.boxShadow = theme.shadows['2xl'];
                e.currentTarget.style.borderColor = theme.colors.primary.main;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = theme.shadows.lg;
                e.currentTarget.style.borderColor = theme.colors.border.light;
              }}
            >
              {/* Decorative top-right corner accent */}
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  right: 0,
                  width: '120px',
                  height: '120px',
                  background: `linear-gradient(135deg, ${theme.colors.primary.main}30 0%, ${theme.colors.primary.main}15 40%, transparent 100%)`,
                  borderBottomLeftRadius: theme.borderRadius.xl,
                  zIndex: 1,
                  pointerEvents: 'none',
                }}
              />
              {/* Decorative top-left corner accent */}
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '80px',
                  height: '80px',
                  background: `linear-gradient(225deg, ${theme.colors.secondary.main}25 0%, ${theme.colors.secondary.main}10 50%, transparent 100%)`,
                  borderBottomRightRadius: theme.borderRadius.xl,
                  zIndex: 1,
                  pointerEvents: 'none',
                }}
              />
              {/* Decorative bottom accent line */}
              <div
                style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: '4px',
                  background: `linear-gradient(90deg, ${theme.colors.primary.main}40 0%, ${theme.colors.secondary.main}40 100%)`,
                  borderRadius: `0 0 ${theme.borderRadius.xl} ${theme.borderRadius.xl}`,
                  zIndex: 1,
                  pointerEvents: 'none',
                }}
              />
              
              <div style={{ position: 'relative', zIndex: 2 }}>
                <div style={benefitIconContainer}>
                  {benefit.icon}
                </div>
                <h3
                  style={{
                    fontFamily: theme.typography.fontFamily.primary,
                    fontSize: theme.typography.fontSize['2xl'],
                    fontWeight: theme.typography.fontWeight.bold,
                    color: theme.colors.text.primary,
                    marginBottom: theme.spacing.md,
                  }}
                >
                  {benefit.title}
                </h3>
                <p
                  style={{
                    fontFamily: theme.typography.fontFamily.primary,
                    fontSize: theme.typography.fontSize.base,
                    color: theme.colors.text.secondary,
                    lineHeight: theme.typography.lineHeight.relaxed,
                    margin: 0,
                  }}
                >
                  {benefit.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Our Commitment Section */}
        <div
          style={{
            marginTop: theme.spacing['3xl'],
            padding: theme.spacing['2xl'],
            backgroundColor: theme.colors.primary.main + '08',
            borderRadius: theme.borderRadius.xl,
            border: `2px solid ${theme.colors.primary.main}25`,
            textAlign: 'center',
            maxWidth: '900px',
            marginLeft: 'auto',
            marginRight: 'auto',
          }}
        >
          <h3
            style={{
              fontFamily: theme.typography.fontFamily.primary,
              fontSize: theme.typography.fontSize['2xl'],
              fontWeight: theme.typography.fontWeight.bold,
              color: theme.colors.text.primary,
              marginBottom: theme.spacing.lg,
            }}
          >
            {t('landing.about.commitment.title')}
          </h3>
          <p
            style={{
              fontFamily: theme.typography.fontFamily.primary,
              fontSize: theme.typography.fontSize.lg,
              color: theme.colors.text.secondary,
              lineHeight: theme.typography.lineHeight.relaxed,
              margin: 0,
            }}
          >
            {t('landing.about.commitment.text')}
          </p>
        </div>
      </section>

      {/* How It Works Section */}
      <section style={{ ...sectionStyles, backgroundColor: theme.colors.background.default }}>
        <h2 style={sectionTitleStyles}>{t('landing.howItWorks.title')}</h2>
        <p style={sectionSubtitleStyles}>
          {t('landing.howItWorks.subtitle')}
        </p>
        <div style={grid4ColStyles}>
          {howItWorks.map((step) => (
            <div 
              key={step.step} 
              style={stepCardStyles}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px)';
                e.currentTarget.style.boxShadow = theme.shadows.xl;
                e.currentTarget.style.borderColor = theme.colors.primary.main;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = theme.shadows.md;
                e.currentTarget.style.borderColor = theme.colors.border.default;
              }}
            >
              <div style={stepNumberStyles}>{step.step}</div>
              <div style={{ fontSize: '64px', marginBottom: theme.spacing.lg, marginTop: theme.spacing.md }}>{step.icon}</div>
              <h3
                style={{
                  fontFamily: theme.typography.fontFamily.primary,
                  fontSize: theme.typography.fontSize['2xl'],
                  fontWeight: theme.typography.fontWeight.bold,
                  color: theme.colors.text.primary,
                  marginBottom: theme.spacing.md,
                }}
              >
                {step.title}
              </h3>
              <p
                style={{
                  fontFamily: theme.typography.fontFamily.primary,
                  fontSize: theme.typography.fontSize.base,
                  color: theme.colors.text.secondary,
                  lineHeight: theme.typography.lineHeight.relaxed,
                  margin: 0,
                }}
              >
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section style={{ ...sectionStyles, backgroundColor: theme.colors.primary.dark, color: theme.colors.text.inverse }}>
        <h2 style={{ ...sectionTitleStyles, color: theme.colors.text.inverse }}>{t('landing.stats.title')}</h2>
        <p style={{ ...sectionSubtitleStyles, color: theme.colors.text.inverse, opacity: 0.95 }}>
          {t('landing.stats.subtitle')}
        </p>
        <div style={statsGridStyles}>
          {stats.map((stat, index) => (
            <div 
              key={index} 
              style={{ ...statCardStyles, backgroundColor: theme.colors.background.default }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.05)';
                e.currentTarget.style.boxShadow = theme.shadows['2xl'];
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
                e.currentTarget.style.boxShadow = theme.shadows.lg;
              }}
            >
              <div style={{ fontSize: '56px', marginBottom: theme.spacing.md }}>{stat.icon}</div>
              <div style={statValueStyles}>{stat.value}</div>
              <div style={statLabelStyles}>{stat.label}</div>
              <div style={statDescStyles}>{stat.description}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Popular Services Section */}
      <section style={{ ...sectionStyles, backgroundColor: theme.colors.background.paper }}>
        <h2 style={sectionTitleStyles}>{t('landing.services.title')}</h2>
        <p style={sectionSubtitleStyles}>
          {t('landing.services.subtitle')}
        </p>
        <div style={serviceCardContainer}>
          {servicesLoading ? (
            <div style={{ 
              gridColumn: '1 / -1', 
              textAlign: 'center', 
              padding: theme.spacing['2xl'],
              color: theme.colors.text.secondary 
            }}>
              <p>Loading services...</p>
            </div>
          ) : featuredServices.length === 0 ? (
            <div style={{ 
              gridColumn: '1 / -1', 
              textAlign: 'center', 
              padding: theme.spacing['2xl'],
              color: theme.colors.text.secondary 
            }}>
              <p>No services available at the moment.</p>
            </div>
          ) : (
            featuredServices.map((service: any) => (
              <ServiceCard
                key={service.serviceId || service._id}
                serviceId={service.serviceId}
                name={service.name}
                department={service.department}
                description={service.description}
                fees={service.fees}
                timeline={service.timeline}
                isActive={service.isActive}
                onApply={(serviceId) => navigate(`/apply/${serviceId}`)}
              />
            ))
          )}
        </div>
        <div style={{ textAlign: 'center', marginTop: theme.spacing['2xl'] }}>
          <PrimaryButton size="lg" onClick={() => navigate('/services')}>
            {t('landing.services.viewAll')}
          </PrimaryButton>
        </div>
      </section>

      {/* CTA Section */}
      <section
        style={{
          ...sectionStyles,
          background: `linear-gradient(135deg, ${theme.colors.primary.main} 0%, ${theme.colors.secondary.main} 100%)`,
          color: theme.colors.text.inverse,
          textAlign: 'center',
          padding: `${theme.spacing['3xl']} ${theme.spacing.lg}`,
        }}
      >
        <h2
          style={{
            ...sectionTitleStyles,
            color: theme.colors.text.inverse,
            marginBottom: theme.spacing.lg,
          }}
        >
          {t('landing.cta.title')}
        </h2>
        <p
          style={{
            fontFamily: theme.typography.fontFamily.primary,
            fontSize: 'clamp(1rem, 1.5vw, 1.25rem)',
            marginBottom: theme.spacing['2xl'],
            color: theme.colors.text.inverse,
            opacity: 0.95,
            maxWidth: '700px',
            marginLeft: 'auto',
            marginRight: 'auto',
            lineHeight: theme.typography.lineHeight.relaxed,
          }}
        >
          {t('landing.cta.description')}
        </p>
        <div style={{ display: 'flex', gap: theme.spacing.lg, justifyContent: 'center', flexWrap: 'wrap' }}>
          <PrimaryButton
            size="lg"
            onClick={() => navigate('/register')}
            style={{ 
              backgroundColor: theme.colors.text.inverse, 
              color: theme.colors.primary.main,
              minWidth: '200px',
              padding: `${theme.spacing.md} ${theme.spacing.xl}`,
              fontSize: theme.typography.fontSize.lg,
            }}
          >
            {t('landing.cta.createAccount')}
          </PrimaryButton>
          <Link
            to="/login"
            style={{
              padding: `${theme.spacing.md} ${theme.spacing.xl}`,
              border: `3px solid ${theme.colors.text.inverse}`,
              borderRadius: theme.borderRadius.md,
              color: theme.colors.text.inverse,
              textDecoration: 'none',
              fontFamily: theme.typography.fontFamily.primary,
              fontWeight: theme.typography.fontWeight.semibold,
              fontSize: theme.typography.fontSize.lg,
              minWidth: '200px',
              display: 'inline-block',
              transition: theme.transitions.fast,
              textAlign: 'center',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = theme.colors.text.inverse;
              e.currentTarget.style.color = theme.colors.primary.main;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
              e.currentTarget.style.color = theme.colors.text.inverse;
            }}
          >
            {t('landing.cta.login')}
          </Link>
        </div>
      </section>

      <Footer />
      <ScrollToTop />
    </div>
  );
};

export default Landing;
