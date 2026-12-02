import { Appliance } from "@/app/types/appliance";

export default async function Appliances() {
    "use cache";
    const response: Response = await fetch('https://applianceserver.onrender.com/api/v1/appliances/');
    const appliances: Appliance[] = await response.json();

    return (
        <main>
            <h1>Appliance</h1>
            <ul>
                {appliances.map((appliance) => (
                    <li key={appliance._id} className="card">
                        <h2>{appliance.name}</h2>
                        <p>Duration: {appliance.duration}</p>
                        <p>Intensity: {appliance.intensity}</p>
                        <p>Date: {new Date(appliance.date).toLocaleDateString()}</p>
                    </li>
                ))}
            </ul>
        </main>
    )
}