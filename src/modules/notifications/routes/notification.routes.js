const express = require('express');
const controller = require('../controllers/notification.controller');
const { requireAuth } = require('../../../middlewares/auth.middleware');

const router = express.Router();

/**
 * @openapi
 * tags:
 *   - name: Notifications
 *     description: Quản lý thông báo người dùng
 */

/**
 * @openapi
 * /api/notifications/me:
 *   get:
 *     tags:
 *       - Notifications
 *     summary: Lấy danh sách thông báo của tôi
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lấy danh sách thông báo thành công
 *       401:
 *         description: Chưa đăng nhập hoặc token không hợp lệ
 */
router.get('/me', requireAuth, controller.listMyNotifications);

/**
 * @openapi
 * /api/notifications/{id}/read:
 *   patch:
 *     tags:
 *       - Notifications
 *     summary: Đánh dấu thông báo đã đọc
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       200:
 *         description: Đánh dấu đã đọc thành công
 *       401:
 *         description: Chưa đăng nhập hoặc token không hợp lệ
 *       404:
 *         description: Không tìm thấy thông báo
 */
router.patch('/:id/read', requireAuth, controller.markAsRead);

module.exports = router;