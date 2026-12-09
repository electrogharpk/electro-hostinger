# Stock image product intake

This sheet maps 27 model folders from `D:\Stock Images` to active ElectroGhar Supabase products. The product API on the public Vercel deployment alias returns all 27 products. The canonical `www.electroghar.pk` product API currently returns HTTP 500, so the listings do not appear there until that domain is connected to the working Vercel project/API.

Products have zero stock and no price because those details were not available in the stock image folders. The website marks them out of stock and shows contact for price. Supported JPEG, PNG, and WebP images were uploaded to the public Supabase `uploads` bucket and linked to products. Two AVIF files were not uploaded because the bucket does not allow that format. The HDD 320GB folder has no images, so it has no image URLs.

Confirm the exact configuration, condition, price, and inventory before making the products available to purchase. `Brand` is `Unspecified` for the hard drives because their folders do not identify a manufacturer. `CategorySlug` records the Supabase subcategory used for each product.
