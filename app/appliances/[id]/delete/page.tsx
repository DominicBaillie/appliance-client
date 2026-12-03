
'use client';

import Link from "next/link";
import { useRouter } from "next/navigation";

type Props = {
    id: string;
};

export default function DeleteExerciseButton({ id }: Props) {
    const router = useRouter();

    async function handleDelete() {
        if (!window.confirm("Confirm Delete")) {
            return;
        }
        const apiDomain: string = 'https://appliance-client.onrender.com'
        try {
            const res: Response = await fetch(`https://applianceserver.onrender.com/api/v1/appliances/${id}`, {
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
