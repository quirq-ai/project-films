// The file: three blocks, shortened from lab/shop.tf. The same words wherever a block is shown.

export const BLOCKS = {
  db: ['resource "aws_db_instance" "shop" {', '  engine   = "mysql"', "  password = random_password.db.result", "}"],
  photos: ['resource "aws_s3_bucket" "photos" {}'],
  pw: ['resource "random_password" "db" {', "  length  = 16", "  special = false", "}"],
};
const e = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
/** The lines of a block, each in its own row. */
export const block = (key) => BLOCKS[key].map((l) => `<div class="ln">${e(l)}</div>`).join("");
