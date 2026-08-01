import { Prisma } from '../generated/prisma/client.js';

type ActivityWithUser = Prisma.ActivityGetPayload<{
  include: {
    user: true;
  };
}>;

export class ActivityMapper {
  static toResponse(activity: ActivityWithUser) {
    return {
      id: activity.id,

      action: activity.action,
      entityType: activity.entityType,
      entityId: activity.entityId,
      description: activity.description,

      user: {
        id: activity.user.id,
        name: activity.user.name,
        email: activity.user.email,
      },

      createdAt: activity.createdAt,
    };
  }
}