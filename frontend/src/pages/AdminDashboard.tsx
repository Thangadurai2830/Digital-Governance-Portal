import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../theme/ThemeProvider';
import { useLanguage } from '../context/LanguageContext';
import { Header, Footer, ApplicationCard, SecondaryButton, SelectDropdown } from '../components/GovDesignSystem';
import { useApplications } from '../hooks/useApplications';
import { ScrollToTop } from '../components/ScrollToTop';

const AdminDashboard: React.FC = () => {
  const { theme } = useTheme();
  const { t } = useLanguage();
  const { user } = useAuth();
  const navigate = useNavigate();
  const { data: applicationsData, isLoading: loading } = useApplications();
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [departmentFilter, setDepartmentFilter] = useState<string>('all');

  const applications = applicationsData?.applications || [];

  const filteredApplications = applications.filter((app: any) => {
    if (statusFilter !== 'all' && app.status !== statusFilter) return false;
    if (departmentFilter !== 'all') {
      const service = typeof app.serviceId === 'object' ? app.serviceId : null;
      if (!service || service.department !== departmentFilter) return false;
    }
    return true;
  });

  const stats = {
    total: applications.length,
    pending: applications.filter((a: any) => a.status === 'submitted').length,
    inReview: applications.filter((a: any) => a.status === 'in-review').length,
    approved: applications.filter((a: any) => a.status === 'approved').length,
    rejected: applications.filter((a: any) => a.status === 'rejected').length,
  };

  const departments = Array.from(new Set(applications.map((a: any) => 
    typeof a.serviceId === 'object' ? a.serviceId.department : ''
  ).filter(Boolean))) as string[];

  const pageStyles: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh',
  };

  const contentStyles: React.CSSProperties = {
    flex: 1,
    padding: `${theme.spacing.xl} ${theme.spacing.lg}`,
    maxWidth: '1400px',
    margin: '0 auto',
    width: '100%',
  };

  const headerStyles: React.CSSProperties = {
    marginBottom: theme.spacing['2xl'],
    padding: `${theme.spacing['2xl']} ${theme.spacing.xl}`,
    background: `linear-gradient(135deg, ${theme.colors.secondary.dark} 0%, ${theme.colors.secondary.main} 100%)`,
    borderRadius: theme.borderRadius['2xl'],
    boxShadow: theme.shadows.xl,
    color: theme.colors.text.inverse,
  };

  const statsGridStyles: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: theme.spacing.lg,
    marginBottom: theme.spacing.xl,
  };

  const statCardStyles: React.CSSProperties = {
    padding: theme.spacing.xl,
    backgroundColor: theme.colors.background.default,
    borderRadius: theme.borderRadius.xl,
    boxShadow: theme.shadows.md,
    border: `2px solid ${theme.colors.border.light}`,
    textAlign: 'center',
    transition: theme.transitions.normal,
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

  return (
    <div style={pageStyles}>
      <Header />
      
      <main style={contentStyles}>
        {/* Header */}
        <div style={headerStyles}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: theme.spacing.md }}>
            <div>
              <h1 style={{
                fontFamily: theme.typography.fontFamily.primary,
                fontSize: 'clamp(2rem, 4vw, 3rem)',
                fontWeight: theme.typography.fontWeight.bold,
                marginBottom: theme.spacing.sm,
              }}>
                Admin Dashboard
              </h1>
              <p style={{
                fontFamily: theme.typography.fontFamily.primary,
                fontSize: theme.typography.fontSize.lg,
                opacity: 0.95,
              }}>
                Manage and review applications
              </p>
            </div>
            <div style={{
              padding: `${theme.spacing.md} ${theme.spacing.xl}`,
              backgroundColor: 'rgba(255, 255, 255, 0.2)',
              borderRadius: theme.borderRadius.lg,
              backdropFilter: 'blur(10px)',
            }}>
              <div style={{ fontSize: theme.typography.fontSize.sm, opacity: 0.9, marginBottom: theme.spacing.xs }}>
                Logged in as
              </div>
              <div style={{
                fontSize: theme.typography.fontSize.lg,
                fontWeight: theme.typography.fontWeight.bold,
              }}>
                {user?.profile.firstName} {user?.profile.lastName}
              </div>
              <div style={{
                fontSize: theme.typography.fontSize.sm,
                opacity: 0.9,
                textTransform: 'capitalize',
              }}>
                {user?.role}
              </div>
            </div>
          </div>
        </div>

        {/* Statistics */}
        <div style={statsGridStyles}>
          <div
            style={statCardStyles}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.boxShadow = theme.shadows.xl;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = theme.shadows.md;
            }}
          >
            <div style={{ fontSize: '40px', marginBottom: theme.spacing.md }}>📊</div>
            <div style={{
              fontSize: theme.typography.fontSize['3xl'],
              fontWeight: theme.typography.fontWeight.bold,
              color: theme.colors.primary.main,
              marginBottom: theme.spacing.xs,
            }}>
              {stats.total}
            </div>
            <div style={{
              fontSize: theme.typography.fontSize.base,
              color: theme.colors.text.secondary,
              fontWeight: theme.typography.fontWeight.semibold,
            }}>
              Total Applications
            </div>
          </div>

          <div
            style={statCardStyles}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.boxShadow = theme.shadows.xl;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = theme.shadows.md;
            }}
          >
            <div style={{ fontSize: '40px', marginBottom: theme.spacing.md }}>⏳</div>
            <div style={{
              fontSize: theme.typography.fontSize['3xl'],
              fontWeight: theme.typography.fontWeight.bold,
              color: theme.colors.status.warning,
              marginBottom: theme.spacing.xs,
            }}>
              {stats.pending}
            </div>
            <div style={{
              fontSize: theme.typography.fontSize.base,
              color: theme.colors.text.secondary,
              fontWeight: theme.typography.fontWeight.semibold,
            }}>
              Pending Review
            </div>
          </div>

          <div
            style={statCardStyles}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.boxShadow = theme.shadows.xl;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = theme.shadows.md;
            }}
          >
            <div style={{ fontSize: '40px', marginBottom: theme.spacing.md }}>🔍</div>
            <div style={{
              fontSize: theme.typography.fontSize['3xl'],
              fontWeight: theme.typography.fontWeight.bold,
              color: theme.colors.status.info,
              marginBottom: theme.spacing.xs,
            }}>
              {stats.inReview}
            </div>
            <div style={{
              fontSize: theme.typography.fontSize.base,
              color: theme.colors.text.secondary,
              fontWeight: theme.typography.fontWeight.semibold,
            }}>
              In Review
            </div>
          </div>

          <div
            style={statCardStyles}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.boxShadow = theme.shadows.xl;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = theme.shadows.md;
            }}
          >
            <div style={{ fontSize: '40px', marginBottom: theme.spacing.md }}>✅</div>
            <div style={{
              fontSize: theme.typography.fontSize['3xl'],
              fontWeight: theme.typography.fontWeight.bold,
              color: theme.colors.status.success,
              marginBottom: theme.spacing.xs,
            }}>
              {stats.approved}
            </div>
            <div style={{
              fontSize: theme.typography.fontSize.base,
              color: theme.colors.text.secondary,
              fontWeight: theme.typography.fontWeight.semibold,
            }}>
              Approved
            </div>
          </div>

          <div
            style={statCardStyles}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.boxShadow = theme.shadows.xl;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = theme.shadows.md;
            }}
          >
            <div style={{ fontSize: '40px', marginBottom: theme.spacing.md }}>❌</div>
            <div style={{
              fontSize: theme.typography.fontSize['3xl'],
              fontWeight: theme.typography.fontWeight.bold,
              color: theme.colors.status.error,
              marginBottom: theme.spacing.xs,
            }}>
              {stats.rejected}
            </div>
            <div style={{
              fontSize: theme.typography.fontSize.base,
              color: theme.colors.text.secondary,
              fontWeight: theme.typography.fontWeight.semibold,
            }}>
              Rejected
            </div>
          </div>
        </div>

        {/* Filters */}
        <div style={filtersStyles}>
          <SelectDropdown
            label="Filter by Status"
            options={[
              { value: 'all', label: 'All Statuses' },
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
          <SelectDropdown
            label="Filter by Department"
            options={[
              { value: 'all', label: 'All Departments' },
              ...departments.map(dept => ({ value: dept, label: dept })),
            ]}
            value={departmentFilter}
            onChange={(e) => setDepartmentFilter(e.target.value)}
            fullWidth
          />
          <div style={{ display: 'flex', alignItems: 'flex-end' }}>
            <SecondaryButton
              size="md"
              onClick={() => {
                setStatusFilter('all');
                setDepartmentFilter('all');
              }}
              fullWidth
            >
              Clear Filters
            </SecondaryButton>
          </div>
        </div>

        {/* Applications List */}
        <div>
          <h2 style={{
            fontFamily: theme.typography.fontFamily.primary,
            fontSize: theme.typography.fontSize['2xl'],
            fontWeight: theme.typography.fontWeight.bold,
            color: theme.colors.text.primary,
            marginBottom: theme.spacing.lg,
          }}>
            Applications
            <span style={{
              marginLeft: theme.spacing.md,
              fontSize: theme.typography.fontSize.base,
              fontWeight: theme.typography.fontWeight.normal,
              color: theme.colors.text.secondary,
            }}>
              ({filteredApplications.length} results)
            </span>
          </h2>

          {loading ? (
            <div style={{ textAlign: 'center', padding: theme.spacing['3xl'], color: theme.colors.text.secondary }}>
              Loading applications...
            </div>
          ) : filteredApplications.length === 0 ? (
            <div style={{
              textAlign: 'center',
              padding: theme.spacing['3xl'],
              backgroundColor: theme.colors.background.paper,
              borderRadius: theme.borderRadius.lg,
              color: theme.colors.text.secondary,
            }}>
              No applications found matching your criteria.
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: theme.spacing.md }}>
              {filteredApplications.map((app: any) => (
                <ApplicationCard
                  key={app._id}
                  applicationId={app.applicationId}
                  serviceName={typeof app.serviceId === 'object' ? app.serviceId.name : 'Service'}
                  status={app.status}
                  submittedAt={app.submittedAt}
                  onView={(id) => navigate(`/applications/${id}`)}
                  onTrack={(id) => navigate(`/applications/${id}/track`)}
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

export default AdminDashboard;

