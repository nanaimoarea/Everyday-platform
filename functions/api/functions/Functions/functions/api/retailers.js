
export async function onRequestGet({ env }) {
  try {
    const result = await env.DB.prepare(
      "SELECT id, name, location, website FROM retailers ORDER BY name"
    ).all();

    return Response.json({
      success: true,
      retailers: result.results
    });
  } catch (error) {
    return Response.json(
      {
        success: false,
        error: "Unable to load retailers"
      },
      { status: 500 }
    );
  }
}
