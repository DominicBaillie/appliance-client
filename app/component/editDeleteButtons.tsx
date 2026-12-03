'use client';
import Link from "next/link";

type Props = {
    id: string;
};

export default function EditDeleteButtons({ id }: Props) {
    return (
        <>
            <Link href={`/appliances/${id}/edit`} className="button">Edit</Link>
            <Link href={`/appliances/${id}/delete`} className="deleteButton">Delete</Link>
        </>
    );
}
