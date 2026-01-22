import React, { HTMLAttributes } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../../context/AuthContext';
import { useTheme } from '../../../theme/ThemeProvider';

export interface SidebarItem {
  label: string;
  path: string;
  icon?: React.ReactNode;
  badge?: number;
  roles?: Array<'citizen' | 'department_officer' | 'admin' | 'system'>;
}

export interface SidebarProps extends HTMLAttributes<HTMLDivElement> {
  items: SidebarItem[];
  collapsed?: boolean;
  onToggle?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  items,
  collapsed = false,
  onToggle,
  className = '',
  ...props
}) => {
  const { theme } = useTheme();
  const location = useLocation();
  const { user } = useAuth();

  const sidebarStyles: React.CSSProperties = {
    backgroundColor: theme.colors.background.default,
    borderRight: `1px solid ${theme.colors.border.default}`,
    height: '100%',
    width: collapsed ? '80px' : '250px',
    transition: theme.transitions.normal,
    display: 'flex',
    flexDirection: 'column',
    padding: theme.spacing.md,
    gap: theme.spacing.sm,
    overflowY: 'auto',
  };

  const itemStyles: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing.md,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    textDecoration: 'none',
    fontFamily: theme.typography.fontFamily.primary,
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.text.primary,
    transition: theme.transitions.fast,
    position: 'relative',
  };

  const isActive = (path: string): boolean => {
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  const filteredItems = items.filter(
    (item) => !item.roles || (user && item.roles.includes(user.role))
  );

  return (
    <aside
      style={sidebarStyles}
      className={className}
      role="navigation"
      aria-label="Sidebar navigation"
      {...props}
    >
      {filteredItems.map((item) => {
        const active = isActive(item.path);
        return (
          <Link
            key={item.path}
            to={item.path}
            style={{
              ...itemStyles,
              backgroundColor: active ? theme.colors.primary.main + '20' : 'transparent',
              color: active ? theme.colors.primary.main : theme.colors.text.primary,
              fontWeight: active ? theme.typography.fontWeight.semibold : theme.typography.fontWeight.normal,
            }}
            aria-current={active ? 'page' : undefined}
            title={collapsed ? item.label : undefined}
          >
            {item.icon && (
              <span
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  minWidth: '24px',
                  fontSize: '20px',
                }}
                aria-hidden="true"
              >
                {item.icon}
              </span>
            )}
            {!collapsed && (
              <>
                <span style={{ flex: 1 }}>{item.label}</span>
                {item.badge !== undefined && item.badge > 0 && (
                  <span
                    style={{
                      backgroundColor: theme.colors.status.error,
                      color: theme.colors.text.inverse,
                      borderRadius: theme.borderRadius.full,
                      padding: `2px ${theme.spacing.xs}`,
                      fontSize: theme.typography.fontSize.xs,
                      fontWeight: theme.typography.fontWeight.bold,
                      minWidth: '20px',
                      textAlign: 'center',
                    }}
                    aria-label={`${item.badge} notifications`}
                  >
                    {item.badge > 99 ? '99+' : item.badge}
                  </span>
                )}
              </>
            )}
          </Link>
        );
      })}
    </aside>
  );
};

