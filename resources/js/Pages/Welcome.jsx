import { Link, Head } from "@inertiajs/react";

export default function Welcome({ auth }) {
    return (
        <>
            <Head title="Welcome" />

            <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-500 via-purple-500 to-indigo-600">

                {/* Card */}
                <div className="bg-white/90 backdrop-blur-md shadow-2xl rounded-xl p-10 w-full max-w-md text-center">

                    <h1 className="text-3xl font-bold text-gray-800 mb-2">
                        Welcome to
                    </h1>

                    <h2 className="text-2xl font-bold text-indigo-600 mb-6">
                        CRM Management System
                    </h2>

                    <p className="text-gray-500 mb-8">
                        Manage customers, tickets and workflow easily.
                    </p>

                    {auth.user ? (
                        <Link
                            href={route("dashboard")}
                            className="block w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition"
                        >
                            Go to Dashboard
                        </Link>
                    ) : (
                        <div className="space-y-4">

                            <Link
                                href={route("login")}
                                className="block w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition font-semibold"
                            >
                                Login
                            </Link>

                            <Link
                                href={route("register")}
                                className="block w-full border-2 border-indigo-600 text-indigo-600 py-2 rounded-lg hover:bg-indigo-50 transition font-semibold"
                            >
                                Register
                            </Link>

                        </div>
                    )}

                </div>

            </div>
        </>
    );
}