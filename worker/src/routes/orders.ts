import { Hono } from 'hono';
import type { Env } from '../types';
import { ok, err } from '../utils/response';
import { requireFields, isValidPhone, isValidZipCode, generateOrderNumber } from '../utils/validation';

const orders = new Hono<{ Bindings: Env }>();

orders.post('/', async (c) => {
  const body = await c.req.json<{
    customer_name: string;
    customer_phone: string;
    recipient_name: string;
    zip_code: string;
    address: string;
    address_detail?: string;
    note?: string;
    items: { menu_item_id: number; quantity: number }[];
  }>();

  const missing = requireFields(body as Record<string, unknown>, [
    'customer_name', 'customer_phone', 'recipient_name', 'zip_code', 'address', 'items',
  ]);
  if (missing) return err(missing);

  if (!isValidPhone(body.customer_phone)) return err('올바른 전화번호 형식이 아닙니다.');
  if (!isValidZipCode(body.zip_code)) return err('우편번호는 5자리 숫자입니다.');
  if (!Array.isArray(body.items) || body.items.length === 0) return err('주문 항목이 없습니다.');

  let totalAmount = 0;
  const itemDetails: { menu_item_id: number; menu_name: string; unit_price: number; quantity: number; subtotal: number }[] = [];

  for (const item of body.items) {
    const menuItem = await c.env.DB.prepare(
      'SELECT id, name, price, is_available FROM menu_items WHERE id = ?'
    ).bind(item.menu_item_id).first<{ id: number; name: string; price: number; is_available: number }>();

    if (!menuItem || !menuItem.is_available) {
      return err(`메뉴 ID ${item.menu_item_id}은 현재 판매 불가 상태입니다.`);
    }

    const subtotal = menuItem.price * item.quantity;
    totalAmount += subtotal;
    itemDetails.push({
      menu_item_id: item.menu_item_id,
      menu_name: menuItem.name,
      unit_price: menuItem.price,
      quantity: item.quantity,
      subtotal,
    });
  }

  const orderNumber = generateOrderNumber();

  const orderResult = await c.env.DB.prepare(
    `INSERT INTO orders (order_number, customer_name, customer_phone, recipient_name, zip_code, address, address_detail, total_amount, note)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
  ).bind(
    orderNumber,
    body.customer_name,
    body.customer_phone,
    body.recipient_name,
    body.zip_code,
    body.address,
    body.address_detail ?? null,
    totalAmount,
    body.note ?? null,
  ).run();

  const orderId = orderResult.meta.last_row_id;

  for (const item of itemDetails) {
    await c.env.DB.prepare(
      `INSERT INTO order_items (order_id, menu_item_id, menu_name, unit_price, quantity, subtotal)
       VALUES (?, ?, ?, ?, ?, ?)`
    ).bind(orderId, item.menu_item_id, item.menu_name, item.unit_price, item.quantity, item.subtotal).run();
  }

  return ok({ order_number: orderNumber, total_amount: totalAmount }, 201);
});

orders.get('/:orderNumber', async (c) => {
  const orderNumber = c.req.param('orderNumber');
  const order = await c.env.DB.prepare(
    `SELECT id, order_number, customer_name, recipient_name, zip_code, address, address_detail,
            total_amount, status, created_at
     FROM orders WHERE order_number = ?`
  ).bind(orderNumber).first();

  if (!order) return err('주문을 찾을 수 없습니다.', 404);

  const { results: items } = await c.env.DB.prepare(
    'SELECT menu_name, unit_price, quantity, subtotal FROM order_items WHERE order_id = ?'
  ).bind((order as { id: number }).id).all();

  return ok({ ...order, items });
});

export { orders };
