
'use client';

import Link from "next/link";
import { useRouter } from "next/navigation";

type Props = {
    id: string;
};

export default function DeleteExerciseButton({ id }: Props) {
    const NEXT_PUBLIC_API_DOMAIN = 'https://appliance-client.onrender.com/';
    const router = useRouter();

    async function handleDelete() {
        if (!window.confirm("Confirm Delete")) {
            return;
        }

        const apiDomain = process.env.NEXT_PUBLIC_API_DOMAIN;

        try {
            const res = await fetch(`${apiDomain}/appliances/${id}`, {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json'
                }
            });
            router.push('/appliances');
            router.refresh();
        } 
        catch (error) {
            console.log(error);
        }
    }
}
