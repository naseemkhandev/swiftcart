import { getAuth } from "@clerk/nextjs/server";
import { v2 as cloudinary } from "cloudinary";
import connectDB from "@/config/db";
import Product from "@/models/Product";
import { NextResponse } from "next/server";
import authSeller from "@/lib/authSeller";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Function to extract public_id from Cloudinary URL
const getPublicIdFromUrl = (url) => {
  try {
    const parts = url.split("/");
    const filename = parts[parts.length - 1];
    const publicId = filename.split(".")[0];
    return publicId;
  } catch (error) {
    console.error("Error extracting public_id:", error);
    return null;
  }
};

export async function DELETE(request) {
  try {
    const { userId } = getAuth(request);

    const isSeller = await authSeller(userId);

    if (!isSeller) {
      return NextResponse.json({ success: false, message: "not authorized" });
    }

    const { searchParams } = new URL(request.url);
    const productId = searchParams.get("id");

    if (!productId) {
      return NextResponse.json({
        success: false,
        message: "Product ID is required",
      });
    }

    await connectDB();

    // Find the product to get image URLs
    const product = await Product.findById(productId);

    if (!product) {
      return NextResponse.json({
        success: false,
        message: "Product not found",
      });
    }

    // Check if the product belongs to the seller
    if (product.userId !== userId) {
      return NextResponse.json({
        success: false,
        message: "Unauthorized to delete this product",
      });
    }

    // Delete images from Cloudinary
    if (product.image && product.image.length > 0) {
      const deletePromises = product.image.map(async (imageUrl) => {
        try {
          const publicId = getPublicIdFromUrl(imageUrl);
          if (publicId) {
            await cloudinary.uploader.destroy(publicId);
          }
        } catch (error) {
          console.error("Error deleting image from Cloudinary:", error);
        }
      });

      await Promise.all(deletePromises);
    }

    // Delete the product from database
    await Product.findByIdAndDelete(productId);

    return NextResponse.json({
      success: true,
      message: "Product and images deleted successfully",
    });
  } catch (error) {
    console.error("Error in delete product:", error);
    return NextResponse.json({
      success: false,
      message: error.message || "Failed to delete product",
    });
  }
}
