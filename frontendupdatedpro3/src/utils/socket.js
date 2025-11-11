import { io } from 'socket.io-client'
import { store } from '../store/store'
import { selectToken, selectUser } from '../store/slices/authSlice'
import toast from 'react-hot-toast'

class SocketManager {
  constructor() {
    this.socket = null
    this.isConnected = false
    this.reconnectAttempts = 0
    this.maxReconnectAttempts = 5
    this.reconnectDelay = 1000
    this.eventHandlers = new Map()
  }

  // Initialize socket connection
  initialize() {
    if (this.socket) {
      return
    }

    const state = store.getState()
    const token = selectToken(state)
    const user = selectUser(state)

    if (!token || !user) {
      console.warn('Socket initialization failed: No token or user')
      return
    }

    // Create socket connection
    this.socket = io(import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000', {
      auth: {
        token: token
      },
      transports: ['websocket', 'polling'],
      upgrade: true,
      rememberUpgrade: true,
      timeout: 20000,
      forceNew: true
    })

    this.setupEventListeners()
    this.setupReconnection()
  }

  // Setup socket event listeners
  setupEventListeners() {
    if (!this.socket) return

    // Connection events
    this.socket.on('connect', () => {
      this.isConnected = true
      this.reconnectAttempts = 0
      this.joinUserRooms()
    })

    this.socket.on('disconnect', (reason) => {
      this.isConnected = false
      
      if (reason === 'io server disconnect') {
        // Server disconnected us, try to reconnect
        this.socket.connect()
      }
    })

    this.socket.on('connect_error', (error) => {
      console.error('Socket connection error:', error)
      this.isConnected = false
      
      if (error.message === 'Invalid token') {
        console.error('Invalid token, clearing auth state')
        // Handle invalid token
        store.dispatch({ type: 'auth/clearAuth' })
      }
    })

    // Authentication events
    this.socket.on('authenticated', (data) => {
      this.joinUserRooms()
    })

    this.socket.on('unauthorized', (data) => {
      console.error('Socket unauthorized:', data)
      toast.error('Connection unauthorized. Please login again.')
    })

    // Real-time events
    this.socket.on('new_article', (data) => {
      this.handleNewArticle(data)
    })

    this.socket.on('article_updated', (data) => {

      this.handleArticleUpdate(data)
    })

    this.socket.on('article_deleted', (data) => {

      this.handleArticleDelete(data)
    })

    this.socket.on('new_annotation', (data) => {

      this.handleNewAnnotation(data)
    })

    this.socket.on('annotation_updated', (data) => {
      console.log('Annotation updated:', data)
      this.handleAnnotationUpdate(data)
    })

    this.socket.on('annotation_deleted', (data) => {
      console.log('Annotation deleted:', data)
      this.handleAnnotationDelete(data)
    })

    this.socket.on('new_vote', (data) => {
      console.log('New vote received:', data)
      this.handleNewVote(data)
    })

    this.socket.on('vote_updated', (data) => {
      console.log('Vote updated:', data)
      this.handleVoteUpdate(data)
    })

    this.socket.on('vote_deleted', (data) => {
      console.log('Vote deleted:', data)
      this.handleVoteDelete(data)
    })

    this.socket.on('new_source', (data) => {
      console.log('New source received:', data)
      this.handleNewSource(data)
    })

    this.socket.on('source_updated', (data) => {
      console.log('Source updated:', data)
      this.handleSourceUpdate(data)
    })

    this.socket.on('source_deleted', (data) => {
      console.log('Source deleted:', data)
      this.handleSourceDelete(data)
    })

    this.socket.on('new_notification', (data) => {
      console.log('New notification received:', data)
      this.handleNewNotification(data)
    })

    this.socket.on('notification_updated', (data) => {
      console.log('Notification updated:', data)
      this.handleNotificationUpdate(data)
    })

    this.socket.on('notification_deleted', (data) => {
      console.log('Notification deleted:', data)
      this.handleNotificationDelete(data)
    })

    // User events
    this.socket.on('user_joined', (data) => {
      console.log('User joined:', data)
      this.handleUserJoined(data)
    })

    this.socket.on('user_left', (data) => {
      console.log('User left:', data)
      this.handleUserLeft(data)
    })

    this.socket.on('user_typing', (data) => {
      console.log('User typing:', data)
      this.handleUserTyping(data)
    })

    this.socket.on('user_stopped_typing', (data) => {
      console.log('User stopped typing:', data)
      this.handleUserStoppedTyping(data)
    })

    // System events
    this.socket.on('system_maintenance', (data) => {
      console.log('System maintenance:', data)
      this.handleSystemMaintenance(data)
    })

    this.socket.on('system_update', (data) => {
      console.log('System update:', data)
      this.handleSystemUpdate(data)
    })

    // Error events
    this.socket.on('error', (error) => {
      console.error('Socket error:', error)
      toast.error('Connection error occurred')
    })

    // Custom events
    this.socket.on('custom_event', (data) => {
      console.log('Custom event received:', data)
      this.handleCustomEvent(data)
    })
  }

  // Setup reconnection logic
  setupReconnection() {
    if (!this.socket) return

    this.socket.on('disconnect', (reason) => {
      if (reason === 'io client disconnect') {
        // Client disconnected, don't reconnect
        return
      }

      if (this.reconnectAttempts < this.maxReconnectAttempts) {
        this.reconnectAttempts++
        const delay = this.reconnectDelay * Math.pow(2, this.reconnectAttempts - 1)
        
        console.log(`Attempting to reconnect in ${delay}ms (attempt ${this.reconnectAttempts}/${this.maxReconnectAttempts})`)
        
        setTimeout(() => {
          if (this.socket && !this.isConnected) {
            this.socket.connect()
          }
        }, delay)
      } else {
        console.error('Max reconnection attempts reached')
        toast.error('Connection lost. Please refresh the page.')
      }
    })
  }

  // Join user-specific rooms
  joinUserRooms() {
    if (!this.socket || !this.isConnected) return

    const state = store.getState()
    const user = selectUser(state)

    if (!user) return

    // Join user's personal room
    this.socket.emit('join_room', {
      room: `user_${user._id}`,
      type: 'user'
    })

    // Join user's subscription rooms
    if (user.subscriptions && user.subscriptions.length > 0) {
      user.subscriptions.forEach(subscription => {
        this.socket.emit('join_room', {
          room: `subscription_${subscription._id}`,
          type: 'subscription'
        })
      })
    }

    // Join user's favorite categories
    if (user.favoriteCategories && user.favoriteCategories.length > 0) {
      user.favoriteCategories.forEach(category => {
        this.socket.emit('join_room', {
          room: `category_${category}`,
          type: 'category'
        })
      })
    }

    // Join user's favorite sources
    if (user.favoriteSources && user.favoriteSources.length > 0) {
      user.favoriteSources.forEach(source => {
        this.socket.emit('join_room', {
          room: `source_${source._id}`,
          type: 'source'
        })
      })
    }
  }

  // Leave user-specific rooms
  leaveUserRooms() {
    if (!this.socket || !this.isConnected) return

    const state = store.getState()
    const user = selectUser(state)

    if (!user) return

    // Leave user's personal room
    this.socket.emit('leave_room', {
      room: `user_${user._id}`,
      type: 'user'
    })

    // Leave user's subscription rooms
    if (user.subscriptions && user.subscriptions.length > 0) {
      user.subscriptions.forEach(subscription => {
        this.socket.emit('leave_room', {
          room: `subscription_${subscription._id}`,
          type: 'subscription'
        })
      })
    }

    // Leave user's favorite categories
    if (user.favoriteCategories && user.favoriteCategories.length > 0) {
      user.favoriteCategories.forEach(category => {
        this.socket.emit('leave_room', {
          room: `category_${category}`,
          type: 'category'
        })
      })
    }

    // Leave user's favorite sources
    if (user.favoriteSources && user.favoriteSources.length > 0) {
      user.favoriteSources.forEach(source => {
        this.socket.emit('leave_room', {
          room: `source_${source._id}`,
          type: 'source'
        })
      })
    }
  }

  // Join specific room
  joinRoom(room, type = 'custom') {
    if (!this.socket || !this.isConnected) return

    this.socket.emit('join_room', { room, type })
    console.log(`Joined room: ${room} (${type})`)
  }

  // Leave specific room
  leaveRoom(room, type = 'custom') {
    if (!this.socket || !this.isConnected) return

    this.socket.emit('leave_room', { room, type })
    console.log(`Left room: ${room} (${type})`)
  }

  // Send typing indicator
  sendTypingIndicator(room, isTyping = true) {
    if (!this.socket || !this.isConnected) return

    this.socket.emit('typing_indicator', {
      room,
      isTyping,
      timestamp: Date.now()
    })
  }

  // Send custom event
  sendCustomEvent(event, data) {
    if (!this.socket || !this.isConnected) return

    this.socket.emit('custom_event', {
      event,
      data,
      timestamp: Date.now()
    })
  }

  // Event handlers
  handleNewArticle(data) {
    // Handle new article notification
    toast.success(`New article: ${data.title}`)
    
    // Update store if needed
    // store.dispatch(updateArticlesList(data))
  }

  handleArticleUpdate(data) {
    // Handle article update
    toast.info(`Article updated: ${data.title}`)
    
    // Update store if needed
    // store.dispatch(updateArticleInList(data))
  }

  handleArticleDelete(data) {
    // Handle article deletion
    toast.error(`Article deleted: ${data.title}`)
    
    // Update store if needed
    // store.dispatch(removeArticleFromList(data._id))
  }

  handleNewAnnotation(data) {
    // Handle new annotation
    toast.success(`New annotation on: ${data.articleTitle}`)
    
    // Update store if needed
    // store.dispatch(addAnnotationToList(data))
  }

  handleAnnotationUpdate(data) {
    // Handle annotation update
    toast.info(`Annotation updated on: ${data.articleTitle}`)
    
    // Update store if needed
    // store.dispatch(updateAnnotationInList(data))
  }

  handleAnnotationDelete(data) {
    // Handle annotation deletion
    toast.error(`Annotation deleted from: ${data.articleTitle}`)
    
    // Update store if needed
    // store.dispatch(removeAnnotationFromList(data._id))
  }

  handleNewVote(data) {
    // Handle new vote
    console.log('New vote received:', data)
    
    // Update store if needed
    // store.dispatch(updateVoteCount(data))
  }

  handleVoteUpdate(data) {
    // Handle vote update
    console.log('Vote updated:', data)
    
    // Update store if needed
    // store.dispatch(updateVoteInList(data))
  }

  handleVoteDelete(data) {
    // Handle vote deletion
    console.log('Vote deleted:', data)
    
    // Update store if needed
    // store.dispatch(removeVoteFromList(data._id))
  }

  handleNewSource(data) {
    // Handle new source
    toast.success(`New source: ${data.name}`)
    
    // Update store if needed
    // store.dispatch(addSourceToList(data))
  }

  handleSourceUpdate(data) {
    // Handle source update
    toast.info(`Source updated: ${data.name}`)
    
    // Update store if needed
    // store.dispatch(updateSourceInList(data))
  }

  handleSourceDelete(data) {
    // Handle source deletion
    toast.error(`Source deleted: ${data.name}`)
    
    // Update store if needed
    // store.dispatch(removeSourceFromList(data._id))
  }

  handleNewNotification(data) {
    // Handle new notification
    toast.success(data.message || 'New notification received')
    
    // Update store if needed
    // store.dispatch(addNotificationToList(data))
  }

  handleNotificationUpdate(data) {
    // Handle notification update
    console.log('Notification updated:', data)
    
    // Update store if needed
    // store.dispatch(updateNotificationInList(data))
  }

  handleNotificationDelete(data) {
    // Handle notification deletion
    console.log('Notification deleted:', data)
    
    // Update store if needed
    // store.dispatch(removeNotificationFromList(data._id))
  }

  handleUserJoined(data) {
    // Handle user joined
    console.log('User joined:', data)
  }

  handleUserLeft(data) {
    // Handle user left
    console.log('User left:', data)
  }

  handleUserTyping(data) {
    // Handle user typing
    console.log('User typing:', data)
  }

  handleUserStoppedTyping(data) {
    // Handle user stopped typing
    console.log('User stopped typing:', data)
  }

  handleSystemMaintenance(data) {
    // Handle system maintenance
    toast.warning(`System maintenance: ${data.message}`)
  }

  handleSystemUpdate(data) {
    // Handle system update
    toast.info(`System update: ${data.message}`)
  }

  handleCustomEvent(data) {
    // Handle custom event
    console.log('Custom event:', data)
  }

  // Disconnect socket
  disconnect() {
    if (this.socket) {
      this.leaveUserRooms()
      this.socket.disconnect()
      this.socket = null
      this.isConnected = false
      console.log('Socket disconnected')
    }
  }

  // Get connection status
  getConnectionStatus() {
    return {
      isConnected: this.isConnected,
      socketId: this.socket?.id,
      reconnectAttempts: this.reconnectAttempts
    }
  }

  // Add custom event handler
  on(event, handler) {
    if (!this.eventHandlers.has(event)) {
      this.eventHandlers.set(event, [])
    }
    this.eventHandlers.get(event).push(handler)
  }

  // Remove custom event handler
  off(event, handler) {
    if (this.eventHandlers.has(event)) {
      const handlers = this.eventHandlers.get(event)
      const index = handlers.indexOf(handler)
      if (index > -1) {
        handlers.splice(index, 1)
      }
    }
  }

  // Emit event to server
  emit(event, data) {
    if (this.socket && this.isConnected) {
      this.socket.emit(event, data)
    } else {
      console.warn('Socket not connected, cannot emit event:', event)
    }
  }
}

// Create singleton instance
const socketManager = new SocketManager()

// Export functions for easy use
export const initializeSocket = () => {
  socketManager.initialize()
}

export const disconnectSocket = () => {
  socketManager.disconnect()
}

export const joinRoom = (room, type) => {
  socketManager.joinRoom(room, type)
}

export const leaveRoom = (room, type) => {
  socketManager.leaveRoom(room, type)
}

export const sendTypingIndicator = (room, isTyping) => {
  socketManager.sendTypingIndicator(room, isTyping)
}

export const sendCustomEvent = (event, data) => {
  socketManager.sendCustomEvent(event, data)
}

export const getSocketStatus = () => {
  return socketManager.getConnectionStatus()
}

export const onSocketEvent = (event, handler) => {
  socketManager.on(event, handler)
}

export const offSocketEvent = (event, handler) => {
  socketManager.off(event, handler)
}

export const emitSocketEvent = (event, data) => {
  socketManager.emit(event, data)
}

export default socketManager
