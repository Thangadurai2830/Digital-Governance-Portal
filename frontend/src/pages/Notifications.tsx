import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../theme/ThemeProvider';
import {
  Header,
  Footer,
  SecondaryButton,
  SelectDropdown,
} from '../components/GovDesignSystem';
import { ScrollToTop } from '../components/ScrollToTop';

interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  read: boolean;
  timestamp: string;
  actionUrl?: string;
  icon?: string;
}

const Notifications: React.FC = () => {
  const { theme } = useTheme();
  const navigate = useNavigate();

  // Sample notifications - will be fetched from API
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      title: 'Application Approved',
      message: 'Your application for Business License has been approved',
      type: 'success',
      read: false,
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      actionUrl: '/applications/APP123',
      icon: '✅',
    },
    {
      id: '2',
      title: 'Document Verification Pending',
      message: 'Please upload the missing documents for your permit application',
      type: 'warning',
      read: false,
      timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
      actionUrl: '/applications/APP124',
      icon: '⚠️',
    },
    {
      id: '3',
      title: 'Payment Successful',
      message: 'Your payment of ₹5,000 has been processed successfully',
      type: 'success',
      read: true,
      timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
      icon: '💰',
    },
    {
      id: '4',
      title: 'New Service Available',
      message: 'Digital Property Registration service is now available online',
      type: 'info',
      read: true,
      timestamp: new Date(Date.now() - 48 * 60 * 60 * 1000).toISOString(),
      actionUrl: '/services',
      icon: '🆕',
    },
    {
      id: '5',
      title: 'Application Under Review',
      message: 'Your application is being reviewed by the department',
      type: 'info',
      read: true,
      timestamp: new Date(Date.now() - 72 * 60 * 60 * 1000).toISOString(),
      actionUrl: '/applications/APP125',
      icon: '🔍',
    },
  ]);

  const [filter, setFilter] = useState<'all' | 'unread' | 'read'>('all');
  const [typeFilter, setTypeFilter] = useState<'all' | 'info' | 'success' | 'warning' | 'error'>('all');

  const filteredNotifications = useMemo(() => {
    return notifications.filter((notif) => {
      const matchesReadFilter =
        filter === 'all' ||
        (filter === 'unread' && !notif.read) ||
        (filter === 'read' && notif.read);
      const matchesTypeFilter = typeFilter === 'all' || notif.type === typeFilter;
      return matchesReadFilter && matchesTypeFilter;
    });
  }, [notifications, filter, typeFilter]);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const handleMarkAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((notif) => (notif.id === id ? { ...notif, read: true } : notif))
    );
  };

  const handleMarkAllAsRead = () => {
    setNotifications((prev) => prev.map((notif) => ({ ...notif, read: true })));
  };

  const handleDelete = (id: string) => {
    setNotifications((prev) => prev.filter((notif) => notif.id !== id));
  };

  const handleClearAll = () => {
    setNotifications([]);
  };

  const formatTimeAgo = (timestamp: string): string => {
    const now = new Date();
    const time = new Date(timestamp);
    const diffInSeconds = Math.floor((now.getTime() - time.getTime()) / 1000);

    if (diffInSeconds < 60) return 'Just now';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} minutes ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} hours ago`;
    if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)} days ago`;
    return time.toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const getTypeColor = (type: string): string => {
    const colors: Record<string, string> = {
      info: theme.colors.status.info,
      success: theme.colors.status.success,
      warning: theme.colors.status.warning,
      error: theme.colors.status.error,
    };
    return colors[type] || theme.colors.neutral.gray500;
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
    background: `linear-gradient(135deg, ${theme.colors.secondary.main} 0%, ${theme.colors.secondary.dark} 100%)`,
    borderRadius: theme.borderRadius['2xl'],
    boxShadow: '0 12px 32px rgba(5, 150, 105, 0.25), 0 4px 12px rgba(0, 0, 0, 0.1)',
    color: theme.colors.text.inverse,
    position: 'relative',
    overflow: 'hidden',
  };

  const filterSectionStyles: React.CSSProperties = {
    backgroundColor: theme.colors.background.default,
    padding: theme.spacing.xl,
    borderRadius: theme.borderRadius.xl,
    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.08), 0 2px 8px rgba(0, 0, 0, 0.04)',
    marginBottom: theme.spacing.xl,
    border: `2px solid ${theme.colors.border.light}`,
  };

  const notificationCardStyles = (read: boolean): React.CSSProperties => ({
    backgroundColor: read ? theme.colors.background.default : theme.colors.primary.light + '08',
    padding: theme.spacing.xl,
    borderRadius: theme.borderRadius.xl,
    border: `2px solid ${read ? theme.colors.border.light : theme.colors.primary.main + '40'}`,
    marginBottom: theme.spacing.md,
    boxShadow: read
      ? '0 2px 8px rgba(0, 0, 0, 0.04)'
      : '0 4px 16px rgba(30, 64, 175, 0.15)',
    transition: 'all 0.3s ease',
    cursor: 'pointer',
  });

  const emptyStateStyles: React.CSSProperties = {
    textAlign: 'center',
    padding: theme.spacing['4xl'],
    backgroundColor: theme.colors.background.default,
    borderRadius: theme.borderRadius['2xl'],
    border: `3px dashed ${theme.colors.border.default}`,
  };

  return (
    <div style={containerStyles}>
      <Header />
      <main style={mainStyles}>
        {/* Header Section */}
        <div style={headerSectionStyles}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: theme.spacing.md,
            }}
          >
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
                🔔 Notifications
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
                {unreadCount > 0
                  ? `You have ${unreadCount} unread notification${unreadCount > 1 ? 's' : ''}`
                  : 'All caught up!'}
              </p>
            </div>
            {unreadCount > 0 && (
              <SecondaryButton
                onClick={handleMarkAllAsRead}
                style={{
                  backgroundColor: theme.colors.text.inverse,
                  color: theme.colors.secondary.main,
                  border: 'none',
                  boxShadow: '0 4px 16px rgba(0, 0, 0, 0.2)',
                }}
              >
                Mark All as Read
              </SecondaryButton>
            )}
          </div>
        </div>

        {/* Filters Section */}
        <div style={filterSectionStyles}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: theme.spacing.lg,
              alignItems: 'end',
            }}
          >
            <SelectDropdown
              label="Filter by Status"
              options={[
                { value: 'all', label: 'All Notifications' },
                { value: 'unread', label: 'Unread Only' },
                { value: 'read', label: 'Read Only' },
              ]}
              value={filter}
              onChange={(e) => setFilter(e.target.value as any)}
              fullWidth
            />
            <SelectDropdown
              label="Filter by Type"
              options={[
                { value: 'all', label: 'All Types' },
                { value: 'info', label: 'Information' },
                { value: 'success', label: 'Success' },
                { value: 'warning', label: 'Warning' },
                { value: 'error', label: 'Error' },
              ]}
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value as any)}
              fullWidth
            />
            <SecondaryButton
              onClick={handleClearAll}
              disabled={notifications.length === 0}
              style={{ height: '48px' }}
            >
              Clear All
            </SecondaryButton>
          </div>
          <p
            style={{
              fontFamily: theme.typography.fontFamily.primary,
              fontSize: theme.typography.fontSize.sm,
              color: theme.colors.text.secondary,
              marginTop: theme.spacing.md,
              marginBottom: 0,
            }}
          >
            Showing {filteredNotifications.length} of {notifications.length} notifications
          </p>
        </div>

        {/* Notifications List */}
        {filteredNotifications.length === 0 ? (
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
              No Notifications
            </h3>
            <p
              style={{
                fontFamily: theme.typography.fontFamily.primary,
                fontSize: theme.typography.fontSize.base,
                color: theme.colors.text.secondary,
              }}
            >
              {notifications.length === 0
                ? "You don't have any notifications yet"
                : 'No notifications match your filters'}
            </p>
          </div>
        ) : (
          filteredNotifications.map((notification) => (
            <div
              key={notification.id}
              style={notificationCardStyles(notification.read)}
              onClick={() => {
                if (!notification.read) {
                  handleMarkAsRead(notification.id);
                }
                if (notification.actionUrl) {
                  navigate(notification.actionUrl);
                }
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateX(8px)';
                e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.12)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateX(0)';
                e.currentTarget.style.boxShadow = notification.read
                  ? '0 2px 8px rgba(0, 0, 0, 0.04)'
                  : '0 4px 16px rgba(30, 64, 175, 0.15)';
              }}
            >
              <div style={{ display: 'flex', gap: theme.spacing.lg, alignItems: 'flex-start' }}>
                {/* Icon */}
                <div
                  style={{
                    fontSize: '40px',
                    minWidth: '48px',
                    height: '48px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: getTypeColor(notification.type) + '20',
                    borderRadius: theme.borderRadius.lg,
                  }}
                >
                  {notification.icon || '📬'}
                </div>

                {/* Content */}
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      marginBottom: theme.spacing.sm,
                    }}
                  >
                    <h3
                      style={{
                        fontFamily: theme.typography.fontFamily.primary,
                        fontSize: theme.typography.fontSize.lg,
                        fontWeight: theme.typography.fontWeight.bold,
                        color: theme.colors.text.primary,
                        margin: 0,
                      }}
                    >
                      {notification.title}
                      {!notification.read && (
                        <span
                          style={{
                            display: 'inline-block',
                            width: '8px',
                            height: '8px',
                            backgroundColor: theme.colors.primary.main,
                            borderRadius: '50%',
                            marginLeft: theme.spacing.sm,
                          }}
                        />
                      )}
                    </h3>
                    <span
                      style={{
                        padding: `${theme.spacing.xs} ${theme.spacing.md}`,
                        backgroundColor: getTypeColor(notification.type) + '20',
                        color: getTypeColor(notification.type),
                        borderRadius: theme.borderRadius.md,
                        fontSize: theme.typography.fontSize.xs,
                        fontWeight: theme.typography.fontWeight.semibold,
                        textTransform: 'uppercase',
                        letterSpacing: '0.5px',
                      }}
                    >
                      {notification.type}
                    </span>
                  </div>
                  <p
                    style={{
                      fontFamily: theme.typography.fontFamily.primary,
                      fontSize: theme.typography.fontSize.base,
                      color: theme.colors.text.secondary,
                      margin: `0 0 ${theme.spacing.md} 0`,
                      lineHeight: theme.typography.lineHeight.relaxed,
                    }}
                  >
                    {notification.message}
                  </p>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: theme.spacing.md,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: theme.typography.fontFamily.primary,
                        fontSize: theme.typography.fontSize.xs,
                        color: theme.colors.text.secondary,
                      }}
                    >
                      {formatTimeAgo(notification.timestamp)}
                    </span>
                    <div style={{ display: 'flex', gap: theme.spacing.sm }}>
                      {!notification.read && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleMarkAsRead(notification.id);
                          }}
                          style={{
                            padding: `${theme.spacing.xs} ${theme.spacing.md}`,
                            fontSize: theme.typography.fontSize.xs,
                            backgroundColor: 'transparent',
                            color: theme.colors.primary.main,
                            border: `1px solid ${theme.colors.primary.main}`,
                            borderRadius: theme.borderRadius.md,
                            cursor: 'pointer',
                            fontFamily: theme.typography.fontFamily.primary,
                            fontWeight: theme.typography.fontWeight.semibold,
                            transition: theme.transitions.fast,
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.backgroundColor = theme.colors.primary.main;
                            e.currentTarget.style.color = theme.colors.text.inverse;
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor = 'transparent';
                            e.currentTarget.style.color = theme.colors.primary.main;
                          }}
                        >
                          Mark as Read
                        </button>
                      )}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDelete(notification.id);
                        }}
                        style={{
                          padding: `${theme.spacing.xs} ${theme.spacing.md}`,
                          fontSize: theme.typography.fontSize.xs,
                          backgroundColor: 'transparent',
                          color: theme.colors.status.error,
                          border: `1px solid ${theme.colors.status.error}`,
                          borderRadius: theme.borderRadius.md,
                          cursor: 'pointer',
                          fontFamily: theme.typography.fontFamily.primary,
                          fontWeight: theme.typography.fontWeight.semibold,
                          transition: theme.transitions.fast,
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.backgroundColor = theme.colors.status.error;
                          e.currentTarget.style.color = theme.colors.text.inverse;
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor = 'transparent';
                          e.currentTarget.style.color = theme.colors.status.error;
                        }}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
};

export default Notifications;

