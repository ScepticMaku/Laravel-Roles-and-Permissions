import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import AppLayout from "@/layouts/app-layout";
import { BreadcrumbItem } from "@/types";
import { Head, Link, useForm } from "@inertiajs/react";
import { CircleAlert } from "lucide-react";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"

const breadCrumbs: BreadcrumbItem[] = [
    {
        title: 'Edit a Permission',
        href: 'permissions/edit',
    },
];

interface Permission {
    id: number,
    module: string,
    label: string,
    description: string
}

interface Props {
    permission: Permission,
}

export default function Edit({ permission }: Props) {

    const { data, setData, put, processing, errors } = useForm({
        module: permission.module,
        label: permission.label,
        description: permission.description,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(route('permissions.update', permission.id));
    }

    return (
        <AppLayout breadcrumbs={breadCrumbs}>
            <Head title="Edit a Permission" />
            <div>
                <Link href={route('permissions.index')}><Button>Back</Button></Link>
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
                        <Select value={data.module || ''} onValueChange={(e) => setData('module', e)}>
                            <SelectTrigger className="w-[180px]">
                                <SelectValue placeholder="Module" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="categories" key="categories">Categories</SelectItem>
                                <SelectItem value="products" key="products">Products</SelectItem>
                                <SelectItem value="users" key="users">Users</SelectItem>
                                <SelectItem value="roles" key="roles">Roles</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <div>
                        <Label htmlFor="permission label">Permission Label (ex. Create User)</Label>
                        <Input placeholder="Permission Label" value={data.label} onChange={(e) => setData('label', e.target.value)} />
                    </div>
                    <div>
                        <Label htmlFor="category description">Description</Label>
                        <Textarea placeholder="Category Description" value={data.description} onChange={(e) => setData('description', e.target.value)} />
                    </div>
                    <Button type="submit">Save Changes</Button>
                </form>
            </div >
        </AppLayout >
    );
}
