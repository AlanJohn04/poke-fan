// Sample users for the dating app
export const mockUsers = [
  {
    id: "user1",
    name: "Emma Wilson",
    email: "emma@example.com",
    friends: ["user2", "user3"],
    requests: [],
    avatar: "👩‍💼",
  },
  {
    id: "user2",
    name: "Alex Chen",
    email: "alex@example.com",
    friends: ["user1", "user4"],
    requests: [],
    avatar: "👨‍💻",
  },
  {
    id: "user3",
    name: "Sofia Rodriguez",
    email: "sofia@example.com",
    friends: ["user1"],
    requests: ["user4"],
    avatar: "👩‍🎨",
  },
  {
    id: "user4",
    name: "Marcus Johnson",
    email: "marcus@example.com",
    friends: ["user2"],
    requests: [],
    avatar: "👨‍🎤",
  },
  {
    id: "user5",
    name: "Lily Zhang",
    email: "lily@example.com",
    friends: [],
    requests: ["user1"],
    avatar: "👩‍🔬",
  },
  {
    id: "currentUser",
    name: "You",
    email: "you@example.com",
    friends: ["user1", "user2"],
    requests: ["user5"],
    avatar: "😊",
  },
]

// Mock message storage
export const mockMessages = {}

// Mock Firebase-like class
export class MockFirestore {
  static instance

  constructor() {
    this.users = [...mockUsers]
    this.messages = {}
    this.listeners = {}
  }

  static getInstance() {
    if (!MockFirestore.instance) {
      MockFirestore.instance = new MockFirestore()
    }
    return MockFirestore.instance
  }

  // Get current user (simulating auth)
  getCurrentUser() {
    return this.users.find((u) => u.id === "currentUser") || this.users[0]
  }

  // Get all users
  getAllUsers() {
    return this.users
  }

  // Get user by ID
  getUser(id) {
    return this.users.find((u) => u.id === id)
  }

  // Update user
  updateUser(userId, updates) {
    const userIndex = this.users.findIndex((u) => u.id === userId)
    if (userIndex !== -1) {
      this.users[userIndex] = { ...this.users[userIndex], ...updates }
      this.notifyListeners(`user_${userId}`, this.users[userIndex])
    }
  }

  // Send friend request
  sendFriendRequest(fromId, toId) {
    const toUser = this.getUser(toId)
    if (toUser && !toUser.requests.includes(fromId)) {
      this.updateUser(toId, {
        requests: [...toUser.requests, fromId],
      })
    }
  }

  // Accept friend request
  acceptFriendRequest(userId, requesterId) {
    const user = this.getUser(userId)
    const requester = this.getUser(requesterId)

    if (user && requester) {
      this.updateUser(userId, {
        friends: [...user.friends, requesterId],
        requests: user.requests.filter((id) => id !== requesterId),
      })
      this.updateUser(requesterId, {
        friends: [...requester.friends, userId],
      })
    }
  }

  // Decline friend request
  declineFriendRequest(userId, requesterId) {
    const user = this.getUser(userId)
    if (user) {
      this.updateUser(userId, {
        requests: user.requests.filter((id) => id !== requesterId),
      })
    }
  }

  // Get messages for chat
  getMessages(chatId) {
    return this.messages[chatId] || []
  }

  // Send message
  sendMessage(chatId, message) {
    if (!this.messages[chatId]) {
      this.messages[chatId] = []
    }

    const newMessage = {
      ...message,
      id: `msg_${Date.now()}_${Math.random()}`,
      createdAt: new Date(),
    }

    this.messages[chatId].push(newMessage)
    this.notifyListeners(`messages_${chatId}`, this.messages[chatId])
  }

  // Subscribe to changes
  onSnapshot(path, callback) {
    if (!this.listeners[path]) {
      this.listeners[path] = []
    }
    this.listeners[path].push(callback)

    // Return unsubscribe function
    return () => {
      this.listeners[path] = this.listeners[path].filter((cb) => cb !== callback)
    }
  }

  notifyListeners(path, data) {
    if (this.listeners[path]) {
      this.listeners[path].forEach((callback) => callback(data))
    }
  }
}
