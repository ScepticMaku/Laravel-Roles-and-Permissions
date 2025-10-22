import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import AppLayout from "@/layouts/app-layout";
import { BreadcrumbItem } from "@/types";
import { Head, Link, useForm, usePage } from "@inertiajs/react";
import { Checkbox } from "@/components/ui/checkbox";
import { CircleAlert } from "lucide-react";

const breadCrumbs: BreadcrumbItem[] = [
    {
        title: 'Edit a Role',
        href: 'roles/edit',
    },
];


export default function Edit({ role, rolePermissions, permissions }) {

    console.log(rolePermissions);

    const { data, setData, put, processing, errors } = useForm({
        label: role.label,
        description: role.description,
        permissions: rolePermissions || [],
    });

    function handleCheckboxChange(permissionName, checked) {
        if (checked) {
            setData("permissions", [...data.permissions, permissionName]);
        } else {
            setData("permissions", data.permissions.filter(name => name !== permissionName));
        }
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(route('roles.update', role.id));
    }

    return (
        <AppLayout breadcrumbs={breadCrumbs}>
            <Head title="Update a Role" />
            <div>
                <Link href={route('roles.index')}><Button>Back</Button></Link>
            </div>
            <div>
                <form onSubmit={handleSubmit}>
                    {Object.keys(errors).length > 0 && (
                        <Alert variant="destructive">
                            <CircleAlert />
                            <AlertTitle>Error!</AlertTitle>
                            <AlertDescription>
                                <ul>
                                    {Object.entries(errors).map(([key, message]) => (
                                        <li key={key}>{message as string}</li>
                                    ))}
                                </ul>
                            </AlertDescription>
                        </Alert>
                    )}
                    <div>
                        <Label htmlFor="role label">Role Label (ex. Admin)</Label>
                        <Input placeholder="Role Label" value={data.label} onChange={(e) => setData('label', e.target.value)} />
                    </div>
                    <div>
                        <Label htmlFor="role description">Description</Label>
                        <Textarea placeholder="Role Description" value={data.description} onChange={(e) => setData('description', e.target.value)} />
                    </div>
                    <div>
                        <Label>Permissions</Label>
                    </div>
                    <div>
                        {permissions.map((permission) => (
                            <div className='space-x-2'>
                                <Checkbox
                                    id={permission.name}
                                    value={permission.name}
                                    checked={data.permissions.includes(permission.name)}
                                    onCheckedChange={(e) => handleCheckboxChange(permission.name, e)}
                                />
                                <Label key={permission.label}>{permission.label}</Label>
                            </div>
                        ))}
                    </div>
                    <Button type="submit">Save changes</Button>
                </form>
            </div >
        </AppLayout >
    );
}
