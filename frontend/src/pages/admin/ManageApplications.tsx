import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../../theme/ThemeProvider';
import { useLanguage } from '../../context/LanguageContext';
import { useAuth } from '../../context/AuthContext';
import { Header, Footer, InputField, SelectDropdown, PrimaryButton, SecondaryButton, AlertBanner } from '../../components/GovDesignSystem';
import { ScrollToTop } from '../../components/ScrollToTop';
import { useApplications } from '../../hooks/useApplications';

const ManageApplications: React.FC = () => {
  const { theme } = useTheme();
  const { t } = useLanguage();
  const { user } = useAuth();
  const navigate = useNavigate();
  const { data: applicationsData, isLoading } = useApplications();

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [departmentFilter, setDepartmentFilter] = useState('all');

  const applications = applicationsData?.applications || [];

  // Filter applications
  const filteredApplications = useMemo(() => {
    return applications.filter((app: any) => {
      const matchesSearch = searchQuery === '' || 
        app.applicationId.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (typeof app.serviceId === 'object' && app.serviceId.name?.toLowerCase().includes(searchQuery.toLowerCase()));
      
      const matchesStatus = statusFilter === 'all' || app.status === statusFilter;
      
      const matchesDepartment = departmentFilter === 'all' || 
        (typeof app.serviceId === 'object' && app.serviceId.department === departmentFilter);

      return matchesSearch && matchesStatus && matchesDepartment;
    });
  }, [applications, searchQuery, statusFilter, departmentFilter]);

  // Get unique departments
  const departments = Array.from(new Set(
    applications
      .filter((a: any) => typeof a.serviceId === 'object' && a.serviceId.department)
      .map((a: any) => a.serviceId.department)
  )) as string[];

  // Redirect if not authorized
  if (!user || (user.role !== 'admin' && user.role !== 'department_officer')) {
    navigate('/unauthorized');
    return null;
  }

  const pageStyles: React.CSSProperties = {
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

  const headerStyles: React.CSSProperties = {
    marginBottom: theme.spacing['2xl'],
  };

  const titleStyles: React.CSSProperties = {
    fontFamily: theme.typography.fontFamily.primary,
    fontSize: theme.typography.fontSize['3xl'],
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.primary.main,
    marginBottom: theme.spacing.md,
  };

  const filtersStyles: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: theme.spacing.lg,
    marginBottom: theme.spacing['2xl'],
    padding: theme.spacing.xl,
    backgroundColor: theme.colors.background.paper,
    borderRadius: theme.borderRadius.lg,
    boxShadow: theme.shadows.md,
  };

  const tableStyles: React.CSSProperties = {
    width: '100%',
    borderCollapse: 'separate',
    borderSpacing: 0,
    backgroundColor: theme.colors.background.paper,
    borderRadius: theme.borderRadius.lg,
    overflow: 'hidden',
    boxShadow: theme.shadows.lg,
  };

  const thStyles: React.CSSProperties = {
    padding: theme.spacing.lg,
    textAlign: 'left',
    fontFamily: theme.typography.fontFamily.primary,
    fontSize: theme.typography.fontSize.sm,
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.text.inverse,
    backgroundColor: theme.colors.primary.main,
    borderBottom: `2px solid ${theme.colors.primary.dark}`,
  };

  const tdStyles: React.CSSProperties = {
    padding: theme.spacing.lg,
    fontFamily: theme.typography.fontFamily.primary,
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.text.primary,
    borderBottom: `1px solid ${theme.colors.border.light}`,
  };

  const getStatusBadge = (status: string) => {
    const statusColors: Record<string, { bg: string; text: string }> = {
      draft: { bg: '#F3F4F6', text: '#6B7280' },
      submitted: { bg: '#DBEAFE', text: '#1E40AF' },
      'in-review': { bg: '#FEF3C7', text: '#D97706' },
      approved: { bg: '#D1FAE5', text: '#047857' },
      rejected: { bg: '#FEE2E2', text: '#DC2626' },
    };

    const colors = statusColors[status] || statusColors.draft;

    return (
      <span style={{
        padding: `${theme.spacing.xs} ${theme.spacing.md}`,
        backgroundColor: colors.bg,
        color: colors.text,
        borderRadius: theme.borderRadius.full,
        fontSize: theme.typography.fontSize.xs,
        fontWeight: theme.typography.fontWeight.semibold,
        textTransform: 'uppercase',
      }}>
        {status}
      </span>
    );
  };

  return (
    <div style={pageStyles}>
      <Header />
      <main style={mainStyles}>
        <ScrollToTop />

        <div style={headerStyles}>
          <h1 style={titleStyles}>📋 Manage Applications</h1>
          <p style={{
            fontFamily: theme.typography.fontFamily.primary,
            fontSize: theme.typography.fontSize.base,
            color: theme.colors.text.secondary,
          }}>
            Review, process, and manage all service applications
          </p>
        </div>

        {/* Filters */}
        <div style={filtersStyles}>
          <InputField
            placeholder="Search by Application ID or Service"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            fullWidth
          />
          <SelectDropdown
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
            options={[
              { value: 'all', label: 'All Departments' },
              ...departments.map(dept => ({ value: dept, label: dept })),
            ]}
            value={departmentFilter}
            onChange={(e) => setDepartmentFilter(e.target.value)}
            fullWidth
          />
        </div>

        {/* Statistics Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: theme.spacing.lg,
          marginBottom: theme.spacing['2xl'],
        }}>
          {['submitted', 'in-review', 'approved', 'rejected'].map((status) => {
            const count = applications.filter((a: any) => a.status === status).length;
            return (
              <div key={status} style={{
                padding: theme.spacing.xl,
                backgroundColor: theme.colors.background.paper,
                borderRadius: theme.borderRadius.lg,
                boxShadow: theme.shadows.md,
                textAlign: 'center',
              }}>
                <div style={{
                  fontSize: theme.typography.fontSize['3xl'],
                  fontWeight: theme.typography.fontWeight.bold,
                  color: theme.colors.primary.main,
                  marginBottom: theme.spacing.sm,
                }}>
                  {count}
                </div>
                <div style={{
                  fontFamily: theme.typography.fontFamily.primary,
                  fontSize: theme.typography.fontSize.sm,
                  color: theme.colors.text.secondary,
                  textTransform: 'capitalize',
                }}>
                  {status.replace('-', ' ')}
                </div>
              </div>
            );
          })}
        </div>

        {/* Applications Table */}
        {isLoading ? (
          <div style={{ textAlign: 'center', padding: theme.spacing['3xl'] }}>
            <p style={{ color: theme.colors.text.secondary }}>Loading applications...</p>
          </div>
        ) : filteredApplications.length === 0 ? (
          <AlertBanner
            type="info"
            message="No applications found matching your filters."
          />
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={tableStyles}>
              <thead>
                <tr>
                  <th style={thStyles}>Application ID</th>
                  <th style={thStyles}>Service</th>
                  <th style={thStyles}>Applicant</th>
                  <th style={thStyles}>Department</th>
                  <th style={thStyles}>Status</th>
                  <th style={thStyles}>Submitted</th>
                  <th style={thStyles}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredApplications.map((app: any) => (
                  <tr key={app._id} style={{
                    transition: theme.transitions.fast,
                    cursor: 'pointer',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = theme.colors.primary.main + '08';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'transparent';
                  }}>
                    <td style={tdStyles}>
                      <strong>{app.applicationId}</strong>
                    </td>
                    <td style={tdStyles}>
                      {typeof app.serviceId === 'object' ? app.serviceId.name : 'N/A'}
                    </td>
                    <td style={tdStyles}>
                      {app.applicantId?.profile?.firstName || 'N/A'} {app.applicantId?.profile?.lastName || ''}
                    </td>
                    <td style={tdStyles}>
                      {typeof app.serviceId === 'object' ? app.serviceId.department : 'N/A'}
                    </td>
                    <td style={tdStyles}>
                      {getStatusBadge(app.status)}
                    </td>
                    <td style={tdStyles}>
                      {new Date(app.submittedAt || app.createdAt).toLocaleDateString()}
                    </td>
                    <td style={tdStyles}>
                      <div style={{ display: 'flex', gap: theme.spacing.sm }}>
                        <SecondaryButton
                          size="sm"
                          onClick={() => navigate(`/applications/${app._id}`)}
                        >
                          View
                        </SecondaryButton>
                        <PrimaryButton
                          size="sm"
                          onClick={() => navigate(`/applications/${app._id}/track`)}
                        >
                          Process
                        </PrimaryButton>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default ManageApplications;

