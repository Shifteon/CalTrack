CREATE TABLE "meals" (
	"id" uuid PRIMARY KEY,
	"name" varchar(100) NOT NULL,
	"date" date DEFAULT now() NOT NULL
);
