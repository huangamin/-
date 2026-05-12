import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { studentName, grade, phone, weakness, preferTime } = body;

    if (!studentName || !grade || !phone || !preferTime) {
      return NextResponse.json({ error: "缺少必填字段" }, { status: 400 });
    }

    // Log to server console (replace with email/CRM integration as needed)
    console.log("[学引力预约]", {
      studentName,
      grade,
      phone,
      weakness,
      preferTime,
      submittedAt: new Date().toISOString(),
    });

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "服务器错误" }, { status: 500 });
  }
}
