const ApiResponse = require('../../../utils/apiResponse');
const asyncHandler = require('../../../utils/asyncHandler');
const chatService = require('../services/chat.service');

exports.listRooms = asyncHandler(async (req, res) => {
  const data = await chatService.listRooms(req.query);
  return ApiResponse.success(res, data, 'Lấy danh sách room chat thành công');
});

exports.getRoomMessages = asyncHandler(async (req, res) => {
  const data = await chatService.getRoomMessages(req.params.roomId, req.query.limit);
  return ApiResponse.success(res, data, 'Lấy danh sách tin nhắn thành công');
});

exports.sendMessage = asyncHandler(async (req, res) => {
  const data = await chatService.sendMessage(req.params.roomId, req.user.id, req.body);
  return ApiResponse.success(res, data, 'Gửi tin nhắn thành công', 201);
});
