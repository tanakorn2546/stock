-- 1. ตารางตำแหน่งจัดเก็บ (โกดัง / Block / ชั้นวาง)
CREATE TABLE locations (
  id BIGSERIAL PRIMARY KEY,
  warehouse TEXT NOT NULL CHECK (warehouse IN ('WAREHOUSE 1', 'WAREHOUSE 2')),
  block TEXT NOT NULL,
  shelf TEXT NOT NULL,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (warehouse, block, shelf)
);

-- 2. ตารางข้อมูลสินค้าหลัก (Master SKU)
CREATE TABLE products (
  id BIGSERIAL PRIMARY KEY,
  group_name TEXT NOT NULL,
  type_name TEXT,
  brand TEXT,
  model TEXT,
  product_name TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (group_name, COALESCE(type_name, ''), COALESCE(brand, ''), COALESCE(model, ''), product_name)
);

-- 3. ตารางสต็อกรายเครื่องตามเลข Serial Number (SN)
CREATE TABLE inventory_units (
  id BIGSERIAL PRIMARY KEY,
  product_id BIGINT NOT NULL REFERENCES products(id) ON RESTRICT,
  location_id BIGINT NOT NULL REFERENCES locations(id) ON RESTRICT,
  sn TEXT NOT NULL UNIQUE,
  unit_part TEXT NOT NULL DEFAULT 'ครบชุด', -- เช่น 'คอยล์เย็น', 'คอยล์ร้อน', 'ครบชุด'
  status TEXT NOT NULL DEFAULT 'in_stock' CHECK (status IN ('in_stock', 'reserved', 'shipped')),
  note TEXT DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. ตารางประวัติการเคลื่อนไหวสต็อก (รับเข้า / ย้ายเชลล์ / นำออก)
CREATE TABLE stock_movements (
  id BIGSERIAL PRIMARY KEY,
  unit_id BIGINT NOT NULL REFERENCES inventory_units(id) ON CASCADE,
  action TEXT NOT NULL CHECK (action IN ('IN', 'MOVE', 'OUT')),
  from_location_id BIGINT REFERENCES locations(id),
  to_location_id BIGINT REFERENCES locations(id),
  ref_doc TEXT, -- เลขที่บิลขาย หรือ ใบเบิกสินค้า
  acted_by TEXT, -- ชื่อพนักงานผู้ทำรายการ
  note TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- สร้าง Index เพื่อให้ค้นหาเลข SN และเช็คของตามโกดังได้เร็วทันทีแม้มีหลักหมื่นรายการ
CREATE INDEX idx_inventory_units_sn ON inventory_units (LOWER(sn));
CREATE INDEX idx_inventory_units_status ON inventory_units (status);
CREATE INDEX idx_inventory_units_location ON inventory_units (location_id);
CREATE INDEX idx_products_brand_model ON products (brand, model);
