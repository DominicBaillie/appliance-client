'use client';
import Link from "next/link";

type Props = {
    id: string;
};

export function DeleteApplianceButton({ id }: Props) {

    async function handleDelete() {
        if (!window.confirm("Confirm Delete")) {
            return;
        }
        try {
            await fetch(`https://applianceserver.onrender.com/api/v1/appliances/${id}`, {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json'
                }
            });
        } 
        catch (error) {
            console.log(error);
        }
    }

    return (
        <button className="deleteButton" type="button"onClick={handleDelete}>Delete</button>
    );
}
export default function EditDeleteButtons({ id }: Props) {
    return (
        <>
            <Link href={`/appliances/${id}/edit`} className="button">Edit</Link>
            {/* <Link href={`/appliances/${id}/delete`} className="deleteButton">Delete</Link> */}
            <DeleteApplianceButton id={id} />
        </>
    );
}
