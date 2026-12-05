'use client';

import { Appliance } from "@/app/types/appliance";
import { useForm,  Controller } from "react-hook-form";

interface FormData {
    name: string;
    brand: string;
    id: number;
}

export default function CreateAppliance() {
    // set up react-hook-form
    const { register, handleSubmit, formState: { errors, isSubmitSuccessful }} = useForm<FormData>({
        defaultValues: {
            name: '',
            brand: '',
            id: 0
        }
    });

    const onSubmit = async (data:FormData) => {
        // console.log(`Submitted: `, data);

        try {
            const payload = {
                name: data.name,
                brand: data.brand,
                id: data. id
            };
            const apiDomain: string = 'https://applianceserver.onrender.com/api/v1';
            const res: Response = await fetch(`${apiDomain}/appliances`, {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify(payload)
        });
        }
        catch (error: unknown){
            console.log(error);
        }
    }

    return (
        <main>
            <h1>Appliance Details</h1>
            {isSubmitSuccessful && <p className="success">Appliance Created</p>}
            <form onSubmit={handleSubmit(onSubmit)}>
                <fieldset>
                    <label htmlFor="id">ID:</label>
                    <input type="number" min="1" {...register("id", { required: "ID is required" })} />
                    {errors.id && <span className="error">{errors.id.message}</span>}
                </fieldset>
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
                <button>Save</button>
            </form>
        </main>
    );
};