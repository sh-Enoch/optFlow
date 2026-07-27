import { proxyToBackend } from "@/app/utils/proxy";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  return proxyToBackend(request, "accounts/me/");
}
