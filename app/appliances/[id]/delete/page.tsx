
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
        const apiDomain: string = 'http://localhost:4000/api/v1/appliances/'
        try {
            const res: Response = await fetch(`http://localhost:4000/api/v1/appliances/${id}`, {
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
