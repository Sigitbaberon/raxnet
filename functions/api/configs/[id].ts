// functions/api/configs/[id].ts

// In a real app, this data would be shared or from a database.
// Since each function can be a separate worker instance, this state is not reliably shared.
// This is for demonstration; a real implementation requires a persistent store like D1 or KV.
let mockVpnConfigs: { id: string }[] = [
    { id: 'config_1' },
    { id: 'config_2' },
    { id: 'config_3' },
];

interface Env {} // D1 bindings can be added here

// Handles DELETE requests to /api/configs/:id
export const onRequestDelete = async (context: { request: Request; env: Env; params: { id: string; }; }): Promise<Response> => {
    const { params } = context;
    const configId = params.id as string;

    // This is a simplified in-memory deletion.
    // In a real D1 implementation, you would execute:
    // await context.env.DB.prepare("DELETE FROM vpn_configs WHERE id = ?").bind(configId).run();
    
    const index = mockVpnConfigs.findIndex(c => c.id === configId);
    if (index > -1) {
        // This splice won't actually affect other function invocations,
        // highlighting the need for a real database like D1.
        mockVpnConfigs.splice(index, 1); 
        console.log(`[API] Deleted config with id: ${configId}`);
        return new Response(null, { status: 204 }); // 204 No Content is appropriate for successful deletion
    } else {
        return new Response(JSON.stringify({ error: "Config not found." }), {
            status: 404,
            headers: { 'Content-Type': 'application/json' },
        });
    }
};