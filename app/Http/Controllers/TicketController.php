<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Ticket;
use App\Models\User;
use App\Models\TicketComment;
use Inertia\Inertia;
use App\Models\Activity;
use Carbon\Carbon;
use Illuminate\Support\Facades\DB;

class TicketController extends Controller
{
    /**
     * Display ticket list
     */
    public function index(Request $request)
{ 
    $query = Ticket::query();

   if (auth()->user()->role !== 'admin') {
    $query->where('created_by', auth()->id());
}

    if ($request->search) {
        $query->where('title', 'like', '%' . $request->search . '%');
    }

    if ($request->status) {
        $query->where('status', $request->status);
    }

    if ($request->assigned_to) {
        $query->where('assigned_to', $request->assigned_to);
    }

    $tickets = $query->with(['user', 'assignee'])
        ->latest()
        ->paginate(10)
        ->appends($request->query());

    $users = User::all();

    return Inertia::render('Tickets/Index', [
        'tickets' => $tickets,
        'filters' => $request->only(['search', 'status', 'assigned_to']),
        'users' => $users,
    ]);
}
    /**
     * Show create form
     */
    public function create()
    {
        if(auth()->user()->isViewer()){
    abort(403);
}
        $users = User::all();

        return Inertia::render('Tickets/Create', [
            'users' => $users
        ]);
    }

    public function dashboard()
{

$labels = [];
$data = [];

for ($i = 6; $i >= 0; $i--) {

    $date = Carbon::now()->subDays($i);

    $labels[] = $date->format('D');

    $data[] = Ticket::whereDate('created_at', $date)->count();
}
    
    return Inertia::render('Dashboard', [
        'stats' => [
            'total' => Ticket::count(),
            'pending' => Ticket::where('status', 'pending')->count(),
            'inprogress' => Ticket::where('status', 'inprogress')->count(),
            'completed' => Ticket::where('status', 'completed')->count(),
            'onhold' => Ticket::where('status', 'onhold')->count(),
        ],
        'chartData' => [
    'labels' => $labels,
    'data' => $data
],

       
        'recent' => Ticket::latest()->take(5)->get(),
    ]);
}

    /**
     * Store new ticket
     */
    public function store(Request $request)
{
    if ($request->hasFile('file')) {
    $path = $request->file('file')->store('tickets', 'public');
    $data['file'] = $path;
}
    $validated = $request->validate([
        'title' => 'required|string|max:255',
        'description' => 'nullable|string',
        'assigned_to' => 'nullable|exists:users,id',
        'priority' => 'required|in:low,medium,high',
        'file' => 'nullable|file|max:2048',
        
    ]);

    $ticket = Ticket::create([
        'title'       => $validated['title'],
        'description' => $validated['description'] ?? null,
        'created_by'  => auth()->id(),
        'status'      => 'pending',
        'priority'    => $validated['priority'],   // ⭐ NEW
        'assigned_to' => $validated['assigned_to'] ?? null,
        
    ]);

    Activity::create([
        'user_id' => auth()->id(),
        'ticket_id' => $ticket->id,
        'action' => 'Created the ticket'
    ]);

    return redirect()->route('tickets.index')
        ->with('success', 'Ticket created successfully!');
}

    /**
     * Show single ticket with comments
     * 
     */
    public function show(Ticket $ticket)
{
    if (auth()->user()->role !== 'admin' && $ticket->created_by !== auth()->id()) {
        abort(403);
    }
    $ticket->load(['comments.user', 'activities.user']);

  //  $this->authorize('view', $ticket);

    return Inertia::render('Tickets/Show', [
        'ticket' => $ticket,
        'activities' => $ticket->activities
    ]);
}

    /**
     * Add comment to ticket
     */
    public function addComment(Request $request, $id)
    {
        Activity::create([
    'user_id' => auth()->id(),
    'ticket_id' => $id,
    'action' => 'Added a comment'
]);
        $validated = $request->validate([
            'comment' => 'required|string',
        ]);

        TicketComment::create([
            'ticket_id' => $id,
            'user_id'   => auth()->id() ?? 1,
            'comment'   => $validated['comment'], // IMPORTANT
        ]);

        return back()->with('success', 'Comment added successfully.');
    }

    /**
     * Update ticket status
     */
    public function updateStatus(Request $request, Ticket $ticket)
    {
        if (auth()->user()->role !== 'admin') {
    abort(403);
}
        $validated = $request->validate([
            'status' => 'required|in:pending,inprogress,completed,onhold',
        ]);

        Activity::create([
    'user_id' => auth()->id(),
    'ticket_id' => $ticket->id,
    'action' => 'Changed status to ' . $validated['status']
]);

        $ticket->update([
            'status' => $validated['status']
        ]);

        return back();
    }
    public function deleteComment(TicketComment $comment)
{
    // Optional: ownership check
    if ($comment->user_id !== auth()->id()) {
        abort(403, 'Unauthorized');
    }

    $comment->delete();

    return back()->with('success', 'Comment deleted successfully.');
}

public function edit(Ticket $ticket)
{
    if (auth()->user()->role !== 'admin') {
    abort(403);
}
    $users = User::all();

    return Inertia::render('Tickets/Edit', [
        'ticket' => $ticket,
        'users' => $users
    ]);
}

public function destroy(Ticket $ticket)
{
    Activity::create([
    'user_id' => auth()->id(),
    'ticket_id' => $ticket->id,
    'action' => 'Deleted the ticket'
]);
    if (auth()->user()->role !== 'admin') {
    abort(403);
}
    $ticket->delete();

    return redirect()->route('tickets.index')
        ->with('success', 'Ticket deleted successfully.');
}

public function update(Request $request, Ticket $ticket)
{
    if (auth()->user()->role !== 'admin') {
        abort(403);
    }

    $validated = $request->validate([
        'title' => 'required|string|max:255',
        'description' => 'nullable|string',
        'status' => 'required|in:pending,inprogress,completed,onhold',
        'priority' => 'required|in:low,medium,high', // ⭐ NEW
        'assigned_to' => 'nullable|exists:users,id',
    ]);

    $ticket->update($validated);

    return redirect()->route('tickets.show', $ticket->id)
        ->with('success', 'Ticket updated successfully.');
}

}