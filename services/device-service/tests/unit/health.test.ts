import { describe, it, expect } from "vitest";

import {
    HttpRequest,
    InvocationContext
} from "@azure/functions";

import { health } from "../../src/functions/health";

describe("Device Service health endpoint", () => {

    const request = new HttpRequest({
        method: "GET",
        url: "http://localhost:7071/api/health"
    });

    it("should return HTTP status 200", async () => {
        const response = await health(
            request,
            new InvocationContext()
        );

        expect(response.status).toBe(200);
    });

    it("should return the correct service information", async () => {
        const response = await health(
            request,
            new InvocationContext()
        );

        expect(response.jsonBody).toMatchObject({
            service: "device-service",
            status: "healthy"
        });
    });

    it("should return a valid timestamp", async () => {
        const response = await health(
            request,
            new InvocationContext()
        );

        const body = response.jsonBody as {
            timestamp: string;
        };

        expect(
            Number.isNaN(Date.parse(body.timestamp))
        ).toBe(false);
    });

});