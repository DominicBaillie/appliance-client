export const instant = false;  // don't try pre-rendering
import { Appliance } from "@/app/types/appliance";
import { APDetails } from "@/app/types/appliance";
export default async function ApplianceDetails({ params }: { params: { id: string }}) {
    const { id } = await params;
    const apiDomain: string = 'https://applianceserver.onrender.com';
    const res: Response = await fetch(`https://applianceserver.onrender.com/api/v1/appliances/${id}`);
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
            <h3>Brand: {appliance.brand}</h3>
            <h3>{new Date(appliance.date).toLocaleDateString()}</h3>
            <h4>Serial: {appliance._id}</h4>
            {appliance.desc && <h4>Description: {appliance.desc}</h4>}
            {appliance.details && appliance.details.length > 0 ? (
                <>
                    <h4>Weight: {appliance.details[0].weight.toFixed(2)}</h4>
                    <h4>Height: {appliance.details[0].height.toFixed(2)}</h4>
                    <h4>Width: {appliance.details[0].width.toFixed(2)}</h4>
                    <h4>Cost: ${appliance.details[0].cost.toFixed(2)}</h4>
                    <h4>Condition: {appliance.details[0].condition}</h4>
                </>
            ) : (
                <br></br>
            )}
        </main>
    );
};