
import { usePage, Link, router } from '@inertiajs/react';
import { useState } from 'react';

export default function Index() {

    const { tickets, filters, users } = usePage().props;

    const [search, setSearch] = useState(filters.search || '');
    const [status, setStatus] = useState(filters.status || '');
    const [assignedTo, setAssignedTo] = useState(filters.assigned_to || '');

    const applyFilters = () => {
        router.get(route('tickets.index'), {
            search,
            status,
            assigned_to: assignedTo
        }, {
            preserveState: true,
            replace: true
        });
    };

    const resetFilters = () => {
        setSearch('');
        setStatus('');
        setAssignedTo('');
        router.get(route('tickets.index'));
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'pending':
                return 'bg-yellow-100 text-yellow-800';
            case 'inprogress':
                return 'bg-blue-100 text-blue-800';
            case 'completed':
                return 'bg-green-100 text-green-800';
            case 'onhold':
                return 'bg-red-100 text-red-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    return (

        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-200 p-8">

            {/* Header */}
            <div className="flex justify-between items-center mb-8">

                <div>
                    <h1 className="text-3xl font-bold text-gray-800">
                        🎫 Tickets
                    </h1>
                    <p className="text-gray-500 text-sm">
                        Manage and track support tickets
                    </p>
                </div>

                <Link
                    href={route('tickets.create')}
                    className="bg-gradient-to-r from-green-500 to-emerald-600 hover:opacity-90 text-white px-5 py-2 rounded-lg shadow font-medium"
                >
                    + Create Ticket
                </Link>

            </div>

            {/* Filters */}
            <div className="bg-white p-5 rounded-xl shadow-lg mb-8 flex flex-wrap gap-4 items-center">

                <input
                    type="text"
                    placeholder="Search ticket title..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="border p-2 rounded-lg w-52 focus:ring-2 focus:ring-indigo-300"
                />

                <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="border p-2 rounded-lg focus:ring-2 focus:ring-indigo-300"
                >
                    <option value="">All Status</option>
                    <option value="pending">🟡 Pending</option>
                    <option value="inprogress">🔵 In Progress</option>
                    <option value="completed">🟢 Completed</option>
                    <option value="onhold">🔴 On Hold</option>
                </select>

                <select
                    value={assignedTo}
                    onChange={(e) => setAssignedTo(e.target.value)}
                    className="border p-2 rounded-lg focus:ring-2 focus:ring-indigo-300"
                >
                    <option value="">All Users</option>

                    {users.map(user => (
                        <option key={user.id} value={user.id}>
                            👤 {user.name}
                        </option>
                    ))}

                </select>

                <button
                    onClick={applyFilters}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg shadow"
                >
                    Apply
                </button>

                <button
                    onClick={resetFilters}
                    className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg shadow"
                >
                    Reset
                </button>

            </div>

            {/* Table */}
            <div className="bg-white shadow-xl rounded-xl overflow-hidden">

                <table className="w-full">

                    <thead className="bg-gray-100 text-gray-700 text-sm uppercase">
                        <tr>
                            <th className="p-4">Title</th>
                            <th className="p-4">Status</th>
                            <th className="p-4">Created By</th>
                            <th className="p-4">Assigned To</th>
                            <th className="p-4">Created</th>
                        </tr>
                    </thead>

                    <tbody>

                        {tickets.data.length > 0 ? (

                            tickets.data.map(ticket => (

                                <tr
                                    key={ticket.id}
                                    className="border-t hover:bg-gray-50 transition"
                                >

                                    {/* Title */}
                                    <td className="p-4 font-medium">

                                        <Link
                                            href={route('tickets.show', ticket.id)}
                                            className="text-indigo-600 hover:underline"
                                        >
                                            {ticket.title}
                                        </Link>

                                    </td>

                                    {/* Status */}
                                    <td className="p-4">

                                        <div className="flex items-center gap-2">

                                            <span className={`px-3 py-1 text-xs rounded-full font-medium ${getStatusColor(ticket.status)}`}>
                                                {ticket.status}
                                            </span>

                                            <select
                                                value={ticket.status}
                                                onChange={(e) => {
                                                    router.patch(`/tickets/${ticket.id}/status`, {
                                                        status: e.target.value
                                                    }, {
                                                        preserveScroll: true
                                                    });
                                                }}
                                                className="border rounded text-sm p-1"
                                            >
                                                <option value="pending">Pending</option>
                                                <option value="inprogress">In Progress</option>
                                                <option value="completed">Completed</option>
                                                <option value="onhold">On Hold</option>
                                            </select>

                                        </div>

                                    </td>

                                    <td className="p-4 text-gray-700">
                                        {ticket.user?.name || '—'}
                                    </td>

                                    <td className="p-4 text-gray-700">
                                        {ticket.assignee?.name || '—'}
                                    </td>

                                    <td className="p-4 text-sm text-gray-500">
                                        {new Date(ticket.created_at).toLocaleDateString()}
                                    </td>

                                </tr>

                            ))

                        ) : (

                            <tr>
                                <td colSpan="5" className="text-center p-6 text-gray-500">
                                    No tickets found.
                                </td>
                            </tr>

                        )}

                    </tbody>

                </table>

            </div>

        </div>
    );
}

