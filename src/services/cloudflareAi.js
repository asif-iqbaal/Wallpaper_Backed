
export default async function CloudeFlareService(prompt){
    const CLOUDFLARE_ACCOUNT_ID = process.env.CLOUDFLARE_ACCOUNT_ID;
    const CLOUDFLARE_API_TOKEN = process.env.CLOUDFLARE_API_TOKEN;
    try {
        const response = await fetch(
          `https://api.cloudflare.com/client/v4/accounts/${CLOUDFLARE_ACCOUNT_ID}/ai/run/@cf/black-forest-labs/flux-1-schnell`,
        {
            method : "POST",
            headers : {
              "Authorization" : `Bearer ${CLOUDFLARE_API_TOKEN}`,
              "Content-type" : "application/json",   
            },
            body : JSON.stringify({
                prompt : prompt,
            })
        }
        );
        
        const data = await response.json();
        
        if (!response.ok || !data.success) {
          throw new Error(
            data.errors?.[0]?.message || "Cloudflare API request failed",
          );
        }

        return data.result.image;
    } catch (error) {
        console.error("Cloudflare Service Error:", error.message);
        throw error;
    }
}