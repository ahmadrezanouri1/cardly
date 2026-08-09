
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

// ======================================================
// AUTH API
//
// POST /api/auth?action=send-otp
// POST /api/auth?action=logout
// POST /api/auth?action=update-profile
//
// GET  /api/auth?action=me
// ======================================================


// ======================================================
// POST
// ======================================================

export async function POST(request: Request) {
  try {
    const { searchParams } =
      new URL(request.url);

    const action =
      searchParams.get("action");

    const body = await request.json();

    const email =
      typeof body.email === "string"
        ? body.email
            .trim()
            .toLowerCase()
        : "";

    const supabase =
      await createClient();


    // ==================================================
    // SEND MAGIC LINK
    //
    // POST /api/auth?action=send-otp
    //
    // Login + Signup
    // ==================================================

    if (action === "send-otp") {
      if (!email) {
        return NextResponse.json(
          {
            success: false,
            error: "Email is required",
          },
          { status: 400 }
        );
      }

      // ------------------------------------------------
      // Send Magic Link
      // ------------------------------------------------

      const origin =
        new URL(request.url).origin;

      const redirectUrl =
        `${origin}/auth/callback`;

      const { error } =
        await supabase.auth.signInWithOtp(
          {
            email,

            options: {
              emailRedirectTo:
                redirectUrl,

              // اگر کاربر وجود نداشته باشد
              // Supabase به صورت خودکار
              // حساب را ایجاد می‌کند.
              shouldCreateUser: true,
            },
          }
        );

      if (error) {
        console.error(
          "Send Magic Link error:",
          error
        );

        return NextResponse.json(
          {
            success: false,
            error: error.message,
          },
          { status: 400 }
        );
      }

      return NextResponse.json({
        success: true,
        message:
          "Magic link sent successfully",
      });
    }


    // ==================================================
    // LOGOUT
    //
    // POST /api/auth?action=logout
    // ==================================================

    if (action === "logout") {
      const { error } =
        await supabase.auth.signOut();

      if (error) {
        console.error(
          "Logout error:",
          error
        );

        return NextResponse.json(
          {
            success: false,
            error: error.message,
          },
          { status: 400 }
        );
      }

      return NextResponse.json({
        success: true,
        message:
          "Logout successful",
      });
    }


    // ==================================================
    // UPDATE PROFILE
    //
    // POST /api/auth?action=update-profile
    // ==================================================

    if (
      action ===
      "update-profile"
    ) {
      const {
        full_name,
      } = body;


      if (
        typeof full_name !==
        "string"
      ) {
        return NextResponse.json(
          {
            success: false,
            error:
              "Full name is required",
          },
          { status: 400 }
        );
      }


      // ------------------------------------------------
      // Check current user
      // ------------------------------------------------

      const {
        data: {
          user,
        },
        error:
          userError,
      } =
        await supabase.auth.getUser();


      if (
        userError ||
        !user
      ) {
        return NextResponse.json(
          {
            success: false,
            error:
              "Unauthorized",
          },
          { status: 401 }
        );
      }


      // ------------------------------------------------
      // Update Supabase Auth User
      // ------------------------------------------------

      const {
        data,
        error,
      } =
        await supabase.auth.updateUser(
          {
            data: {
              full_name:
                full_name.trim(),
            },
          }
        );


      if (error) {
        console.error(
          "Update profile error:",
          error
        );

        return NextResponse.json(
          {
            success: false,
            error:
              error.message,
          },
          { status: 400 }
        );
      }


      return NextResponse.json({
        success: true,
        message:
          "Profile updated successfully",
        user: data.user,
      });
    }


    // ==================================================
    // INVALID ACTION
    // ==================================================

    return NextResponse.json(
      {
        success: false,
        error:
          "Invalid action",
      },
      { status: 400 }
    );

  } catch (error) {

    console.error(
      "Auth POST error:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        error:
          "Something went wrong",
      },
      { status: 500 }
    );
  }
}


// ======================================================
// GET CURRENT USER
//
// GET /api/auth?action=me
// ======================================================

export async function GET(
  request: Request
) {
  try {

    const { searchParams } =
      new URL(request.url);

    const action =
      searchParams.get("action");


    const supabase =
      await createClient();


    // ==================================================
    // CURRENT USER
    // ==================================================

    if (action === "me") {

      const {
        data: {
          user,
        },
        error,
      } =
        await supabase.auth.getUser();


      if (error) {

        return NextResponse.json(
          {
            success: false,
            error:
              error.message,
          },
          { status: 401 }
        );
      }


      if (!user) {

        return NextResponse.json(
          {
            success: false,
            error:
              "Unauthorized",
          },
          { status: 401 }
        );
      }


      return NextResponse.json({
        success: true,
        user,
      });
    }


    // ==================================================
    // INVALID ACTION
    // ==================================================

    return NextResponse.json(
      {
        success: false,
        error:
          "Invalid action",
      },
      { status: 400 }
    );

  } catch (error) {

    console.error(
      "Auth GET error:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        error:
          "Something went wrong",
      },
      { status: 500 }
    );
  }
}

