import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import AppLayout from "@/layouts/app-layout";
import { BreadcrumbItem } from "@/types";
import { Head, Link, useForm, usePage } from "@inertiajs/react";
import { Checkbox } from "@/components/ui/checkbox";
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
        title: 'Add a new User',
        href: 'users/create',
    },
];


export default function Create({ roles }) {

    const { data, setData, post, processing, errors } = useForm({
        name: '',
        email: '',
        password: '',
        confirm_password: '',
        roles: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('users.store'));
    }

    return (
        <AppLayout breadcrumbs={breadCrumbs}>
            <Head title="Add a new User" />
            <div>
                <Link href={route('users.index')}><Button>Back</Button></Link>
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
                        <Label htmlFor="user name">Full Name</Label>
                        <Input placeholder="Enter Full Name" value={data.name} onChange={(e) => setData('name', e.target.value)} />
                    </div>
                    <div>
                        <Label htmlFor="user email">Email</Label>
                        <Input placeholder="Enter Email" value={data.email} onChange={(e) => setData('email', e.target.value)} />
                    </div>
                    <div>
                        <Label htmlFor="user password">Password</Label>
                        <Input type="password" placeholder="Enter Password" value={data.password} onChange={(e) => setData('password', e.target.value)} />
                    </div>
                    <div>
                        <Label htmlFor="user confirm">Confirm Password</Label>
                        <Input type="password" placeholder="Confirm Password" value={data.confirm_password} onChange={(e) => setData('confirm_password', e.target.value)} />
                    </div>
                    <div>
                        <Label>Roles</Label>
                    </div>
                    <div>
                        <Select value={data.roles || ''} onValueChange={(e) => setData('roles', e)}>
                            <SelectTrigger className="w-[180px]">
                                <SelectValue placeholder="Roles" />
                            </SelectTrigger>
                            <SelectContent>
                                {roles.map((role) => (
                                    <SelectItem value={role.name} key={role.name}>{role.label}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>

                    </div>
                    <Button type="submit">Add User</Button>
                </form>
            </div >
        </AppLayout >
    );
}
