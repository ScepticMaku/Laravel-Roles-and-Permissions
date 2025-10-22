import AppLayout from '@/layouts/app-layout';
import { Megaphone } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { type BreadcrumbItem } from '@/types';
import { Button } from '@/components/ui/button';
import { Head, Link, usePage, useForm } from '@inertiajs/react';
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { Badge } from '@/components/ui/badge';
import { hasPermission } from '@/utils/authorization';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Users',
        href: '/users',
    },
];

interface PageProps {
    flash: {
        message?: string
    },
}

export default function Index({ users }) {

    const { auth } = usePage().props as any;
    const roles = auth.roles;
    const permissions = auth.permissions;
    const permissionName = permissions.map(permission => permission.name);
    const { flash } = usePage().props as PageProps;
    const { processing, delete: destroy } = useForm();

    const handleDelete = (id: number, label: string) => {
        if (confirm(`Do you want to delete a role - ${id}, ${label}`)) {
            destroy(route('users.destroy', id));
        }
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <div className='m-4'>
            </div>
            <Head title="Users" />
            <div className='m-4'>
                {hasPermission(permissionName, 'create-user') && (
                    <Link href={route('users.create')}><Button>Add a User</Button></Link>
                )}
            </div>
            <div className='m-4'>
                <div>
                    {flash.message && (
                        <Alert>
                            <Megaphone className='h-4 w-4' />
                            <AlertTitle>Notification!</AlertTitle>
                            <AlertDescription>
                                {flash.message}
                            </AlertDescription>
                        </Alert>
                    )}
                </div>
            </div>
            {users.length > 0 && (
                <div className='m-4'>
                    <Table>
                        <TableCaption>A list of Users.</TableCaption>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-[100px]">ID</TableHead>
                                <TableHead>User Name</TableHead>
                                <TableHead>Email</TableHead>
                                <TableHead>Roles</TableHead>
                                <TableHead className="text-center">Action</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {users.map(({ id, name, email, roles }) => (
                                <TableRow>
                                    <TableCell className="font-medium">{id}</TableCell>
                                    <TableCell>{name}</TableCell>
                                    <TableCell>{email}</TableCell>
                                    <TableCell>
                                        {roles.map((role) => (
                                            <Badge>{role.label}</Badge>
                                        ))}
                                    </TableCell>
                                    <TableCell className="text-center space-x-2">
                                        {hasPermission(permissionName, 'view-user') && (
                                            <Link href={route('users.show', id)}>
                                                <Button className='bg-amber-600 hover:bg-amber-700'>View</Button>
                                            </Link>
                                        )}
                                        {hasPermission(permissionName, 'edit-user') && (
                                            <Link href={route('users.edit', id)}>
                                                <Button className='bg-slate-600 hover:bg-slate-700'>Edit</Button>
                                            </Link>
                                        )}
                                        {hasPermission(permissionName, 'delete-user') && (
                                            <Button disabled={processing} onClick={() => handleDelete(id, name)} className="bg-red-500 hover:bg-red-700">Delete</Button>
                                        )}
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            )}
        </AppLayout>
    );
}
