import { supabase } from "./supabase";

export async function createOrder(order: any, items: any[]) {
  // insert order
  const { data: orderData, error: orderError } = await supabase
    .from("orders")
    .insert([order])
    .select()
    .single();

  if (orderError) throw orderError;

  // insert items
  const itemsWithOrder = items.map((item) => ({
    ...item,
    order_id: orderData.id,
  }));

  const { error: itemError } = await supabase
    .from("order_items")
    .insert(itemsWithOrder);

  if (itemError) throw itemError;

  return orderData;
}

export async function getOrders() {
  const { data, error } = await supabase
    .from("orders")
    .select("*, customers(*)")
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data;
}