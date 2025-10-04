import { useState, useEffect } from 'react';
import './SidebarMenu.css';

export interface MenuItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  onClick?: () => void;
  children?: MenuItem[];
  disabled?: boolean;
  badge?: string | number;
}

export interface SidebarMenuProps {
  isOpen: boolean;
  onClose: () => void;
  items: MenuItem[];
  title?: string;
  width?: number;
  className?: string;
  closeOnBackdropClick?: boolean;
  closeOnItemClick?: boolean;
}

export const SidebarMenu: React.FC<SidebarMenuProps> = ({
  isOpen,
  onClose,
  items,
  title,
  width = 320,
  className = '',
  closeOnBackdropClick = true,
  closeOnItemClick = false
}) => {
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());
  const [activeItem, setActiveItem] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget && closeOnBackdropClick) {
      onClose();
    }
  };

  const toggleExpanded = (itemId: string) => {
    setExpandedItems(prev => {
      const newSet = new Set(prev);
      if (newSet.has(itemId)) {
        newSet.delete(itemId);
      } else {
        newSet.add(itemId);
      }
      return newSet;
    });
  };

  const handleItemClick = (item: MenuItem) => {
    if (item.disabled) return;

    if (item.children && item.children.length > 0) {
      toggleExpanded(item.id);
    } else {
      setActiveItem(item.id);
      item.onClick?.();
      
      if (closeOnItemClick) {
        onClose();
      }
    }
  };

  const renderMenuItem = (item: MenuItem, level: number = 0) => {
    const isExpanded = expandedItems.has(item.id);
    const isActive = activeItem === item.id;
    const hasChildren = item.children && item.children.length > 0;

    return (
      <div key={item.id} className={`menu-item menu-item--level-${level}`}>
        <div
          className={`menu-item__content ${
            isActive ? 'menu-item__content--active' : ''
          } ${item.disabled ? 'menu-item__content--disabled' : ''}`}
          onClick={() => handleItemClick(item)}
        >
          {item.icon && (
            <div className="menu-item__icon">
              {item.icon}
            </div>
          )}
          
          <div className="menu-item__label">
            {item.label}
          </div>
          
          {item.badge && (
            <div className="menu-item__badge">
              {item.badge}
            </div>
          )}
          
          {hasChildren && (
            <div className={`menu-item__arrow ${isExpanded ? 'menu-item__arrow--expanded' : ''}`}>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" width="16" height="16">
                <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
              </svg>
            </div>
          )}
        </div>
        
        {hasChildren && (
          <div className={`menu-item__children ${isExpanded ? 'menu-item__children--expanded' : ''}`}>
            {item.children!.map(child => renderMenuItem(child, level + 1))}
          </div>
        )}
      </div>
    );
  };

  if (!isOpen) return null;

  return (
    <div className="sidebar-menu-backdrop" onClick={handleBackdropClick}>
      <div
        className={`sidebar-menu ${className}`}
        style={{ width: `${width}px` }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sidebar-menu__header">
          {title && (
            <h2 className="sidebar-menu__title">
              {title}
            </h2>
          )}
          
          <button
            className="sidebar-menu__close"
            onClick={onClose}
            aria-label="Close menu"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" width="20" height="20">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <div className="sidebar-menu__content">
          {items.map(item => renderMenuItem(item))}
        </div>
      </div>
    </div>
  );
};
