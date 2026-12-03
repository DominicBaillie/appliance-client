export const instant = false;  // don't try pre-rendering
import { Appliance } from "@/app/types/appliance";
export default async function ApplianceDetails({ params }: { params: { id: string }}) {
    const NEXT_PUBLIC_API_DOMAIN = 'https://appliance-client.onrender.com/';
    const { id } = await params;
    const apiDomain: string = process.env.NEXT_PUBLIC_API_DOMAIN!;
    const res: Response = await fetch(`${apiDomain}/appliances/${id}`);
    const appliance: Appliance = await res.json();

    if (!res.ok) {
        return (
            <main>
                <h1>Appliance Not Found</h1>
            </main>
        );
    }

    return (
        <main>
            <h1>Appliance Details</h1>
            <h3>ID: {appliance.applianceID}</h3>
            <h2>{appliance.name}</h2>
            <h3>brand: {appliance.brand}</h3>
            <h3>{new Date(appliance.date).toLocaleDateString()}</h3>
            <h4>serial: {appliance._id}</h4>
        </main>
    );
};