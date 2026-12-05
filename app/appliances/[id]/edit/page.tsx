import {Appliance} from "@/app/types/appliance";
import EditApplianceForm from "@/app/component/editApplianceForm"
export const instant = false;

type Props = {
    id: string;
}

export default async function EditAppliancePage({ params }: { params: { id: string }}) {
    const { id } = await params;
    const apiDomain: string = 'localhost:4000/api/v1/appliances/'
    const res: Response = await fetch(`localhost:4000/api/v1/appliances/${id}`,
        {
            cache: 'no-store'
        }
    );
    if (!res.ok) {
        return (<h1>Could not load Appliance</h1>);
    }

    const appliance: Appliance = await res.json();

    return (
      <main>
          <h1>Appliance Details</h1>
          <EditApplianceForm id={id} appliance={appliance} />
      </main>
    );
}