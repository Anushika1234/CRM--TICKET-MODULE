
import { useForm } from '@inertiajs/react';

export default function Create({ users = [] }) {

    const { data, setData, post, errors, processing } = useForm({
        title: '',
        description: '',
        assigned_to: '',
        priority: 'medium',
        file: null
    });

    const submit = (e) => {
        e.preventDefault();

        post('/tickets', {
            forceFormData: true
        });
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-100 via-purple-100 to-indigo-100 p-6">

            <div className="bg-white shadow-2xl rounded-xl p-8 w-full max-w-xl border-t-4 border-indigo-500">

                <h1 className="text-3xl font-bold text-center text-indigo-700 mb-6">
                    🎫 Create Ticket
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

                    {/* Assign To */}
                    <div>
                        <label className="block mb-1 font-medium text-gray-700">
                            Assign To
                        </label>

                        <select
                            value={data.assigned_to}
                            onChange={e => setData('assigned_to', e.target.value)}
                            className="border border-gray-300 p-3 w-full rounded-lg focus:ring-2 focus:ring-purple-400 focus:border-purple-400"
                        >
                            <option value="">Select User</option>

                            {users.map(user => (
                                <option key={user.id} value={user.id}>
                                    {user.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Priority */}
                    <div>
                        <label className="block mb-1 font-medium text-gray-700">
                            Priority
                        </label>

                        <select
                            value={data.priority}
                            onChange={e => setData('priority', e.target.value)}
                            className="border border-gray-300 p-3 w-full rounded-lg focus:ring-2 focus:ring-red-300"
                        >
                            <option value="low">🟢 Low Priority</option>
                            <option value="medium">🟡 Medium Priority</option>
                            <option value="high">🔴 High Priority</option>
                        </select>
                    </div>

                    {/* File Attachment */}
                    <div>
                        <label className="block mb-1 font-medium text-gray-700">
                            Attach File
                        </label>

                        <input
                            type="file"
                            onChange={(e) => setData('file', e.target.files[0])}
                            className="border border-gray-300 p-2 w-full rounded-lg bg-gray-50"
                        />

                        {errors.file && (
                            <div className="text-red-500 text-sm mt-1">
                                {errors.file}
                            </div>
                        )}
                    </div>

                    {/* Button */}
                    <button
                        type="submit"
                        disabled={processing}
                        className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white py-3 rounded-lg font-semibold hover:opacity-90 transition"
                    >
                        Create Ticket
                    </button>

                </form>

            </div>

        </div>
    );
}

