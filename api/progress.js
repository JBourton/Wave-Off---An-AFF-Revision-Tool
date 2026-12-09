const {neon}= require("@neondatabase/serverless");
const crypto= require("crypto");

const sync_function_settings= {row_id: "me", max_data_chars: 300000};

// I keep the promise at module level so the table is only created once per warm instance
let table_is_ready= null;

function token_matches(sent_token, real_token) {
  const sent_bytes= Buffer.from(String(sent_token || ""));
  const real_bytes= Buffer.from(String(real_token || ""));
  if (!real_bytes.length || sent_bytes.length !== real_bytes.length) return false;
  return crypto.timingSafeEqual(sent_bytes, real_bytes);
}

async function make_sure_table_exists(sql_runner) {
  // creating it here means there's no sql to paste into neon by hand
  if (!table_is_ready) {
    table_is_ready= sql_runner`create table if not exists wave_off_progress (id text primary key, data jsonb not null, updated_at timestamptz not null default now())`;
  }
  try {
    await table_is_ready;
  } catch (table_create_e) {
    table_is_ready= null;
    throw table_create_e;
  }
}

module.exports= async function handler(request, response) {
  response.setHeader("Cache-Control", "no-store");
  const database_url= process.env.DATABASE_URL;
  const real_sync_token= process.env.SYNC_TOKEN;
  if (!database_url || !real_sync_token) {
    return response.status(500).json({error: "DATABASE_URL & SYNC_TOKEN aren't set in the Vercel project"});
  }
  const authorization_header= request.headers.authorization || "";
  const sent_token= authorization_header.startsWith("Bearer ") ? authorization_header.slice(7) : "";
  if (!token_matches(sent_token, real_sync_token)) {
    return response.status(401).json({error: "wrong sync passphrase"});
  }
  if (request.method !== "GET" && request.method !== "PUT") {
    response.setHeader("Allow", "GET, PUT");
    return response.status(405).json({error: "use GET or PUT"});
  }
  try {
    const sql_runner= neon(database_url);
    await make_sure_table_exists(sql_runner);
    if (request.method === "GET") {
      const saved_rows= await sql_runner`select data, updated_at from wave_off_progress where id = ${sync_function_settings.row_id}`;
      if (!saved_rows.length) return response.status(200).json({data: null});
      return response.status(200).json({data: saved_rows[0].data, updated_at: saved_rows[0].updated_at});
    }
    // from here it's a PUT, so I check the body before it goes anywhere near the database
    let incoming_body= request.body;
    if (typeof incoming_body === "string") {
      try {
        incoming_body= JSON.parse(incoming_body);
      } catch (body_parse_e) {
        return response.status(400).json({error: "body wasn't valid json"});
      }
    }
    const incoming_data= incoming_body && incoming_body.data;
    if (!incoming_data || typeof incoming_data !== "object" || Array.isArray(incoming_data)) {
      return response.status(400).json({error: "body needs a data object"});
    }
    const data_text= JSON.stringify(incoming_data);
    if (data_text.length > sync_function_settings.max_data_chars) {
      return response.status(413).json({error: "progress data is too big"});
    }
    await sql_runner`insert into wave_off_progress (id, data, updated_at) values (${sync_function_settings.row_id}, ${data_text}::jsonb, now()) on conflict (id) do update set data = excluded.data, updated_at = now()`;
    return response.status(200).json({ok: true});
  } catch (database_e) {
    console.error("wave off sync failed", database_e);
    return response.status(500).json({error: "the database request failed, check the Vercel logs"});
  }
};
