#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/5276e22a2119246fd52bb60eeb9445ebabe8b30d096fc92a3b9c944a91014eb5/contract';
import startContract from '../../snapshots/5276e22a2119246fd52bb60eeb9445ebabe8b30d096fc92a3b9c944a91014eb5/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/befa2f0fb6de2fda2f9cd18519bc4fe9b5b8898a3fb538ba5ce099842f885106/contract';
import endContract from '../../snapshots/befa2f0fb6de2fda2f9cd18519bc4fe9b5b8898a3fb538ba5ce099842f885106/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, fn, lit, primaryKey } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createTable({
        schema: 'public',
        table: 'incomplete_order',
        columns: [
          col('cartItems', 'json', { notNull: true, codecRef: { codecId: 'pg/json@1' } }),
          col('convertedOrderId', 'int4', { codecRef: { codecId: 'pg/int4@1' } }),
          col('createdAt', 'timestamptz', {
            notNull: true,
            default: fn('now()'),
            codecRef: { codecId: 'pg/timestamptz-temporal@1' },
          }),
          col('crmNotes', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('customerEmail', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('customerName', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('customerPhone', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('sessionId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('shippingAddress', 'json', { codecRef: { codecId: 'pg/json@1' } }),
          col('shippingFee', 'numeric(12,2)', {
            notNull: true,
            default: lit('0.00'),
            codecRef: { codecId: 'pg/numeric@1', typeParams: { precision: 12, scale: 2 } },
          }),
          col('source', 'text', {
            notNull: true,
            default: lit('CHECKOUT'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('status', 'text', {
            notNull: true,
            default: lit('PENDING'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('subtotal', 'numeric(12,2)', {
            notNull: true,
            default: lit('0.00'),
            codecRef: { codecId: 'pg/numeric@1', typeParams: { precision: 12, scale: 2 } },
          }),
          col('totalAmount', 'numeric(12,2)', {
            notNull: true,
            default: lit('0.00'),
            codecRef: { codecId: 'pg/numeric@1', typeParams: { precision: 12, scale: 2 } },
          }),
          col('updatedAt', 'timestamptz', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-temporal@1' },
          }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'landing_page',
        columns: [
          col('badgeText', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('countdownTarget', 'timestamptz', {
            codecRef: { codecId: 'pg/timestamptz-temporal@1' },
          }),
          col('createdAt', 'timestamptz', {
            notNull: true,
            default: fn('now()'),
            codecRef: { codecId: 'pg/timestamptz-temporal@1' },
          }),
          col('customContent', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('faqs', 'json', { notNull: true, codecRef: { codecId: 'pg/json@1' } }),
          col('features', 'json', { notNull: true, codecRef: { codecId: 'pg/json@1' } }),
          col('gallery', 'json', { notNull: true, codecRef: { codecId: 'pg/json@1' } }),
          col('headline', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('isPublished', 'bool', {
            notNull: true,
            default: lit(true),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('productId', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('slug', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('subHeadline', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('title', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('updatedAt', 'timestamptz', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-temporal@1' },
          }),
          col('videoUrl', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('viewsCount', 'int4', {
            notNull: true,
            default: lit(0),
            codecRef: { codecId: 'pg/int4@1' },
          }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'size_chart',
        columns: [
          col('columns', 'json', { notNull: true, codecRef: { codecId: 'pg/json@1' } }),
          col('createdAt', 'timestamptz', {
            notNull: true,
            default: fn('now()'),
            codecRef: { codecId: 'pg/timestamptz-temporal@1' },
          }),
          col('description', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('image', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('name', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('rows', 'json', { notNull: true, codecRef: { codecId: 'pg/json@1' } }),
          col('tips', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('unit', 'text', {
            notNull: true,
            default: lit('inches'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('updatedAt', 'timestamptz', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-temporal@1' },
          }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.addColumn({
        schema: 'public',
        table: 'order',
        column: col('source', 'text', {
          notNull: true,
          default: lit('WEBSITE'),
          codecRef: { codecId: 'pg/text@1' },
        }),
      }),
      this.addColumn({
        schema: 'public',
        table: 'product',
        column: col('sizeChartId', 'int4', { codecRef: { codecId: 'pg/int4@1' } }),
      }),
      this.addColumn({
        schema: 'public',
        table: 'product',
        column: col('specifications', 'text', { codecRef: { codecId: 'pg/text@1' } }),
      }),
      this.addColumn({
        schema: 'public',
        table: 'product_variant',
        column: col('barcode', 'text', { codecRef: { codecId: 'pg/text@1' } }),
      }),
      this.addUnique({
        schema: 'public',
        table: 'landing_page',
        constraint: 'landing_page_slug_key',
        columns: ['slug'],
      }),
      this.addCheckConstraint({
        schema: 'public',
        table: 'order',
        constraint: 'order_source_check_aff71fc3',
        expression:
          "\"source\" IN ('WEBSITE', 'LANDING_PAGE', 'PHONE_CALL', 'WHATSAPP', 'MESSENGER', 'OUTLET_POS', 'MANUAL_OTHER')",
      }),
      this.addUnique({
        schema: 'public',
        table: 'product_variant',
        constraint: 'product_variant_barcode_key',
        columns: ['barcode'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'incomplete_order',
        index: 'incomplete_order_convertedOrderId_idx_ad673000',
        columns: ['convertedOrderId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'incomplete_order',
        index: 'incomplete_order_createdAt_idx_9575dbd7',
        columns: ['createdAt'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'incomplete_order',
        index: 'incomplete_order_customerPhone_idx_1a740fd5',
        columns: ['customerPhone'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'incomplete_order',
        index: 'incomplete_order_sessionId_idx_29f415d4',
        columns: ['sessionId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'incomplete_order',
        index: 'incomplete_order_status_idx_e98638ab',
        columns: ['status'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'landing_page',
        index: 'landing_page_productId_idx_5858600a',
        columns: ['productId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'order',
        index: 'order_source_idx_c937a07d',
        columns: ['source'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'product',
        index: 'product_sizeChartId_idx_2392ab03',
        columns: ['sizeChartId'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'incomplete_order',
        foreignKey: {
          name: 'incomplete_order_convertedOrderId_fkey',
          columns: ['convertedOrderId'],
          references: { schema: 'public', table: 'order', columns: ['id'] },
          onDelete: 'setNull',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'landing_page',
        foreignKey: {
          name: 'landing_page_productId_fkey',
          columns: ['productId'],
          references: { schema: 'public', table: 'product', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'product',
        foreignKey: {
          name: 'product_sizeChartId_fkey',
          columns: ['sizeChartId'],
          references: { schema: 'public', table: 'size_chart', columns: ['id'] },
          onDelete: 'setNull',
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
