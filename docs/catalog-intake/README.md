# Stock image product intake

This sheet maps 27 model folders from `D:\Stock Images` to draft products in the ElectroGhar Supabase catalog. Draft records are inactive with zero stock so they do not appear as available public listings while price, exact configuration, condition, and inventory are being confirmed.

Supported JPEG, PNG, and WebP images were uploaded to the public Supabase `uploads` bucket and linked to their draft records. AVIF files were not uploaded because the existing bucket does not allow that format. The HDD 320GB folder has no images, so its draft has no image URLs.

Update the missing details in the product admin before activating listings. `Brand` is marked `Unspecified` for drives because their folders do not identify a manufacturer. `CategorySlug` records the Supabase subcategory used for each product.
