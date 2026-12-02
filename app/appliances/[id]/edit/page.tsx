import {Appliance} from "@/app/types/appliance";

import EditApplianceForm from "@/app/components/editApplianceForm";

// disable pre-rendering, don't render to browser until fetch complete
export const instant = false;

type Props = {
    id: string;
}

export default async function EditAppliancePage({ params }: { params: { id: string }}) {
    const { id } = await params;
    console.log(`id: `, id);

    // fetch selected Exercise from db using id in url
    const apiDomain = process.env.NEXT_PUBLIC_API_DOMAIN!;

    const res: Response = await fetch(`${apiDomain}/appliances/${id}`);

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