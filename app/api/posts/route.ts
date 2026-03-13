import { prisma } from "@/app/lib/prisma";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const userId = Number(searchParams.get("userId"));

  const user = await prisma.user.findUnique({
  where: { id: userId },
});

const posts = await prisma.post.findMany({
  where: {
    userId: userId,
  },
  include: {
    user: true,
  },
});

return NextResponse.json({
  user,
  posts,
});
}


export async function POST(req: Request) {
  const body = await req.json();

  const post = await prisma.post.create({
    data: {
      title: body.title,
      content: body.content,
      userId: body.userId,
    },
  });

  return NextResponse.json(post);
}

export async function PUT(req: Request) {
  const body = await req.json();

  const post = await prisma.post.update({
    where: {
      id: body.id,
    },
    data: {
      title: body.title,
      content: body.content,
    },
  });

  return NextResponse.json(post);
}

export async function DELETE(req: Request) {
  const body = await req.json();

  await prisma.post.delete({
    where: {
      id: body.id,
    },
  });

  return NextResponse.json({ success: true });
}