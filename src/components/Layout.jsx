
import { NavLink, Outlet } from 'react-router-dom';
import { logout } from '../services/auth';

function Layout({ role }) {
    const isHR = role === 'HR';

    const navigationItems = isHR
        ? [
              { label: 'Dashboard', path: '/hr/dashboard' },
              { label: 'Employees', path: '/hr/employees' },
              { label: 'Departments', path: '/hr/departments' },
              { label: 'Teams', path: '/hr/teams' },
              { label: 'Projects', path: '/hr/projects' },
              { label: 'Assets', path: '/hr/assets' },
              { label: 'Designations', path: '/hr/designations' },
          ]
        : [
              { label: 'Dashboard', path: '/employee/dashboard' },
              { label: 'My Profile', path: '/employee/profile' },
              { label: 'My Team', path: '/employee/team' },
              { label: 'My Projects', path: '/employee/projects' },
              { label: 'My Assets', path: '/employee/assets' },
              
          ];

    return (
        <div className="app-layout">

            <header className="topbar">
                <div className="topbar-brand">
                    <h2>HRMS</h2>
                </div>

                <div className="topbar-actions">
                    <span>{role}</span>

                    <button
                        type="button"
                        onClick={logout}
                    >
                        Logout
                    </button>
                </div>
            </header>

            <div className="app-body">

                <aside className="sidebar">
                    <nav>
                        {navigationItems.map((item) => (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                className="sidebar-link"
                            >
                                {item.label}
                            </NavLink>
                        ))}
                    </nav>
                </aside>

                <main className="main-content">
                    <Outlet />
                </main>

            </div>
        </div>
    );
}

export default Layout;