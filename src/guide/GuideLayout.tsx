import React from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';

interface NavItem {
  path: string;
  label: string;
}

const navigation: NavItem[] = [
  { path: '/guide', label: '시작하기' },
  { path: '/guide/alert', label: 'Alert' },
  { path: '/guide/avatar', label: 'Avatar' },
  { path: '/guide/badge', label: 'Badge' },
  { path: '/guide/button', label: 'Button' },
  { path: '/guide/card', label: 'Card' },
  { path: '/guide/checkbox', label: 'Checkbox' },
  { path: '/guide/chip', label: 'Chip' },
  { path: '/guide/input', label: 'Input' },
  { path: '/guide/radio', label: 'Radio' },
  { path: '/guide/select', label: 'Select' },
  { path: '/guide/switch', label: 'Switch' },
  { path: '/guide/accordion', label: 'Accordion' },
  { path: '/guide/tabs', label: 'Tabs' },
  { path: '/guide/table', label: 'Table' },
  { path: '/guide/datepicker', label: 'DatePicker' },
  { path: '/guide/progress', label: 'Progress' },
  { path: '/guide/modal', label: 'Modal' },
  { path: '/guide/dialog', label: 'Dialog' },
  { path: '/guide/tooltip', label: 'Tooltip' },
  { path: '/guide/snackbar', label: 'Snackbar' },
  { path: '/guide/swiper', label: 'Swiper' },
];

export const GuideLayout: React.FC = () => {
  const location = useLocation();

  return (
    <div className="guide-layout">
      {/* Sidebar */}
      <aside className="guide-sidebar">
        <div className="guide-sidebar__header">
          <h2 className="guide-sidebar__title">
            <Link to="/">🎨 UI Guide</Link>
          </h2>
          <p className="guide-sidebar__subtitle">React Component Library</p>
        </div>

        <nav className="guide-nav">
          <div className="guide-nav__section">
            <h3 className="guide-nav__section-title">Components</h3>
            <ul className="guide-nav__list">
              {navigation.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className={`guide-nav__link ${location.pathname === item.path ? 'guide-nav__link--active' : ''
                      }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="guide-content">
        <Outlet />
      </main>
    </div>
  );
};
