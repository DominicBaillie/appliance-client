'use client';

import { Appliance } from "@/app/types/appliance";
import { useForm,  Controller } from "react-hook-form";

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
    // set up react-hook-form, populating default values from exercise prop passed from parent page
    const { register, handleSubmit, formState: { errors, isSubmitSuccessful }} = useForm<FormData>({
        defaultValues: {
            name: appliance.name,
            brand: appliance.brand,
            id: appliance.applianceID
        }
    });

    const onSubmit = async (data:FormData) => {

        try {
            const payload = {
                name: data.name,
                brand: data.brand,
                id: data.id
            };

            const apiDomain: string = process.env.NEXT_PUBLIC_API_DOMAIN!;

            const res: Response = await fetch(`${apiDomain}/appliances/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            const apiResponse = await res.json();
            console.log(apiResponse);
        }
        catch (error: unknown) {
            console.log(error);
        }
    }

    return (
        <>
            {isSubmitSuccessful && <p className="success">Appliance Updated</p>}
            <form onSubmit={handleSubmit(onSubmit)}>
                <fieldset>
                    <label htmlFor="name">Name:</label>
                    <input {...register("name", { required: "Name is required" })} />
                    {errors.name && <span className="error">{errors.name.message}</span>}
                </fieldset>
                <fieldset>
                    <label htmlFor="brand">Brand:</label>
                    <input {...register("brand", { required: "Brand is required" })} />
                    {errors.brand && <span className="error">{errors.brand.message}</span>}
                </fieldset>
                <fieldset>
                    <label htmlFor="id">ID:</label>
                    <input type="number" min="1" {...register("id", { required: "ID is required" })} />
                    {errors.id && <span className="error">{errors.id.message}</span>}
                </fieldset>
                <button>Save</button>
            </form>
        </>
    );
};
