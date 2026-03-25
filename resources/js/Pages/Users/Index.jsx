
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, usePage, router } from "@inertiajs/react";

export default function Users({ users }) {

    const { auth } = usePage().props;

    const changeRole = (userId, role) => {
        router.patch(route("users.updateRole", userId), {
            role: role
        });
    };

    return (
        <AuthenticatedLayout user={auth.user}>
            <Head title="User Management" />

            <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-blue-50 p-8">

                <h1 className="text-3xl font-bold text-indigo-800 mb-6">
                    👥 User Management
                </h1>

                <div className="bg-white shadow-xl rounded-xl overflow-hidden border border-indigo-100">

                    <table className="w-full">

                        <thead className="bg-gradient-to-r from-indigo-100 to-purple-100 text-gray-700">
                            <tr>
                                <th className="p-4 text-left">Name</th>
                                <th className="p-4 text-left">Email</th>
                                <th className="p-4 text-left">Role</th>
                            </tr>
                        </thead>

                        <tbody>

                            {users.length > 0 ? (

                                users.map((user) => (

                                    <tr
                                        key={user.id}
                                        className="border-t hover:bg-indigo-50 transition"
                                    >

                                        <td className="p-4 font-medium">
                                            {user.name}
                                        </td>

                                        <td className="p-4 text-gray-600">
                                            {user.email}
                                        </td>

                                        <td className="p-4">

                                            <select
                                                value={user.role}
                                                onChange={(e) =>
                                                    changeRole(user.id, e.target.value)
                                                }
                                                className="border rounded-lg px-3 py-1 focus:ring-2 focus:ring-indigo-400"
                                            >
                                                <option value="admin">Admin</option>
                                                <option value="user">User</option>
                                                <option value="viewer">Viewer</option>
                                            </select>

                                        </td>

                                    </tr>

                                ))

                            ) : (

                                <tr>
                                    <td colSpan="3" className="text-center p-6 text-gray-500">
                                        No users found.
                                    </td>
                                </tr>

                            )}

                        </tbody>

                    </table>

                </div>

            </div>

        </AuthenticatedLayout>
    );
}
