import { supabase } from "./supabase";

export async function getDatas(category) {
  const { data, error } = await supabase
    .from("datas")
    .select("*")
    .eq("category", category)
    .eq("is_active", true)
    .order("sort_order", { ascending: true });

  if (error) {
    console.error(`Supabase error (${category}):`, error);
    return [];
  }
  return data;
}
