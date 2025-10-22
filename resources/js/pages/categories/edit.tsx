import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import AppLayout from "@/layouts/app-layout";
import { BreadcrumbItem } from "@/types";
import { Head, Link, useForm } from "@inertiajs/react";
import { CircleAlert } from "lucide-react";

const breadCrumbs: BreadcrumbItem[] = [
    {
        title: 'Edit a Category',
        href: 'categories/edit',
    },
];

interface Product {
    id: number,
    name: string,
    description: string,
}

interface Props {
    product: Product;
}

export default function Edit({ category }: Props) {

    const { data, setData, put, errors } = useForm({
        name: category.name,
        price: category.price,
        description: category.description,
    });

    const handleUpdate = (e: React.FormEvent) => {
        e.preventDefault();
        put(route('categories.update', category.id));
    }

    return (
        <AppLayout breadcrumbs={breadCrumbs}>
            <Head title="Edit a Category" />
            <div>
                <Link href={route('categories.index')}><Button>Back</Button></Link>
            </div>
            <div>
                <form onSubmit={handleUpdate}>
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
                        <Label htmlFor="category name">Name</Label>
                        <Input placeholder="Category Name" value={data.name} onChange={(e) => setData('name', e.target.value)} />
                    </div>
                    <div>
                        <Label htmlFor="category description">Description</Label>
                        <Textarea placeholder="Category Description" value={data.description} onChange={(e) => setData('description', e.target.value)} />
                    </div>
                    <Button type="submit">Submit Changes</Button>
                </form>
            </div>
        </AppLayout>
    );
}
