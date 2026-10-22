const { query, transaction } = require('../../../config/database');
const ApiError = require('../../../utils/ApiError');

async function listRooms(filters = {}) {
  return query(
    `SELECT cr.*, g.name AS guild_name, vl.name AS min_vip_name
     FROM chat_rooms cr
     LEFT JOIN guilds g ON g.id = cr.linked_guild_id
     LEFT JOIN vip_levels vl ON vl.id = cr.min_vip_level_id
     WHERE (:roomType IS NULL OR cr.room_type = :roomType)
       AND cr.is_active = 1
     ORDER BY cr.id DESC`,
    { roomType: filters.roomType || null }
  );
}

async function getRoomMessages(roomId, limit = 50) {
  const roomRows = await query('SELECT * FROM chat_rooms WHERE id = :roomId LIMIT 1', { roomId });
  if (!roomRows.length) throw new ApiError(404, 'Chat room not found');

  const messages = await query(
    `SELECT cm.id, cm.room_id, cm.user_id, cm.reply_to_message_id, cm.message_type, cm.content,
            cm.is_deleted, cm.sent_at,
            u.display_name, u.avatar_url
     FROM chat_messages cm
     JOIN users u ON u.id = cm.user_id
     WHERE cm.room_id = :roomId
     ORDER BY cm.sent_at DESC
     LIMIT :limit`,
    { roomId, limit: Number(limit) }
  );
  return { room: roomRows[0], messages };
}

async function sendMessage(roomId, userId, payload) {
  return transaction(async (conn) => {
    const roomRows = await query('SELECT * FROM chat_rooms WHERE id = :roomId AND is_active = 1 LIMIT 1', { roomId });
    if (!roomRows.length) throw new ApiError(404, 'Chat room not found');

    const [result] = await conn.execute(
      `INSERT INTO chat_messages (room_id, user_id, reply_to_message_id, message_type, content)
       VALUES (?, ?, ?, ?, ?)`,
      [roomId, userId, payload.replyToMessageId || null, payload.messageType || 'text', payload.content]
    );
    return { id: result.insertId };
  });
}

module.exports = { listRooms, getRoomMessages, sendMessage };
