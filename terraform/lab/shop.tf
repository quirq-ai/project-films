# The film's example, whole. Made up for the film and never run: there is no Terraform on
# this Mac. On screen it is shortened to the lines marked (shown).

terraform {
  required_providers {
    aws    = { source = "hashicorp/aws", version = "~> 6.75" }
    random = { source = "hashicorp/random", version = "~> 3.9" }
  }
}

provider "aws" {
  region = "us-east-1"
}

resource "aws_db_instance" "shop" {          # (shown)
  engine              = "mysql"              # (shown)
  instance_class      = "db.t3.micro"
  allocated_storage   = 20
  username            = "shop"
  password            = random_password.db.result # (shown)
  skip_final_snapshot = true
}

resource "aws_s3_bucket" "photos" {}         # (shown)

resource "random_password" "db" {            # (shown)
  length  = 16                               # (shown)
  special = false                            # (shown) Amazon refuses "/", "\"" and "@" here
}
