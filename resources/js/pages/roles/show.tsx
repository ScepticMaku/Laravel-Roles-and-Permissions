import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from '@/components/ui/badge';
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import AppLayout from "@/layouts/app-layout";
import { BreadcrumbItem } from "@/types";
import { Head, Link, useForm } from "@inertiajs/react";
import { CircleAlert } from "lucide-react";

const breadCrumbs: BreadcrumbItem[] = [
    {
        title: 'Role Info',
        href: 'roles/show',
    },
];

interface Role {
    id: number,
    name: string,
    description: string,
}

interface Permission {
    label: string,
}

interface Props {
    role: Role,
    permissions: Permission
}

export default function Show({ role, permissions }: Props) {

    const { data, setData, errors } = useForm({
        name: role.name,
        description: role.description,
    });

    return (
        <AppLayout breadcrumbs={breadCrumbs}>
            <Head title="Role Info" />
            <div>
                <Link href={route('roles.index')}><Button>Back</Button></Link>
            </div>
            <div>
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
                    <Input disabled placeholder="Role Label" value={data.name} onChange={(e) => setData('name', e.target.value)} />
                </div>
                <div>
                    <Label htmlFor="role description">Description</Label>
                    <Textarea disabled placeholder="Role Description" value={data.description} onChange={(e) => setData('description', e.target.value)} />
                </div>
            </div >
            <div>
                <Label>Permissions</Label>
            </div>
            <div>
                {permissions.map((permission) => (
                    <Badge variant="secondary">{permission.label}</Badge>
                ))}
            </div>
        </AppLayout >
    );
}
