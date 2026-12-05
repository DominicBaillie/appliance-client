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
                throw new Error(`Update Failed: ${res.status}`);
            }
            console.log('Appliance Successfully Updated');
        } 
        catch (error) {
            console.error(error);
            throw error;
        }
    };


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


