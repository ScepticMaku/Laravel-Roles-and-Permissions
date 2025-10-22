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
        title: 'Roles',
        href: '/roles',
    },
];

interface PageProps {
    flash: {
        message?: string
    },
}

export default function Index({ roles }) {

    const { flash } = usePage().props as PageProps;
    const { auth } = usePage().props as any;
    const permissions = auth.permissions;
    const permissionNames = permissions.map(permission => permission.name);
    const { processing, delete: destroy } = useForm();

    const handleDelete = (id: number, label: string) => {
        if (confirm(`Do you want to delete a role - ${id}, ${label}`)) {
            destroy(route('roles.destroy', id));
        }
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <div className='m-4'>
            </div>
            <Head title="Roles" />
            <div className='m-4'>
                {hasPermission(permissionNames, 'create-role') && (
                    <Link href={route('roles.create')}><Button>Add a Role</Button></Link>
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
            {roles.length > 0 && (
                <div className='m-4'>
                    <Table>
                        <TableCaption>A list of Roles.</TableCaption>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-[100px]">ID</TableHead>
                                <TableHead>Name</TableHead>
                                <TableHead>Description</TableHead>
                                <TableHead>Permissions</TableHead>
                                <TableHead className="text-center">Action</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {roles.map(({ id, label, description, permissions }) => (
                                <TableRow>
                                    <TableCell className="font-medium">{id}</TableCell>
                                    <TableCell>{label}</TableCell>
                                    <TableCell>{description}</TableCell>
                                    <TableCell className="flex flex-wrap gap-1">
                                        {permissions.map((permission) => (
                                            <Badge variant="secondary">{permission.label}</Badge>
                                        ))}
                                    </TableCell>
                                    <TableCell className="text-center space-x-2">
                                        {hasPermission(permissionNames, 'show-role') && (
                                            <Link href={route('roles.show', id)}>
                                                <Button className='bg-amber-600 hover:bg-amber-700'>View</Button>
                                            </Link>
                                        )}
                                        {hasPermission(permissionNames, 'edit-role') && (
                                            <Link href={route('roles.edit', id)}>
                                                <Button className='bg-slate-600 hover:bg-slate-700'>Edit</Button>
                                            </Link>
                                        )}
                                        {hasPermission(permissionNames, 'delete-role') && (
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
