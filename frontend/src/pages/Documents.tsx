import React, { useState, useMemo } from 'react';
import { useTheme } from '../theme/ThemeProvider';
import { useLanguage } from '../context/LanguageContext';
import {
  Header,
  Footer,
  PrimaryButton,
  SecondaryButton,
  InputField,
  SelectDropdown,
  AlertBanner,
  DocumentCard,
} from '../components/GovDesignSystem';
import {
  useDocuments,
  useUploadDocument,
  useDeleteDocument,
  useVerifyDocument,
} from '../hooks/useDocuments';
import type { Document } from '../services/userService';
import { ScrollToTop } from '../components/ScrollToTop';

const Documents: React.FC = () => {
  const { theme } = useTheme();
  const { t } = useLanguage();

  // State
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'pdf' | 'image'>('all');
  const [filterVerified, setFilterVerified] = useState<'all' | 'verified' | 'pending'>('all');
  const [sortBy, setSortBy] = useState<'date' | 'name' | 'size'>('date');
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [documentName, setDocumentName] = useState('');
  const [documentIssuer, setDocumentIssuer] = useState('');
  const [uploadError, setUploadError] = useState('');
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState('');

  // Hooks
  const { data: documentsData, isLoading } = useDocuments();
  const uploadMutation = useUploadDocument();
  const deleteMutation = useDeleteDocument();
  const verifyMutation = useVerifyDocument();

  const documents = documentsData?.documents || [];

  // Statistics
  const stats = useMemo(() => {
    const total = documents.length;
    const verified = documents.filter((doc: Document) => doc.verified).length;
    const pending = total - verified;
    const totalSize = documents.reduce((sum: number, doc: Document) => sum + doc.fileSize, 0);

    return {
      total,
      verified,
      pending,
      totalSize: (totalSize / (1024 * 1024)).toFixed(2), // Convert to MB
    };
  }, [documents]);

  // Filter and sort documents
  const filteredDocuments = useMemo(() => {
    let filtered = [...documents];

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (doc: Document) =>
          doc.name.toLowerCase().includes(query) ||
          doc.issuer.toLowerCase().includes(query) ||
          doc.docId.toLowerCase().includes(query)
      );
    }

    // Type filter
    if (filterType !== 'all') {
      filtered = filtered.filter((doc: Document) => doc.type === filterType);
    }

    // Verification filter
    if (filterVerified === 'verified') {
      filtered = filtered.filter((doc: Document) => doc.verified);
    } else if (filterVerified === 'pending') {
      filtered = filtered.filter((doc: Document) => !doc.verified);
    }

    // Sort
    filtered.sort((a: Document, b: Document) => {
      if (sortBy === 'date') {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      } else if (sortBy === 'name') {
        return a.name.localeCompare(b.name);
      } else if (sortBy === 'size') {
        return b.fileSize - a.fileSize;
      }
      return 0;
    });

    return filtered;
  }, [documents, searchQuery, filterType, filterVerified, sortBy]);

  // Handlers
  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file type
      const allowedTypes = ['application/pdf', 'image/jpeg', 'image/jpg', 'image/png'];
      if (!allowedTypes.includes(file.type)) {
        setUploadError('Only PDF, JPG, and PNG files are allowed');
        return;
      }

      // Validate file size (10MB max)
      if (file.size > 10 * 1024 * 1024) {
        setUploadError('File size must be less than 10MB');
        return;
      }

      setSelectedFile(file);
      setDocumentName(file.name);
      setUploadError('');
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      setUploadError('Please select a file');
      return;
    }

    if (!documentIssuer) {
      setUploadError('Please enter the document issuer');
      return;
    }

    try {
      await uploadMutation.mutateAsync({
        file: selectedFile,
        name: documentName,
        issuer: documentIssuer,
      });

      setSuccessMessage('Document uploaded successfully!');
      setShowUploadModal(false);
      setSelectedFile(null);
      setDocumentName('');
      setDocumentIssuer('');
      setUploadError('');

      setTimeout(() => setSuccessMessage(''), 5000);
    } catch (error: any) {
      setUploadError(error.response?.data?.message || 'Failed to upload document');
    }
  };

  const handleDelete = async (docId: string) => {
    try {
      await deleteMutation.mutateAsync(docId);
      setSuccessMessage('Document deleted successfully!');
      setDeleteConfirm(null);
      setTimeout(() => setSuccessMessage(''), 5000);
    } catch (error: any) {
      setUploadError(error.response?.data?.message || 'Failed to delete document');
    }
  };

  const handleVerify = async (docId: string) => {
    try {
      await verifyMutation.mutateAsync(docId);
      setSuccessMessage('Verification request submitted!');
      setTimeout(() => setSuccessMessage(''), 5000);
    } catch (error: any) {
      setUploadError(error.response?.data?.message || 'Failed to initiate verification');
    }
  };

  const handleView = (docId: string) => {
    const doc = documents.find((d: Document) => d.docId === docId);
    if (doc?.fileUrl) {
      window.open(doc.fileUrl, '_blank');
    }
  };

  const handleReset = () => {
    setSearchQuery('');
    setFilterType('all');
    setFilterVerified('all');
    setSortBy('date');
  };

  // Styles
  const containerStyles: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh',
    backgroundColor: theme.colors.background.paper,
  };

  const mainStyles: React.CSSProperties = {
    flex: 1,
    padding: theme.spacing.xl,
    maxWidth: '1400px',
    margin: '0 auto',
    width: '100%',
  };

  const headerSectionStyles: React.CSSProperties = {
    marginBottom: theme.spacing.xl,
  };

  const titleStyles: React.CSSProperties = {
    fontFamily: theme.typography.fontFamily.primary,
    fontSize: theme.typography.fontSize['3xl'],
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.md,
  };

  const statsGridStyles: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
    gap: theme.spacing.lg,
    marginBottom: theme.spacing.xl,
  };

  const statCardStyles: React.CSSProperties = {
    backgroundColor: theme.colors.background.default,
    padding: theme.spacing.lg,
    borderRadius: theme.borderRadius.lg,
    boxShadow: theme.shadows.sm,
    border: `1px solid ${theme.colors.border.light}`,
    transition: theme.transitions.normal,
  };

  const filtersContainerStyles: React.CSSProperties = {
    backgroundColor: theme.colors.background.default,
    padding: theme.spacing.xl,
    borderRadius: theme.borderRadius.lg,
    boxShadow: theme.shadows.md,
    marginBottom: theme.spacing.xl,
    border: `1px solid ${theme.colors.border.light}`,
  };

  const filtersGridStyles: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: theme.spacing.lg,
    marginBottom: theme.spacing.lg,
  };

  const documentsGridStyles: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
    gap: theme.spacing.lg,
    marginBottom: theme.spacing.xl,
  };

  const emptyStateStyles: React.CSSProperties = {
    textAlign: 'center',
    padding: theme.spacing['3xl'],
    backgroundColor: theme.colors.background.default,
    borderRadius: theme.borderRadius.lg,
    border: `2px dashed ${theme.colors.border.default}`,
  };

  const modalOverlayStyles: React.CSSProperties = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
    padding: theme.spacing.xl,
  };

  const modalStyles: React.CSSProperties = {
    backgroundColor: theme.colors.background.default,
    padding: theme.spacing.xl,
    borderRadius: theme.borderRadius.lg,
    maxWidth: '600px',
    width: '100%',
    maxHeight: '90vh',
    overflowY: 'auto',
    boxShadow: theme.shadows['2xl'],
  };

  if (isLoading) {
    return (
      <div style={containerStyles}>
        <Header />
        <main style={mainStyles}>
          <div style={{ textAlign: 'center', padding: theme.spacing['3xl'] }}>
            <div style={{ fontSize: '48px', marginBottom: theme.spacing.lg }}>📄</div>
            <p style={{ color: theme.colors.text.secondary, fontSize: theme.typography.fontSize.lg }}>
              Loading documents...
            </p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div style={containerStyles}>
      <Header />
      <main style={mainStyles}>
        {/* Header Section */}
        <div style={headerSectionStyles}>
          <h1 style={titleStyles}>📄 My Documents</h1>
          <p
            style={{
              fontFamily: theme.typography.fontFamily.primary,
              fontSize: theme.typography.fontSize.base,
              color: theme.colors.text.secondary,
              marginBottom: theme.spacing.lg,
            }}
          >
            Manage and organize your verified government documents
          </p>
          <PrimaryButton onClick={() => setShowUploadModal(true)}>
            ⬆️ Upload New Document
          </PrimaryButton>
        </div>

        {/* Success/Error Messages */}
        {successMessage && (
          <AlertBanner
            type="success"
            message={successMessage}
            dismissible
            onDismiss={() => setSuccessMessage('')}
          />
        )}
        {uploadError && (
          <AlertBanner
            type="error"
            message={uploadError}
            dismissible
            onDismiss={() => setUploadError('')}
          />
        )}

        {/* Statistics Cards */}
        <div style={statsGridStyles}>
          <div style={statCardStyles}>
            <div style={{ fontSize: '32px', marginBottom: theme.spacing.sm }}>📊</div>
            <div
              style={{
                fontFamily: theme.typography.fontFamily.primary,
                fontSize: theme.typography.fontSize['2xl'],
                fontWeight: theme.typography.fontWeight.bold,
                color: theme.colors.primary.main,
                marginBottom: theme.spacing.xs,
              }}
            >
              {stats.total}
            </div>
            <div
              style={{
                fontFamily: theme.typography.fontFamily.primary,
                fontSize: theme.typography.fontSize.sm,
                color: theme.colors.text.secondary,
              }}
            >
              Total Documents
            </div>
          </div>

          <div style={statCardStyles}>
            <div style={{ fontSize: '32px', marginBottom: theme.spacing.sm }}>✅</div>
            <div
              style={{
                fontFamily: theme.typography.fontFamily.primary,
                fontSize: theme.typography.fontSize['2xl'],
                fontWeight: theme.typography.fontWeight.bold,
                color: theme.colors.status.success,
                marginBottom: theme.spacing.xs,
              }}
            >
              {stats.verified}
            </div>
            <div
              style={{
                fontFamily: theme.typography.fontFamily.primary,
                fontSize: theme.typography.fontSize.sm,
                color: theme.colors.text.secondary,
              }}
            >
              Verified Documents
            </div>
          </div>

          <div style={statCardStyles}>
            <div style={{ fontSize: '32px', marginBottom: theme.spacing.sm }}>⏳</div>
            <div
              style={{
                fontFamily: theme.typography.fontFamily.primary,
                fontSize: theme.typography.fontSize['2xl'],
                fontWeight: theme.typography.fontWeight.bold,
                color: theme.colors.status.warning,
                marginBottom: theme.spacing.xs,
              }}
            >
              {stats.pending}
            </div>
            <div
              style={{
                fontFamily: theme.typography.fontFamily.primary,
                fontSize: theme.typography.fontSize.sm,
                color: theme.colors.text.secondary,
              }}
            >
              Pending Verification
            </div>
          </div>

          <div style={statCardStyles}>
            <div style={{ fontSize: '32px', marginBottom: theme.spacing.sm }}>💾</div>
            <div
              style={{
                fontFamily: theme.typography.fontFamily.primary,
                fontSize: theme.typography.fontSize['2xl'],
                fontWeight: theme.typography.fontWeight.bold,
                color: theme.colors.accent.main,
                marginBottom: theme.spacing.xs,
              }}
            >
              {stats.totalSize} MB
            </div>
            <div
              style={{
                fontFamily: theme.typography.fontFamily.primary,
                fontSize: theme.typography.fontSize.sm,
                color: theme.colors.text.secondary,
              }}
            >
              Total Storage Used
            </div>
          </div>
        </div>

        {/* Filters Section */}
        <div style={filtersContainerStyles}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: theme.spacing.lg,
            }}
          >
            <h2
              style={{
                fontFamily: theme.typography.fontFamily.primary,
                fontSize: theme.typography.fontSize.xl,
                fontWeight: theme.typography.fontWeight.bold,
                color: theme.colors.text.primary,
              }}
            >
              🔍 Filter & Search
            </h2>
            <SecondaryButton onClick={handleReset} style={{ minWidth: '120px' }}>
              🔄 Reset
            </SecondaryButton>
          </div>

          {/* Search Bar */}
          <div style={{ marginBottom: theme.spacing.lg }}>
            <InputField
              placeholder="Search by document name, ID, or issuer..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              fullWidth
            />
          </div>

          {/* Filter Dropdowns */}
          <div style={filtersGridStyles}>
            <SelectDropdown
              label="Document Type"
              options={[
                { value: 'all', label: 'All Types' },
                { value: 'pdf', label: 'PDF Documents' },
                { value: 'image', label: 'Images' },
              ]}
              value={filterType}
              onChange={(e) => setFilterType(e.target.value as any)}
              fullWidth
            />

            <SelectDropdown
              label="Verification Status"
              options={[
                { value: 'all', label: 'All Status' },
                { value: 'verified', label: 'Verified Only' },
                { value: 'pending', label: 'Pending Only' },
              ]}
              value={filterVerified}
              onChange={(e) => setFilterVerified(e.target.value as any)}
              fullWidth
            />

            <SelectDropdown
              label="Sort By"
              options={[
                { value: 'date', label: 'Upload Date' },
                { value: 'name', label: 'Document Name' },
                { value: 'size', label: 'File Size' },
              ]}
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              fullWidth
            />
          </div>

          <div
            style={{
              fontFamily: theme.typography.fontFamily.primary,
              fontSize: theme.typography.fontSize.sm,
              color: theme.colors.text.secondary,
              marginTop: theme.spacing.md,
            }}
          >
            Showing {filteredDocuments.length} of {documents.length} documents
          </div>
        </div>

        {/* Documents Grid */}
        {filteredDocuments.length > 0 ? (
          <div style={documentsGridStyles}>
            {filteredDocuments.map((doc: Document) => (
              <DocumentCard
                key={doc._id}
                docId={doc.docId}
                name={doc.name}
                type={doc.type}
                verified={doc.verified}
                verificationDate={doc.verificationDate}
                issuer={doc.issuer}
                fileSize={doc.fileSize}
                onView={handleView}
                onDelete={(id) => setDeleteConfirm(id)}
              />
            ))}
          </div>
        ) : (
          <div style={emptyStateStyles}>
            <div style={{ fontSize: '64px', marginBottom: theme.spacing.lg }}>📭</div>
            <h3
              style={{
                fontFamily: theme.typography.fontFamily.primary,
                fontSize: theme.typography.fontSize.xl,
                fontWeight: theme.typography.fontWeight.bold,
                color: theme.colors.text.primary,
                marginBottom: theme.spacing.sm,
              }}
            >
              {documents.length === 0 ? 'No Documents Yet' : 'No Matching Documents'}
            </h3>
            <p
              style={{
                fontFamily: theme.typography.fontFamily.primary,
                fontSize: theme.typography.fontSize.base,
                color: theme.colors.text.secondary,
                marginBottom: theme.spacing.lg,
              }}
            >
              {documents.length === 0
                ? 'Upload your first document to get started'
                : 'Try adjusting your filters or search query'}
            </p>
            {documents.length === 0 && (
              <PrimaryButton onClick={() => setShowUploadModal(true)}>
                ⬆️ Upload Document
              </PrimaryButton>
            )}
          </div>
        )}
      </main>
      <Footer />

      {/* Upload Modal */}
      {showUploadModal && (
        <div style={modalOverlayStyles} onClick={() => setShowUploadModal(false)}>
          <div style={modalStyles} onClick={(e) => e.stopPropagation()}>
            <h2
              style={{
                fontFamily: theme.typography.fontFamily.primary,
                fontSize: theme.typography.fontSize['2xl'],
                fontWeight: theme.typography.fontWeight.bold,
                color: theme.colors.text.primary,
                marginBottom: theme.spacing.lg,
              }}
            >
              ⬆️ Upload New Document
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: theme.spacing.lg }}>
              {/* File Input */}
              <div>
                <label
                  style={{
                    display: 'block',
                    fontFamily: theme.typography.fontFamily.primary,
                    fontSize: theme.typography.fontSize.sm,
                    fontWeight: theme.typography.fontWeight.medium,
                    color: theme.colors.text.primary,
                    marginBottom: theme.spacing.sm,
                  }}
                >
                  Select File *
                </label>
                <input
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={handleFileSelect}
                  style={{
                    width: '100%',
                    padding: theme.spacing.md,
                    fontFamily: theme.typography.fontFamily.primary,
                    fontSize: theme.typography.fontSize.base,
                    border: `1px solid ${theme.colors.border.default}`,
                    borderRadius: theme.borderRadius.md,
                  }}
                />
                <p
                  style={{
                    fontFamily: theme.typography.fontFamily.primary,
                    fontSize: theme.typography.fontSize.xs,
                    color: theme.colors.text.secondary,
                    marginTop: theme.spacing.xs,
                  }}
                >
                  Accepted formats: PDF, JPG, PNG (Max 10MB)
                </p>
              </div>

              {/* Document Name */}
              <InputField
                label="Document Name *"
                value={documentName}
                onChange={(e) => setDocumentName(e.target.value)}
                placeholder="e.g., Aadhaar Card, PAN Card"
                fullWidth
                required
              />

              {/* Issuer */}
              <InputField
                label="Issuing Authority *"
                value={documentIssuer}
                onChange={(e) => setDocumentIssuer(e.target.value)}
                placeholder="e.g., UIDAI, Income Tax Department"
                fullWidth
                required
              />

              {/* Preview */}
              {selectedFile && (
                <div
                  style={{
                    padding: theme.spacing.md,
                    backgroundColor: theme.colors.neutral.gray100,
                    borderRadius: theme.borderRadius.md,
                  }}
                >
                  <p
                    style={{
                      fontFamily: theme.typography.fontFamily.primary,
                      fontSize: theme.typography.fontSize.sm,
                      color: theme.colors.text.secondary,
                      marginBottom: theme.spacing.xs,
                    }}
                  >
                    <strong>Selected:</strong> {selectedFile.name}
                  </p>
                  <p
                    style={{
                      fontFamily: theme.typography.fontFamily.primary,
                      fontSize: theme.typography.fontSize.sm,
                      color: theme.colors.text.secondary,
                    }}
                  >
                    <strong>Size:</strong> {(selectedFile.size / 1024).toFixed(2)} KB
                  </p>
                </div>
              )}

              {/* Action Buttons */}
              <div style={{ display: 'flex', gap: theme.spacing.md, justifyContent: 'flex-end' }}>
                <SecondaryButton onClick={() => setShowUploadModal(false)}>
                  Cancel
                </SecondaryButton>
                <PrimaryButton
                  onClick={handleUpload}
                  disabled={!selectedFile || uploadMutation.isPending}
                  isLoading={uploadMutation.isPending}
                >
                  {uploadMutation.isPending ? 'Uploading...' : 'Upload'}
                </PrimaryButton>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteConfirm && (
        <div style={modalOverlayStyles} onClick={() => setDeleteConfirm(null)}>
          <div style={{ ...modalStyles, maxWidth: '400px' }} onClick={(e) => e.stopPropagation()}>
            <h2
              style={{
                fontFamily: theme.typography.fontFamily.primary,
                fontSize: theme.typography.fontSize.xl,
                fontWeight: theme.typography.fontWeight.bold,
                color: theme.colors.text.primary,
                marginBottom: theme.spacing.lg,
              }}
            >
              ⚠️ Confirm Delete
            </h2>
            <p
              style={{
                fontFamily: theme.typography.fontFamily.primary,
                fontSize: theme.typography.fontSize.base,
                color: theme.colors.text.secondary,
                marginBottom: theme.spacing.xl,
              }}
            >
              Are you sure you want to delete this document? This action cannot be undone.
            </p>
            <div style={{ display: 'flex', gap: theme.spacing.md, justifyContent: 'flex-end' }}>
              <SecondaryButton onClick={() => setDeleteConfirm(null)}>Cancel</SecondaryButton>
              <PrimaryButton
                onClick={() => handleDelete(deleteConfirm)}
                disabled={deleteMutation.isPending}
                style={{ backgroundColor: theme.colors.status.error }}
              >
                {deleteMutation.isPending ? 'Deleting...' : 'Delete'}
              </PrimaryButton>
            </div>
          </div>
        </div>
      )}
      <ScrollToTop />
    </div>
  );
};

export default Documents;

