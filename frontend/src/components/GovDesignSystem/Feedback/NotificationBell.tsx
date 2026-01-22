import React, { useState, useRef, useEffect } from 'react';
import { useTheme } from '../../../theme/ThemeProvider';
import { IconButton } from '../Button';

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  timestamp: string;
  read?: boolean;
  actionUrl?: string;
}

export interface NotificationBellProps {
  notifications: Notification[];
  unreadCount?: number;
  onNotificationClick?: (notification: Notification) => void;
  onMarkAllRead?: () => void;
  onClearAll?: () => void;
}

export const NotificationBell: React.FC<NotificationBellProps> = ({
  notifications,
  unreadCount,
  onNotificationClick,
  onMarkAllRead,
  onClearAll,
}) => {
  const { theme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => {
      window.removeEventListener('resize', checkMobile);
    };
  }, []);

  const getTypeColor = (type: Notification['type']): string => {
    const colors: { [key: string]: string } = {
      info: theme.colors.status.info,
      success: theme.colors.status.success,
      warning: theme.colors.status.warning,
      error: theme.colors.status.error,
    };
    return colors[type] || theme.colors.status.info;
  };

  const formatTimestamp = (timestamp: string): string => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' });
  };

  const displayCount = unreadCount !== undefined ? unreadCount : notifications.filter((n) => !n.read).length;

  const dropdownStyles: React.CSSProperties = {
    position: 'fixed',
    top: isMobile ? '60px' : '70px',
    right: isMobile ? '10px' : '20px',
    left: isMobile ? '10px' : 'auto',
    width: isMobile ? 'calc(100% - 20px)' : '400px',
    maxWidth: '400px',
    maxHeight: isMobile ? 'calc(100vh - 80px)' : '600px',
    backgroundColor: theme.colors.background.default,
    border: `2px solid ${theme.colors.border.light}`,
    borderRadius: theme.borderRadius.xl,
    boxShadow: '0 20px 60px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(0, 0, 0, 0.05)',
    zIndex: 9999,
    display: isOpen ? 'flex' : 'none',
    flexDirection: 'column',
    overflow: 'hidden',
    animation: isOpen ? 'slideDown 0.2s ease-out' : 'none',
  };

  const headerStyles: React.CSSProperties = {
    padding: `${theme.spacing.lg} ${theme.spacing.xl}`,
    borderBottom: `2px solid ${theme.colors.border.light}`,
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: theme.colors.neutral.gray50,
    flexShrink: 0,
  };

  const titleStyles: React.CSSProperties = {
    fontFamily: theme.typography.fontFamily.primary,
    fontSize: theme.typography.fontSize.lg,
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.text.primary,
    margin: 0,
    letterSpacing: '0.3px',
  };

  const listStyles: React.CSSProperties = {
    overflowY: 'auto',
    maxHeight: '450px',
    minHeight: '200px',
    flex: 1,
  };

  const notificationItemStyles = (read: boolean): React.CSSProperties => ({
    padding: `${theme.spacing.lg} ${theme.spacing.xl}`,
    borderBottom: `1px solid ${theme.colors.border.light}`,
    cursor: 'pointer',
    backgroundColor: read ? theme.colors.background.default : theme.colors.primary.light + '08',
    transition: 'all 0.2s ease',
    position: 'relative',
    borderLeft: read ? 'none' : `4px solid ${theme.colors.primary.main}`,
    minHeight: '80px',
  });

  const notificationTitleStyles: React.CSSProperties = {
    fontFamily: theme.typography.fontFamily.primary,
    fontSize: theme.typography.fontSize.base,
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.text.primary,
    margin: `0 0 ${theme.spacing.sm} 0`,
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing.sm,
  };

  const notificationMessageStyles: React.CSSProperties = {
    fontFamily: theme.typography.fontFamily.primary,
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.text.secondary,
    margin: `0 0 ${theme.spacing.xs} 0`,
    lineHeight: theme.typography.lineHeight.relaxed,
    display: '-webkit-box',
    WebkitLineClamp: 2,
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
  };

  const timestampStyles: React.CSSProperties = {
    fontFamily: theme.typography.fontFamily.primary,
    fontSize: theme.typography.fontSize.xs,
    color: theme.colors.text.secondary,
    margin: 0,
    opacity: 0.7,
    fontWeight: theme.typography.fontWeight.medium,
  };

  return (
    <>
      <div style={{ position: 'relative', display: 'inline-block' }} ref={dropdownRef}>
        <IconButton
          icon={<span style={{ fontSize: '20px' }}>🔔</span>}
          aria-label={`Notifications${displayCount > 0 ? ` (${displayCount} unread)` : ''}`}
          onClick={() => setIsOpen(!isOpen)}
          variant="ghost"
          aria-expanded={isOpen}
          aria-haspopup="true"
          style={{
            backgroundColor: isOpen ? theme.colors.primary.main + '10' : 'transparent',
            border: `2px solid ${isOpen ? theme.colors.primary.main : 'transparent'}`,
          }}
        />
        {displayCount > 0 && (
          <span
            style={{
              position: 'absolute',
              top: '-6px',
              right: '-6px',
              backgroundColor: theme.colors.status.error,
              color: theme.colors.text.inverse,
              borderRadius: theme.borderRadius.full,
              minWidth: '22px',
              height: '22px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: theme.typography.fontSize.xs,
              fontWeight: theme.typography.fontWeight.bold,
              padding: `0 ${displayCount > 9 ? '6px' : '4px'}`,
              boxShadow: `0 2px 8px ${theme.colors.status.error}50`,
              border: `2px solid ${theme.colors.background.default}`,
              zIndex: 10000,
            }}
            aria-label={`${displayCount} unread notifications`}
          >
            {displayCount > 99 ? '99+' : displayCount}
          </span>
        )}
      </div>

      {isOpen && (
        <>
          <div 
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              zIndex: 9998,
              backgroundColor: 'rgba(0, 0, 0, 0.1)',
              backdropFilter: 'blur(2px)',
            }}
            onClick={() => setIsOpen(false)}
            aria-hidden="true"
          />
          <div style={dropdownStyles} role="menu" aria-label="Notifications" onClick={(e) => e.stopPropagation()}>
            <div style={headerStyles}>
              <h3 style={titleStyles}>Notifications</h3>
              <div style={{ display: 'flex', gap: theme.spacing.xs }}>
            {onMarkAllRead && displayCount > 0 && (
              <button
                type="button"
                onClick={onMarkAllRead}
                style={{
                  background: 'none',
                  border: 'none',
                  color: theme.colors.primary.main,
                  fontFamily: theme.typography.fontFamily.primary,
                  fontSize: theme.typography.fontSize.sm,
                  fontWeight: theme.typography.fontWeight.semibold,
                  cursor: 'pointer',
                  padding: `${theme.spacing.xs} ${theme.spacing.sm}`,
                  borderRadius: theme.borderRadius.md,
                  transition: theme.transitions.fast,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = theme.colors.primary.main + '10';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                }}
                aria-label="Mark all as read"
              >
                Mark all read
              </button>
            )}
            {onClearAll && notifications.length > 0 && (
              <button
                type="button"
                onClick={onClearAll}
                style={{
                  background: 'none',
                  border: 'none',
                  color: theme.colors.status.error,
                  fontFamily: theme.typography.fontFamily.primary,
                  fontSize: theme.typography.fontSize.sm,
                  fontWeight: theme.typography.fontWeight.semibold,
                  cursor: 'pointer',
                  padding: `${theme.spacing.xs} ${theme.spacing.sm}`,
                  borderRadius: theme.borderRadius.md,
                  transition: theme.transitions.fast,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = theme.colors.status.error + '10';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                }}
                aria-label="Clear all notifications"
              >
                Clear all
              </button>
              )}
            </div>
          </div>

          <div style={listStyles}>
          {notifications.length === 0 ? (
            <div
              style={{
                padding: theme.spacing['2xl'],
                textAlign: 'center',
                color: theme.colors.text.secondary,
                fontFamily: theme.typography.fontFamily.primary,
                fontSize: theme.typography.fontSize.base,
              }}
            >
              <div style={{ fontSize: '48px', marginBottom: theme.spacing.md, opacity: 0.5 }}>🔔</div>
              <p style={{ margin: 0, fontWeight: theme.typography.fontWeight.medium }}>
                No notifications
              </p>
              <p style={{ 
                margin: `${theme.spacing.xs} 0 0 0`, 
                fontSize: theme.typography.fontSize.sm,
                color: theme.colors.text.secondary,
                opacity: 0.7,
              }}>
                You're all caught up!
              </p>
            </div>
          ) : (
            notifications.map((notification) => (
              <div
                key={notification.id}
                style={notificationItemStyles(notification.read || false)}
                onClick={() => {
                  onNotificationClick?.(notification);
                  setIsOpen(false);
                }}
                role="menuitem"
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = theme.colors.neutral.gray100;
                  e.currentTarget.style.transform = 'translateX(4px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = notification.read
                    ? theme.colors.background.default
                    : theme.colors.primary.light + '08';
                  e.currentTarget.style.transform = 'translateX(0)';
                }}
              >
                <h4 style={notificationTitleStyles}>
                  <span
                    style={{
                      width: '10px',
                      height: '10px',
                      borderRadius: '50%',
                      backgroundColor: getTypeColor(notification.type),
                      flexShrink: 0,
                      boxShadow: `0 0 0 3px ${getTypeColor(notification.type)}30`,
                    }}
                    aria-hidden="true"
                  />
                  {notification.title}
                </h4>
                <p style={notificationMessageStyles}>{notification.message}</p>
                <p style={timestampStyles}>{formatTimestamp(notification.timestamp)}</p>
              </div>
            ))
          )}
          </div>
          </div>
        </>
      )}
    </>
  );
};

