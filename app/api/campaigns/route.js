import { NextResponse } from "next/server";
import axios from "axios";

const CAMPAIGNS_API_URL = process.env.PUBLIC_API_BASE_URL;

export async function GET() {
  try {
    const response = await axios.get(CAMPAIGNS_API_URL + "/campaigns", {
      headers: {
        "Content-Type": "application/json",
      },
    });


    return NextResponse.json(response.data);
  } catch (error) {
    console.error("Error fetching campaigns:", error);

    if (error.response) {
      return NextResponse.json(
        {
          error: "Failed to load campaigns",
          details: error.response.data,
        },
        { status: error.response.status }
      );
    }

    return NextResponse.json(
      { error: "Unexpected server error" },
      { status: 500 }
    );
  }
}
