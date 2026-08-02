import { NextResponse, type NextRequest } from "next/server";
import { isAppRole, roleHome } from "@/lib/auth/roles";
import { updateSession } from "@/lib/supabase/middleware";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const configured = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  );

  if (!configured) {
    if (pathname.startsWith("/app")) {
      const login = new URL("/login", request.url);
      login.searchParams.set("error", "supabase-config");
      return NextResponse.redirect(login);
    }
    return NextResponse.next();
  }

  const { response, user, role } = await updateSession(request);
  const appRole = isAppRole(role) ? role : null;

  if (pathname.startsWith("/app")) {
    if (!user || !appRole) {
      const login = new URL("/login", request.url);
      login.searchParams.set("next", pathname);
      return NextResponse.redirect(login);
    }

    if (pathname === "/app" || pathname === "/app/") {
      const redirect = NextResponse.redirect(
        new URL(roleHome[appRole], request.url),
      );
      response.cookies.getAll().forEach((c) => redirect.cookies.set(c));
      return redirect;
    }

    const rolePrefix = `/app/${appRole}`;
    if (!pathname.startsWith(rolePrefix)) {
      const redirect = NextResponse.redirect(
        new URL(roleHome[appRole], request.url),
      );
      response.cookies.getAll().forEach((c) => redirect.cookies.set(c));
      return redirect;
    }
  }

  if (pathname === "/login" && user && appRole) {
    const redirect = NextResponse.redirect(
      new URL(roleHome[appRole], request.url),
    );
    response.cookies.getAll().forEach((c) => redirect.cookies.set(c));
    return redirect;
  }

  return response;
}

export const config = {
  matcher: ["/app/:path*", "/login"],
};
