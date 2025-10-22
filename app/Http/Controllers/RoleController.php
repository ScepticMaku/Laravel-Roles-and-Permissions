<?php

namespace App\Http\Controllers;

use App\Http\Requests\RoleRequest;
use App\Models\Permission as ModelsPermission;
use Illuminate\Support\Str;
use App\Models\Role;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Spatie\Permission\Models\Permission;

class RoleController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $roles = Role::latest()->with("permissions")->get();
        return Inertia::render('roles/index', [
            'roles' => $roles,
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        $permissions = Permission::get();
        return Inertia::render('roles/create', [
            'permissions' => $permissions,
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(RoleRequest $request)
    {
        $role = Role::create([
            'label' => $request->label,
            'name' => Str::slug($request->label),
            'description' => $request->description,
        ]);

        if($role) {
            $role->syncPermissions($request->permissions);
            return redirect()->route('roles.index')->with('message', 'Role successfully added!');
        }
        return redirect()->back()->with('message', 'Failed to add a role.');
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $role = Role::find($id);
        $permissions = $role->permissions()->get();
        return Inertia::render('roles/show', [
            'role' => $role,
            'permissions' => $permissions,
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        $role = Role::find($id);
        $permissions = Permission::get();
        return Inertia::render('roles/edit', [
            'role' => $role,
            'rolePermissions' => $role->permissions()->pluck("name"),
            'permissions' => $permissions,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(RoleRequest $request, Role $role)
    {
        if($role) {
        $role->label = $request->label;
        $role->name = Str::slug($request->label);
        $role->description = $request->description;
        }


        if($role) {
            $role->label = $request->label;
            $role->name = Str::slug($request->label);
            $role->description = $request->description;

            $role->save();

            $role->syncPermissions($request->permissions);
            return redirect()->route('roles.index')->with('message', 'Role successfully updated!');
        }
        return redirect()->back()->with('message', 'Failed to update a role.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        Role::destroy($id);
        return redirect()->route('roles.index')->with('message', 'Role removed succesfully!');
    }
}
