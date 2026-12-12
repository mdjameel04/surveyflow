import { demoBusinesses } from "@/app/data/demo-business";
import { Business } from "@/app/types/business";

export async function getBusiness(slug:string) : Promise<Business | null> {
    return demoBusinesses.find((b)=> b.slug === slug) ?? null
}