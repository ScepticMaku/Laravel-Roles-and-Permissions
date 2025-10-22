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
        title: 'Add a new Permission',
        href: 'permissions/create',
    },
];

export default function Create() {

    const { data, setData, post, processing, errors } = useForm({
        module: '',
        label: '',
        description: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('permissions.store'));
    }

    return (
        <AppLayout breadcrumbs={breadCrumbs}>
            <Head title="Add a new Permission" />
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
                                <SelectItem value="permissions" key="permissions">Permissions</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <div>
                        <Label htmlFor="permission label">Permission Label (ex. Create User)</Label>
                        <Input placeholder="Permission Label" value={data.label} onChange={(e) => setData('label', e.target.value)} />
                    </div>
                    <div>
                        <Label htmlFor="permission description">Description</Label>
                        <Textarea placeholder="Role Description" value={data.description} onChange={(e) => setData('description', e.target.value)} />
                    </div>
                    <Button type="submit">Add Permission</Button>
                </form>
            </div >
        </AppLayout >
    );
}
