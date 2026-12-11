import {
    app,
    HttpRequest,
    HttpResponseInit,
    InvocationContext
} from "@azure/functions";

export async function health(
    _request: HttpRequest,
    context: InvocationContext
): Promise<HttpResponseInit> {

    context.log("Device Service health check");

    return {
        status: 200,
        jsonBody: {
            service: "device-service",
            status: "healthy",
            timestamp: new Date().toISOString()
        }
    };
}

app.http("health", {
    methods: ["GET"],
    authLevel: "anonymous",
    route: "health",
    handler: health
});