import { NextResponse } from "next/server";

import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

export async function POST(
  request: Request
) {
  try {
    const supabase =
      await createClient();

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json(
        {
          error: "Unauthorized",
        },
        {
          status: 401,
        }
      );
    }

    const body = await request.json();

    const planId = body.planId;

    if (!planId) {
      return NextResponse.json(
        {
          error: "Plan is required",
        },
        {
          status: 400,
        }
      );
    }

    const admin =
      createAdminClient();

    const { data: plan } =
      await admin
        .from("plans")
        .select("*")
        .eq("id", planId)
        .eq("is_active", true)
        .single();

    if (!plan) {
      return NextResponse.json(
        {
          error: "Plan not found",
        },
        {
          status: 404,
        }
      );
    }

    const { data: subscription } =
      await admin
        .from("subscriptions")
        .select("*")
        .eq("user_id", user.id)
        .in("status", [
          "trialing",
          "active",
        ])
        .maybeSingle();

    if (
      subscription?.status === "active" &&
      subscription.expires_at &&
      new Date(subscription.expires_at) >
        new Date()
    ) {
      return NextResponse.json(
        {
          error:
            "You already have an active subscription",
        },
        {
          status: 400,
        }
      );
    }

    const { data: payment, error } =
      await admin
        .from("payments")
        .insert({
          user_id: user.id,
          subscription_id:
            subscription?.id ?? null,
          plan_id: plan.id,
          amount: plan.price,
          status: "pending",
          gateway: "zarinpal",
        })
        .select()
        .single();

    if (error || !payment) {
      throw new Error(
        "Failed to create payment"
      );
    }

    /*
      اینجا درخواست به درگاه پرداخت
      ارسال می‌شود.
    */

    return NextResponse.json({
      success: true,
      paymentId: payment.id,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error: "Payment creation failed",
      },
      {
        status: 500,
      }
    );
  }
}