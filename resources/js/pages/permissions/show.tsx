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
        title: 'Permission Info',
        href: 'permissions/show',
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

export default function Show({ permission }: Props) {

    const { data, setData, post, processing, errors } = useForm({
        module: permission.module,
        label: permission.label,
        description: permission.description,
    });

    return (
        <AppLayout breadcrumbs={breadCrumbs}>
            <Head title="Permission Info" />
            <div>
                <Link href={route('permissions.index')}><Button>Back</Button></Link>
            </div>
            <div>
                <div>
                    <Select disabled value={data.module || ''} onValueChange={(e) => setData('module', e)}>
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
                    <Label htmlFor="permission label">Permission Label</Label>
                    <Input disabled placeholder="Permission Label" value={data.label} onChange={(e) => setData('label', e.target.value)} />
                </div>
                <div>
                    <Label htmlFor="category description">Description</Label>
                    <Textarea disabled placeholder="Category Description" value={data.description} onChange={(e) => setData('description', e.target.value)} />
                </div>
            </div>
        </AppLayout >
    );
}
