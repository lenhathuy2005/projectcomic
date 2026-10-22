const express = require('express');
const controller = require('../controllers/chat.controller');
const { requireAuth } = require('../../../middlewares/auth.middleware');

const router = express.Router();

/**
 * @openapi
 * tags:
 *   - name: Chat
 *     description: Hệ thống chat
 */

/**
 * @openapi
 * /api/chat/rooms:
 *   get:
 *     tags:
 *       - Chat
 *     summary: Lấy danh sách phòng chat
 *     responses:
 *       200:
 *         description: Lấy danh sách phòng chat thành công
 */
router.get('/rooms', controller.listRooms);

/**
 * @openapi
 * /api/chat/rooms/{roomId}/messages:
 *   get:
 *     tags:
 *       - Chat
 *     summary: Lấy danh sách tin nhắn trong phòng
 *     parameters:
 *       - name: roomId
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       200:
 *         description: Lấy danh sách tin nhắn thành công
 */
router.get('/rooms/:roomId/messages', controller.getRoomMessages);

/**
 * @openapi
 * /api/chat/rooms/{roomId}/messages:
 *   post:
 *     tags:
 *       - Chat
 *     summary: Gửi tin nhắn vào phòng chat
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: roomId
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *         example: 4
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               content:
 *                 type: string
 *                 example: Bang hội điểm danh nào
 *               messageType:
 *                 type: string
 *                 example: text
 *     responses:
 *       200:
 *         description: Gửi tin nhắn thành công
 *       401:
 *         description: Chưa đăng nhập hoặc token không hợp lệ
 */
router.post('/rooms/:roomId/messages', requireAuth, controller.sendMessage);

module.exports = router;