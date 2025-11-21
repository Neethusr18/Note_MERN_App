import Note from "../models/Note.js";

export const getNotifications = async (req, res) => {
  try {
    const now = new Date();
    const upcoming = new Date(now.getTime() + 24 * 60 * 60 * 1000); // Next 24 hours
    
    const notifications = await Note.find({
      userId: req.user._id,
      $or: [
        {
          dueDate: { $lte: upcoming, $gte: now },
          isArchived: false
        },
        {
          "reminder.enabled": true,
          "reminder.time": { $lte: upcoming, $gte: now },
          "reminder.notified": false,
          isArchived: false
        }
      ]
    }).sort({ dueDate: 1 });

    const formattedNotifications = notifications.map(note => ({
      id: note._id,
      title: note.title,
      message: note.dueDate <= now ? 
        `Due date passed for "${note.title}"` : 
        `Reminder: "${note.title}" is due soon`,
      type: note.dueDate <= now ? 'overdue' : 'reminder',
      dueDate: note.dueDate,
      priority: note.priority
    }));

    res.json({ success: true, notifications: formattedNotifications });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const markNotificationRead = async (req, res) => {
  try {
    await Note.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      { "reminder.notified": true }
    );
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};