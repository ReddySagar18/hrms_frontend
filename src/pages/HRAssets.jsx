
// src/pages/HRAssets.jsx

import { useCallback, useEffect, useMemo, useState } from 'react';
import {
    getAssets,
    createAsset,
    updateAsset,
    retireAsset,
    assignAsset,
    returnAsset,
    replaceAsset,
} from '../services/assetService';
import './HRAssets.css';

const EMPTY_FORM = {
    asset_id: '',
    asset_name: '',
    asset_category: '',
    serial_number: '',
    status: 'Active',
};

const STATUSES = ['Active', 'Inactive', 'Retired'];

function getErrorMessage(error) {
    if (typeof error === 'string') return error;
    if (error?.detail) {
        return typeof error.detail === 'string'
            ? error.detail
            : JSON.stringify(error.detail);
    }
    return error?.message || 'Something went wrong. Please try again.';
}

function HRAssets() {
    const [assets, setAssets] = useState([]);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');
    const [assignmentFilter, setAssignmentFilter] = useState('All');

    const [dialog, setDialog] = useState(null);
    const [form, setForm] = useState(EMPTY_FORM);
    const [employeeId, setEmployeeId] = useState('');
    const [oldAssetId, setOldAssetId] = useState('');
    const [newAssetId, setNewAssetId] = useState('');

    const loadAssets = useCallback(async () => {
        setLoading(true);
        setError('');

        try {
            const data = await getAssets();
            setAssets(Array.isArray(data) ? data : []);
        } catch (err) {
            setError(getErrorMessage(err));
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadAssets();
    }, [loadAssets]);

    const stats = useMemo(() => {
        const active = assets.filter((asset) => asset.status === 'Active');
        const assigned = active.filter((asset) => Boolean(asset.employee_id));

        return {
            total: assets.length,
            active: active.length,
            assigned: assigned.length,
            available: active.length - assigned.length,
            retired: assets.filter((asset) => asset.status === 'Retired').length,
        };
    }, [assets]);

    const filteredAssets = useMemo(() => {
        const term = search.trim().toLowerCase();

        return assets.filter((asset) => {
            const matchesSearch =
                !term ||
                [
                    asset.asset_id,
                    asset.asset_name,
                    asset.asset_category,
                    asset.serial_number,
                    asset.employee_id,
                ].some((value) =>
                    String(value ?? '').toLowerCase().includes(term)
                );

            const matchesStatus =
                statusFilter === 'All' || asset.status === statusFilter;

            const assigned = Boolean(asset.employee_id);
            const matchesAssignment =
                assignmentFilter === 'All' ||
                (assignmentFilter === 'Assigned' && assigned) ||
                (assignmentFilter === 'Available' &&
                    asset.status === 'Active' &&
                    !assigned);

            return matchesSearch && matchesStatus && matchesAssignment;
        });
    }, [assets, search, statusFilter, assignmentFilter]);

    function openCreateDialog() {
        setForm(EMPTY_FORM);
        setDialog({ type: 'create', title: 'Add new asset' });
        setError('');
        setSuccess('');
    }

    function openEditDialog(asset) {
        setForm({
            asset_id: asset.asset_id,
            asset_name: asset.asset_name ?? '',
            asset_category: asset.asset_category ?? '',
            serial_number: asset.serial_number ?? '',
            status: asset.status,
        });
        setDialog({
            type: 'edit',
            title: 'Edit asset',
            asset,
        });
        setError('');
        setSuccess('');
    }

    function openActionDialog(type, asset = null) {
        setEmployeeId('');
        setOldAssetId(asset?.asset_id ?? '');
        setNewAssetId('');
        setDialog({
            type,
            title: {
                assign: 'Assign asset',
                return: 'Return asset',
                replace: 'Replace asset',
                retire: 'Retire asset',
            }[type],
            asset,
        });
        setError('');
        setSuccess('');
    }

    function closeDialog() {
        if (submitting) return;

        setDialog(null);
        setError('');
    }

    function handleFormChange(event) {
        const { name, value } = event.target;
        setForm((current) => ({ ...current, [name]: value }));
    }

    async function handleCreateOrUpdate(event) {
        event.preventDefault();
        setSubmitting(true);
        setError('');
        setSuccess('');

        try {
            const payload = {
                asset_name: form.asset_name.trim(),
                asset_category: form.asset_category.trim(),
                serial_number: form.serial_number.trim(),
                status: form.status,
            };

            if (
                !payload.asset_name ||
                !payload.asset_category ||
                !payload.serial_number
            ) {
                setError('Please complete all required fields.');
                return;
            }

            if (dialog.type === 'create') {
                if (!form.asset_id.trim()) {
                    setError('Asset ID is required.');
                    return;
                }

                await createAsset({
                    asset_id: form.asset_id.trim(),
                    ...payload,
                });
                setSuccess('Asset created successfully.');
            } else {
                const asset = dialog.asset;

                if (
                    asset.employee_id &&
                    payload.status !== 'Active'
                ) {
                    setError(
                        'Return the assigned asset before changing its status to Inactive or Retired.'
                    );
                    return;
                }

                if (
                    asset.status === 'Retired' &&
                    payload.status !== 'Retired'
                ) {
                    setError('A retired asset cannot be reactivated here.');
                    return;
                }

                await updateAsset(asset.asset_id, payload);
                setSuccess('Asset updated successfully.');
            }

            setDialog(null);
            await loadAssets();
        } catch (err) {
            setError(getErrorMessage(err));
        } finally {
            setSubmitting(false);
        }
    }

    async function handleAction(event) {
        event.preventDefault();

        if (!dialog) return;

        setSubmitting(true);
        setError('');
        setSuccess('');

        try {
            const asset = dialog.asset;

            if (dialog.type === 'assign') {
                if (!employeeId.trim()) {
                    setError('Enter the employee ID.');
                    return;
                }

                await assignAsset(asset.asset_id, employeeId.trim());
                setSuccess('Asset assigned successfully.');
            }

            if (dialog.type === 'return') {
                if (!employeeId.trim()) {
                    setError('Enter the employee ID currently assigned this asset.');
                    return;
                }

                await returnAsset(asset.asset_id, employeeId.trim());
                setSuccess('Asset returned successfully.');
            }

            if (dialog.type === 'replace') {
                if (!employeeId.trim() || !newAssetId.trim()) {
                    setError('Enter the employee ID and replacement asset ID.');
                    return;
                }

                if (asset.asset_id === newAssetId.trim()) {
                    setError('The old and new asset IDs must be different.');
                    return;
                }

                await replaceAsset(
                    asset.asset_id,
                    newAssetId.trim(),
                    employeeId.trim()
                );
                setSuccess('Asset replaced successfully.');
            }

            if (dialog.type === 'retire') {
                if (asset.employee_id) {
                    setError(
                        'This asset is assigned. Return it before retiring it.'
                    );
                    return;
                }

                await retireAsset(asset.asset_id);
                setSuccess('Asset retired successfully.');
            }

            setDialog(null);
            await loadAssets();
        } catch (err) {
            setError(getErrorMessage(err));
        } finally {
            setSubmitting(false);
        }
    }

    function renderStatus(status) {
        const className = String(status ?? '')
            .toLowerCase()
            .replace(/[^a-z0-9-]/g, '');

        return (
            <span className={`asset-status asset-status--${className}`}>
                {status || 'Unknown'}
            </span>
        );
    }

    function renderAssignment(asset) {
        if (asset.employee_id) {
            return (
                <div className="asset-assignment">
                    <span className="assignment-dot assignment-dot--assigned" />
                    <span>Assigned</span>
                    <small>{asset.employee_id}</small>
                </div>
            );
        }

        if (asset.status === 'Active') {
            return (
                <div className="asset-assignment">
                    <span className="assignment-dot assignment-dot--available" />
                    <span>Available</span>
                </div>
            );
        }

        return <span className="asset-muted">—</span>;
    }

    function renderDialogFields() {
        if (!dialog) return null;

        if (dialog.type === 'create' || dialog.type === 'edit') {
            const editing = dialog.type === 'edit';

            return (
                <form onSubmit={handleCreateOrUpdate}>
                    <div className="asset-form-grid">
                        <label className="asset-field">
                            <span>Asset ID *</span>
                            <input
                                name="asset_id"
                                value={form.asset_id}
                                onChange={handleFormChange}
                                disabled={editing}
                                required
                                placeholder="e.g. AST-001"
                            />
                        </label>

                        <label className="asset-field">
                            <span>Asset name *</span>
                            <input
                                name="asset_name"
                                value={form.asset_name}
                                onChange={handleFormChange}
                                required
                                placeholder="e.g. Dell Latitude"
                            />
                        </label>

                        <label className="asset-field">
                            <span>Category *</span>
                            <input
                                name="asset_category"
                                value={form.asset_category}
                                onChange={handleFormChange}
                                required
                                placeholder="e.g. Laptop"
                            />
                        </label>

                        <label className="asset-field">
                            <span>Serial number *</span>
                            <input
                                name="serial_number"
                                value={form.serial_number}
                                onChange={handleFormChange}
                                required
                                placeholder="Manufacturer serial number"
                            />
                        </label>

                        <label className="asset-field asset-field--full">
                            <span>Status</span>
                            <select
                                name="status"
                                value={form.status}
                                onChange={handleFormChange}
                                disabled={editing && dialog.asset?.status === 'Retired'}
                            >
                                {STATUSES.map((status) => (
                                    <option key={status} value={status}>
                                        {status}
                                    </option>
                                ))}
                            </select>
                        </label>
                    </div>

                    <div className="asset-dialog-actions">
                        <button
                            type="button"
                            className="asset-button asset-button--secondary"
                            onClick={closeDialog}
                            disabled={submitting}
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="asset-button asset-button--primary"
                            disabled={submitting}
                        >
                            {submitting
                                ? 'Saving…'
                                : editing
                                  ? 'Save changes'
                                  : 'Create asset'}
                        </button>
                    </div>
                </form>
            );
        }

        if (dialog.type === 'retire') {
            return (
                <form onSubmit={handleAction}>
                    <p className="asset-dialog-description">
                        Retire <strong>{dialog.asset?.asset_name}</strong> (
                        {dialog.asset?.asset_id})? This action should only be
                        performed after the asset has been returned.
                    </p>

                    <div className="asset-dialog-actions">
                        <button
                            type="button"
                            className="asset-button asset-button--secondary"
                            onClick={closeDialog}
                            disabled={submitting}
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="asset-button asset-button--danger"
                            disabled={submitting || Boolean(dialog.asset?.employee_id)}
                        >
                            {submitting ? 'Retiring…' : 'Confirm retirement'}
                        </button>
                    </div>
                </form>
            );
        }

        return (
            <form onSubmit={handleAction}>
                <div className="asset-dialog-context">
                    <span>Selected asset</span>
                    <strong>
                        {dialog.asset?.asset_name} ({dialog.asset?.asset_id})
                    </strong>
                </div>

                <label className="asset-field">
                    <span>Employee ID *</span>
                    <input
                        value={employeeId}
                        onChange={(event) => setEmployeeId(event.target.value)}
                        required
                        placeholder="e.g. EMP000001"
                    />
                </label>

                {dialog.type === 'replace' && (
                    <label className="asset-field asset-field--spaced">
                        <span>Replacement asset ID *</span>
                        <select
                            value={newAssetId}
                            onChange={(event) => setNewAssetId(event.target.value)}
                            required
                        >
                            <option value="">Select an available asset</option>
                            {assets
                                .filter(
                                    (item) =>
                                        item.status === 'Active' &&
                                        !item.employee_id &&
                                        item.asset_id !== dialog.asset?.asset_id
                                )
                                .map((item) => (
                                    <option
                                        key={item.asset_id}
                                        value={item.asset_id}
                                    >
                                        {item.asset_id} — {item.asset_name}
                                    </option>
                                ))}
                        </select>
                        <small>
                            Only active, unassigned assets can be selected.
                        </small>
                    </label>
                )}

                {dialog.type === 'return' && (
                    <p className="asset-dialog-description">
                        The employee ID must match the employee currently
                        assigned this asset.
                    </p>
                )}

                {dialog.type === 'replace' && (
                    <p className="asset-dialog-description">
                        The old asset will be retired and the new asset assigned
                        to the same employee.
                    </p>
                )}

                <div className="asset-dialog-actions">
                    <button
                        type="button"
                        className="asset-button asset-button--secondary"
                        onClick={closeDialog}
                        disabled={submitting}
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        className="asset-button asset-button--primary"
                        disabled={submitting}
                    >
                        {submitting
                            ? 'Processing…'
                            : {
                                  assign: 'Confirm assignment',
                                  return: 'Confirm return',
                                  replace: 'Confirm replacement',
                              }[dialog.type]}
                    </button>
                </div>
            </form>
        );
    }

    return (
        <main className="hr-assets-page">
            <header className="asset-page-header">
                <div>
                    <div className="asset-eyebrow">HUMAN RESOURCES / INVENTORY</div>
                    <h1>Asset Management</h1>
                    <p>
                        Track company equipment, employee assignments, and
                        asset lifecycle operations.
                    </p>
                </div>

                <button
                    type="button"
                    className="asset-button asset-button--primary"
                    onClick={openCreateDialog}
                >
                    <span aria-hidden="true">＋</span> Add asset
                </button>
            </header>

            {error && !dialog && (
                <div className="asset-alert asset-alert--error" role="alert">
                    <span>{error}</span>
                    <button type="button" onClick={() => setError('')} aria-label="Dismiss error">
                        ×
                    </button>
                </div>
            )}

            {success && !dialog && (
                <div className="asset-alert asset-alert--success" role="status">
                    <span>{success}</span>
                    <button type="button" onClick={() => setSuccess('')} aria-label="Dismiss success">
                        ×
                    </button>
                </div>
            )}

            <section className="asset-stats-grid" aria-label="Asset summary">
                <article className="asset-stat-card">
                    <div className="asset-stat-top">
                        <span>Total assets</span>
                        <span className="asset-stat-icon">▦</span>
                    </div>
                    <strong>{stats.total}</strong>
                    <small>All registered assets</small>
                </article>

                <article className="asset-stat-card">
                    <div className="asset-stat-top">
                        <span>Active assets</span>
                        <span className="asset-stat-icon asset-stat-icon--green">✓</span>
                    </div>
                    <strong>{stats.active}</strong>
                    <small>Currently operational</small>
                </article>

                <article className="asset-stat-card">
                    <div className="asset-stat-top">
                        <span>Assigned</span>
                        <span className="asset-stat-icon asset-stat-icon--blue">↗</span>
                    </div>
                    <strong>{stats.assigned}</strong>
                    <small>Held by employees</small>
                </article>

                <article className="asset-stat-card">
                    <div className="asset-stat-top">
                        <span>Available</span>
                        <span className="asset-stat-icon asset-stat-icon--purple">○</span>
                    </div>
                    <strong>{stats.available}</strong>
                    <small>Ready for assignment</small>
                </article>
            </section>

            <section className="asset-inventory-panel">
                <div className="asset-inventory-heading">
                    <div>
                        <h2>Asset inventory</h2>
                        <p>Search and manage your registered equipment.</p>
                    </div>
                    <span className="asset-record-count">
                        {filteredAssets.length} records
                    </span>
                </div>

                <div className="asset-toolbar">
                    <label className="asset-search">
                        <span aria-hidden="true">⌕</span>
                        <input
                            type="search"
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                            placeholder="Search by name, ID, serial number…"
                            aria-label="Search assets"
                        />
                    </label>

                    <select
                        className="asset-filter"
                        value={statusFilter}
                        onChange={(event) => setStatusFilter(event.target.value)}
                        aria-label="Filter by status"
                    >
                        <option value="All">All statuses</option>
                        {STATUSES.map((status) => (
                            <option key={status} value={status}>
                                {status}
                            </option>
                        ))}
                    </select>

                    <select
                        className="asset-filter"
                        value={assignmentFilter}
                        onChange={(event) => setAssignmentFilter(event.target.value)}
                        aria-label="Filter by assignment"
                    >
                        <option value="All">All assignments</option>
                        <option value="Assigned">Assigned</option>
                        <option value="Available">Available</option>
                    </select>

                    <button
                        type="button"
                        className="asset-button asset-button--secondary asset-refresh-button"
                        onClick={loadAssets}
                        disabled={loading}
                    >
                        ↻ Refresh
                    </button>
                </div>

                <div className="asset-table-wrap">
                    <table className="asset-table">
                        <thead>
                            <tr>
                                <th>Asset</th>
                                <th>Category</th>
                                <th>Serial number</th>
                                <th>Status</th>
                                <th>Assignment</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {loading ? (
                                <tr>
                                    <td colSpan="6" className="asset-table-message">
                                        <span className="asset-spinner" />
                                        Loading assets…
                                    </td>
                                </tr>
                            ) : filteredAssets.length === 0 ? (
                                <tr>
                                    <td colSpan="6" className="asset-table-message">
                                        <div className="asset-empty-state">
                                            <span className="asset-empty-icon">▦</span>
                                            <strong>No assets found</strong>
                                            <p>
                                                {assets.length === 0
                                                    ? 'Add your first asset to get started.'
                                                    : 'Try changing your search or filters.'}
                                            </p>
                                            {assets.length === 0 && (
                                                <button
                                                    type="button"
                                                    className="asset-button asset-button--primary"
                                                    onClick={openCreateDialog}
                                                >
                                                    Add your first asset
                                                </button>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ) : (
                                filteredAssets.map((asset) => (
                                    <tr key={asset.asset_id}>
                                        <td>
                                            <div className="asset-name-cell">
                                                <span className="asset-row-icon">
                                                    {String(asset.asset_category || 'A')
                                                        .charAt(0)
                                                        .toUpperCase()}
                                                </span>
                                                <div>
                                                    <strong>{asset.asset_name}</strong>
                                                    <small>{asset.asset_id}</small>
                                                </div>
                                            </div>
                                        </td>

                                        <td>{asset.asset_category}</td>
                                        <td className="asset-serial">
                                            {asset.serial_number}
                                        </td>
                                        <td>{renderStatus(asset.status)}</td>
                                        <td>{renderAssignment(asset)}</td>

                                        <td>
                                            <div className="asset-row-actions">
                                                <button
                                                    type="button"
                                                    className="asset-action-button"
                                                    onClick={() => openEditDialog(asset)}
                                                    title="Edit asset"
                                                    aria-label={`Edit ${asset.asset_name}`}
                                                >
                                                    Edit
                                                </button>

                                                {asset.status === 'Active' &&
                                                    !asset.employee_id && (
                                                        <button
                                                            type="button"
                                                            className="asset-action-button asset-action-button--blue"
                                                            onClick={() => openActionDialog('assign', asset)}
                                                        >
                                                            Assign
                                                        </button>
                                                    )}

                                                {asset.status === 'Active' &&
                                                    asset.employee_id && (
                                                        <>
                                                            <button
                                                                type="button"
                                                                className="asset-action-button asset-action-button--blue"
                                                                onClick={() => openActionDialog('return', asset)}
                                                            >
                                                                Return
                                                            </button>
                                                            <button
                                                                type="button"
                                                                className="asset-action-button asset-action-button--purple"
                                                                onClick={() => openActionDialog('replace', asset)}
                                                            >
                                                                Replace
                                                            </button>
                                                        </>
                                                    )}

                                                {asset.status !== 'Retired' &&
                                                    !asset.employee_id && (
                                                        <button
                                                            type="button"
                                                            className="asset-action-button asset-action-button--danger"
                                                            onClick={() => openActionDialog('retire', asset)}
                                                        >
                                                            Retire
                                                        </button>
                                                    )}
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                <footer className="asset-table-footer">
                    Showing {filteredAssets.length} of {assets.length} assets
                </footer>
            </section>

            {dialog && (
                <div
                    className="asset-dialog-backdrop"
                    onMouseDown={(event) => {
                        if (event.target === event.currentTarget) closeDialog();
                    }}
                >
                    <section
                        className="asset-dialog"
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="asset-dialog-title"
                    >
                        <header className="asset-dialog-header">
                            <div>
                                <h2 id="asset-dialog-title">{dialog.title}</h2>
                                <p>
                                    {dialog.type === 'create'
                                        ? 'Enter the new asset details.'
                                        : dialog.type === 'edit'
                                          ? 'Update the asset information.'
                                          : 'Review the details before confirming.'}
                                </p>
                            </div>
                            <button
                                type="button"
                                className="asset-dialog-close"
                                onClick={closeDialog}
                                disabled={submitting}
                                aria-label="Close dialog"
                            >
                                ×
                            </button>
                        </header>

                        <div className="asset-dialog-body">
                            {error && (
                                <div className="asset-alert asset-alert--error" role="alert">
                                    {error}
                                </div>
                            )}
                            {renderDialogFields()}
                        </div>
                    </section>
                </div>
            )}
        </main>
    );
}

export default HRAssets;
