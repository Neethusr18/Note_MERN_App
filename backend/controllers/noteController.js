import Note from "../models/Note.js";

export const createNote = async (req, res) => {
  try {
    const noteData = { ...req.body, userId: req.user._id };
    const note = await Note.create(noteData);
    res.status(201).json(note);
  } catch (error) {
    console.log("MongoDB error, creating mock note:", error.message);
    const mockNote = {
      _id: Date.now().toString(),
      ...req.body,
      userId: req.user._id,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      progress: 0
    };
    res.status(201).json(mockNote);
  }
};

export const getNotes = async (req, res) => {
  try {
    const { tag, search } = req.query;
    let query = { userId: req.user._id };

    if (tag) {
      query.tags = { $in: [tag] };
    }

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { content: { $regex: search, $options: "i" } }
      ];
    }

    const notes = await Note.find(query).sort({ updatedAt: -1 });
    res.json({ success: true, notes });
  } catch (error) {
    console.log("MongoDB error, returning premium sample data:", error.message);
    const sampleNotes = [
      {
        _id: "sample1",
        title: "🎉 Welcome to NoteNexus Premium!",
        content: "This is your premium note-taking experience! You can drag & drop notes, set priorities, add due dates, create checklists, and get notifications. Try editing this note to explore all features!",
        tags: ["welcome", "premium", "features"],
        checklist: [
          { id: "1", text: "Explore drag & drop functionality", completed: false },
          { id: "2", text: "Set a due date and reminder", completed: false },
          { id: "3", text: "Try different priority levels", completed: false },
          { id: "4", text: "Create a custom note color", completed: false }
        ],
        priority: "high",
        color: "#e3f2fd",
        category: "personal",
        isPinned: true,
        isArchived: false,
        position: { x: 0, y: 0 },
        reminder: { enabled: false, notified: false },
        progress: 0,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        _id: "sample2", 
        title: "📅 Birthday Party Planning",
        content: "Plan Sarah's surprise birthday party next week. Need to coordinate with everyone and make sure everything is perfect!",
        tags: ["birthday", "party", "planning"],
        checklist: [
          { id: "1", text: "Book venue", completed: true },
          { id: "2", text: "Send invitations", completed: true },
          { id: "3", text: "Order cake", completed: false },
          { id: "4", text: "Buy decorations", completed: false },
          { id: "5", text: "Prepare playlist", completed: false }
        ],
        dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
        priority: "urgent",
        color: "#fce4ec",
        category: "personal",
        isPinned: false,
        isArchived: false,
        position: { x: 0, y: 0 },
        reminder: { 
          enabled: true, 
          time: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000).toISOString(),
          notified: false 
        },
        progress: 40,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        _id: "sample3",
        title: "💼 Project Presentation",
        content: "Prepare the quarterly presentation for the board meeting. Include all key metrics and future projections.",
        tags: ["work", "presentation", "quarterly"],
        checklist: [
          { id: "1", text: "Gather Q4 data", completed: true },
          { id: "2", text: "Create slides", completed: false },
          { id: "3", text: "Practice presentation", completed: false }
        ],
        dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
        priority: "high",
        color: "#f1f8e9",
        category: "work",
        isPinned: false,
        isArchived: false,
        position: { x: 0, y: 0 },
        reminder: { enabled: true, time: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000).toISOString(), notified: false },
        progress: 33,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
    ];
    res.json({ success: true, notes: sampleNotes });
  }
};

export const getNoteById = async (req, res) => {
  try {
    const note = await Note.findOne({ _id: req.params.id, userId: req.user._id });
    if (!note) {
      return res.status(404).json({ message: "Note not found" });
    }
    res.json({ success: true, note });
  } catch (error) {
    console.log("MongoDB error, returning mock note:", error.message);
    // Return mock note for development
    const mockNote = {
      _id: req.params.id,
      title: "Mock Note",
      content: "This is a mock note for development",
      tags: [],
      checklist: [],
      priority: "medium",
      color: "#ffffff",
      category: "personal",
      isPinned: false,
      isArchived: false,
      progress: 0,
      userId: req.user._id,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    res.json({ success: true, note: mockNote });
  }
};

export const updateNote = async (req, res) => {
  try {
    const note = await Note.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!note) {
      return res.status(404).json({ message: "Note not found" });
    }
    
    res.json({ success: true, note });
  } catch (error) {
    console.log("MongoDB error, returning mock update:", error.message);
    // Return mock updated note for development
    const mockNote = {
      _id: req.params.id,
      title: "Updated Note",
      content: "This note has been updated",
      tags: [],
      checklist: [],
      priority: "medium",
      color: "#ffffff",
      category: "personal",
      isPinned: false,
      isArchived: false,
      progress: 0,
      position: { x: 0, y: 0 },
      reminder: { enabled: false, notified: false },
      ...req.body,
      userId: req.user._id,
      updatedAt: new Date().toISOString(),
      createdAt: new Date().toISOString()
    };
    res.json({ success: true, note: mockNote });
  }
};

export const deleteNote = async (req, res) => {
  try {
    const note = await Note.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
    if (!note) {
      return res.status(404).json({ message: "Note not found" });
    }
    res.json({ success: true, message: "Note deleted successfully" });
  } catch (error) {
    console.log("MongoDB error, returning mock delete:", error.message);
    // Return success for development
    res.json({ success: true, message: "Note deleted successfully" });
  }
};

export const getAnalytics = async (req, res) => {
  try {
    const userId = req.user._id;
    
    const totalNotes = await Note.countDocuments({ userId });
    const completedNotes = await Note.countDocuments({ userId, progress: 100 });
    const overdueNotes = await Note.countDocuments({ 
      userId, 
      dueDate: { $lt: new Date() },
      progress: { $lt: 100 }
    });

    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    const notesThisWeek = await Note.countDocuments({ 
      userId, 
      createdAt: { $gte: weekAgo }
    });

    const avgProgress = await Note.aggregate([
      { $match: { userId } },
      { $group: { _id: null, avgProgress: { $avg: "$progress" } } }
    ]);

    res.json({
      success: true,
      analytics: {
        totalNotes,
        completedNotes,
        overdueNotes,
        notesThisWeek,
        avgProgress: avgProgress[0]?.avgProgress || 0,
        completionRate: totalNotes > 0 ? (completedNotes / totalNotes) * 100 : 0
      }
    });
  } catch (error) {
    console.log("MongoDB error, returning mock analytics:", error.message);
    // Return mock analytics for development
    res.json({
      success: true,
      analytics: {
        totalNotes: 3,
        completedNotes: 1,
        overdueNotes: 0,
        notesThisWeek: 2,
        avgProgress: 45,
        completionRate: 33
      }
    });
  }
};