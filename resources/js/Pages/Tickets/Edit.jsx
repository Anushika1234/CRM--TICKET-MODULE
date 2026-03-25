
import React from 'react';
import { useForm } from '@inertiajs/react';

export default function Edit({ ticket, users }) {

    const { data, setData, put, processing, errors } = useForm({
        title: ticket.title,
        description: ticket.description || '',
        status: ticket.status,
        assigned_to: ticket.assigned_to || '',
    });

    const submit = (e) => {
        e.preventDefault();
        put(route('tickets.update', ticket.id));
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-100 via-purple-100 to-indigo-100 p-6">

            <div className="bg-white shadow-2xl rounded-xl p-8 w-full max-w-xl border-t-4 border-indigo-500">

                <h1 className="text-3xl font-bold text-center text-indigo-700 mb-6">
                    ✏️ Edit Ticket
                </h1>

                <form onSubmit={submit} className="space-y-5">

                    {/* Title */}
                    <div>
                        <label className="block mb-1 font-medium text-gray-700">
                            Title
                        </label>

                        <input
                            type="text"
                            value={data.title}
                            onChange={e => setData('title', e.target.value)}
                            className="border border-gray-300 p-3 w-full rounded-lg focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400"
                        />

                        {errors.title && (
                            <div className="text-red-500 text-sm mt-1">
                                {errors.title}
                            </div>
                        )}
                    </div>

                    {/* Description */}
                    <div>
                        <label className="block mb-1 font-medium text-gray-700">
                            Description
                        </label>

                        <textarea
                            rows="4"
                            value={data.description}
                            onChange={e => setData('description', e.target.value)}
                            className="border border-gray-300 p-3 w-full rounded-lg focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400"
                        />
                    </div>

                    {/* Status */}
                    <div>
                        <label className="block mb-1 font-medium text-gray-700">
                            Status
                        </label>

                        <select
                            value={data.status}
                            onChange={e => setData('status', e.target.value)}
                            className="border border-gray-300 p-3 w-full rounded-lg focus:ring-2 focus:ring-blue-400"
                        >
                            <option value="pending">🟡 Pending</option>
                            <option value="inprogress">🔵 In Progress</option>
                            <option value="completed">🟢 Completed</option>
                            <option value="onhold">🔴 On Hold</option>
                        </select>
                    </div>

                    {/* Assign User */}
                    <div>
                        <label className="block mb-1 font-medium text-gray-700">
                            Assign User
                        </label>

                        <select
                            value={data.assigned_to}
                            onChange={e => setData('assigned_to', e.target.value)}
                            className="border border-gray-300 p-3 w-full rounded-lg focus:ring-2 focus:ring-purple-400"
                        >
                            <option value="">Unassigned</option>

                            {users.map(user => (
                                <option key={user.id} value={user.id}>
                                    👤 {user.name}
                                </option>
                            ))}

                        </select>
                    </div>

                    {/* Button */}
                    <button
                        type="submit"
                        disabled={processing}
                        className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white py-3 rounded-lg font-semibold hover:opacity-90 transition"
                    >
                        Update Ticket
                    </button>

                </form>

            </div>

        </div>
    );
}

