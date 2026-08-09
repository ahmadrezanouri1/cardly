
import { supabase } from "@/lib/supabase/client";

// ======================================================
// GET
// دریافت کارت‌ها
//
// GET /api/card
// GET /api/card?id=CARD_ID
// GET /api/card?user_id=USER_ID
// ======================================================

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);

    const id = searchParams.get("id");
    const userId = searchParams.get("user_id");

    let query = supabase
      .from("cards")
      .select("*")
      .order("created_at", { ascending: false });

    // دریافت یک کارت
    if (id) {
      query = query.eq("id", id);
    }

    // دریافت کارت‌های یک کاربر
    if (userId) {
      query = query.eq("user_id", userId);
    }

    const { data, error } = await query;

    if (error) {
      return Response.json(
        {
          success: false,
          error: error.message,
        },
        { status: 500 }
      );
    }

    return Response.json({
      success: true,
      data,
    });
  } catch (error) {
    console.error("GET /api/card error:", error);

    return Response.json(
      {
        success: false,
        error: "Something went wrong",
      },
      { status: 500 }
    );
  }
}

// ======================================================
// POST
// ساخت کارت جدید
//
// POST /api/card
// ======================================================

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      user_id = null,
      type,
      title = null,
      description = null,
      sender_name = null,
      receiver_name = null,
      message = null,
      image = null,
      background = null,
      event_date = null,
      event_time = null,
      location = null,
      phone = null,
      slug = null,
      qr_code = null,
    } = body;

    // ==================================================
    // Validation
    // ==================================================

    if (!type) {
      return Response.json(
        {
          success: false,
          error: "type is required",
        },
        { status: 400 }
      );
    }

    if (!["invitation", "postcard"].includes(type)) {
      return Response.json(
        {
          success: false,
          error: "type must be invitation or postcard",
        },
        { status: 400 }
      );
    }

    // ==================================================
    // Create Card
    // ==================================================

    const { data, error } = await supabase
      .from("cards")
      .insert({
        user_id,
        type,
        title,
        description,
        sender_name,
        receiver_name,
        message,
        image,
        background,
        event_date,
        event_time,
        location,
        phone,
        slug,
        qr_code,
      })
      .select()
      .single();

    if (error) {
      console.error("POST /api/card Supabase error:", error);

      return Response.json(
        {
          success: false,
          error: error.message,
        },
        { status: 500 }
      );
    }

    return Response.json(
      {
        success: true,
        message: "Card created successfully",
        data,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/card error:", error);

    return Response.json(
      {
        success: false,
        error: "Invalid request body",
      },
      { status: 400 }
    );
  }
}

// ======================================================
// PUT
// تغییر اطلاعات کارت
//
// PUT /api/card?id=CARD_ID
// ======================================================

export async function PUT(request: Request) {
  try {
    const { searchParams } = new URL(request.url);

    const id = searchParams.get("id");

    if (!id) {
      return Response.json(
        {
          success: false,
          error: "Card id is required",
        },
        { status: 400 }
      );
    }

    const body = await request.json();

    const {
      user_id,
      type,
      title,
      description,
      sender_name,
      receiver_name,
      message,
      image,
      background,
      event_date,
      event_time,
      location,
      phone,
      slug,
      qr_code,
    } = body;

    // ==================================================
    // Validation
    // ==================================================

    if (
      type !== undefined &&
      !["invitation", "postcard"].includes(type)
    ) {
      return Response.json(
        {
          success: false,
          error: "type must be invitation or postcard",
        },
        { status: 400 }
      );
    }

    // ==================================================
    // Update Data
    // ==================================================

    const updateData: Record<string, unknown> = {
      updated_at: new Date().toISOString(),
    };

    if (user_id !== undefined) updateData.user_id = user_id;
    if (type !== undefined) updateData.type = type;
    if (title !== undefined) updateData.title = title;
    if (description !== undefined)
      updateData.description = description;
    if (sender_name !== undefined)
      updateData.sender_name = sender_name;
    if (receiver_name !== undefined)
      updateData.receiver_name = receiver_name;
    if (message !== undefined) updateData.message = message;
    if (image !== undefined) updateData.image = image;
    if (background !== undefined)
      updateData.background = background;
    if (event_date !== undefined)
      updateData.event_date = event_date;
    if (event_time !== undefined)
      updateData.event_time = event_time;
    if (location !== undefined)
      updateData.location = location;
    if (phone !== undefined) updateData.phone = phone;
    if (slug !== undefined) updateData.slug = slug;
    if (qr_code !== undefined) updateData.qr_code = qr_code;

    // ==================================================
    // Update Card
    // ==================================================

    const { data, error } = await supabase
      .from("cards")
      .update(updateData)
      .eq("id", id)
      .select()
      .single();

    if (error) {
      console.error("PUT /api/card Supabase error:", error);

      return Response.json(
        {
          success: false,
          error: error.message,
        },
        { status: 500 }
      );
    }

    return Response.json({
      success: true,
      message: "Card updated successfully",
      data,
    });
  } catch (error) {
    console.error("PUT /api/card error:", error);

    return Response.json(
      {
        success: false,
        error: "Invalid request body",
      },
      { status: 400 }
    );
  }
}

// ======================================================
// DELETE
// حذف کارت
//
// DELETE /api/card?id=CARD_ID
// ======================================================

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);

    const id = searchParams.get("id");

    if (!id) {
      return Response.json(
        {
          success: false,
          error: "Card id is required",
        },
        { status: 400 }
      );
    }

    // ==================================================
    // Delete Card
    // ==================================================

    const { data, error } = await supabase
      .from("cards")
      .delete()
      .eq("id", id)
      .select()
      .single();

    if (error) {
      console.error("DELETE /api/card Supabase error:", error);

      return Response.json(
        {
          success: false,
          error: error.message,
        },
        { status: 500 }
      );
    }

    return Response.json({
      success: true,
      message: "Card deleted successfully",
      data,
    });
  } catch (error) {
    console.error("DELETE /api/card error:", error);

    return Response.json(
      {
        success: false,
        error: "Something went wrong",
      },
      { status: 500 }
    );
  }
}
