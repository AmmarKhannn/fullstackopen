import {useNotificationStore} from '../notificationStore'
const Notification = () => {
  const message = useNotificationStore(s=>s.message)
  if (!message) return null
  return <div className="notification" role="status" data-testid="notification">{message}</div>
}
export default Notification
