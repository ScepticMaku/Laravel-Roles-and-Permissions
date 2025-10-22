<?php

namespace App\Http\Controllers;

use App\Http\Requests\UserRequest;
use App\Models\Role;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Inertia\Inertia;

class UserController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $authUser = Auth::user();
        $authUserRole = $authUser->roles->first()?->name;
        $userQuery = User::with("roles")->latest();

        if(!in_array($authUserRole, ['super-admin', 'admin', 'editor', 'user'])) {
            abort(403, 'Unauthorized Access Prevented');
        }

        if($authUserRole === 'admin') {
            $userQuery->whereDoesntHave('roles', function($q) {
                $q->where('name', 'super-admin');
            });
        } elseif($authUserRole === 'editor') {
            $userQuery->whereDoesntHave('roles', function($q) {
                $q->where('name',['editor', 'user']);
            });
        } elseif($authUserRole === 'user') {
            $userQuery->whereDoesntHave('roles', function($q) {
                $q->where('name',['user']);
            });
        }

        $users = $userQuery->get();

        return Inertia::render('users/index', [
            'users' => $users
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        $authUser = Auth::user();
        $authUserRole = $authUser->roles->first()?->name;
        $rolesQuery = Role::query();

        if($authUserRole === 'super-admin') {
            $rolesQuery->whereIn('name', ['super-admin', 'admin', 'editor', 'user']);
        } elseif($authUserRole === 'admin') {
            $rolesQuery->whereIn('name', ['admin', 'editor', 'user']);
        } elseif($authUserRole === 'editor') {
            $rolesQuery->whereIn('name', ['editor', 'user']);
        } else {
            $rolesQuery->whereIn('name', ['user']);
        }

        $roles = $rolesQuery->get();

        return Inertia::render('users/create', [
            'roles' => $roles
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(UserRequest $request)
    {
        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password),
        ]);

        if($user) {
            $user->syncRoles($request->roles);

            return redirect()->route('users.index')->with('message', 'User successfully added!');
        }
            return redirect()->back()->with('message', 'User creation failed.');

    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $user = User::find($id);
        $userRole = $user->roles()->get();
        $roles = Role::get();
        return Inertia::render('users/show', [
            'user' => $user,
            'userRole' => $userRole,
            'roles' => $roles
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        $user = User::find($id);
        $userRole = $user->roles()->get();

        $authUser = Auth::user();
        $authUserRole = $authUser->roles->first()?->name;
        $rolesQuery = Role::query();

        if($authUserRole === 'super-admin') {
            $rolesQuery->whereIn('name', ['super-admin', 'admin', 'editor', 'user']);
        } elseif($authUserRole === 'admin') {
            $rolesQuery->whereIn('name', ['admin', 'editor', 'user']);
        } elseif($authUserRole === 'editor') {
            $rolesQuery->whereIn('name', ['editor', 'user']);
        } else {
            $rolesQuery->whereIn('name', ['user']);
        }

        $roles = $rolesQuery->get();


        return Inertia::render('users/edit', [
            'user' => $user,
            'userRole' => $userRole,
            'roles' => $roles
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UserRequest $request, string $id)
    {
$user = User::find($id);

        if($user) {
            $user->name = $request->name;
            $user->email = $request->email;

            $user->syncRoles($request->roles);

            return redirect()->route('users.index')->with('message', 'User successfully updated!');
        }
        return redirect()->back()->with('message', 'User update failed.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        User::destroy($id);
        return redirect()->route('users.index')->with('message', 'User successfully deleted!');
    }
}
