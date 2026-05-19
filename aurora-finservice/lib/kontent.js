import { DeliveryClient } from "@kontent-ai/delivery-sdk";

export const client = new DeliveryClient({
    environmentId: process.env.NEXT_PUBLIC_KONTENT_ENVIRONMENT_ID,
});