
const { DateTime } = require('luxon');

// App should be available Monday to Friday, 09:00–17:00 in TIMEZONE (default America/Toronto)
module.exports = function businessHours(req, res, next) {
  const zone = process.env.TIMEZONE || 'America/Toronto';
  const now = DateTime.now().setZone(zone);
  const weekday = now.weekday; // 1 (Mon) ... 7 (Sun)
  const hour = now.hour;       // 0..23

  const isWeekday = weekday >= 1 && weekday <= 5;
  const inHours = hour >= 9 && hour < 17; // 9:00 inclusive to 16:59 inclusive

  if (isWeekday && inHours) return next();

  // Outside working hours -> show friendly page
  res.status(403).render('closed', {
    title: 'Closed',
    nowFormatted: now.toFormat('cccc, LLL dd yyyy, HH:mm'),
    zone,
    schedule: 'Monday to Friday, 09:00–17:00'
  });
}
