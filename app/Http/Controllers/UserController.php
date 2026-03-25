<?php

namespace App\Http\Controllers;

use App\Models\User;
use Inertia\Inertia;
use Illuminate\Http\Request;

class UserController extends Controller
{
    public function index()
    {
        if(!auth()->user()->isAdmin()){
            abort(403);
        }

        $users = User::select('id','name','email','role')->get();

        return Inertia::render('Users/Index',[
            'users'=>$users
        ]);
    }

    public function updateRole(Request $request, User $user)
    {
        if(!auth()->user()->isAdmin()){
            abort(403);
        }

        $request->validate([
            'role'=>'required|in:admin,user,viewer'
        ]);

        $user->update([
            'role'=>$request->role
        ]);

        return back()->with('success','Role updated');
    }
}