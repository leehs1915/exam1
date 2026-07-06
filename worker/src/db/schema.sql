CREATE TABLE IF NOT EXISTS menu_items (
    id           INTEGER PRIMARY KEY AUTOINCREMENT,
    name         TEXT    NOT NULL,
    category     TEXT    NOT NULL DEFAULT 'bread',
    description  TEXT,
    price        INTEGER NOT NULL,
    image_key    TEXT,
    is_available INTEGER NOT NULL DEFAULT 1,
    sort_order   INTEGER NOT NULL DEFAULT 0,
    created_at   TEXT    NOT NULL DEFAULT (datetime('now')),
    updated_at   TEXT    NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS orders (
    id             INTEGER PRIMARY KEY AUTOINCREMENT,
    order_number   TEXT    NOT NULL UNIQUE,
    customer_name  TEXT    NOT NULL,
    customer_phone TEXT    NOT NULL,
    recipient_name TEXT    NOT NULL,
    zip_code       TEXT    NOT NULL,
    address        TEXT    NOT NULL,
    address_detail TEXT,
    total_amount   INTEGER NOT NULL,
    status         TEXT    NOT NULL DEFAULT 'pending',
    note           TEXT,
    created_at     TEXT    NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS order_items (
    id           INTEGER PRIMARY KEY AUTOINCREMENT,
    order_id     INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
    menu_item_id INTEGER NOT NULL REFERENCES menu_items(id),
    menu_name    TEXT    NOT NULL,
    unit_price   INTEGER NOT NULL,
    quantity     INTEGER NOT NULL CHECK(quantity > 0),
    subtotal     INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS gallery_images (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    title       TEXT,
    image_key   TEXT    NOT NULL,
    sort_order  INTEGER NOT NULL DEFAULT 0,
    is_visible  INTEGER NOT NULL DEFAULT 1,
    created_at  TEXT    NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_menu_category     ON menu_items(category, is_available);
CREATE INDEX IF NOT EXISTS idx_orders_status     ON orders(status);
CREATE INDEX IF NOT EXISTS idx_order_items_order ON order_items(order_id);

INSERT OR IGNORE INTO menu_items (id, name, category, description, price, sort_order) VALUES
(1, '대추빵 기본',           'bread',    '국산 대추를 듬뿍 넣은 촉촉한 기본 대추빵입니다.',               3500, 1),
(2, '대추빵 크림치즈',       'bread',    '부드러운 크림치즈와 대추의 달콤한 조화를 즐겨보세요.',           4000, 2),
(3, '대추 호두빵',           'bread',    '고소한 호두와 달콤한 대추가 만난 특별한 빵입니다.',               4200, 3),
(4, '계절 대추 롤케이크',    'seasonal', '제철 대추로 만든 촉촉한 롤케이크. 한정 판매입니다.',             22000, 4),
(5, '대추빵 선물세트 10개입','gift',     '소중한 분께 드리기 좋은 대추빵 선물세트입니다.',                 32000, 5),
(6, '대추빵 선물세트 20개입','gift',     '대용량 선물세트. 특별한 날 더 특별하게 선물하세요.',             58000, 6);
