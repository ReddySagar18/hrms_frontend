import { useEffect, useState } from 'react';
import { getMyProfile } from '../services/employeeService';
import { getEmployeeProjects } from '../services/projectService';
import { getEmployeeAssets } from '../services/assetService';

const myId = () => sessionStorage.getItem('employee_id');
const loadProjects = () => getEmployeeProjects(myId());
const loadAssets = () => getEmployeeAssets(myId());

// Loads data once and tracks loading and error states.
function useApi(load) {
    const [state, setState] = useState({ loading: true, data: null, error: '' });

    useEffect(() => {
        let active = true;
        load()
            .then((data) => active && setState({ loading: false, data, error: '' }))
            .catch((e) => active && setState({ loading: false, data: null, error: e.message }));
        return () => { active = false; };
    }, [load]);

    return state;
}

function Section({ title, state, children }) {
    return (
        <section className="dashboard-section">
            <div className="section-header"><h2>{title}</h2></div>
            {state.loading && <p>Loading...</p>}
            {state.error && <p className="login-error">{state.error}</p>}
            {state.data && children(state.data)}
        </section>
    );
}

function Fields({ items }) {
    return (
        <div className="employee-info-grid">
            {items.map(([label, value]) => (
                <div className="info-item" key={label}>
                    <span>{label}</span>
                    <strong>{value || 'Not available'}</strong>
                </div>
            ))}
        </div>
    );
}

function List({ items, empty, id, title, detail }) {
    if (!items.length) return <p>{empty}</p>;
    return (
        <div className="activity-list">
            {items.map((item) => (
                <div className="activity-item" key={item[id]}>
                    <div><strong>{item[title]}</strong><p>{item[detail]}</p></div>
                    <span>{item.status}</span>
                </div>
            ))}
        </div>
    );
}

export function MyProfile() {
    const profile = useApi(getMyProfile);
    return (
        <Section title="My Profile" state={profile}>
            {(p) => <Fields items={[
                ['Employee ID', p.employee_id],
                ['Name', `${p.first_name} ${p.last_name || ''}`],
                ['Email', p.personal_email],
                ['Phone', p.phone],
                ['Status', p.status],
            ]} />}
        </Section>
    );
}

export function MyTeam() {
    const profile = useApi(getMyProfile);
    return (
        <Section title="My Team" state={profile}>
            {(p) => <Fields items={[['Team', p.team_name || p.team?.team_name || p.team_id]]} />}
        </Section>
    );
}

export function MyProjects() {
    const projects = useApi(loadProjects);
    return (
        <Section title="My Projects" state={projects}>
            {(items) => <List items={items} empty="No projects assigned yet."
                id="project_id" title="project_name" detail="project_description" />}
        </Section>
    );
}

export function MyAssets() {
    const assets = useApi(loadAssets);
    return (
        <Section title="My Assets" state={assets}>
            {(items) => <List items={items} empty="No assets assigned yet."
                id="asset_id" title="asset_name" detail="serial_number" />}
        </Section>
    );
}
