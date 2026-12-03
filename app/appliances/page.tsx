import { Appliance } from "@/app/types/appliance";
import EditDeleteButtons from "../component/editDeleteButtons";

export default async function Appliances() {
    "use cache";
    const response: Response = await fetch('https://applianceserver.onrender.com/api/v1/appliances/');
    const appliances: Appliance[] = await response.json();

    return (
        <main>
            <h1>Appliance</h1>
            <ul>
                {appliances.map((appliance) => (
                    <li key={appliance.applianceID} className="card">
                        <h2>{appliance.name}</h2>
                        <p>Brand: {appliance.brand}</p>
                        <p>Date: {new Date(appliance.date).toLocaleDateString()}</p>
                        <p>Serial: {appliance._id}</p>
                        <EditDeleteButtons id={appliance.applianceID} />
                    </li>
                ))}
            </ul>
        </main>
    )
}