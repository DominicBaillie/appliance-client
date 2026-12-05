'use client';
import { Appliance } from "@/app/types/appliance";
import { useForm } from "react-hook-form";

interface FormData {
    name: string;
    brand: string;
    id: number;
}

type Props = {
    id: string;
    appliance: Appliance;
}

export default function EditExerciseForm({ id, appliance }: Props) {
    const { register, handleSubmit, formState: { errors, isSubmitSuccessful }} = useForm<FormData>({
        defaultValues: {
            name: appliance.name,
            brand: appliance.brand,
            id: Number(appliance.applianceID)
        }
    });

    
    const onSubmit = async (data: FormData) => {
        try {
            const payload = {
                name: data.name,
                brand: data.brand,
                applianceID: data.id
            };

            const res = await fetch(`https://applianceserver.onrender.com/api/v1/appliances/${id}`,
                {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(payload)
                }
            );

            console.log(res.status);

            if (!res.ok) {
                throw new Error(`Update failed: ${res.status}`);
            }

            console.log('Appliance Successfully Updated');

        } catch (error) {
            console.error(error);
            throw error;
        }
    };

};


