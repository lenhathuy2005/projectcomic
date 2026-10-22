const { query } = require('../../../config/database');

async function listMyNotifications(userId, filters = {}) {
  return query(
    `SELECT *
     FROM user_notifications
     WHERE user_id = :userId
       AND (:isRead IS NULL OR is_read = :isRead)
     ORDER BY created_at DESC
     LIMIT :limit`,
    {
      userId,
      isRead: filters.isRead ?? null,
      limit: Number(filters.limit || 50),
    }
  );
}

async function markAsRead(userId, notificationId) {
  await query(
    `UPDATE user_notifications
     SET is_read = 1, read_at = NOW()
     WHERE id = :notificationId AND user_id = :userId`,
    { notificationId, userId }
  );
  return { notificationId: Number(notificationId), isRead: true };
}

module.exports = { listMyNotifications, markAsRead };
