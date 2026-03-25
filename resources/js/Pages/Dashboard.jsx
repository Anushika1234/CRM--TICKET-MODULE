import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, usePage, Link } from '@inertiajs/react';
import StatusChart from "@/Components/StatusChart";
import TicketsLineChart from "@/Components/TicketsLineChart";

export default function Dashboard() {

    const { stats, recent, auth, chartData } = usePage().props;

    const Card = ({ title, value, color }) => (
        <div className={`p-6 rounded-xl shadow-lg text-white ${color} hover:scale-105 transition duration-300`}>
            <h2 className="text-sm uppercase opacity-80">{title}</h2>
            <p className="text-3xl font-bold mt-2">{value}</p>
        </div>
    );

    const statusBadge = (status) => {
        const styles = {
            pending: "bg-yellow-100 text-yellow-700",
            inprogress: "bg-blue-100 text-blue-700",
            completed: "bg-green-100 text-green-700",
            onhold: "bg-red-100 text-red-700",
        };

        return (
            <span className={`px-3 py-1 text-xs rounded-full font-medium ${styles[status] || "bg-gray-100 text-gray-700"}`}>
                {status}
            </span>
        );
    };

    return (

        <div className="p-8 min-h-screen bg-gradient-to-br from-gray-50 to-gray-200">

            {/* Header */}
            <div className="flex justify-between items-center mb-10">

                <div>
                    <h1 className="text-3xl font-bold text-gray-800">
                        CRM Dashboard
                    </h1>
                    <p className="text-gray-500 text-sm">
                        Monitor tickets and system activity
                    </p>
                </div>

                <div className="flex gap-3">

                    <Link
                        href={route('tickets.index')}
                        className="bg-indigo-600 text-white px-4 py-2 rounded-lg shadow hover:bg-indigo-700 transition"
                    >
                        View Tickets
                    </Link>

                    {auth.user.role === "admin" && (
                        <Link
                            href={route('users.index')}
                            className="bg-purple-600 text-white px-4 py-2 rounded-lg shadow hover:bg-purple-700 transition"
                        >
                            Users
                        </Link>
                    )}

                    <Link
                        href={route('logout')}
                        method="post"
                        as="button"
                        className="bg-red-500 text-white px-4 py-2 rounded-lg shadow hover:bg-red-600 transition"
                    >
                        Logout
                    </Link>

                </div>

            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-10">

                <Card title="Total Tickets" value={stats.total} color="bg-gradient-to-r from-gray-700 to-gray-900" />
                <Card title="Pending" value={stats.pending} color="bg-gradient-to-r from-yellow-400 to-yellow-600" />
                <Card title="In Progress" value={stats.inprogress} color="bg-gradient-to-r from-blue-400 to-blue-600" />
                <Card title="Completed" value={stats.completed} color="bg-gradient-to-r from-green-400 to-green-600" />
                <Card title="On Hold" value={stats.onhold} color="bg-gradient-to-r from-red-400 to-red-600" />

            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">

                <div className="bg-white rounded-xl shadow-lg p-6">
                    <h2 className="text-lg font-semibold mb-4 text-gray-700">
                        Ticket Status Distribution
                    </h2>
                    <StatusChart stats={stats} />
                </div>

                <div className="bg-white rounded-xl shadow-lg p-6">
                    <h2 className="text-lg font-semibold mb-4 text-gray-700">
                        Tickets Trend
                    </h2>
                    <TicketsLineChart chartData={chartData} />
                </div>

            </div>

            {/* Recent Tickets */}
            <div className="bg-white rounded-xl shadow-lg p-6">

                <h2 className="text-lg font-semibold mb-5 text-gray-700">
                    Recent Tickets
                </h2>

                <div className="divide-y">

                    {recent.map(ticket => (

                        <div
                            key={ticket.id}
                            className="py-4 flex justify-between items-center hover:bg-gray-50 px-2 rounded"
                        >

                            <Link
                                href={route('tickets.show', ticket.id)}
                                className="text-indigo-600 hover:underline font-medium"
                            >
                                {ticket.title}
                            </Link>

                            {statusBadge(ticket.status)}

                        </div>

                    ))}

                </div>

            </div>

        </div>
    );
}