import React, { useState } from 'react';
import { useTheme } from '../theme/ThemeProvider';
import { useAuth } from '../context/AuthContext';
import {
  Header,
  Footer,
  PrimaryButton,
  SecondaryButton,
  InputField,
  SelectDropdown,
  AlertBanner,
} from '../components/GovDesignSystem';
import { ScrollToTop } from '../components/ScrollToTop';

const Profile: React.FC = () => {
  const { theme } = useTheme();
  const { user } = useAuth();

  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    firstName: user?.profile.firstName || '',
    lastName: user?.profile.lastName || '',
    email: user?.email || '',
    phone: user?.profile.phone || '',
    dateOfBirth: user?.profile.dateOfBirth || '',
    gender: user?.profile.gender || 'male',
    street: user?.profile.address.street || '',
    city: user?.profile.address.city || '',
    state: user?.profile.address.state || '',
    pincode: user?.profile.address.pincode || '',
    country: user?.profile.address.country || 'India',
  });

  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (field: string, value: string) => {
    setProfileData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = async () => {
    setSaving(true);
    setError('');

    // Simulate API call
    setTimeout(() => {
      setSaving(false);
      setSuccess(true);
      setIsEditing(false);
      setTimeout(() => setSuccess(false), 3000);
    }, 1500);
  };

  const handleCancel = () => {
    setProfileData({
      firstName: user?.profile.firstName || '',
      lastName: user?.profile.lastName || '',
      email: user?.email || '',
      phone: user?.profile.phone || '',
      dateOfBirth: user?.profile.dateOfBirth || '',
      gender: user?.profile.gender || 'male',
      street: user?.profile.address.street || '',
      city: user?.profile.address.city || '',
      state: user?.profile.address.state || '',
      pincode: user?.profile.address.pincode || '',
      country: user?.profile.address.country || 'India',
    });
    setIsEditing(false);
    setError('');
  };

  const containerStyles: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh',
    backgroundColor: theme.colors.background.paper,
  };

  const mainStyles: React.CSSProperties = {
    flex: 1,
    padding: theme.spacing.xl,
    maxWidth: '1200px',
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

  const sectionStyles: React.CSSProperties = {
    backgroundColor: theme.colors.background.default,
    padding: theme.spacing['2xl'],
    borderRadius: theme.borderRadius['2xl'],
    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.08), 0 2px 8px rgba(0, 0, 0, 0.04)',
    marginBottom: theme.spacing.xl,
    border: `2px solid ${theme.colors.border.light}`,
    background: 'linear-gradient(to bottom, #FFFFFF 0%, #F9FAFB 100%)',
    position: 'relative',
    overflow: 'hidden',
  };

  const sectionTitleStyles: React.CSSProperties = {
    fontFamily: theme.typography.fontFamily.primary,
    fontSize: theme.typography.fontSize.xl,
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.lg,
    paddingBottom: theme.spacing.md,
    borderBottom: `3px solid ${theme.colors.primary.main}`,
    display: 'inline-block',
  };

  const gridStyles: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: theme.spacing.lg,
  };

  const infoRowStyles: React.CSSProperties = {
    padding: theme.spacing.lg,
    backgroundColor: theme.colors.background.paper,
    borderRadius: theme.borderRadius.lg,
    border: `1px solid ${theme.colors.border.default}`,
    marginBottom: theme.spacing.md,
  };

  const labelStyles: React.CSSProperties = {
    fontFamily: theme.typography.fontFamily.primary,
    fontSize: theme.typography.fontSize.sm,
    fontWeight: theme.typography.fontWeight.medium,
    color: theme.colors.text.secondary,
    marginBottom: theme.spacing.xs,
    display: 'block',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  };

  const valueStyles: React.CSSProperties = {
    fontFamily: theme.typography.fontFamily.primary,
    fontSize: theme.typography.fontSize.base,
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.text.primary,
  };

  return (
    <div style={containerStyles}>
      <Header />
      <main style={mainStyles}>
        {/* Header Section */}
        <div style={headerSectionStyles}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: theme.spacing.md }}>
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
                👤 My Profile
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
                Manage your personal information and account settings
              </p>
            </div>
            {!isEditing && (
              <PrimaryButton
                onClick={() => setIsEditing(true)}
                style={{
                  backgroundColor: theme.colors.text.inverse,
                  color: theme.colors.primary.main,
                  border: 'none',
                  boxShadow: '0 4px 16px rgba(0, 0, 0, 0.2)',
                  fontWeight: theme.typography.fontWeight.bold,
                }}
              >
                ✏️ Edit Profile
              </PrimaryButton>
            )}
          </div>
        </div>

        {/* Success/Error Messages */}
        {success && (
          <AlertBanner
            type="success"
            message="Profile updated successfully!"
            dismissible
            onDismiss={() => setSuccess(false)}
          />
        )}
        {error && (
          <AlertBanner
            type="error"
            message={error}
            dismissible
            onDismiss={() => setError('')}
          />
        )}

        {/* Personal Information */}
        <div style={sectionStyles}>
          {/* Decorative top accent */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '4px',
              background: `linear-gradient(90deg, ${theme.colors.primary.main} 0%, ${theme.colors.accent.main} 50%, ${theme.colors.secondary.main} 100%)`,
            }}
          />

          <h2 style={sectionTitleStyles}>📝 Personal Information</h2>
          {!isEditing ? (
            <div style={gridStyles}>
              <div style={infoRowStyles}>
                <span style={labelStyles}>Citizen ID</span>
                <span style={valueStyles}>{user?.citizenId}</span>
              </div>
              <div style={infoRowStyles}>
                <span style={labelStyles}>Aadhaar Number</span>
                <span style={valueStyles}>{user?.aadhaarNumber || 'Not available'}</span>
              </div>
              <div style={infoRowStyles}>
                <span style={labelStyles}>First Name</span>
                <span style={valueStyles}>{profileData.firstName}</span>
              </div>
              <div style={infoRowStyles}>
                <span style={labelStyles}>Last Name</span>
                <span style={valueStyles}>{profileData.lastName}</span>
              </div>
              <div style={infoRowStyles}>
                <span style={labelStyles}>Date of Birth</span>
                <span style={valueStyles}>
                  {profileData.dateOfBirth ? new Date(profileData.dateOfBirth).toLocaleDateString('en-IN', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  }) : 'Not provided'}
                </span>
              </div>
              <div style={infoRowStyles}>
                <span style={labelStyles}>Gender</span>
                <span style={{ ...valueStyles, textTransform: 'capitalize' }}>
                  {profileData.gender}
                </span>
              </div>
            </div>
          ) : (
            <div style={gridStyles}>
              <InputField
                label="First Name"
                value={profileData.firstName}
                onChange={(e) => handleChange('firstName', e.target.value)}
                fullWidth
                required
              />
              <InputField
                label="Last Name"
                value={profileData.lastName}
                onChange={(e) => handleChange('lastName', e.target.value)}
                fullWidth
                required
              />
              <InputField
                label="Date of Birth"
                type="date"
                value={profileData.dateOfBirth}
                onChange={(e) => handleChange('dateOfBirth', e.target.value)}
                fullWidth
              />
              <SelectDropdown
                label="Gender"
                value={profileData.gender}
                onChange={(e) => handleChange('gender', e.target.value)}
                options={[
                  { value: 'male', label: 'Male' },
                  { value: 'female', label: 'Female' },
                  { value: 'other', label: 'Other' },
                ]}
                fullWidth
              />
            </div>
          )}
        </div>

        {/* Contact Information */}
        <div style={sectionStyles}>
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '4px',
              background: `linear-gradient(90deg, ${theme.colors.secondary.main} 0%, ${theme.colors.primary.main} 100%)`,
            }}
          />

          <h2 style={sectionTitleStyles}>📞 Contact Information</h2>
          {!isEditing ? (
            <div style={gridStyles}>
              <div style={infoRowStyles}>
                <span style={labelStyles}>Email</span>
                <span style={valueStyles}>{profileData.email}</span>
              </div>
              <div style={infoRowStyles}>
                <span style={labelStyles}>Phone</span>
                <span style={valueStyles}>{profileData.phone}</span>
              </div>
            </div>
          ) : (
            <div style={gridStyles}>
              <InputField
                label="Email"
                type="email"
                value={profileData.email}
                onChange={(e) => handleChange('email', e.target.value)}
                fullWidth
                required
                disabled
              />
              <InputField
                label="Phone"
                type="tel"
                value={profileData.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
                fullWidth
                required
              />
            </div>
          )}
        </div>

        {/* Address Information */}
        <div style={sectionStyles}>
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '4px',
              background: `linear-gradient(90deg, ${theme.colors.accent.main} 0%, ${theme.colors.secondary.main} 100%)`,
            }}
          />

          <h2 style={sectionTitleStyles}>🏠 Address</h2>
          {!isEditing ? (
            <>
              <div style={infoRowStyles}>
                <span style={labelStyles}>Street Address</span>
                <span style={valueStyles}>{profileData.street}</span>
              </div>
              <div style={gridStyles}>
                <div style={infoRowStyles}>
                  <span style={labelStyles}>City</span>
                  <span style={valueStyles}>{profileData.city}</span>
                </div>
                <div style={infoRowStyles}>
                  <span style={labelStyles}>State</span>
                  <span style={valueStyles}>{profileData.state}</span>
                </div>
                <div style={infoRowStyles}>
                  <span style={labelStyles}>Pincode</span>
                  <span style={valueStyles}>{profileData.pincode}</span>
                </div>
                <div style={infoRowStyles}>
                  <span style={labelStyles}>Country</span>
                  <span style={valueStyles}>{profileData.country}</span>
                </div>
              </div>
            </>
          ) : (
            <>
              <InputField
                label="Street Address"
                value={profileData.street}
                onChange={(e) => handleChange('street', e.target.value)}
                fullWidth
                style={{ marginBottom: theme.spacing.lg }}
              />
              <div style={gridStyles}>
                <InputField
                  label="City"
                  value={profileData.city}
                  onChange={(e) => handleChange('city', e.target.value)}
                  fullWidth
                />
                <InputField
                  label="State"
                  value={profileData.state}
                  onChange={(e) => handleChange('state', e.target.value)}
                  fullWidth
                />
                <InputField
                  label="Pincode"
                  value={profileData.pincode}
                  onChange={(e) => handleChange('pincode', e.target.value)}
                  fullWidth
                />
                <InputField
                  label="Country"
                  value={profileData.country}
                  onChange={(e) => handleChange('country', e.target.value)}
                  fullWidth
                />
              </div>
            </>
          )}
        </div>

        {/* Action Buttons */}
        {isEditing && (
          <div style={{ display: 'flex', gap: theme.spacing.md, justifyContent: 'flex-end' }}>
            <SecondaryButton onClick={handleCancel} disabled={saving}>
              Cancel
            </SecondaryButton>
            <PrimaryButton onClick={handleSave} isLoading={saving} disabled={saving}>
              {saving ? 'Saving...' : 'Save Changes'}
            </PrimaryButton>
          </div>
        )}

        {/* Security Section */}
        <div style={sectionStyles}>
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '4px',
              background: `linear-gradient(90deg, ${theme.colors.status.error} 0%, ${theme.colors.status.warning} 100%)`,
            }}
          />

          <h2 style={sectionTitleStyles}>🔒 Account Security</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: theme.spacing.md }}>
            <div
              style={{
                ...infoRowStyles,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <div>
                <span style={labelStyles}>Password</span>
                <span style={valueStyles}>••••••••</span>
              </div>
              <SecondaryButton size="sm">Change Password</SecondaryButton>
            </div>
            <div
              style={{
                ...infoRowStyles,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <div>
                <span style={labelStyles}>Two-Factor Authentication</span>
                <span style={{ ...valueStyles, color: theme.colors.status.warning }}>Not Enabled</span>
              </div>
              <PrimaryButton size="sm">Enable 2FA</PrimaryButton>
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
};

export default Profile;

