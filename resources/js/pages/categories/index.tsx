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
        title: 'Categories',
        href: '/categories',
    },
];

interface Category {
    id: number,
    name: string,
    description: string,
}

interface PageProps {
    flash: {
        message?: string
    },
    categories: Category[]
}

export default function Index() {

    const { auth } = usePage().props as any;
    const permissions = auth.permissions;
    const permissionNames = permissions.map(permission => permission.name);
    const { categories, flash } = usePage().props as PageProps;
    const { processing, delete: destroy } = useForm();

    const handleDelete = (id: number, name: string) => {
        if (confirm(`Do you want to delete a product - ${id}, ${name}`)) {
            destroy(route('categories.destroy', id));
        }
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Categories" />
            <div className='m-4'>
                {hasPermission(permissionNames, 'create-category') && (
                    <Link href={route('categories.create')}><Button>Create a Category</Button></Link>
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
            {categories.length > 0 && (
                <div className='m-4'>
                    <Table>
                        <TableCaption>A list of Categories.</TableCaption>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-[100px]">ID</TableHead>
                                <TableHead>Name</TableHead>
                                <TableHead>Description</TableHead>
                                <TableHead className="text-center">Action</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {categories.map((category) => (
                                <TableRow>
                                    <TableCell className="font-medium">{category.id}</TableCell>
                                    <TableCell>{category.name}</TableCell>
                                    <TableCell>{category.description}</TableCell>
                                    <TableCell className="text-center space-x-2">
                                        {hasPermission(permissionNames, 'edit-category') && (
                                            <Link href={route('categories.edit', category.id)}>
                                                <Button className='bg-slate-600 hover:bg-slate-700'>Edit</Button>
                                            </Link>
                                        )}
                                        {hasPermission(permissionNames, 'delete-permission') && (
                                            <Button disabled={processing} onClick={() => handleDelete(category.id, category.name)} className="bg-red-500 hover:bg-red-700">Delete</Button>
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
