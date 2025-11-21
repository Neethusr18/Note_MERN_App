import mongoose from "mongoose";

const checklistItemSchema = new mongoose.Schema({
  text: {
    type: String,
    required: true
  },
  completed: {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const noteSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  title: {
    type: String,
    required: true,
    trim: true
  },
  content: {
    type: String,
    default: ""
  },
  tags: [{
    type: String,
    trim: true
  }],
  checklist: [checklistItemSchema],
  dueDate: {
    type: Date
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high', 'urgent'],
    default: 'medium'
  },
  color: {
    type: String,
    default: '#ffffff'
  },
  reminder: {
    enabled: { type: Boolean, default: false },
    time: Date,
    notified: { type: Boolean, default: false }
  },
  position: {
    x: { type: Number, default: 0 },
    y: { type: Number, default: 0 }
  },
  category: {
    type: String,
    enum: ['personal', 'work', 'shopping', 'health', 'finance', 'other'],
    default: 'personal'
  },
  isArchived: {
    type: Boolean,
    default: false
  },
  isPinned: {
    type: Boolean,
    default: false
  },
  progress: {
    type: Number,
    default: 0,
    min: 0,
    max: 100
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

noteSchema.pre("save", function(next) {
  this.updatedAt = Date.now();
  
  // Calculate progress based on checklist completion
  if (this.checklist.length > 0) {
    const completedItems = this.checklist.filter(item => item.completed).length;
    this.progress = Math.round((completedItems / this.checklist.length) * 100);
  }
  
  // Auto-set reminder if due date is set and no reminder exists
  if (this.dueDate && !this.reminder.enabled) {
    const reminderTime = new Date(this.dueDate);
    reminderTime.setHours(reminderTime.getHours() - 1);
    this.reminder = {
      enabled: true,
      time: reminderTime,
      notified: false
    };
  }
  
  next();
});

export default mongoose.model("Note", noteSchema);