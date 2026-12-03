import { NextResponse } from "next/server";

export interface InquiryPayload {
  buyerName: string;
  company: string;
  email: string;
  phone?: string;
  country: string;
  portOfDestination: string;
  selectedProducts: string[];
  containerVolume: string;
  message?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<InquiryPayload>;

    if (!body.buyerName?.trim() || !body.company?.trim() || !body.email?.trim() || !body.country?.trim()) {
      return NextResponse.json(
        { error: "Please fill in Buyer Name, Company, Email, and Country." },
        { status: 400 }
      );
    }

    const refId = `ZSF-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;

    return NextResponse.json({
      success: true,
      referenceId: refId,
      receivedAt: new Date().toISOString(),
      summary: {
        buyerName: body.buyerName.trim(),
        company: body.company.trim(),
        country: body.country.trim(),
        portOfDestination: body.portOfDestination?.trim() || "To Be Confirmed",
        containerVolume: body.containerVolume || "20ft Reefer FCL",
        selectedProducts: body.selectedProducts ?? [],
      },
    });
  } catch {
    return NextResponse.json({ error: "Invalid request payload" }, { status: 400 });
  }
}
