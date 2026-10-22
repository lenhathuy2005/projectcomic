const express = require('express');
const authRoutes = require('./modules/auth/routes/auth.routes');
const userRoutes = require('./modules/users/routes/user.routes');
const comicRoutes = require('./modules/comics/routes/comic.routes');
const guildRoutes = require('./modules/guilds/routes/guild.routes');
const vipRoutes = require('./modules/vip/routes/vip.routes');
const afkRoutes = require('./modules/afk/routes/afk.routes');
const shopRoutes = require('./modules/shop/routes/shop.routes');
const chatRoutes = require('./modules/chat/routes/chat.routes');
const notificationRoutes = require('./modules/notifications/routes/notification.routes');
const chapterRoutes = require('./modules/chapters/routes/chapter.routes');
const rankingRoutes = require('./modules/rankings/routes/ranking.routes');
const router = express.Router();

router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/comics', comicRoutes);
router.use('/guilds', guildRoutes);
router.use('/vip', vipRoutes);
router.use('/afk', afkRoutes);
router.use('/shop', shopRoutes);
router.use('/chat', chatRoutes);
router.use('/notifications', notificationRoutes);
router.use('/chapters', chapterRoutes);
router.use('/rankings', rankingRoutes);

module.exports = router;
