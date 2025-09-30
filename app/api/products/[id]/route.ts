import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  const products = await prisma.product.findUnique({
    where: { id: Number(params.id) },
  });
  return NextResponse.json(products);
}

export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { name, description, price } = await request.json();
    const products = await prisma.product.update({
      where: { id: Number(params.id) },
      data: {
        name,
        description,
        price,
      },
    });
    return NextResponse.json(products, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { message: "Could not update product.", error },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
     await prisma.product.delete({
      where: { id: Number(params.id) },
    });
    return NextResponse.json({message: "Product Deleted Successfully"},{status : 201});
  } catch (error) {
    return NextResponse.json(
      { message: "Could not delete product.", error },
      { status: 500 }
    );
  }
}
