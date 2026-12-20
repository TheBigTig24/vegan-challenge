import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: "Vegan_Challenge",
        short_name: "Vegan_Chall",
        description: "Keep track of vegan recipes with ratings and ingredient tracking",
        start_url: "/",
        display: "standalone",
        background_color: "#ffffff",
        theme_color: "#000000",
        // icons: [
// TODO: put 192x192 and 512x512 sq png icons in public, and an apple touch icon
        // ]
    };
}