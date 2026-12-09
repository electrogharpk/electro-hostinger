# Stock image product intake

This sheet maps 27 model folders from `D:\Stock Images` to ElectroGhar Supabase products. The products are active public listings. They currently have zero stock and no price because those details were not available in the stock image folders, so the website marks them out of stock and shows contact for price.

Supported JPEG, PNG, and WebP images were uploaded to the public Supabase `uploads` bucket and linked to their products. Two AVIF files were not uploaded because the bucket does not allow that format. The HDD 320GB folder has no images, so that product has no image URLs.

Confirm the exact configuration, condition, price, and inventory before making these products available to purchase. `Brand` is `Unspecified` for the hard drives because their folders do not identify a manufacturer. `CategorySlug` records the Supabase subcategory used for each product.
