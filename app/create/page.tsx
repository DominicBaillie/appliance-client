'use client';

import { Appliance } from "@/app/types/appliance";
import { APDetails } from "@/app/types/appliance";
import { useForm,  Controller } from "react-hook-form";

interface FormData {
    name: string;
    brand: string;
    applianceID: number;
    desc: string;
    details: APDetails;
}
export default function CreateAppliance() {
    // set up react-hook-form
    const { register, handleSubmit, formState: { errors, isSubmitSuccessful }} = useForm<FormData>({
        defaultValues: {
            name: '',
            brand: '',
            applianceID: 0,
            desc: '',
            details: {
                weight: 0,
                height: 0,
                width: 0,
                cost: 0,
                condition: ''
            }
        }
    });

    const onSubmit = async (data:FormData) => {
        // console.log(`Submitted: `, data);

        try {
            const payload = {
                name: data.name,
                brand: data.brand,
                applianceID: data.applianceID,
                desc: data.desc,
                details: { ...data.details,
                    condition: data.details.condition.toLocaleLowerCase()
                }
            };
            const apiDomain: string = 'https://applianceserver.onrender.com/api/v1';
            const res: Response = await fetch(`${apiDomain}/appliances/`, {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify(payload)
            });
            if (!res.ok) {
                throw new Error(`Failed to Create: ${res.status}`);
            }
        } catch (error: unknown) {
            console.log(error);
            setSubmitError("Failed to create appliance");
            throw error;
        }
    }

    return (
        <main>
            <h1>Appliance Details</h1>
            {isSubmitSuccessful && <p className="success">Appliance Created</p>}
            <form onSubmit={handleSubmit(onSubmit)}>
                <fieldset>
                    <label htmlFor="applianceID">ID:</label>
                    <input id="applianceID" type="number" min="1" {...register("applianceID", { required: "ID is required" })} />
                    {errors.applianceID && <span className="error">{errors.applianceID.message}</span>}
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
                <fieldset>
                    <label htmlFor="desc">Description:</label>
                    <input {...register("desc")} />
                </fieldset>
                <h2>Details</h2>
                <fieldset>
                    <label htmlFor="weight">Weight (lb):</label>
                    <input type="number" step="0.01" {...register("details.weight")} />
                </fieldset>
                <fieldset>
                    <label htmlFor="height">Height (cm):</label>
                    <input type="number" step="0.01" {...register("details.height")} />
                </fieldset>
                <fieldset>
                    <label htmlFor="width">Width (cm):</label>
                    <input type="number" step="0.01" {...register("details.width")} />
                </fieldset>
                <fieldset>
                    <label htmlFor="cost">Cost ($):</label>
                    <input type="number" step="0.01" {...register("details.cost")} />
                </fieldset>
                <fieldset>
                    <label htmlFor="condition">Condition:</label>
                    <input {...register("details.condition")} />
                </fieldset>
                <button>Save</button>
            </form>
        </main>
    );
};

function setSubmitError(arg0: string) {
    throw new Error("Function not implemented.");
}
