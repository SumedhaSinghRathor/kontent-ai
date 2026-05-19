import { client } from "@/lib/kontent";

export default async function TestPage() {
    const response = await client
        .items()
        .type("service")
        .toPromise();

    console.log(response.data.items);

    return (
        <div>
            <h1>Kontent Connected</h1>

            <p>
                {response.data.items.length} services found.
            </p>

            {response.data.items.map((item) => (
                <div key={item.system.id}>
                    <h2>
                        {item.elements.service_name.value}
                    </h2>
                </div>
            ))}
        </div>
    );
}