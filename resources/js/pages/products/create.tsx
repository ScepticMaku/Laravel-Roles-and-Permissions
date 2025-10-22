import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { toast } from "sonner";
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
        title: 'Add a new Product',
        href: 'products/create',
    },
];

export default function Create() {

    const { data, setData, post, errors } = useForm({
        name: '',
        price: '',
        description: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('products.store'));
        toast.success('product created successfully');
    }

    return (
        <AppLayout breadcrumbs={breadCrumbs}>
            <Head title="Add a new Product" />
            <div>
                <Link href={route('products.index')}><Button>Back</Button></Link>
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
                        <Label htmlFor="product name">Name</Label>
                        <Input placeholder="Product Name" value={data.name} onChange={(e) => setData('name', e.target.value)} />
                    </div>
                    <div>
                        <Label htmlFor="product price">Price</Label>
                        <Input placeholder="Product Price" value={data.price} onChange={(e) => setData('price', e.target.value)} />
                    </div>
                    <div>
                        <Label htmlFor="product description">Description</Label>
                        <Textarea placeholder="Product Description" value={data.description} onChange={(e) => setData('description', e.target.value)} />
                    </div>
                    <Button type="submit">Add Product</Button>
                </form>
            </div>
        </AppLayout>
    );
}
