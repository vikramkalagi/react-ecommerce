/*
  Warnings:

  - Added the required column `entityId` to the `Activity` table without a default value. This is not possible if the table is not empty.
  - Added the required column `entityType` to the `Activity` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Activity" ADD COLUMN     "description" TEXT,
ADD COLUMN     "entityId" TEXT NOT NULL,
ADD COLUMN     "entityType" TEXT NOT NULL;

-- CreateIndex
CREATE INDEX "Activity_entityType_idx" ON "Activity"("entityType");

-- CreateIndex
CREATE INDEX "Activity_entityId_idx" ON "Activity"("entityId");
