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
import { hasPermission } from '@/utils/authorization';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Permissions',
        href: '/permissions',
    },
];

interface Permission {
    id: number,
    module: string,
    name: string,
    label: string,
    description: string,
    is_active: boolean,
    guard_name: string,
}

interface PageProps {
    flash: {
        message?: string
    },
    permissions: Permission[]
}

export default function Index() {

    const { auth } = usePage().props as any;
    const { permissions, flash } = usePage().props as PageProps;
    const userPermissions = auth.permissions;
    const permissionNames = userPermissions.map(permission => permission.name);
    const { processing, delete: destroy } = useForm();

    const handleDelete = (id: number, name: string) => {
        if (confirm(`Do you want to delete a permission - ${id}, ${name}`)) {
            destroy(route('permissions.destroy', id));
        }
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <div className='m-4'>
            </div>
            <Head title="Permissions" />
            <div className='m-4'>
                {hasPermission(permissionNames, 'create-permission') && (
                    <Link href={route('permissions.create')}><Button>Add a Permission</Button></Link>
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
            {permissions.length > 0 && (
                <div className='m-4'>
                    <Table>
                        <TableCaption>A list of Permissions.</TableCaption>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-[100px]">ID</TableHead>
                                <TableHead>Label</TableHead>
                                <TableHead>Module</TableHead>
                                <TableHead>Description</TableHead>
                                <TableHead className="text-center">Action</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {permissions.map((permission) => (
                                <TableRow>
                                    <TableCell className="font-medium">{permission.id}</TableCell>
                                    <TableCell>{permission.label}</TableCell>
                                    <TableCell className="capitalize">{permission.module}</TableCell>
                                    <TableCell>{permission.description}</TableCell>
                                    <TableCell className="text-center space-x-2">
                                        {hasPermission(permissionNames, 'show-permission') && (
                                            <Link href={route('permissions.show', permission.id)}>
                                                <Button className='bg-amber-600 hover:bg-amber-700'>View</Button>
                                            </Link>
                                        )}
                                        {hasPermission(permissionNames, 'edit-permission') && (
                                            <Link href={route('permissions.edit', permission.id)}>
                                                <Button className='bg-slate-600 hover:bg-slate-700'>Edit</Button>
                                            </Link>
                                        )}
                                        {hasPermission(permissionNames, 'delete-permission') && (
                                            <Button disabled={processing} onClick={() => handleDelete(permission.id, permission.module)} className="bg-red-500 hover:bg-red-700">Delete</Button>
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
