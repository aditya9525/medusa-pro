"use server"
import { NextRequest, NextResponse } from "next/server"
import { revalidatePath } from "next/cache"

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams
  const tags = searchParams.get("tags") as string
  if (!tags) {
    return NextResponse.json({ error: "No tags provided" }, { status: 400 })
  }
  const tagsArray = tags.split(",")
  await Promise.all(
    tagsArray.map(async (tag) => {
      switch (tag) {
        case "products":
          revalidatePath("/[countryCode]/(main)/store", "page")
          revalidatePath("/[countryCode]/(main)/products/[handle]", "page")
          revalidatePath("/dk/(main)/store", "page")
          revalidatePath("/dk/(main)/products/[handle]", "page")
          revalidatePath("/dk/store", "page")
          revalidatePath("/dk/products/[handle]", "page")
          break
        case "collections":
          // Revalidate the collections listing page
          revalidatePath("/[countryCode]/(main)/collections", "page")
          // Optionally, revalidate all collection detail pages if you have them
          revalidatePath("/[countryCode]/(main)/collections/[handle]", "page")
            revalidatePath("/dk/collections", "page")
          // Optionally, revalidate all collection detail pages if you have them
          revalidatePath("/dk/collections/[handle]", "page")


          break
          case "collection":
          revalidatePath("/[countryCode]/(main)/collection", "page")
          revalidatePath("/[countryCode]/(main)/collection/[handle]", "page")
          revalidatePath("/dk/collection", "page")
          revalidatePath("/dk/collection/[handle]", "page")
          break
        case "categories":
          revalidatePath("/[countryCode]/(main)/categories", "page")
          revalidatePath("/[countryCode]/(main)/categories/[handle]", "page")
          break
        // Add more cases as needed
      }
    })
  )
  return NextResponse.json({ message: "Revalidated" }, { status: 200 })
}