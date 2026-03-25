
import React from "react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, Link, usePage, useForm, router } from "@inertiajs/react";

export default function Show({ ticket, activities }) {

    const { auth } = usePage().props;

    const { data, setData, post, processing, reset } = useForm({
        comment: ""
    });

    const submit = (e) => {
        e.preventDefault();
        post(route("tickets.comment", ticket.id), {
            onSuccess: () => reset()
        });
    };

    const priorityBadge = (priority) => {
        const styles = {
            high: "bg-red-100 text-red-700",
            medium: "bg-yellow-100 text-yellow-700",
            low: "bg-green-100 text-green-700"
        };

        return `px-3 py-1 rounded-full text-xs font-semibold ${styles[priority]}`;
    };

    const statusBadge = (status) => {
        const styles = {
            open: "bg-green-100 text-green-700",
            in_progress: "bg-yellow-100 text-yellow-700",
            closed: "bg-gray-200 text-gray-700"
        };

        return `px-3 py-1 rounded-full text-xs font-semibold ${styles[status]}`;
    };

    return (
        <AuthenticatedLayout user={auth.user}>
            <Head title={ticket.title} />

            <div className="p-8 bg-gradient-to-br from-gray-50 to-gray-200 min-h-screen">

                {/* Header */}
                <div className="bg-white rounded-xl shadow-lg p-6 mb-6">

                    <div className="flex justify-between items-center">

                        <div>
                            <h1 className="text-3xl font-bold text-gray-800">
                                {ticket.title}
                            </h1>

                            <div className="flex gap-3 mt-3">

                                <span className={statusBadge(ticket.status)}>
                                    {ticket.status}
                                </span>

                                <span className={priorityBadge(ticket.priority)}>
                                    {ticket.priority} priority
                                </span>

                            </div>
                        </div>

                        {/* Actions */}
                        <div className="flex gap-3">

                            <Link
                                href={route("tickets.edit", ticket.id)}
                                className="bg-yellow-500 text-white px-4 py-2 rounded-lg shadow hover:bg-yellow-600 transition"
                            >
                                Edit
                            </Link>

                            <button
                                onClick={() => {
                                    if (confirm("Are you sure you want to delete this ticket?")) {
                                        router.delete(route("tickets.destroy", ticket.id));
                                    }
                                }}
                                className="bg-red-500 text-white px-4 py-2 rounded-lg shadow hover:bg-red-600 transition"
                            >
                                Delete
                            </button>

                        </div>

                    </div>

                    {/* Description */}
                    <p className="mt-5 text-gray-600 leading-relaxed">
                        {ticket.description}
                    </p>

                </div>

                {/* Activity Timeline */}
                <div className="bg-white rounded-xl shadow-lg p-6 mb-6">

                    <h2 className="text-xl font-semibold mb-5 text-gray-800">
                        Activity Timeline
                    </h2>

                    {activities.length > 0 ? (
                        <div className="space-y-4">

                            {activities.map((activity) => (

                                <div key={activity.id} className="border-l-4 border-indigo-500 pl-4 py-2">

                                    <p className="text-gray-700">
                                        <span className="font-semibold">
                                            {activity.user.name}
                                        </span>{" "}
                                        {activity.action}
                                    </p>

                                    <span className="text-xs text-gray-400">
                                        {new Date(activity.created_at).toLocaleString()}
                                    </span>

                                </div>

                            ))}

                        </div>
                    ) : (
                        <p className="text-gray-500">No activity yet.</p>
                    )}

                </div>

                {/* Comments */}
                <div className="bg-white rounded-xl shadow-lg p-6">

                    <h2 className="text-xl font-semibold mb-5 text-gray-800">
                        Comments
                    </h2>

                    {ticket.comments.length > 0 ? (

                        <div className="space-y-4">

                            {ticket.comments.map((comment) => (

                                <div
                                    key={comment.id}
                                    className="bg-gray-50 border rounded-lg p-4 shadow-sm"
                                >

                                    <div className="flex justify-between items-center mb-2">

                                        <span className="font-semibold text-gray-800">
                                            {comment.user?.name}
                                        </span>

                                        <div className="flex items-center gap-3">

                                            <span className="text-xs text-gray-500">
                                                {new Date(comment.created_at).toLocaleString()}
                                            </span>

                                            {comment.user_id === auth.user.id && (
                                                <button
                                                    onClick={() => {
                                                        if (confirm("Are you sure?")) {
                                                            router.delete(route("comments.delete", comment.id));
                                                        }
                                                    }}
                                                    className="text-red-500 text-xs hover:underline"
                                                >
                                                    Delete
                                                </button>
                                            )}

                                        </div>

                                    </div>

                                    <p className="text-gray-700">
                                        {comment.comment}
                                    </p>

                                </div>

                            ))}

                        </div>

                    ) : (
                        <p className="text-gray-500">No comments yet.</p>
                    )}

                    {/* Add Comment */}
                    <form onSubmit={submit} className="mt-6">

                        <textarea
                            value={data.comment}
                            onChange={(e) => setData("comment", e.target.value)}
                            className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-indigo-400 outline-none"
                            rows="3"
                            placeholder="Write your comment..."
                        />

                        <button
                            type="submit"
                            disabled={processing}
                            className="mt-3 bg-indigo-600 text-white px-5 py-2 rounded-lg shadow hover:bg-indigo-700 transition"
                        >
                            Add Comment
                        </button>

                    </form>

                </div>

            </div>
        </AuthenticatedLayout>
    );
}

