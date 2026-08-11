import { supabase } from "@/lib/supabase/client";

// ======================================================
// TYPES
// ======================================================

const CARD_TYPES = [
  "invitation",
  "postcard",
  "flight",
  "concert",
  "football",
  "cinema",
  "membership",
  "theater",
  "wedding",
  "party",
];

const CARD_LAYOUTS = [
  "horizontal",
  "vertical",
];

// ======================================================
// Helper
// ======================================================

function jsonResponse(
  data: unknown,
  status = 200
) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json",
    },
  });
}

// ======================================================
// GET
// ======================================================

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);

    const id = searchParams.get("id");
    const userId = searchParams.get("user_id");
    const slug = searchParams.get("slug");

    let query = supabase
      .from("cards")
      .select("*")
      .order("created_at", {
        ascending: false,
      });

    if (id) {
      query = query.eq("id", id);
    }

    if (userId) {
      query = query.eq("user_id", userId);
    }

    if (slug) {
      query = query.eq("slug", slug);
    }

    const { data, error } = await query;

    if (error) {
      console.error(
        "GET /api/card Supabase error:",
        error
      );

      return jsonResponse(
        {
          success: false,
          error: error.message,
        },
        500
      );
    }

    return jsonResponse({
      success: true,
      data,
    });
  } catch (error) {
    console.error(
      "GET /api/card error:",
      error
    );

    return jsonResponse(
      {
        success: false,
        error: "Something went wrong",
      },
      500
    );
  }
}

// ======================================================
// POST
// ساخت کارت
// ======================================================

export async function POST(request: Request) {
  try {
    let body: Record<string, any>;

    try {
      body = await request.json();
    } catch {
      return jsonResponse(
        {
          success: false,
          error: "Request body must be valid JSON",
        },
        400
      );
    }

    const {
      user_id = null,

      // Appearance
      type,
      theme = "emerald",
      layout = "horizontal",

      // Content
      title = null,
      description = null,
      sender_name = null,
      receiver_name = null,
      message = null,

      // Media
      image = null,
      background = null,

      // Event
      event_date = null,
      event_time = null,
      location = null,
      phone = null,

      // Public
      slug = null,

      // QR
      qr_code = null,
    } = body;

    // ==================================================
    // Validation
    // ==================================================

    if (!type) {
      return jsonResponse(
        {
          success: false,
          error: "type is required",
        },
        400
      );
    }

    if (!CARD_TYPES.includes(type)) {
      return jsonResponse(
        {
          success: false,
          error: `Invalid card type. Allowed types: ${CARD_TYPES.join(
            ", "
          )}`,
        },
        400
      );
    }

    if (!CARD_LAYOUTS.includes(layout)) {
      return jsonResponse(
        {
          success: false,
          error:
            "layout must be horizontal or vertical",
        },
        400
      );
    }

    // ==================================================
    // Create Card
    // ==================================================

    const { data, error } = await supabase
      .from("cards")
      .insert({
        user_id,

        // Appearance
        type,
        theme,
        layout,

        // Content
        title,
        description,
        sender_name,
        receiver_name,
        message,

        // Media
        image,
        background,

        // Event
        event_date,
        event_time,
        location,
        phone,

        // Public
        slug,

        // QR
        qr_code,
      })
      .select()
      .single();

    if (error) {
      console.error(
        "POST /api/card Supabase error:",
        error
      );

      return jsonResponse(
        {
          success: false,
          error: error.message,
        },
        500
      );
    }

    return jsonResponse(
      {
        success: true,
        message: "Card created successfully",
        data,
      },
      201
    );
  } catch (error) {
    console.error(
      "POST /api/card error:",
      error
    );

    return jsonResponse(
      {
        success: false,
        error: "Something went wrong",
      },
      500
    );
  }
}

// ======================================================
// PUT
// ویرایش کارت
//
// PUT /api/card?id=CARD_ID
//
// قابلیت تغییر:
// type
// theme
// layout
// title
// description
// sender_name
// receiver_name
// message
// image
// background
// event_date
// event_time
// location
// phone
// slug
// qr_code
// ======================================================

export async function PUT(request: Request) {
  try {
    const { searchParams } = new URL(request.url);

    const id = searchParams.get("id");

    // ==================================================
    // ID
    // ==================================================

    if (!id) {
      return jsonResponse(
        {
          success: false,
          error: "Card id is required",
        },
        400
      );
    }

    // ==================================================
    // Parse JSON
    // ==================================================

    let body: Record<string, any>;

    try {
      body = await request.json();
    } catch {
      return jsonResponse(
        {
          success: false,
          error: "Request body must be valid JSON",
        },
        400
      );
    }

    // ==================================================
    // Appearance
    // ==================================================

    const {
      user_id,

      type,
      theme,
      layout,

      // Content
      title,
      description,
      sender_name,
      receiver_name,
      message,

      // Media
      image,
      background,

      // Event
      event_date,
      event_time,
      location,
      phone,

      // Public
      slug,

      // QR
      qr_code,
    } = body;

    // ==================================================
    // Validation - TYPE
    // ==================================================

    if (
      type !== undefined &&
      !CARD_TYPES.includes(type)
    ) {
      return jsonResponse(
        {
          success: false,
          error: `Invalid card type. Allowed types: ${CARD_TYPES.join(
            ", "
          )}`,
        },
        400
      );
    }

    // ==================================================
    // Validation - LAYOUT
    // ==================================================

    if (
      layout !== undefined &&
      !CARD_LAYOUTS.includes(layout)
    ) {
      return jsonResponse(
        {
          success: false,
          error:
            "layout must be horizontal or vertical",
        },
        400
      );
    }

    // ==================================================
    // UPDATE DATA
    // ==================================================

    const updateData: Record<string, any> = {
      updated_at: new Date().toISOString(),
    };

    // ==================================================
    // User
    // ==================================================

    if (user_id !== undefined) {
      updateData.user_id = user_id;
    }

    // ==================================================
    // Appearance
    // ==================================================

    if (type !== undefined) {
      updateData.type = type;
    }

    if (theme !== undefined) {
      updateData.theme = theme;
    }

    if (layout !== undefined) {
      updateData.layout = layout;
    }

    // ==================================================
    // Content
    // ==================================================

    if (title !== undefined) {
      updateData.title = title;
    }

    if (description !== undefined) {
      updateData.description = description;
    }

    if (sender_name !== undefined) {
      updateData.sender_name = sender_name;
    }

    if (receiver_name !== undefined) {
      updateData.receiver_name = receiver_name;
    }

    if (message !== undefined) {
      updateData.message = message;
    }

    // ==================================================
    // Media
    // ==================================================

    if (image !== undefined) {
      updateData.image = image;
    }

    if (background !== undefined) {
      updateData.background = background;
    }

    // ==================================================
    // Event
    // ==================================================

    if (event_date !== undefined) {
      updateData.event_date = event_date;
    }

    if (event_time !== undefined) {
      updateData.event_time = event_time;
    }

    if (location !== undefined) {
      updateData.location = location;
    }

    if (phone !== undefined) {
      updateData.phone = phone;
    }

    // ==================================================
    // Public
    // ==================================================

    if (slug !== undefined) {
      updateData.slug = slug;
    }

    // ==================================================
    // QR
    // ==================================================

    if (qr_code !== undefined) {
      updateData.qr_code = qr_code;
    }

    // ==================================================
    // Update
    // ==================================================

    const { data, error } = await supabase
      .from("cards")
      .update(updateData)
      .eq("id", id)
      .select()
      .single();

    if (error) {
      console.error(
        "PUT /api/card Supabase error:",
        error
      );

      return jsonResponse(
        {
          success: false,
          error: error.message,
        },
        500
      );
    }

    // ==================================================
    // SUCCESS
    // ==================================================

    return jsonResponse({
      success: true,
      message: "Card updated successfully",
      data,
    });
  } catch (error) {
    console.error(
      "PUT /api/card error:",
      error
    );

    return jsonResponse(
      {
        success: false,
        error: "Something went wrong",
      },
      500
    );
  }
}

// ======================================================
// DELETE
// ======================================================

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);

    const id = searchParams.get("id");

    if (!id) {
      return jsonResponse(
        {
          success: false,
          error: "Card id is required",
        },
        400
      );
    }

    const { data, error } = await supabase
      .from("cards")
      .delete()
      .eq("id", id)
      .select()
      .single();

    if (error) {
      console.error(
        "DELETE /api/card Supabase error:",
        error
      );

      return jsonResponse(
        {
          success: false,
          error: error.message,
        },
        500
      );
    }

    return jsonResponse({
      success: true,
      message: "Card deleted successfully",
      data,
    });
  } catch (error) {
    console.error(
      "DELETE /api/card error:",
      error
    );

    return jsonResponse(
      {
        success: false,
        error: "Something went wrong",
      },
      500
    );
  }
}