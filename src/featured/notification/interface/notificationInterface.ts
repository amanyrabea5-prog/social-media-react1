export interface NotificationActor {
  _id: string;
  name: string;
  username: string;
  photo: string;
}

export interface NotificationEntity {
  _id: string;
  content?: string;
  body?: string;
  image?: string;
}

export interface NotificationItemType {
  _id: string;
  type: "like" | "comment" | "share" | "follow" | string;
  actor: NotificationActor;
  entity?: NotificationEntity;
  entityType?: string;
  isRead: boolean;
  createdAt: string;
}

export interface NotificationsData {
  notifications: NotificationItemType[];
}

export interface Pagination {
  currentPage: number;
  limit: number;
  total: number;
  numberOfPages: number;
}

export interface NotificationsRes {
  success: boolean;
  message: string;
  data: NotificationsData;
  meta: {
    pagination: Pagination;
  };
}

export interface UnreadCountRes {
  success: boolean;
  message: string;
  data: {
    count: number;
  };
}