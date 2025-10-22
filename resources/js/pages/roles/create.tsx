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
        title: 'Add a new Role',
        href: 'roles/create',
    },
];


export default function Create({ permissions }) {

    const { data, setData, post, processing, errors } = useForm({
        label: '',
        description: '',
        permissions: [],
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
        post(route('roles.store'));
    }

    return (
        <AppLayout breadcrumbs={breadCrumbs}>
            <Head title="Add a new Role" />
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
                                    onCheckedChange={(e) => handleCheckboxChange(permission.name, e)}
                                />
                                <Label key={permission.label}>{permission.label}</Label>
                            </div>
                        ))}
                    </div>
                    <Button type="submit">Add Role</Button>
                </form>
            </div >
        </AppLayout >
    );
}
