import React from 'react'
import { Bell } from 'lucide-react'
import { Link } from 'react-router-dom'

const NotificationDropdown = () => {
  return (
    <Link to="/notifications" className="p-2 rounded-lg hover:bg-neutral-100">
      <Bell className="w-5 h-5 text-neutral-700" />
    </Link>
  )
}

export default NotificationDropdown


