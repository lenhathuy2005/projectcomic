const ApiResponse = require('../../../utils/apiResponse');
const asyncHandler = require('../../../utils/asyncHandler');
const notificationService = require('../services/notification.service');

exports.listMyNotifications = asyncHandler(async (req, res) => {
  const data = await notificationService.listMyNotifications(req.user.id, req.query);
  return ApiResponse.success(res, data, 'Lấy danh sách thông báo thành công');
});

exports.markAsRead = asyncHandler(async (req, res) => {
  const data = await notificationService.markAsRead(req.user.id, req.params.id);
  return ApiResponse.success(res, data, 'Đánh dấu đã đọc thành công');
});
