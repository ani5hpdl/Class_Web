export default async function Page({
    searchParams
}: {
    searchParams : Promise<{ download?: string, page?: string }>;
}) {
    const { download, page } = await searchParams;
    return (
        <div>
            Download: {download}
            Page: {page}
        </div>
    );
}

// http://localhost:3006/help/query?download=true
// http://localhost:3006/help/query?download=true&page=1