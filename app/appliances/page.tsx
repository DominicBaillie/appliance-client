import { Appliance } from "@/app/types/appliance";
import { APDetails } from "@/app/types/appliance";
import EditDeleteButtons from "../component/editDeleteButtons";
import Link from "next/link";

export const instant = false;

export default async function Appliances() {
    const response: Response = await fetch('https://applianceserver.onrender.com/api/v1/appliances/', {
        cache: "no-store"
    });
    const appliances: Appliance[] = await response.json();
    appliances.sort((a, b) => Number(a.applianceID) - Number(b.applianceID)
);

    return (
        <main>
            <h1>Appliance</h1>
            <ul>
                {appliances.map((appliance) => (
                    <li key={appliance.applianceID} className="card">
                        <Link href={`appliances/${appliance.applianceID}`}>
                            <p>ID: {appliance.applianceID}</p>
                            <h2>{appliance.name}</h2>
                            <p>Brand: {appliance.brand}</p>
                            <p>Date: {new Date(appliance.date).toLocaleDateString()}</p>
                            <p>Serial: {appliance._id}</p>
                            {appliance.details && appliance.details.length > 0 ? (
                                <>
                                    <p>Cost: ${appliance.details[0].cost.toFixed(2)}</p>
                                    <p>Condition: {appliance.details[0].condition}</p>
                                </>
                            ) : (
                                <br></br>
                            )}
                        </Link>
                        <EditDeleteButtons id={appliance.applianceID} />
                    </li>
                ))}
            </ul>
        </main>
    )
}