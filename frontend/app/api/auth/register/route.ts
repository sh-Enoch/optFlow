import { proxyToBackend } from "@/app/utils/proxy";
import { NextRequest } from "next/server";

export async function POST(request: NextRequest) {
  return proxyToBackend(request, "accounts/register/");
}
