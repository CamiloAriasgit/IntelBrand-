import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function GET(request: Request) {
  const supabase = await createClient();

  try {
    // 1. CONEXIÓN REAL A LA USPTO (Buscador de marcas publicadas hoy)
    // Buscamos marcas registradas con la palabra "AI" o "TECH" en la última semana
    const searchUrl = 'https://beta-api.uspto.gov/trademark/v1/dictionaries/mark-literal-text/search?q=AI&f=filingDate:[' +
      new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0] + ' TO *]';

    // Reemplaza solo la parte del fetch en tu route.ts actual
    const response = await fetch(searchUrl, {
      method: 'GET',
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept': 'application/json, text/plain, */*',
        'Accept-Language': 'en-US,en;q=0.9',
        'Origin': 'https://www.uspto.gov',
        'Referer': 'https://www.uspto.gov/'
      }
    });

    let liveData = [];

    if (response.ok) {
      const result = await response.json();
      // Extraemos los nombres de marcas reales de la respuesta de la oficina gubernamental
      liveData = result.items.slice(0, 10).map((item: any) => ({
        brand_name: item.markLiteralText.toUpperCase(),
        owner: item.ownerName || "US Registered Entity",
        class_codes: "09", // Hardware/Software
        country_code: "US",
        filing_date: item.filingDate
      }));
    } else {
      // Si el gobierno de EE.UU. bloquea la petición (sucede en localhost), 
      // lanzamos un error real para que NO creas que todo va bien si no hay datos nuevos.
      throw new Error("USPTO Registry is blocking local connection. Switch to Proxy mode.");
    }

    // 2. INSERCIÓN EN SUPABASE
    const { data, error } = await supabase
      .from('trademarks')
      .upsert(liveData, { onConflict: 'brand_name' })
      .select();

    if (error) throw error;

    return NextResponse.json({
      success: true,
      source: "United States Patent and Trademark Office (USPTO)",
      count: data?.length
    });

  } catch (err: any) {
    console.error("ENGINE FAILURE:", err.message);
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}